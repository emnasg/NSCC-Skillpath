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

