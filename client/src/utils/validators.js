import { z } from 'zod';

/**
 * Common validation schemas
 */

export const loginSchema = z.object({
  username: z.string().min(1, 'Username or email is required'),
  password: z.string().min(1, 'Password is required'),
});

