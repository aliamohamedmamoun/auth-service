import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
// import { AllExceptionsFilter } from './common/allExceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Auth service API')
    .setDescription('Authentication service API documentation')
    .setVersion('1.0')
    .addCookieAuth('auth_token')
    .build();

  const document = SwaggerModule.createDocument(app,config)
  SwaggerModule.setup('docs',app,document)
  app.use(
    helmet({
      contentSecurityPolicy:false
    })
  )
  app.use(cookieParser());

  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });
   // TODO: fix exceptions filter
  // app.useGlobalFilters(new AllExceptionsFilter())
  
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
