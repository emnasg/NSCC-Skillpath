import express from 'express';
import * as skillsController from './skills.controller.js';
import * as skillsSchemas from './skills.schemas.js';
import { validate } from '../../common/middleware/validate.middleware.js';

const router = express.Router();

/**
 * @route   GET /api/skills
 * @desc    Get all available skills
 * @access  Public
 */
router.get(
  '/',
  validate(skillsSchemas.getSkillsSchema),
  skillsController.getSkills
);

export default router;

