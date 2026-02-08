import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import serverlessExpress from '@codegenie/serverless-express';
import { Context, Handler } from 'aws-lambda';
import express from 'express';
import { AppModule } from './app.module';

let cachedServer: Handler;

async function bootstrap() {
  if (!cachedServer) {
    const expressApp = express();
    const nestApp = await NestFactory.create(
      AppModule,
      new ExpressAdapter(expressApp),
    );
    
    // Habilitar CORS es vital para que el Frontend (Vue) pueda hablar con esto
    nestApp.enableCors();
    
    await nestApp.init();
    
    cachedServer = serverlessExpress({ app: expressApp });
  }
  return cachedServer;
}

// Esta es la función que AWS Lambda llamará
export const handler: Handler = async (event: any, context: Context, callback: any) => {
  const server = await bootstrap();
  return server(event, context, callback);
};