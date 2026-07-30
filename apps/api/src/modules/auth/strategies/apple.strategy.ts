import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-apple';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppleStrategy extends PassportStrategy(Strategy, 'apple') {
  constructor(config: ConfigService) {
    super({
      clientID: config.get('APPLE_CLIENT_ID'),
      teamID: config.get('APPLE_TEAM_ID'),
      keyID: config.get('APPLE_KEY_ID'),
      key: config.get('APPLE_PRIVATE_KEY'),
      callbackURL: config.get('APPLE_CALLBACK_URL', 'http://localhost:4000/api/v1/auth/apple/callback'),
      scope: ['name', 'email'],
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    idToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { id, name, email } = profile;
    const user = {
      id,
      email,
      displayName: name?.firstName
        ? `${name.firstName} ${name.lastName || ''}`
        : email,
      provider: 'apple',
    };
    done(null, user);
  }
}
