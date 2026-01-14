import * as skillsService from './skills.service.js';
import { sendSuccess } from '../../common/utils/response.js';

/**
 * Get all available skills
 */
export const getSkills = async (req, res, next) => {
  try {
    const skills = await skillsService.getSkills();
    return sendSuccess(res, 'Skills retrieved successfully', skills);
  } catch (error) {
    next(error);
  }
};

