import * as authService from './auth.service.js';
import { sendSuccess } from '../../common/utils/response.js';

/**
 * Login user
 */
export const login = async (req, res, next) => {
  try {
    const loginData = req.body;
    const result = await authService.login(loginData);
    return sendSuccess(res, 'Login successful', result);
  } catch (error) {
    next(error);
  }
};

