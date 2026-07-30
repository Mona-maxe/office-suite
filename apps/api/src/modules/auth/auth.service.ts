import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import * as speakeasy from 'speakeasy';
import * as qrcode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../../../database/prisma.service';
import { MailService } from '../../../providers/mail/mail.service';
import { RedisService } from '../../../providers/redis/redis.service';
import {
  RegisterDto,
  LoginDto,
  ChangePasswordDto,
} from './dto/auth.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly mailService: MailService,
    private readonly redis: RedisService,
  ) {}

  // ═══════════════════════════════════════════
  // Register
  // ═══════════════════════════════════════════
  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('البريد الإلكتروني مستخدم بالفعل');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 12);
    const verificationToken = uuidv4();

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        fullName: dto.fullName,
        password: hashedPassword,
        verificationToken,
        preferences: {
          create: {
            language: 'ar',
            theme: 'system',
          },
        },
      },
      include: { preferences: true },
    });

    // إرسال بريد التفعيل
    await this.mailService.sendVerificationEmail(user.email, verificationToken, user.fullName);

    const tokens = await this.generateTokens(user);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    this.logger.log(`✅ New user registered: ${user.email}`);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  // ═══════════════════════════════════════════
  // Login
  // ═══════════════════════════════════════════
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { preferences: true },
    });

    if (!user) {
      throw new UnauthorizedException('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    if (!user.password) {
      throw new UnauthorizedException('هذا الحساب يستخدم تسجيل الدخول الاجتماعي');
    }

    const isValid = await bcrypt.compare(dto.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }

    if (!user.isEmailVerified) {
      throw new UnauthorizedException('يرجى تأكيد بريدك الإلكتروني أولاً');
    }

    if (user.isLocked) {
      throw new UnauthorizedException('تم قفل الحساب. يرجى التواصل مع الدعم');
    }

    // إذا كان 2FA مفعلاً
    if (user.is2FAEnabled) {
      const tempToken = uuidv4();
      await this.redis.set(`2fa:${tempToken}`, user.id, 300); // 5 minutes
      return { requires2FA: true, tempToken };
    }

    const tokens = await this.generateTokens(user);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    // تحديث آخر تسجيل دخول
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    this.logger.log(`🔑 User logged in: ${user.email}`);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  // ═══════════════════════════════════════════
  // OAuth Login
  // ═══════════════════════════════════════════
  async oauthLogin(profile: any, provider: string) {
    const email = profile.email || profile.emails?.[0]?.value;
    if (!email) throw new BadRequestException('لم يتم العثور على البريد الإلكتروني');

    let user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          email,
          fullName: profile.displayName || profile.name?.givenName || 'User',
          avatar: profile.photos?.[0]?.value || null,
          provider,
          providerId: profile.id || profile.sub,
          isEmailVerified: true,
          preferences: {
            create: { language: 'ar', theme: 'system' },
          },
        },
        include: { preferences: true },
      });
      this.logger.log(`🆕 OAuth user created: ${email} (${provider})`);
    } else {
      // تحديث بيانات الموفر
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          provider: provider,
          providerId: profile.id || profile.sub,
          avatar: user.avatar || profile.photos?.[0]?.value,
          lastLoginAt: new Date(),
        },
      });
    }

    const tokens = await this.generateTokens(user);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  // ═══════════════════════════════════════════
  // Apple Login
  // ═══════════════════════════════════════════
  async appleLogin(idToken: string, name?: string) {
    // In production: verify JWT from Apple
    // For now: trust the client
    const payload: any = this.jwtService.decode(idToken);
    if (!payload?.email) throw new UnauthorizedException('رمز Apple غير صالح');

    return this.oauthLogin({
      email: payload.email,
      displayName: name || 'Apple User',
      id: payload.sub,
    }, 'apple');
  }

  // ═══════════════════════════════════════════
  // Refresh Tokens
  // ═══════════════════════════════════════════
  async refreshTokens(userPayload: any) {
    const user = await this.prisma.user.findUnique({
      where: { id: userPayload.sub },
    });
    if (!user) throw new UnauthorizedException('المستخدم غير موجود');

    // إبطال الـ refresh token القديم
    await this.redis.del(`refresh:${userPayload.refreshTokenId}`);

    const tokens = await this.generateTokens(user);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    return { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken };
  }

  // ═══════════════════════════════════════════
  // Logout
  // ═══════════════════════════════════════════
  async logout(userId: string) {
    await this.redis.del(`refresh:${userId}:*`); // حذف جميع الرموز
    this.logger.log(`👋 User logged out: ${userId}`);
  }

  // ═══════════════════════════════════════════
  // Verify Email
  // ═══════════════════════════════════════════
  async verifyEmail(token: string) {
    const user = await this.prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) {
      throw new BadRequestException('رمز التفعيل غير صالح أو منتهي الصلاحية');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { isEmailVerified: true, verificationToken: null },
    });

    return { message: 'تم تأكيد البريد الإلكتروني بنجاح' };
  }

  async resendVerification(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('البريد الإلكتروني غير موجود');
    if (user.isEmailVerified) {
      throw new BadRequestException('البريد الإلكتروني مفعل بالفعل');
    }

    const token = uuidv4();
    await this.prisma.user.update({
      where: { id: user.id },
      data: { verificationToken: token },
    });

    await this.mailService.sendVerificationEmail(email, token, user.fullName);
    return { message: 'تم إرسال رمز التفعيل مرة أخرى' };
  }

  // ═══════════════════════════════════════════
  // Password Management
  // ═══════════════════════════════════════════
  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      // إرجاع رسالة إيجابية لمنع enumeration
      return { message: 'إذا كان البريد الإلكتروني مسجلاً، سيتم إرسال رابط إعادة التعيين' };
    }

    const resetToken = uuidv4();
    await this.redis.set(`reset:${resetToken}`, user.id, 3600); // 1 hour

    await this.mailService.sendPasswordResetEmail(email, resetToken, user.fullName);
    return { message: 'إذا كان البريد الإلكتروني مسجلاً، سيتم إرسال رابط إعادة التعيين' };
  }

  async resetPassword(token: string, newPassword: string) {
    const userId = await this.redis.get(`reset:${token}`);
    if (!userId) {
      throw new BadRequestException('رمز إعادة التعيين غير صالح أو منتهي الصلاحية');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    await this.redis.del(`reset:${token}`);
    // إبطال جميع جلسات المستخدم
    await this.redis.delPattern(`refresh:${userId}:*`);

    return { message: 'تم تغيير كلمة المرور بنجاح' };
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.password) {
      throw new UnauthorizedException('غير مصرح');
    }

    const isValid = await bcrypt.compare(dto.currentPassword, user.password);
    if (!isValid) {
      throw new BadRequestException('كلمة المرور الحالية غير صحيحة');
    }

    const hashedPassword = await bcrypt.hash(dto.newPassword, 12);
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    return { message: 'تم تغيير كلمة المرور بنجاح' };
  }

  // ═══════════════════════════════════════════
  // 2FA Management
  // ═══════════════════════════════════════════
  async setup2FA(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('المستخدم غير موجود');

    const secret = speakeasy.generateSecret({
      name: `OmniSuite:${user.email}`,
    });

    // تخزين السريت مؤقتاً
    await this.redis.set(`2fa-setup:${userId}`, secret.base32, 600);

    const qrCodeDataUrl = await qrcode.toDataURL(secret.otpauth_url!);

    return {
      secret: secret.base32,
      qrCode: qrCodeDataUrl,
      manualKey: secret.base32,
    };
  }

  async verify2FASetup(userId: string, token: string) {
    const secret = await this.redis.get(`2fa-setup:${userId}`);
    if (!secret) throw new BadRequestException('انتهت صلاحية الإعداد. حاول مرة أخرى');

    const verified = speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
    });

    if (!verified) throw new BadRequestException('الرمز غير صحيح');

    await this.prisma.user.update({
      where: { id: userId },
      data: {
        is2FAEnabled: true,
        twoFASecret: secret,
      },
    });

    await this.redis.del(`2fa-setup:${userId}`);
    return { message: 'تم تفعيل المصادقة الثنائية بنجاح' };
  }

  async disable2FA(userId: string, token: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.twoFASecret) throw new BadRequestException('المصادقة الثنائية غير مفعلة');

    const verified = speakeasy.totp.verify({
      secret: user.twoFASecret,
      encoding: 'base32',
      token,
    });

    if (!verified) throw new BadRequestException('الرمز غير صحيح');

    await this.prisma.user.update({
      where: { id: userId },
      data: { is2FAEnabled: false, twoFASecret: null },
    });

    return { message: 'تم تعطيل المصادقة الثنائية بنجاح' };
  }

  async verify2FALogin(tempToken: string, code: string) {
    const userId = await this.redis.get(`2fa:${tempToken}`);
    if (!userId) throw new BadRequestException('انتهت صلاحية الجلسة');

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.twoFASecret) throw new BadRequestException('خطأ في التحقق');

    const verified = speakeasy.totp.verify({
      secret: user.twoFASecret,
      encoding: 'base32',
      token: code,
    });

    if (!verified) throw new UnauthorizedException('رمز المصادقة غير صحيح');

    await this.redis.del(`2fa:${tempToken}`);
    const tokens = await this.generateTokens(user);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  // ═══════════════════════════════════════════
  // Profile
  // ═══════════════════════════════════════════
  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { preferences: true },
    });
    if (!user) throw new NotFoundException('المستخدم غير موجود');
    return this.sanitizeUser(user);
  }

  // ═══════════════════════════════════════════
  // Token Helpers
  // ═══════════════════════════════════════════
  private async generateTokens(user: any) {
    const refreshTokenId = uuidv4();

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        {
          sub: user.id,
          email: user.email,
          role: user.role,
        },
        {
          expiresIn: this.config.get('JWT_ACCESS_EXPIRATION', '15m'),
        },
      ),
      this.jwtService.signAsync(
        {
          sub: user.id,
          refreshTokenId,
        },
        {
          expiresIn: this.config.get('JWT_REFRESH_EXPIRATION', '30d'),
          secret: this.config.get('JWT_REFRESH_SECRET'),
        },
      ),
    ]);

    return { accessToken, refreshToken };
  }

  private async storeRefreshToken(userId: string, token: string) {
    const decoded: any = this.jwtService.decode(token);
    await this.redis.set(
      `refresh:${userId}:${decoded.refreshTokenId}`,
      'valid',
      30 * 24 * 60 * 60, // 30 days
    );
  }

  private sanitizeUser(user: any) {
    const { password, verificationToken, twoFASecret, providerId, ...safe } = user;
    return safe;
  }
}
