import express from 'express';
import * as userController from './users.controller.js';
import * as userSchemas from './users.schemas.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import { authenticate, authorize } from '../../common/middleware/auth.middleware.js';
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
 * @access  Private
 */
router.get(
  '/',
  authenticate,
  validate(userSchemas.getUsersSchema),
  userController.getUsers
);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get(
  '/:id',
  authenticate,
  validate(userSchemas.getUserByIdSchema),
  userController.getUserById
);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user by ID
 * @access  Private
 */
router.put(
  '/:id',
  authenticate,
  authorize('id', 'You can only update your own profile'),
  validate(userSchemas.updateUserSchema),
  userController.updateUser
);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user by ID
 * @access  Private
 */
router.delete(
  '/:id',
  authenticate,
  authorize('id', 'You can only delete your own account'),
  validate(userSchemas.deleteUserSchema),
  userController.deleteUser
);

/**
 * @route   GET /api/users/:userId/skills
 * @desc    Get user's strengths and learning needs
 * @access  Private
 */
router.get(
  '/:userId/skills',
  authenticate,
  validate(userSchemas.getUserSkillsSchema),
  userController.getUserSkills
);

/**
 * @route   POST /api/users/:userId/skills
 * @desc    Save user's top 3 strengths and top 3 learning needs
 * @access  Private
 */
router.post(
  '/:userId/skills',
  authenticate,
  authorize('userId', 'You can only save skills for your own profile'),
  validate(userSchemas.saveUserSkillsSchema),
  userController.saveUserSkills
);

/**
 * @route   GET /api/users/:userId/recommendations
 * @desc    Get list of users who can teach skills the current user needs
 * @access  Private
 */
router.get(
  '/:userId/recommendations',
  authenticate,
  authorize('userId', 'You can only get recommendations for your own profile'),
  validate(userSchemas.getRecommendationsSchema),
  userController.getRecommendations
);

/**
 * @route   GET /api/users/:userId/handshakes
 * @desc    Get all handshake requests involving the logged-in user (both sent and received)
 * @access  Private
 */
router.get(
  '/:userId/handshakes',
  authenticate,
  authorize('userId', 'You can only view your own handshakes'),
  validate(userSchemas.getUserHandshakesSchema),
  userController.getUserHandshakes
);

/**
 * @route   GET /api/users/:userId/profile
 * @desc    Get user profile including XP and handshakesCompleted
 * @access  Private
 */
router.get(
  '/:userId/profile',
  authenticate,
  validate(userSchemas.getUserProfileSchema),
  userController.getUserProfile
);

export default router;

