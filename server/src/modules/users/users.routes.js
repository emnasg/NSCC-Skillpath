import express from 'express';
import * as userController from './users.controller.js';
import * as userSchemas from './users.schemas.js';
import { validate } from '../../common/middleware/validate.middleware.js';
// import { authenticate } from '../../common/middleware/auth.middleware.js';
import { apiLimiter } from '../../common/middleware/rateLimit.middleware.js';

const router = express.Router();

/**
 * @route   POST /api/users
 * @desc    Create a new user
 * @access  Public
 */
router.post(
  '/',
  apiLimiter,
  validate(userSchemas.createUserSchema),
  userController.createUser
);

/**
 * @route   GET /api/users
 * @desc    Get all users with pagination
 * @access  Public (authentication temporarily disabled)
 */
router.get(
  '/',
  // authenticate, 
  validate(userSchemas.getUsersSchema),
  userController.getUsers
);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Public (authentication temporarily disabled)
 */
router.get(
  '/:id',
  // authenticate, 
  validate(userSchemas.getUserByIdSchema),
  userController.getUserById
);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user by ID
 * @access  Public (authentication temporarily disabled)
 */
router.put(
  '/:id',
  // authenticate, 
  validate(userSchemas.updateUserSchema),
  userController.updateUser
);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user by ID
 * @access  Public (authentication temporarily disabled)
 */
router.delete(
  '/:id',
  // authenticate, 
  validate(userSchemas.deleteUserSchema),
  userController.deleteUser
);

export default router;

