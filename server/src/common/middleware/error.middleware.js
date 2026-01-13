import { StatusCodes } from 'http-status-codes';
import { ApiError } from '../errors/ApiError.js';
import { sendError } from '../utils/response.js';
import { logger } from '../../config/logger.js';

/**
 * Global error handling middleware
 */
export const errorHandler = (err, req, res, next) => {
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  let message = 'Internal Server Error';
  let errors = null;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.name === 'ValidationError') {
    statusCode = StatusCodes.BAD_REQUEST;
    message = 'Validation Error';
    errors = err.errors || err.message;
  } else if (err.name === 'PrismaClientKnownRequestError') {
    // Handle Prisma errors
    if (err.code === 'P2002') {
      statusCode = StatusCodes.CONFLICT;
      message = 'Unique constraint violation';
    } else if (err.code === 'P2025') {
      statusCode = StatusCodes.NOT_FOUND;
      message = 'Record not found';
    } else {
      message = 'Database error';
    }
  } else if (err.name === 'ZodError') {
    statusCode = StatusCodes.BAD_REQUEST;
    message = 'Validation Error';
    errors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
  } else if (err.message) {
    message = err.message;
  }

  // Log error
  if (statusCode >= 500) {
    logger.error({ err, req: { method: req.method, url: req.url } }, message);
  } else {
    logger.warn({ err, req: { method: req.method, url: req.url } }, message);
  }

  return sendError(res, statusCode, message, errors);
};

/**
 * 404 Not Found handler
 */
export const notFoundHandler = (req, res) => {
  return sendError(res, StatusCodes.NOT_FOUND, `Route ${req.originalUrl} not found`);
};

