import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: config.get('SMTP_HOST', 'localhost'),
      port: config.get('SMTP_PORT', 587),
      secure: config.get('SMTP_SECURE', false),
      auth: {
        user: config.get('SMTP_USER'),
        pass: config.get('SMTP_PASS'),
      },
    });
  }

  async sendVerificationEmail(email: string, token: string, name: string) {
    const frontendUrl = this.config.get('FRONTEND_URL', 'http://localhost:3000');
    const verifyUrl = `${frontendUrl}/auth/verify?token=${token}`;

    await this.sendMail({
      to: email,
      subject: 'تفعيل حسابك — OmniSuite',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; direction: rtl;">
          <div style="background: linear-gradient(135deg, #2563eb, #7c3aed); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
            <h1 style="color: #fff; margin: 0;">🏢 OmniSuite</h1>
          </div>
          <div style="background: #fff; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
            <h2 style="color: #1f2937;">مرحباً ${name}! 👋</h2>
            <p style="color: #6b7280; font-size: 16px; line-height: 1.8;">
              شكراً لتسجيلك في OmniSuite! يرجى تفعيل حسابك بالضغط على الزر أدناه:
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verifyUrl}" style="background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff; padding: 14px 40px; text-decoration: none; border-radius: 8px; font-size: 16px; font-weight: bold;">
                تفعيل الحساب
              </a>
            </div>
            <p style="color: #9ca3af; font-size: 14px;">
              أو يمكنك نسخ هذا الرابط: <br/>
              <a href="${verifyUrl}" style="color: #2563eb;">${verifyUrl}</a>
            </p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
            <p style="color: #9ca3af; font-size: 12px;">
              إذا لم تقم بإنشاء هذا الحساب، يمكنك تجاهل هذا البريد.
            </p>
          </div>
        </div>
      `,
    });
  }

  async sendPasswordResetEmail(email: string, token: string, name: string) {
    const frontendUrl = this.config.get('FRONTEND_URL', 'http://localhost:3000');
    const resetUrl = `${frontendUrl}/auth/reset-password?token=${token}`;

    await this.sendMail({
      to: email,
      subject: 'استعادة كلمة المرور — OmniSuite',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; direction: rtl;">
          <div style="background: linear-gradient(135deg, #2563eb, #7c3aed); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
            <h1 style="color: #fff; margin: 0;">🔑 استعادة كلمة المرور</h1>
          </div>
          <div style="background: #fff; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
            <h2 style="color: #1f2937;">مرحباً ${name}!</h2>
            <p style="color: #6b7280; font-size: 16px; line-height: 1.8;">
              تلقينا طلباً لاستعادة كلمة المرور الخاصة بك. اضغط على الزر أدناه لإعادة تعيينها:
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="background: linear-gradient(135deg, #2563eb, #7c3aed); color: #fff; padding: 14px 40px; text-decoration: none; border-radius: 8px; font-size: 16px; font-weight: bold;">
                إعادة تعيين كلمة المرور
              </a>
            </div>
            <p style="color: #9ca3af; font-size: 14px;">ينتهي هذا الرابط خلال ساعة واحدة.</p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
            <p style="color: #9ca3af; font-size: 12px;">
              إذا لم تطلب استعادة كلمة المرور، يمكنك تجاهل هذا البريد.
            </p>
          </div>
        </div>
      `,
    });
  }

  async sendMail(options: { to: string; subject: string; html: string }) {
    try {
      await this.transporter.sendMail({
        from: this.config.get('SMTP_FROM', '"OmniSuite" <noreply@omnisuite.com>'),
        ...options,
      });
      this.logger.log(`📧 Email sent to ${options.to}: ${options.subject}`);
    } catch (error) {
      this.logger.error(`Failed to send email to ${options.to}:`, error);
      // لا نرمي خطأ حتى لا يفشل التسجيل
    }
  }
}
