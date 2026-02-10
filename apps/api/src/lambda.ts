import 'reflect-metadata'; 
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import serverlessExpress from 'serverless-http';
import { Context, Handler } from 'aws-lambda';

let cachedServer: Handler;

async function bootstrap() {
  if (!cachedServer) {
    const app = await NestFactory.create(AppModule);
    
    // Configuración vital para API Gateway
    app.enableCors();
    app.setGlobalPrefix('api'); // Opcional: prefijo para las rutas
    
    await app.init();
    
    const expressApp = app.getHttpAdapter().getInstance();
    cachedServer = serverlessExpress(expressApp);
  }
  return cachedServer;
}

export const handler: Handler = async (event: any, context: Context, callback: any) => {
  // Aseguramos que el servidor esté listo
  const server = await bootstrap();
  return server(event, context, callback);
};