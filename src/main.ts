import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // 1. Import ini

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // 2. Aktifkan "pipa" validasi secara global
  app.useGlobalPipes(new ValidationPipe());
  
  await app.listen(3000);
}
bootstrap();