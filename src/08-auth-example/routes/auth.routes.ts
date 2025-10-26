/**
 * Authentication Routes
 * 
 * Handles all authentication endpoints
 */

import type { SyntroJS } from 'syntrojs';
import { AuthService } from '../services/auth.service';
import { authSchemas } from '../schemas/auth.schemas';
import { authMiddleware } from '../middleware/auth.middleware';
import { HTTPException } from 'syntrojs';

// Initialize service
const authService = new AuthService();

/**
 * Register authentication routes
 */
export function registerAuthRoutes(app: SyntroJS) {
  // POST /auth/register - Register new user
  app.post('/auth/register', {
    tags: ['Auth'],
    summary: 'Register new user',
    description: 'Create a new user account',
    body: authSchemas.register,
    handler: async ({ body }) => {
      try {
        const result = await authService.register(body);
        return {
          success: true,
          message: 'User registered successfully',
          data: result,
        };
      } catch (error: any) {
        throw new HTTPException(400, error.message);
      }
    },
  });

  // POST /auth/login - Login user
  app.post('/auth/login', {
    tags: ['Auth'],
    summary: 'User login',
    description: 'Authenticate user and get access token',
    body: authSchemas.login,
    handler: async ({ body }) => {
      try {
        const result = await authService.login(body.email, body.password);
        return {
          success: true,
          message: 'Login successful',
          data: result,
        };
      } catch (error: any) {
        throw new HTTPException(401, error.message);
      }
    },
  });

  // GET /auth/me - Get current user (PROTECTED with middleware)
  app.get('/auth/me', {
    tags: ['Auth'],
    summary: 'Get current user',
    description: 'Get authenticated user information (requires token)',
    handler: async ({ headers }) => {
      // Use middleware to validate token
      const auth = authMiddleware({ headers });
      
      const user = authService.getUserById(auth.userId!);
      if (!user) {
        throw new HTTPException(404, 'User not found');
      }

      return {
        success: true,
        data: user,
      };
    },
  });

  // POST /auth/forgot-password - Request password reset
  app.post('/auth/forgot-password', {
    tags: ['Auth'],
    summary: 'Request password reset',
    description: 'Send password reset email',
    body: authSchemas.forgotPassword,
    handler: async ({ body }) => {
      const result = await authService.requestPasswordReset(body.email);
      return {
        success: true,
        ...result,
      };
    },
  });

  // POST /auth/reset-password - Reset password
  app.post('/auth/reset-password', {
    tags: ['Auth'],
    summary: 'Reset password',
    description: 'Reset password using reset token',
    body: authSchemas.resetPassword,
    handler: async ({ body }) => {
      try {
        const result = await authService.resetPassword(body.token, body.password);
        return {
          success: true,
          ...result,
        };
      } catch (error: any) {
        throw new HTTPException(400, error.message);
      }
    },
  });

  // GET /auth/users - Get all users (PROTECTED with middleware)
  app.get('/auth/users', {
    tags: ['Auth'],
    summary: 'Get all users (Admin)',
    description: 'Get list of all users (requires authentication)',
    handler: async ({ headers }) => {
      // Use middleware to validate token
      const auth = authMiddleware({ headers });

      // Optional: Check if user is admin
      // if (auth.role !== 'admin') {
      //   throw new HTTPException(403, 'Admin access required');
      // }

      const users = authService.getAllUsers();
      return {
        success: true,
        data: users,
        total: users.length,
      };
    },
  });
}
