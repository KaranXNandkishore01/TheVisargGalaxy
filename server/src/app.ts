import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { isDatabaseConnected } from './config/database.js';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';
import { generalRateLimiter } from './middleware/rateLimit.middleware.js';
import authRoutes from './routes/auth.routes.js';
import contentRoutes from './routes/content.routes.js';
import inquiryRoutes from './routes/inquiry.routes.js';
import managementRoutes from './routes/management.routes.js';
import orderRoutes from './routes/order.routes.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    })
  );

  const configuredOrigins = env.CORS_ORIGIN.split(',').map((origin) =>
    origin.trim().replace(/\/+$/, '')
  );
  const allowedOrigins = Array.from(
    new Set([...configuredOrigins, 'https://thevisarggalaxyindore.vercel.app'])
  );
  app.use(
    cors({
      origin: (origin, callback) => {
        const normalizedOrigin = origin?.replace(/\/+$/, '');
        if (!normalizedOrigin || allowedOrigins.includes(normalizedOrigin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(generalRateLimiter);

  app.get(['/api/health', '/health'], (_req, res) => {
    res.status(200).json({
      success: true,
      service: 'The Visarg Galaxy API',
      status: 'operational',
      database: isDatabaseConnected() ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/inquiries', express.json({ limit: '16kb' }), inquiryRoutes);
  app.use('/api/orders', express.json({ limit: '16kb' }), orderRoutes);
  app.use('/api/auth', express.json({ limit: '8kb' }), authRoutes);
  app.use('/api/content', contentRoutes);
  app.use('/api/admin', express.json({ limit: '4mb' }), managementRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
