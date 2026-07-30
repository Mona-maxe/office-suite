import { IsEmail, IsString, MinLength, MaxLength, IsOptional, IsBoolean, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// ═══════════════════════════════════════════
// Register DTO
// ═══════════════════════════════════════════
export class RegisterDto {
  @ApiProperty({ example: 'Ahmed Mohammed', description: 'الاسم الكامل' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullName: string;

  @ApiProperty({ example: 'ahmed@example.com', description: 'البريد الإلكتروني' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'StrongP@ssw0rd!', description: 'كلمة المرور' })
  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password: string;

  @ApiPropertyOptional({ example: true, description: 'الموافقة على الشروط' })
  @IsBoolean()
  @IsOptional()
  acceptTerms?: boolean;
}

// ═══════════════════════════════════════════
// Login DTO
// ═══════════════════════════════════════════
export class LoginDto {
  @ApiProperty({ example: 'ahmed@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'StrongP@ssw0rd!' })
  @IsString()
  password: string;

  @ApiPropertyOptional({ description: 'رمز المصادقة الثنائية' })
  @IsString()
  @IsOptional()
  twoFactorCode?: string;
}

// ═══════════════════════════════════════════
// Verify Email DTO
// ═══════════════════════════════════════════
export class VerifyEmailDto {
  @ApiProperty({ description: 'رمز التفعيل' })
  @IsString()
  token: string;
}

// ═══════════════════════════════════════════
// Forgot Password DTO
// ═══════════════════════════════════════════
export class ForgotPasswordDto {
  @ApiProperty({ example: 'ahmed@example.com' })
  @IsEmail()
  email: string;
}

// ═══════════════════════════════════════════
// Reset Password DTO
// ═══════════════════════════════════════════
export class ResetPasswordDto {
  @ApiProperty({ description: 'رمز إعادة التعيين' })
  @IsString()
  token: string;

  @ApiProperty({ description: 'كلمة المرور الجديدة' })
  @IsString()
  @MinLength(8)
  password: string;
}

// ═══════════════════════════════════════════
// Change Password DTO
// ═══════════════════════════════════════════
export class ChangePasswordDto {
  @ApiProperty({ description: 'كلمة المرور الحالية' })
  @IsString()
  currentPassword: string;

  @ApiProperty({ description: 'كلمة المرور الجديدة' })
  @IsString()
  @MinLength(8)
  newPassword: string;
}

// ═══════════════════════════════════════════
// Setup 2FA DTO
// ═══════════════════════════════════════════
export class Setup2FADto {
  @ApiProperty({ description: 'رمز التحقق' })
  @IsString()
  token: string;
}

// ═══════════════════════════════════════════
// Verify 2FA DTO
// ═══════════════════════════════════════════
export class Verify2FADto {
  @ApiProperty({ description: 'tempToken أو رمز التحقق' })
  @IsString()
  token: string;

  @ApiPropertyOptional({ description: 'tempToken للمصادقة أثناء تسجيل الدخول' })
  @IsString()
  @IsOptional()
  tempToken?: string;
}

// ═══════════════════════════════════════════
// Resend Verification DTO
// ═══════════════════════════════════════════
export class ResendVerificationDto {
  @ApiProperty({ description: 'البريد الإلكتروني' })
  @IsEmail()
  email: string;
}
