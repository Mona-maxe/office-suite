import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import * as compression from 'compression';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // ═══════════════════════════════════════════
  // Global Prefix
  // ═══════════════════════════════════════════
  app.setGlobalPrefix('api/v1');

  // ═══════════════════════════════════════════
  // Security Middleware
  // ═══════════════════════════════════════════
  app.use(helmet());
  app.use(compression());
  app.use(cookieParser());

  // ═══════════════════════════════════════════
  // CORS
  // ═══════════════════════════════════════════
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept-Language'],
  });

  // ═══════════════════════════════════════════
  // Global Pipes & Filters
  // ═══════════════════════════════════════════
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  // ═══════════════════════════════════════════
  // Swagger Documentation
  // ═══════════════════════════════════════════
  const config = new DocumentBuilder()
    .setTitle('OmniSuite API')
    .setDescription('منصة المكتب المتكاملة — وثائق API')
    .setVersion('1.0')
    .addBearerAuth()
    .addCookieAuth('refreshToken')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // ═══════════════════════════════════════════
  // Start Server
  // ═══════════════════════════════════════════
  const port = process.env.PORT || 4000;
  await app.listen(port);
  logger.log(`🚀 API running on http://localhost:${port}/api/v1`);
  logger.log(`📚 Swagger Docs on http://localhost:${port}/api/docs`);
}

bootstrap();
