import prisma from '../../db/prismaClient.js';
import { hashPassword } from '../../common/utils/password.js';
import { NotFoundError, ConflictError, BadRequestError } from '../../common/errors/ApiError.js';
import { logger } from '../../config/logger.js';

/**
 * Create a new user
 */
export const createUser = async (userData) => {
  const { email, username, password, firstName, lastName, bio } = userData;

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
      bio,
    },
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      bio: true,
      isActive: true,
      isOnboarded: true,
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
      bio: true,
      isActive: true,
      isOnboarded: true,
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
        bio: true,
        isActive: true,
        isOnboarded: true,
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

  const { isOnboarded, ...dataToUpdate } = updateData;

  // Check username uniqueness if username is being updated
  if (dataToUpdate.username && dataToUpdate.username !== existingUser.username) {
    const usernameExists = await prisma.user.findFirst({
      where: {
        username: dataToUpdate.username,
        id: { not: userId },
        deletedAt: null,
      },
    });

    if (usernameExists) {
      throw new ConflictError('Username already taken');
    }
  }

  // Update user
  const user = await prisma.user.update({
    where: { id: userId },
    data: dataToUpdate,
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      bio: true,
      isActive: true,
      isOnboarded: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  // Recalculate onboarding status after update
  await recalculateOnboardingStatus(userId);

  // Fetch updated user with recalculated isOnboarded
  const updatedUser = await prisma.user.findFirst({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      bio: true,
      isActive: true,
      isOnboarded: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  logger.info({ userId: updatedUser.id }, 'User updated successfully');
  return updatedUser;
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

  // Recalculate onboarding status after saving skills
  await recalculateOnboardingStatus(userId);

  logger.info({ userId, strengthsCount: strengths.length, learningNeedsCount: learningNeeds.length }, 'User skills saved successfully');
  return result;
};

/**
 * Get recommendations for a user
 * Returns users who can teach skills the current user needs, with skill swap detection
 */
export const getRecommendations = async (userId) => {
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

  // Get current user's learning needs (skillIds)
  const userLearningNeeds = await prisma.userSkill.findMany({
    where: {
      userId,
      type: 'LEARNING_NEED',
      deletedAt: null,
    },
    select: {
      skillId: true,
    },
  });

  // If user has no learning needs, return empty array
  if (userLearningNeeds.length === 0) {
    return [];
  }

  const learningNeedSkillIds = userLearningNeeds.map((us) => us.skillId);

  // Get current user's strengths for skill swap detection
  const userStrengths = await prisma.userSkill.findMany({
    where: {
      userId,
      type: 'STRENGTH',
      deletedAt: null,
    },
    select: {
      skillId: true,
    },
  });

  const strengthSkillIds = userStrengths.map((us) => us.skillId);

  // Find users who have STRENGTH in any of the current user's learning needs
  // Exclude the current user
  const recommendedUserSkills = await prisma.userSkill.findMany({
    where: {
      skillId: { in: learningNeedSkillIds },
      type: 'STRENGTH',
      userId: { not: userId },
      deletedAt: null,
      user: {
        deletedAt: null,
        isActive: true,
      },
    },
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          username: true,
          bio: true,
          createdAt: true,
        },
      },
      skill: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  // Group by user to get unique recommended users
  // Map: userId -> { user, matchingSkills }
  const userMap = new Map();

  for (const userSkill of recommendedUserSkills) {
    const recUserId = userSkill.user.id;
    if (!userMap.has(recUserId)) {
      userMap.set(recUserId, {
        user: userSkill.user,
        matchingSkills: [],
      });
    }
    userMap.get(recUserId).matchingSkills.push({
      id: userSkill.skill.id,
      name: userSkill.skill.name,
    });
  }

  // For each recommended user, get ALL their strengths and mark matching ones
  const recommendations = [];

  for (const [recUserId, userData] of userMap.entries()) {
    // Get ALL skills the recommended user can teach (all their strengths)
    const allUserStrengths = await prisma.userSkill.findMany({
      where: {
        userId: recUserId,
        type: 'STRENGTH',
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

    // Map all skills and mark which ones match the current user's learning needs
    const allSkills = allUserStrengths.map((userSkill) => ({
      id: userSkill.skill.id,
      name: userSkill.skill.name,
      isMatched: learningNeedSkillIds.includes(userSkill.skill.id), // This skill matches current user's learning need
    }));

    const primarySkillOffered = allSkills.find((skill) => skill.isMatched) || allSkills[0];

    // Get ALL learning needs of the recommended user
    const allUserLearningNeeds = await prisma.userSkill.findMany({
      where: {
        userId: recUserId,
        type: 'LEARNING_NEED',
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

    // Map all learning needs and mark which ones match the current user's strengths (for skill swap highlighting)
    const allLearningNeeds = allUserLearningNeeds.map((userSkill) => ({
      id: userSkill.skill.id,
      name: userSkill.skill.name,
      isMatched: strengthSkillIds.includes(userSkill.skill.id), // This learning need matches current user's strength (skill swap)
    }));

    // Check if this is a skill swap
    // Find if the recommended user has LEARNING_NEED in any of current user's strengths
    const skillSwapMatch = await prisma.userSkill.findFirst({
      where: {
        userId: recUserId,
        skillId: { in: strengthSkillIds },
        type: 'LEARNING_NEED',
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

    const isSkillSwap = !!skillSwapMatch;

    const recommendation = {
      userId: recUserId,
      name: userData.user.firstName && userData.user.lastName
        ? `${userData.user.firstName} ${userData.user.lastName}`
        : userData.user.username,
      bio: userData.user.bio || '',
      skillOffered: {
        id: primarySkillOffered.id,
        name: primarySkillOffered.name,
      },
      allSkills: allSkills,
      allLearningNeeds: allLearningNeeds,
      isSkillSwap,
      createdAt: userData.user.createdAt,
    };

    // Add skill swap details if it's a skill swap
    if (isSkillSwap) {
      recommendation.skillSwapDetails = {
        skillIcanTeach: {
          id: skillSwapMatch.skill.id,
          name: skillSwapMatch.skill.name,
        },
      };
    }

    recommendations.push(recommendation);
  }

  // Sort: skill swaps first, then by most recent (createdAt desc)
  recommendations.sort((a, b) => {
    // First, sort by skill swap (true comes first)
    if (a.isSkillSwap !== b.isSkillSwap) {
      return b.isSkillSwap ? 1 : -1;
    }
    // Then by most recent (newer createdAt first)
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Remove createdAt from final response (not in API spec)
  const finalRecommendations = recommendations.map(({ createdAt, ...rec }) => rec);

  logger.info({ userId, recommendationsCount: finalRecommendations.length }, 'Recommendations retrieved successfully');
  return finalRecommendations;
};

/**
 * Recalculate and update onboarding status for a user
 * User is considered onboarded if:
 * - username exists
 * - bio exists and is not empty
 * - user has at least one skill (STRENGTH or LEARNING_NEED)
 */
export const recalculateOnboardingStatus = async (userId) => {
  // Fetch user with username, bio, and skills count
  const user = await prisma.user.findFirst({
    where: { id: userId, deletedAt: null },
    select: {
      username: true,
      bio: true,
      _count: {
        select: {
          userSkills: {
            where: { deletedAt: null },
          },
        },
      },
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Check all conditions
  const hasUsername = !!user.username;
  const hasBio = !!user.bio && user.bio.trim().length > 0;
  const hasSkills = user._count.userSkills > 0;

  const isOnboarded = hasUsername && hasBio && hasSkills;

  // Update the isOnboarded field
  await prisma.user.update({
    where: { id: userId },
    data: { isOnboarded },
  });

  logger.info({ userId, isOnboarded }, 'Onboarding status recalculated');
  return isOnboarded;
};

/**
 * Get user profile including XP and handshakesCompleted
 */
export const getUserProfile = async (userId) => {
  // Check if user exists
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
      xp: true,
      handshakesCompleted: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Get user skills (strengths and learning needs)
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
    }));

  const learningNeeds = userSkills
    .filter((us) => us.type === 'LEARNING_NEED')
    .map((us) => ({
      id: us.id,
      skillId: us.skillId,
      skillName: us.skill.name,
    }));

  return {
    id: user.id,
    email: user.email,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    xp: user.xp,
    handshakesCompleted: user.handshakesCompleted,
    strengths,
    learningNeeds,
    createdAt: user.createdAt,
  };
};

