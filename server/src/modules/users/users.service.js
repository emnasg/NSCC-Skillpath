import prisma from '../../db/prismaClient.js';
import { hashPassword } from '../../common/utils/password.js';
import { NotFoundError, ConflictError, BadRequestError } from '../../common/errors/ApiError.js';
import { logger } from '../../config/logger.js';

/**
 * Create a new user
 */
export const createUser = async (userData) => {
  const { email, username, password, firstName, lastName } = userData;

  // Check if user already exists
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
      deletedAt: null,
    },
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw new ConflictError('User with this email already exists');
    }
    if (existingUser.username === username) {
      throw new ConflictError('User with this username already exists');
    }
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      username,
      password: hashedPassword,
      firstName: firstName || null,
      lastName: lastName || null,
    },
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  logger.info({ userId: user.id }, 'User created successfully');
  return user;
};

/**
 * Get user by ID
 */
export const getUserById = async (userId) => {
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
    },
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  return user;
};

/**
 * Get all users with pagination and filters
 */
export const getUsers = async (query) => {
  const { page = 1, limit = 10, search, isActive } = query;

  const skip = (page - 1) * limit;
  const take = parseInt(limit, 10);

  // Build where clause
  const where = {
    deletedAt: null,
  };

  if (search) {
    // MySQL case-insensitive search using contains (MySQL is case-insensitive by default for most collations)
    where.OR = [
      { email: { contains: search } },
      { username: { contains: search } },
      { firstName: { contains: search } },
      { lastName: { contains: search } },
    ];
  }

  if (isActive !== undefined) {
    where.isActive = isActive;
  }

  // Get users and total count
  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take,
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    users,
    pagination: {
      page,
      limit: take,
      total,
      totalPages: Math.ceil(total / take),
    },
  };
};

/**
 * Update user by ID
 */
export const updateUser = async (userId, updateData) => {
  // Check if user exists
  const existingUser = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
    },
  });

  if (!existingUser) {
    throw new NotFoundError('User not found');
  }

  // Update user
  const user = await prisma.user.update({
    where: { id: userId },
    data: updateData,
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  logger.info({ userId: user.id }, 'User updated successfully');
  return user;
};

/**
 * Delete user by ID
 */
export const deleteUser = async (userId) => {
  // Check if user exists
  const existingUser = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
    },
  });

  if (!existingUser) {
    throw new NotFoundError('User not found');
  }

  // Delete user
  await prisma.user.update({
    where: { id: userId },
    data: {
      deletedAt: new Date(),
    },
  });

  logger.info({ userId }, 'User deleted successfully');
  return { message: 'User deleted successfully' };
};

/**
 * Get user skills (strengths and learning needs)
 */
export const getUserSkills = async (userId) => {
  // Check if user exists
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Get user skills with skill details
  const userSkills = await prisma.userSkill.findMany({
    where: {
      userId,
      deletedAt: null,
    },
    include: {
      skill: {
        select: {
          id: true,
          name: true,
          description: true,
        },
      },
    },
    orderBy: {
      createdAt: 'asc',
    },
  });

  // Separate strengths and learning needs
  const strengths = userSkills
    .filter((us) => us.type === 'STRENGTH')
    .map((us) => ({
      id: us.id,
      skillId: us.skillId,
      skillName: us.skill.name,
      skillDescription: us.skill.description,
      type: us.type,
      createdAt: us.createdAt,
    }));

  const learningNeeds = userSkills
    .filter((us) => us.type === 'LEARNING_NEED')
    .map((us) => ({
      id: us.id,
      skillId: us.skillId,
      skillName: us.skill.name,
      skillDescription: us.skill.description,
      type: us.type,
      createdAt: us.createdAt,
    }));

  return {
    strengths,
    learningNeeds,
  };
};

/**
 * Save user skills (strengths and learning needs)
 */
export const saveUserSkills = async (userId, skillsData) => {
  const { strengths = [], learningNeeds = [] } = skillsData;

  // Validate max 3 per category
  if (strengths.length > 3) {
    throw new BadRequestError('Maximum 3 strengths allowed');
  }
  if (learningNeeds.length > 3) {
    throw new BadRequestError('Maximum 3 learning needs allowed');
  }

  // Check if user exists
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Verify all skill IDs exist
  const allSkillIds = [...strengths, ...learningNeeds];
  if (allSkillIds.length > 0) {
    const skills = await prisma.skill.findMany({
      where: {
        id: { in: allSkillIds },
        deletedAt: null,
      },
      select: { id: true },
    });

    const foundSkillIds = skills.map((s) => s.id);
    const invalidSkillIds = allSkillIds.filter((id) => !foundSkillIds.includes(id));

    if (invalidSkillIds.length > 0) {
      throw new BadRequestError(`Invalid skill IDs: ${invalidSkillIds.join(', ')}`);
    }
  }

  // Use transaction to ensure atomicity
  const result = await prisma.$transaction(async (tx) => {
    // Hard delete existing user skills
    await tx.userSkill.deleteMany({
      where: {
        userId,
      },
    });

    // Create new user skills
    const userSkillsToCreate = [
      ...strengths.map((skillId) => ({
        userId,
        skillId,
        type: 'STRENGTH',
      })),
      ...learningNeeds.map((skillId) => ({
        userId,
        skillId,
        type: 'LEARNING_NEED',
      })),
    ].flat();

    if (userSkillsToCreate.length > 0) {
      await tx.userSkill.createMany({
        data: userSkillsToCreate,
        skipDuplicates: true,
      });
    }

    // Fetch created user skills with skill details
    const createdUserSkills = await tx.userSkill.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      include: {
        skill: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // Separate strengths and learning needs
    const strengthsResult = createdUserSkills
      .filter((us) => us.type === 'STRENGTH')
      .map((us) => ({
        id: us.id,
        skillId: us.skillId,
        skillName: us.skill.name,
        type: us.type,
      }));

    const learningNeedsResult = createdUserSkills
      .filter((us) => us.type === 'LEARNING_NEED')
      .map((us) => ({
        id: us.id,
        skillId: us.skillId,
        skillName: us.skill.name,
        type: us.type,
      }));

    return {
      strengths: strengthsResult,
      learningNeeds: learningNeedsResult,
    };
  });

  logger.info({ userId, strengthsCount: strengths.length, learningNeedsCount: learningNeeds.length }, 'User skills saved successfully');
  return result;
};

