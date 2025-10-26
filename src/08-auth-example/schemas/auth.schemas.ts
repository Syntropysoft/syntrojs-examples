/**
 * Authentication Schemas
 * 
 * Zod validation schemas for auth operations
 */

import { z } from 'zod';

export const authSchemas = {
  // Register schema
  register: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
  }),

  // Login schema
  login: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
  }),

  // Request password reset schema
  forgotPassword: z.object({
    email: z.string().email('Invalid email address'),
  }),

  // Reset password schema
  resetPassword: z.object({
    token: z.string().min(1, 'Token is required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
  }),

  // Change password schema
  changePassword: z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  }),

  // Update profile schema
  updateProfile: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
  }),
};
