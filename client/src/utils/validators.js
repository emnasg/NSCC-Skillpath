import { z } from 'zod';

/**
 * Common validation schemas
 */

export const loginSchema = z.object({
  username: z.string().min(1, 'Username or email is required'),
  password: z.string().min(1, 'Password is required'),
});

export const bioSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must not exceed 30 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  bio: z
    .string()
    .min(1, 'Bio is required')
    .max(500, 'Bio must not exceed 500 characters'),
});

export const skillsSchema = z.object({
  strengths: z
    .array(z.string())
    .max(3, 'Maximum 3 strengths allowed')
    .refine((arr) => arr.length === 3, {
      message: 'Please select exactly 3 teach skills',
    }),
  learningNeeds: z
    .array(z.string())
    .max(3, 'Maximum 3 learning needs allowed')
    .refine((arr) => arr.length === 3, {
      message: 'Please select exactly 3 learn skills',
    }),
});

