import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-microsoft';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MicrosoftStrategy extends PassportStrategy(Strategy, 'microsoft') {
  constructor(config: ConfigService) {
    super({
      clientID: config.get('MICROSOFT_CLIENT_ID'),
      clientSecret: config.get('MICROSOFT_CLIENT_SECRET'),
      callbackURL: config.get('MICROSOFT_CALLBACK_URL', 'http://localhost:4000/api/v1/auth/microsoft/callback'),
      scope: ['user.read'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { id, name, emails, photos } = profile;
    const user = {
      id,
      email: emails?.[0]?.value,
      displayName: name?.givenName
        ? `${name.givenName} ${name.familyName || ''}`
        : emails?.[0]?.value,
      photos,
      provider: 'microsoft',
    };
    done(null, user);
  }
}
