import { StatusCodes } from 'http-status-codes';

/**
 * Standard API response structure
 */
export const sendResponse = (res, statusCode, message, data = null, meta = null) => {
  const response = {
    success: statusCode >= 200 && statusCode < 300,
    message,
  };

  if (data !== null) {
    response.data = data;
  }

  if (meta !== null) {
    response.meta = meta;
  }

  return res.status(statusCode).json(response);
};

/**
 * Success response helpers
 */
export const sendSuccess = (res, message, data = null, meta = null, statusCode = StatusCodes.OK) => {
  return sendResponse(res, statusCode, message, data, meta);
};

export const sendCreated = (res, message, data = null, meta = null) => {
  return sendResponse(res, StatusCodes.CREATED, message, data, meta);
};

/**
 * Error response helper
 */
export const sendError = (res, statusCode, message, errors = null) => {
  const response = {
    success: false,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

