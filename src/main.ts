import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove extra properties
      forbidNonWhitelisted: true, // throw error for unexpected properties
      transform: true, // automatically transform payloads DTO classes
    }),
  );
  const port = process.env.PORT ?? 8000;
  await app.listen(process.env.PORT ?? 8000);

  console.log(`Server is running on ${port}`);
}

bootstrap();
