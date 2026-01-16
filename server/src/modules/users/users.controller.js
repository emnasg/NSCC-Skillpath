import * as userService from './users.service.js';
import { sendSuccess, sendCreated } from '../../common/utils/response.js';

/**
 * Create a new user
 */
export const createUser = async (req, res, next) => {
  try {
    const userData = req.body;
    const user = await userService.createUser(userData);
    return sendCreated(res, 'User created successfully', user);
  } catch (error) {
    next(error);
  }
};

/**
 * Get user by ID
 */
export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    return sendSuccess(res, 'User retrieved successfully', user);
  } catch (error) {
    next(error);
  }
};

/**
 * Get all users
 */
export const getUsers = async (req, res, next) => {
  try {
    const query = req.query;
    const result = await userService.getUsers(query);
    return sendSuccess(
      res,
      'Users retrieved successfully',
      result.users,
      { pagination: result.pagination }
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Update user by ID
 */
export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const user = await userService.updateUser(id, updateData);
    return sendSuccess(res, 'User updated successfully', user);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete user by ID
 */
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUser(id);
    return sendSuccess(res, result.message);
  } catch (error) {
    next(error);
  }
};

/**
 * Get user skills
 */
export const getUserSkills = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const result = await userService.getUserSkills(userId);
    return sendSuccess(res, 'User skills retrieved successfully', result);
  } catch (error) {
    next(error);
  }
};

/**
 * Save user skills
 */
export const saveUserSkills = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const skillsData = req.body;
    const result = await userService.saveUserSkills(userId, skillsData);
    return sendSuccess(res, 'User skills saved successfully', result);
  } catch (error) {
    next(error);
  }
};

/**
 * Get recommendations for a user
 */
export const getRecommendations = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const recommendations = await userService.getRecommendations(userId);
    return sendSuccess(res, 'Recommendations retrieved successfully', recommendations);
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
    const { getUserHandshakes } = await import('../handshakes/handshakes.service.js');
    const handshakes = await getUserHandshakes(userId, filters);
    return sendSuccess(res, 'Handshakes retrieved successfully', handshakes);
  } catch (error) {
    next(error);
  }
};

/**
 * Get user profile
 */
export const getUserProfile = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const profile = await userService.getUserProfile(userId);
    return sendSuccess(res, 'User profile retrieved successfully', profile);
  } catch (error) {
    next(error);
  }
};

