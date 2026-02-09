import express from 'express';
import serverless from 'serverless-http';
import {
  APIGatewayProxyEventV2,
  Context,
  APIGatewayProxyResultV2,
} from 'aws-lambda';

let cachedServer: any;

async function bootstrap() {
  if (!cachedServer) {
    const app = express();

    app.get('/', (req, res) => {
      res.json({ message: 'Hello from serverless-http + httpApi v2' });
    });

    cachedServer = serverless(app);
  }

  return cachedServer;
}

export const handler = async (
  event: APIGatewayProxyEventV2,
  context: Context,
): Promise<APIGatewayProxyResultV2> => {
  const server = await bootstrap();
  return server(event, context);
};
