/**
 * Authentication Middleware
 * 
 * Validates JWT tokens for protected routes
 */

import { verifyToken } from '../utils/jwt';
import { HTTPException } from 'syntrojs';

export interface AuthenticatedRequest {
  userId?: number;
  email?: string;
  role?: string;
}

/**
 * Authentication middleware
 * Extracts and validates JWT token from Authorization header
 */
export function authMiddleware(request: any): AuthenticatedRequest {
  const token = request.headers?.authorization?.replace('Bearer ', '');
  
  if (!token) {
    throw new HTTPException(401, 'Authentication required. Please provide a valid token.');
  }

  const payload = verifyToken(token);
  
  if (!payload) {
    throw new HTTPException(401, 'Invalid or expired token. Please login again.');
  }

  // Add user info to request context
  return {
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  };
}

/**
 * Optional middleware - allows routes with or without authentication
 */
export function optionalAuthMiddleware(request: any): AuthenticatedRequest | null {
  const token = request.headers?.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return null;
  }

  const payload = verifyToken(token);
  
  if (!payload) {
    return null;
  }

  return {
    userId: payload.userId,
    email: payload.email,
    role: payload.role,
  };
}
