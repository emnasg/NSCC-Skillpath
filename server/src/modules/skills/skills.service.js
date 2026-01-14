import prisma from '../../db/prismaClient.js';
import { logger } from '../../config/logger.js';

/**
 * Get all available skills
 */
export const getSkills = async () => {
  const skills = await prisma.skill.findMany({
    where: {
      deletedAt: null,
    },
    select: {
      id: true,
      name: true,
      description: true,
    },
    orderBy: {
      name: 'asc',
    },
  });

  logger.info({ count: skills.length }, 'Skills retrieved successfully');
  return skills;
};

