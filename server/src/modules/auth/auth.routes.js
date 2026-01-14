import express from 'express';
import * as authController from './auth.controller.js';
import * as authSchemas from './auth.schemas.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import { apiLimiter } from '../../common/middleware/rateLimit.middleware.js';

const router = express.Router();

/**
 * @route   POST /api/auth/login
 * @desc    Login user with userId or username
 * @access  Public
 */
router.post(
  '/login',
  apiLimiter,
  validate(authSchemas.loginSchema),
  authController.login
);

export default router;

