import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
  Res,
  HttpCode,
  HttpStatus,
  Query,
  Param,
  Patch,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { GoogleOAuthGuard } from './guards/google-oauth.guard';
import { MicrosoftOAuthGuard } from './guards/microsoft-oauth.guard';
import { AppleOAuthGuard } from './guards/apple-oauth.guard';
import { GitHubOAuthGuard } from './guards/github-oauth.guard';
import { RefreshTokenGuard } from './guards/jwt-refresh.guard';
import {
  RegisterDto,
  LoginDto,
  VerifyEmailDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  ChangePasswordDto,
  Setup2FADto,
  Verify2FADto,
  ResendVerificationDto,
} from './dto/auth.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('🔐 المصادقة')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ═══════════════════════════════════════════
  // تسجيل حساب جديد
  // ═══════════════════════════════════════════
  @Post('register')
  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @ApiOperation({ summary: 'تسجيل حساب جديد' })
  @ApiResponse({ status: 201, description: 'تم إنشاء الحساب بنجاح' })
  async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.register(dto);
    this.setRefreshCookie(res, result.refreshToken);
    return { user: result.user, accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // تسجيل الدخول
  // ═══════════════════════════════════════════
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 60000, limit: 10 } })
  @ApiOperation({ summary: 'تسجيل الدخول' })
  @ApiBody({ type: LoginDto })
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.login(dto);
    this.setRefreshCookie(res, result.refreshToken);

    if (result.requires2FA) {
      return { requires2FA: true, tempToken: result.tempToken };
    }

    return { user: result.user, accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // OAuth — Google
  // ═══════════════════════════════════════════
  @Get('google')
  @UseGuards(GoogleOAuthGuard)
  @ApiOperation({ summary: 'تسجيل الدخول عبر Google' })
  async googleAuth() {
    // Guard redirects to Google
  }

  @Get('google/callback')
  @UseGuards(GoogleOAuthGuard)
  async googleAuthCallback(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.oauthLogin(req.user as any, 'google');
    this.setRefreshCookie(res, result.refreshToken);
    return { user: result.user, accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // OAuth — Microsoft
  // ═══════════════════════════════════════════
  @Get('microsoft')
  @UseGuards(MicrosoftOAuthGuard)
  @ApiOperation({ summary: 'تسجيل الدخول عبر Microsoft' })
  async microsoftAuth() {}

  @Get('microsoft/callback')
  @UseGuards(MicrosoftOAuthGuard)
  async microsoftAuthCallback(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.oauthLogin(req.user as any, 'microsoft');
    this.setRefreshCookie(res, result.refreshToken);
    return { user: result.user, accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // OAuth — Apple
  // ═══════════════════════════════════════════
  @Post('apple')
  @ApiOperation({ summary: 'تسجيل الدخول عبر Apple' })
  async appleAuth(@Body() body: { idToken: string; user?: string }, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.appleLogin(body.idToken, body.user);
    this.setRefreshCookie(res, result.refreshToken);
    return { user: result.user, accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // OAuth — GitHub
  // ═══════════════════════════════════════════
  @Get('github')
  @UseGuards(GitHubOAuthGuard)
  @ApiOperation({ summary: 'تسجيل الدخول عبر GitHub' })
  async githubAuth() {}

  @Get('github/callback')
  @UseGuards(GitHubOAuthGuard)
  async githubAuthCallback(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.oauthLogin(req.user as any, 'github');
    this.setRefreshCookie(res, result.refreshToken);
    return { user: result.user, accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // Refresh Token
  // ═══════════════════════════════════════════
  @Post('refresh')
  @UseGuards(RefreshTokenGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'تحديث رمز الوصول' })
  async refreshToken(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const result = await this.authService.refreshTokens(req.user as any);
    this.setRefreshCookie(res, result.refreshToken);
    return { accessToken: result.accessToken };
  }

  // ═══════════════════════════════════════════
  // تسجيل الخروج
  // ═══════════════════════════════════════════
  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'تسجيل الخروج' })
  async logout(@CurrentUser() user: any, @Res({ passthrough: true }) res: Response) {
    await this.authService.logout(user.id);
    res.clearCookie('refreshToken');
    return { message: 'تم تسجيل الخروج بنجاح' };
  }

  // ═══════════════════════════════════════════
  // تأكيد البريد الإلكتروني
  // ═══════════════════════════════════════════
  @Post('verify-email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'تأكيد البريد الإلكتروني' })
  async verifyEmail(@Body() dto: VerifyEmailDto) {
    return this.authService.verifyEmail(dto.token);
  }

  @Post('resend-verification')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 120000, limit: 3 } })
  @ApiOperation({ summary: 'إعادة إرسال رمز التفعيل' })
  async resendVerification(@Body() dto: ResendVerificationDto) {
    return this.authService.resendVerification(dto.email);
  }

  // ═══════════════════════════════════════════
  // استعادة كلمة المرور
  // ═══════════════════════════════════════════
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 120000, limit: 3 } })
  @ApiOperation({ summary: 'طلب استعادة كلمة المرور' })
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto.email);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'إعادة تعيين كلمة المرور' })
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto.token, dto.password);
  }

  // ═══════════════════════════════════════════
  // تغيير كلمة المرور (للمستخدم المسجل)
  // ═══════════════════════════════════════════
  @Patch('change-password')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'تغيير كلمة المرور' })
  async changePassword(@CurrentUser() user: any, @Body() dto: ChangePasswordDto) {
    return this.authService.changePassword(user.id, dto);
  }

  // ═══════════════════════════════════════════
  // المصادقة الثنائية (2FA)
  // ═══════════════════════════════════════════
  @Post('2fa/setup')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'إعداد المصادقة الثنائية' })
  async setup2FA(@CurrentUser() user: any) {
    return this.authService.setup2FA(user.id);
  }

  @Post('2fa/verify-setup')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'تأكيد إعداد المصادقة الثنائية' })
  async verify2FASetup(@CurrentUser() user: any, @Body() dto: Verify2FADto) {
    return this.authService.verify2FASetup(user.id, dto.token);
  }

  @Post('2fa/disable')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'تعطيل المصادقة الثنائية' })
  async disable2FA(@CurrentUser() user: any, @Body() dto: Verify2FADto) {
    return this.authService.disable2FA(user.id, dto.token);
  }

  @Post('2fa/verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'التحقق من رمز 2FA' })
  async verify2FALogin(@Body() dto: Verify2FADto) {
    return this.authService.verify2FALogin(dto.tempToken, dto.token);
  }

  // ═══════════════════════════════════════════
  // الملف الشخصي الحالي
  // ═══════════════════════════════════════════
  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'جلب بيانات المستخدم الحالي' })
  async getProfile(@CurrentUser() user: any) {
    return this.authService.getProfile(user.id);
  }

  // ═══════════════════════════════════════════
  // Helper Methods
  // ═══════════════════════════════════════════
  private setRefreshCookie(res: Response, token: string) {
    res.cookie('refreshToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      path: '/',
    });
  }
}
