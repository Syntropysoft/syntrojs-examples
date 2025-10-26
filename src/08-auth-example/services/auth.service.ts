/**
 * Authentication Service
 * 
 * Handles user authentication and authorization
 */

import { generateToken, verifyToken, hashPassword, comparePassword } from '../utils/jwt';

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: Date;
}

export class AuthService {
  private users: User[] = [];
  private passwordResetTokens = new Map<string, { email: string; expiresAt: Date }>();

  /**
   * Register a new user
   */
  async register(data: { name: string; email: string; password: string }) {
    // Check if user already exists
    const existingUser = this.users.find((u) => u.email === data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser: User = {
      id: this.users.length + 1,
      name: data.name,
      email: data.email,
      passwordHash: hashPassword(data.password),
      role: 'user',
      createdAt: new Date(),
    };

    this.users.push(newUser);

    // Generate token
    const token = generateToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    // Return user without password
    const { passwordHash, ...userWithoutPassword } = newUser;

    return {
      user: userWithoutPassword,
      token,
    };
  }

  /**
   * Login user
   */
  async login(email: string, password: string) {
    const user = this.users.find((u) => u.email === email);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isValidPassword = comparePassword(password, user.passwordHash);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // Return user without password
    const { passwordHash, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token,
    };
  }

  /**
   * Get user by ID
   */
  getUserById(userId: number): Omit<User, 'passwordHash'> | null {
    const user = this.users.find((u) => u.id === userId);
    if (!user) return null;

    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Verify JWT token
   */
  verifyToken(token: string) {
    return verifyToken(token);
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string) {
    const user = this.users.find((u) => u.email === email);
    if (!user) {
      // Don't reveal if user exists for security
      return { message: 'If the email exists, a reset link has been sent' };
    }

    const resetToken = generateToken({ userId: user.id, email: user.email });
    this.passwordResetTokens.set(resetToken, {
      email: user.email,
      expiresAt: new Date(Date.now() + 3600000), // 1 hour
    });

    return { message: 'Password reset link sent to email' };
  }

  /**
   * Reset password with token
   */
  async resetPassword(token: string, newPassword: string) {
    const resetData = this.passwordResetTokens.get(token);
    
    if (!resetData) {
      throw new Error('Invalid or expired reset token');
    }

    if (new Date() > resetData.expiresAt) {
      this.passwordResetTokens.delete(token);
      throw new Error('Reset token has expired');
    }

    const user = this.users.find((u) => u.email === resetData.email);
    if (!user) {
      throw new Error('User not found');
    }

    user.passwordHash = hashPassword(newPassword);
    this.passwordResetTokens.delete(token);

    return { message: 'Password reset successfully' };
  }

  /**
   * Get all users (for admin)
   */
  getAllUsers() {
    return this.users.map(({ passwordHash, ...user }) => user);
  }
}
