import { randomUUID } from 'crypto';

/**
 * Request ID middleware
 * Generates or uses existing request ID from headers
 */
export const requestIdMiddleware = (req, res, next) => {
  const requestId = req.headers['x-request-id'] || randomUUID();
  req.id = requestId;
  res.setHeader('X-Request-ID', requestId);
  next();
};

