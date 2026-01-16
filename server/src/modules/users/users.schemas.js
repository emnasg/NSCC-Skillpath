import { z } from 'zod';

/**
 * User creation schema
 */
export const createUserSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format'),
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters')
      .max(30, 'Username must not exceed 30 characters')
      .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
    firstName: z.string().min(1, 'First name is required').max(50, 'First name too long').optional(),
    lastName: z.string().max(50, 'Last name too long').optional(),
    bio: z.string().min(1, 'Bio is required').max(500, 'Bio must not exceed 500 characters'),
  }),
});

/**
 * User update schema
 */
export const updateUserSchema = z.object({
  body: z.object({
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters')
      .max(30, 'Username must not exceed 30 characters')
      .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores')
      .optional(),
    firstName: z.string().min(1).max(50).optional(),
    lastName: z.string().max(50).optional(),
    bio: z.string().min(1, 'Bio cannot be empty').max(500, 'Bio must not exceed 500 characters').optional(),
    isActive: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string().min(1, 'User ID is required'),
  }),
});

/**
 * Get user by ID schema
 */
export const getUserByIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'User ID is required'),
  }),
});

/**
 * Get all users query schema
 */
export const getUsersSchema = z.object({
  query: z.object({
    page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
    limit: z.string().regex(/^\d+$/).transform(Number).optional().default('10'),
    search: z.string().optional(),
    isActive: z.string().transform((val) => val === 'true').optional(),
  }),
});

/**
 * Delete user schema
 */
export const deleteUserSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'User ID is required'),
  }),
});

/**
 * Get user skills schema
 */
export const getUserSkillsSchema = z.object({
  params: z.object({
    userId: z.string().min(1, 'User ID is required'),
  }),
});

/**
 * Save user skills schema
 */
export const saveUserSkillsSchema = z.object({
  params: z.object({
    userId: z.string().min(1, 'User ID is required'),
  }),
  body: z.object({
    strengths: z
      .array(z.string().min(1, 'Skill ID is required'))
      .max(3, 'Maximum 3 strengths allowed')
      .optional()
      .default([]),
    learningNeeds: z
      .array(z.string().min(1, 'Skill ID is required'))
      .max(3, 'Maximum 3 learning needs allowed')
      .optional()
      .default([]),
  }).refine(
    (data) => data.strengths.length > 0 || data.learningNeeds.length > 0,
    {
      message: 'At least one strength or learning need must be provided',
    }
  ),
});

/**
 * Get recommendations schema
 */
export const getRecommendationsSchema = z.object({
  params: z.object({
    userId: z.string().min(1, 'User ID is required'),
  }),
});

/**
 * Get user handshakes schema
 */
export const getUserHandshakesSchema = z.object({
  params: z.object({
    userId: z.string().min(1, 'User ID is required'),
  }),
  query: z.object({
    status: z.enum(['PENDING', 'ACCEPTED', 'AWAITING_LEARNER_CONFIRMATION', 'COMPLETED', 'DECLINED', 'CANCELLED']).optional(),
    direction: z.enum(['sent', 'received']).optional(),
  }),
});

/**
 * Get user profile schema
 */
export const getUserProfileSchema = z.object({
  params: z.object({
    userId: z.string().min(1, 'User ID is required'),
  }),
});

