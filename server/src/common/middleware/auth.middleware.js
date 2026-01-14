import { UnauthorizedError, ForbiddenError } from '../errors/ApiError.js';
import { verifyAccessToken } from '../utils/jwt.js';
import prisma from '../../db/prismaClient.js';

/**
 * Authentication middleware
 * Verifies JWT token and attaches user to request
 */
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided');
    }

    const token = authHeader.substring(7);
    const decoded = verifyAccessToken(token);

    // Fetch user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        isActive: true,
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedError('User not found or inactive');
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Authorization middleware factory
 * Ensures the authenticated user matches the resource owner
 */
export const authorize = (paramName, customMessage = null) => {
  return (req, res, next) => {
    try {
      // Ensure user is authenticated
      if (!req.user || !req.user.id) {
        throw new UnauthorizedError('User not authenticated');
      }

      const paramNames = Array.isArray(paramName) ? paramName : [paramName];
      const authenticatedUserId = req.user.id;

      // Check if user matches any of the specified parameters
      const isAuthorized = paramNames.some((name) => {
        const paramValue = req.params[name];
        return paramValue && paramValue === authenticatedUserId;
      });

      if (!isAuthorized) {
        const message = customMessage || `You can only access your own resources`;
        throw new ForbiddenError(message);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

