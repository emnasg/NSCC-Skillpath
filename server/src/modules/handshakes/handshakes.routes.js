import express from 'express';
import * as handshakeController from './handshakes.controller.js';
import * as handshakeSchemas from './handshakes.schemas.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import { authenticate } from '../../common/middleware/auth.middleware.js';
import { apiLimiter } from '../../common/middleware/rateLimit.middleware.js';

const router = express.Router();

/**
 * @route   POST /api/handshakes/generate-message
 * @desc    Generate AI icebreaker message
 * @access  Private
 */
router.post(
  '/generate-message',
  apiLimiter,
  authenticate,
  validate(handshakeSchemas.generateMessageSchema),
  handshakeController.generateMessage
);

/**
 * @route   POST /api/handshakes
 * @desc    Create a handshake request
 * @access  Private
 */
router.post(
  '/',
  apiLimiter,
  authenticate,
  validate(handshakeSchemas.createHandshakeSchema),
  handshakeController.createHandshake
);

/**
 * @route   GET /api/users/:userId/handshakes
 * @desc    Get user handshakes (both sent and received)
 * @access  Private
 */
// Note: This route will be registered in users.routes.js to maintain RESTful structure

/**
 * @route   GET /api/handshakes/:handshakeId
 * @desc    Get handshake details by ID
 * @access  Private
 */
router.get(
  '/:handshakeId',
  authenticate,
  validate(handshakeSchemas.getHandshakeByIdSchema),
  handshakeController.getHandshakeById
);

/**
 * @route   PATCH /api/handshakes/:handshakeId/accept
 * @desc    Accept a handshake request
 * @access  Private
 */
router.patch(
  '/:handshakeId/accept',
  authenticate,
  validate(handshakeSchemas.acceptHandshakeSchema),
  handshakeController.acceptHandshake
);

/**
 * @route   PATCH /api/handshakes/:handshakeId/decline
 * @desc    Decline a handshake request
 * @access  Private
 */
router.patch(
  '/:handshakeId/decline',
  authenticate,
  validate(handshakeSchemas.declineHandshakeSchema),
  handshakeController.declineHandshake
);

/**
 * @route   PATCH /api/handshakes/:handshakeId/cancel
 * @desc    Cancel a handshake request
 * @access  Private
 */
router.patch(
  '/:handshakeId/cancel',
  authenticate,
  validate(handshakeSchemas.cancelHandshakeSchema),
  handshakeController.cancelHandshake
);

/**
 * @route   PATCH /api/handshakes/:handshakeId/mark-done
 * @desc    Helper marks session as done
 * @access  Private
 */
router.patch(
  '/:handshakeId/mark-done',
  authenticate,
  validate(handshakeSchemas.markSessionDoneSchema),
  handshakeController.markSessionDone
);

/**
 * @route   PATCH /api/handshakes/:handshakeId/confirm
 * @desc    Learner confirms session happened and awards XP
 * @access  Private
 */
router.patch(
  '/:handshakeId/confirm',
  authenticate,
  validate(handshakeSchemas.confirmSessionSchema),
  handshakeController.confirmSession
);

export default router;

