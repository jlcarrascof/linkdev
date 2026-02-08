import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Aquí escuchamos en el puerto 3000 para desarrollo local estándar
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();