import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import compression from 'compression';
import { config as loadDotenv } from 'dotenv';
import helmet from 'helmet';
import { resolve } from 'node:path';
import { AppModule } from './app.module';
import { getServerEnv } from './config/env';

loadDotenv({ path: resolve(process.cwd(), '.env') });
loadDotenv({ override: false, path: resolve(process.cwd(), '../../.env') });

async function bootstrap() {
  const env = getServerEnv(process.env);
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const logger = new Logger('Bootstrap');

  app.getHttpAdapter().getInstance().disable('x-powered-by');
  app.use(helmet());
  app.use(compression());
  app.enableCors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  });
  app.setGlobalPrefix(env.API_PREFIX);
  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Fullstack Agent Template API')
    .setDescription('Production-ready API baseline for agent-first products.')
    .setVersion('0.1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(`${env.API_PREFIX}/docs`, app, document);

  await app.listen(env.PORT);
  logger.log(`API listening on http://localhost:${env.PORT}/${env.API_PREFIX}`);
}

void bootstrap();
