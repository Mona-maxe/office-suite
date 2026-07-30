import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { RedisService } from '../../../providers/redis/redis.service';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
  constructor(
    config: ConfigService,
    private readonly redis: RedisService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.refreshToken || null,
      ]),
      ignoreExpiration: false,
      secretOrKey: config.get('JWT_REFRESH_SECRET'),
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: { sub: string; refreshTokenId: string }) {
    const token = req?.cookies?.refreshToken;
    if (!token) throw new UnauthorizedException('لا يوجد رمز تحديث');

    const isValid = await this.redis.get(`refresh:${payload.sub}:${payload.refreshTokenId}`);
    if (!isValid) throw new UnauthorizedException('انتهت صلاحية الجلسة');

    return { sub: payload.sub, refreshTokenId: payload.refreshTokenId };
  }
}
