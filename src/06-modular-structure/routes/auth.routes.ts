/**
 * Authentication Routes
 * 
 * Demonstrates auth endpoints organized in a separate file
 */

import { z } from 'zod';
import type { SyntroJS } from 'syntrojs';

/**
 * Register authentication routes
 */
export function registerAuthRoutes(app: SyntroJS) {
  // POST /auth/login - User login
  app.post('/auth/login', {
    tags: ['Auth'],
    summary: 'User login',
    description: 'Authenticate user and return access token',
    body: z.object({
      email: z.string().email(),
      password: z.string().min(6),
    }),
    handler: async ({ body }) => {
      // Simulate login logic
      return {
        message: 'Login successful',
        token: 'jwt-token-here',
        user: {
          email: body.email,
          id: 1,
          name: 'User',
        },
      };
    },
  });

  // POST /auth/register - User registration
  app.post('/auth/register', {
    tags: ['Auth'],
    summary: 'User registration',
    description: 'Register a new user account',
    body: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(6),
    }),
    handler: async ({ body }) => {
      return {
        message: 'Registration successful',
        user: {
          name: body.name,
          email: body.email,
          id: Date.now(),
        },
      };
    },
  });

  // GET /auth/me - Get current user
  app.get('/auth/me', {
    tags: ['Auth'],
    summary: 'Get current user',
    description: 'Retrieve the currently authenticated user',
    handler: () => ({
      id: 1,
      name: 'Current User',
      email: 'user@example.com',
    }),
  });
}
