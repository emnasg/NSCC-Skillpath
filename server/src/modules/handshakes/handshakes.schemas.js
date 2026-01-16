import { z } from 'zod';

/**
 * Generate AI icebreaker message schema
 */
export const generateMessageSchema = z.object({
  body: z.object({
    receiverId: z.string().min(1, 'Receiver ID is required'),
  }),
});

/**
 * Create handshake schema
 */
export const createHandshakeSchema = z.object({
  body: z.object({
    receiverId: z.string().min(1, 'Receiver ID is required'),
    message: z.string().min(1, 'Message is required').max(1000, 'Message must not exceed 1000 characters'),
  }),
});

/**
 * Get handshake by ID schema
 */
export const getHandshakeByIdSchema = z.object({
  params: z.object({
    handshakeId: z.string().min(1, 'Handshake ID is required'),
  }),
});

/**
 * Accept handshake schema
 */
export const acceptHandshakeSchema = z.object({
  params: z.object({
    handshakeId: z.string().min(1, 'Handshake ID is required'),
  }),
});

/**
 * Decline handshake schema
 */
export const declineHandshakeSchema = z.object({
  params: z.object({
    handshakeId: z.string().min(1, 'Handshake ID is required'),
  }),
});

/**
 * Cancel handshake schema
 */
export const cancelHandshakeSchema = z.object({
  params: z.object({
    handshakeId: z.string().min(1, 'Handshake ID is required'),
  }),
});

/**
 * Mark session done schema
 */
export const markSessionDoneSchema = z.object({
  params: z.object({
    handshakeId: z.string().min(1, 'Handshake ID is required'),
  }),
});

/**
 * Confirm session schema
 */
export const confirmSessionSchema = z.object({
  params: z.object({
    handshakeId: z.string().min(1, 'Handshake ID is required'),
  }),
});

