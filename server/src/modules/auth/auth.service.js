import prisma from '../../db/prismaClient.js';
import { generateAccessToken } from '../../common/utils/jwt.js';
import { NotFoundError, UnauthorizedError } from '../../common/errors/ApiError.js';
import { comparePassword } from '../../common/utils/password.js';
import { logger } from '../../config/logger.js';

/**
 * Login user by username (email or username) and password
 */
export const login = async (loginData) => {
  const { username, password } = loginData;

  // Find user by email or username
  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email: username },
        { username: username },
      ],
      deletedAt: null,
      isActive: true,
    },
    select: {
      id: true,
      email: true,
      username: true,
      firstName: true,
      lastName: true,
      bio: true,
      xp: true,
      handshakesCompleted: true,
      isOnboarded: true,
      password: true, 
    },
  });

  if (!user) {
    throw new UnauthorizedError('Invalid username/email or password');
  }

  // Verify password
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid username/email or password');
  }

  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;

  // Generate JWT token
  const token = generateAccessToken({ userId: user.id });

  logger.info({ userId: user.id }, 'User logged in successfully');

  return {
    user: userWithoutPassword,
    token,
  };
};

