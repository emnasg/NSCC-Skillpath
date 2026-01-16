import * as handshakeService from './handshakes.service.js';
import { sendSuccess, sendCreated } from '../../common/utils/response.js';

/**
 * Generate AI icebreaker message
 */
export const generateMessage = async (req, res, next) => {
  try {
    const senderId = req.user.id;
    const { receiverId } = req.body;
    const result = await handshakeService.generateIcebreakerMessage(senderId, receiverId);
    return sendSuccess(res, 'Message generated successfully', result);
  } catch (error) {
    next(error);
  }
};

/**
 * Create a handshake request
 */
export const createHandshake = async (req, res, next) => {
  try {
    const senderId = req.user.id;
    const handshakeData = req.body;
    const handshake = await handshakeService.createHandshake(senderId, handshakeData);
    return sendCreated(res, 'Handshake request sent successfully', handshake);
  } catch (error) {
    next(error);
  }
};

/**
 * Get user handshakes
 */
export const getUserHandshakes = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const filters = req.query;
    const handshakes = await handshakeService.getUserHandshakes(userId, filters);
    return sendSuccess(res, 'Handshakes retrieved successfully', handshakes);
  } catch (error) {
    next(error);
  }
};

/**
 * Get handshake details by ID
 */
export const getHandshakeById = async (req, res, next) => {
  try {
    const { handshakeId } = req.params;
    const userId = req.user.id;
    const handshake = await handshakeService.getHandshakeById(handshakeId, userId);
    return sendSuccess(res, 'Handshake retrieved successfully', handshake);
  } catch (error) {
    next(error);
  }
};

/**
 * Accept a handshake request
 */
export const acceptHandshake = async (req, res, next) => {
  try {
    const { handshakeId } = req.params;
    const userId = req.user.id;
    const handshake = await handshakeService.acceptHandshake(handshakeId, userId);
    return sendSuccess(res, 'Handshake accepted successfully', handshake);
  } catch (error) {
    next(error);
  }
};

/**
 * Decline a handshake request
 */
export const declineHandshake = async (req, res, next) => {
  try {
    const { handshakeId } = req.params;
    const userId = req.user.id;
    const handshake = await handshakeService.declineHandshake(handshakeId, userId);
    return sendSuccess(res, 'Handshake declined successfully', handshake);
  } catch (error) {
    next(error);
  }
};

/**
 * Cancel a handshake request
 */
export const cancelHandshake = async (req, res, next) => {
  try {
    const { handshakeId } = req.params;
    const userId = req.user.id;
    const handshake = await handshakeService.cancelHandshake(handshakeId, userId);
    return sendSuccess(res, 'Handshake cancelled successfully', handshake);
  } catch (error) {
    next(error);
  }
};

/**
 * Mark session as done (Helper/Receiver)
 */
export const markSessionDone = async (req, res, next) => {
  try {
    const { handshakeId } = req.params;
    const userId = req.user.id;
    const handshake = await handshakeService.markSessionDone(handshakeId, userId);
    return sendSuccess(res, 'Session marked as done successfully', handshake);
  } catch (error) {
    next(error);
  }
};

/**
 * Confirm session happened (Learner/Sender)
 */
export const confirmSession = async (req, res, next) => {
  try {
    const { handshakeId } = req.params;
    const userId = req.user.id;
    const result = await handshakeService.confirmSession(handshakeId, userId);
    return sendSuccess(res, 'Session confirmed successfully', result);
  } catch (error) {
    next(error);
  }
};

