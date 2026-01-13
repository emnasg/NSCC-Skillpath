import express from 'express';
import helmet from 'helmet';
import hpp from 'hpp';
import pinoHttp from 'pino-http';
import cors from './config/cors.js';
import { logger } from './config/logger.js';
import { requestIdMiddleware } from './common/middleware/requestId.middleware.js';
import { apiLimiter } from './common/middleware/rateLimit.middleware.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './common/middleware/error.middleware.js';

const app = express();

// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);

// Security middleware
app.use(helmet());
app.use(hpp());

// CORS
app.use(cors);

// Request ID middleware (must be before logging)
app.use(requestIdMiddleware);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use(
  pinoHttp({
    logger,
    genReqId: (req) => req.id || req.headers['x-request-id'],
  })
);

// Rate limiting
app.use('/api', apiLimiter);

// Routes
app.use('/api', routes);

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

export default app;

