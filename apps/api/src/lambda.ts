import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import serverlessExpress from '@codegenie/serverless-express';
import { Context, Handler } from 'aws-lambda';
import express from 'express';
import { AppModule } from './app.module';

// Volvemos al tipo estricto Handler
let cachedServer: Handler;

async function bootstrap() {
  if (!cachedServer) {
    const expressApp = express();
    const nestApp = await NestFactory.create(
      AppModule,
      new ExpressAdapter(expressApp),
    );
    
    nestApp.enableCors();
    await nestApp.init();
    
    cachedServer = serverlessExpress({ app: expressApp });
  }
  return cachedServer;
}

// OJO AQUÍ: Reincorporamos el callback
export const handler: Handler = async (event: any, context: Context, callback: any) => {
  const server = await bootstrap();
  // Pasamos los 3 argumentos explícitamente
  return server(event, context, callback);
};