import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import healthRoutes from './routes/healthRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errors.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin(origin, callback) {
    if (!origin || env.CLIENT_ORIGINS.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  } }));
  app.use('/api/team', teamRoutes);
  app.use(express.json({ limit: '20kb' }));
  app.use(morgan(env.LOG_LEVEL === 'debug' ? 'dev' : 'combined'));
  app.use('/api/health', healthRoutes);
  app.use('/api/contact', contactRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
