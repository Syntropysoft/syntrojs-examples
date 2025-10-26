/**
 * User Schemas
 * 
 * Zod validation schemas for user-related operations
 */

import { z } from 'zod';

export const userSchemas = {
  // Path parameters
  params: z.object({
    id: z.string().regex(/^\d+$/).transform(Number),
  }),

  // Request body schemas
  create: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
  }),

  update: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').optional(),
    email: z.string().email('Invalid email address').optional(),
  }),
};
