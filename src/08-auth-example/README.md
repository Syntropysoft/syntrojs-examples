# Authentication with JWT 🔐

> **Complete Authentication System** - Register, login, and token-based authentication

## Overview

This example demonstrates a complete authentication system with JWT tokens. Learn how to implement user registration, login, token verification, and password reset.

## What You'll Learn

- ✅ **User Registration** - Create new user accounts
- ✅ **Login System** - Authenticate users with JWT tokens
- ✅ **Token Verification** - Protect routes with token validation
- ✅ **Password Hashing** - Secure password storage
- ✅ **Protected Routes** - Access control with middleware
- ✅ **Password Reset** - Reset password flow
- ✅ **Authentication Middleware** - Automatic token validation

## Project Structure

```
auth-example/
├── auth-api.ts              # Main entry point
├── routes/
│   └── auth.routes.ts      # Authentication routes
├── services/
│   └── auth.service.ts     # Business logic
├── schemas/
│   └── auth.schemas.ts     # Validation schemas
├── utils/
│   └── jwt.ts              # JWT utilities
└── middleware/
    └── auth.middleware.ts  # Authentication middleware
```

## Quick Start

### 1. Run the API

```bash
npx tsx src/08-auth-example/auth-api.ts
```

### 2. Register a User

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGc..."
  }
}
```

### 3. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGc..."
  }
}
```

### 4. Access Protected Route

```bash
curl http://localhost:3000/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

## API Endpoints

### POST `/auth/register`
Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {...},
    "token": "eyJhbGc..."
  }
}
```

### POST `/auth/login`
Login user and get access token.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "eyJhbGc..."
  }
}
```

### GET `/auth/me`
Get current authenticated user (requires token).

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### POST `/auth/forgot-password`
Request password reset link.

### POST `/auth/reset-password`
Reset password with token.

### GET `/auth/users`
Get all users (requires authentication).

## Authentication Flow

```
1. User registers → User created + JWT token returned
2. User logs in → JWT token returned
3. User accesses protected route → Token verified → Access granted
```

## Security Features

### Password Hashing
```typescript
import { hashPassword, comparePassword } from './utils/jwt';

const hashed = hashPassword('password123');
const isValid = comparePassword('password123', hashed);
```

### JWT Token Generation
```typescript
import { generateToken, verifyToken } from './utils/jwt';

const token = generateToken({ userId: 1, email: 'user@example.com' });
const payload = verifyToken(token);
```

### Protected Routes with Middleware

Using the authentication middleware for automatic validation:

```typescript
import { authMiddleware } from '../middleware/auth.middleware';

app.get('/protected', {
  handler: async ({ headers }) => {
    // Middleware validates token automatically
    const auth = authMiddleware({ headers });
    
    // Access granted - token is valid
    return { 
      success: true,
      user: auth 
    };
  }
});
```

The middleware automatically:
- Extracts the token from Authorization header
- Validates the token signature
- Returns user information if valid
- Throws 401 error if invalid or missing

## Production Considerations

### Use Proper Libraries

```bash
# For JWT
npm install jsonwebtoken

# For password hashing
npm install bcrypt
```

### Secure Password Hashing

```typescript
import bcrypt from 'bcrypt';

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}
```

### Environment Variables

```typescript
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';
const token = generateToken(payload, JWT_SECRET);
```

## Next Steps

- Add refresh tokens
- Implement role-based access control
- Add rate limiting for login attempts
- Add email verification
- Add 2FA (two-factor authentication)
- Implement session management
