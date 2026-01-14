import { z } from 'zod';

/**
 * Get skills schema
 */
export const getSkillsSchema = z.object({
  query: z.object({}).passthrough().optional(),
});

