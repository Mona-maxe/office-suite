import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_FILTER } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { FilesModule } from './modules/files/files.module';
import { AdminModule } from './modules/admin/admin.module';
import { EmailModule } from './modules/email/email.module';
import { AiModule } from './modules/ai/ai.module';
import { RedisModule } from './providers/redis/redis.module';
import { MailModule } from './providers/mail/mail.module';
import { StorageModule } from './providers/storage/storage.module';

import { RateLimitGuard } from './common/guards/rate-limit.guard';

@Module({
  imports: [
    // ═══════════════════════════════════
    // Core Modules
    // ═══════════════════════════════════
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ttl: config.get('THROTTLE_TTL', 60),
        limit: config.get('THROTTLE_LIMIT', 100),
      }),
    }),

    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),

    // ═══════════════════════════════════
    // GraphQL
    // ═══════════════════════════════════
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
      sortSchema: true,
      playground: process.env.NODE_ENV !== 'production',
      introspection: true,
      context: ({ req, res }) => ({ req, res }),
    }),

    // ═══════════════════════════════════
    // Infrastructure
    // ═══════════════════════════════════
    DatabaseModule,
    RedisModule,
    MailModule,
    StorageModule,

    // ═══════════════════════════════════
    // Business Modules
    // ═══════════════════════════════════
    AuthModule,
    UsersModule,
    FilesModule,
    AdminModule,
    EmailModule,
    AiModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RateLimitGuard,
    },
  ],
})
export class AppModule {}
