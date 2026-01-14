import { z } from 'zod';

/**
 * Login schema
 * Username can be either email or username
 */
export const loginSchema = z.object({
  body: z.object({
    username: z.string().min(1, 'Username or email is required'),
    password: z.string().min(1, 'Password is required'),
  }),
});

