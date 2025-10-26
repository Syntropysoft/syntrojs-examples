# Modular Architecture 🏗️

> **Organize your SyntroJS API with clean separation of concerns**

## Overview

This example demonstrates how to structure a SyntroJS API using a modular architecture with:
- **Separated route files** for better organization
- **Service layer** for business logic
- **Schema validation** layer with Zod
- **Clean separation of concerns**

## What You'll Learn

- ✅ **Modular Routes** - Organize endpoints by domain
- ✅ **Service Layer** - Business logic separation
- ✅ **Schema Validation** - Reusable validation schemas
- ✅ **Scalable Architecture** - Ready for large applications

## Project Structure

```
modular-api.ts              # Main entry point
├── routes/                 # Route definitions
│   ├── user.routes.ts     # User CRUD routes
│   └── auth.routes.ts     # Authentication routes
├── services/               # Business logic
│   └── user.service.ts    # User operations
└── schemas/                # Validation schemas
    └── user.schemas.ts    # Zod schemas
```

## Key Concepts

### 1. Main Entry Point (`modular-api.ts`)

The main file creates the app and registers all routes:

```typescript
import { SyntroJS } from 'syntrojs';
import { registerUserRoutes } from './routes/user.routes';
import { registerAuthRoutes } from './routes/auth.routes';

const app = new SyntroJS({ /* config */ });

registerUserRoutes(app);  // User routes
registerAuthRoutes(app);  // Auth routes

await app.listen(3000);
```

### 2. Route Files (`routes/*.ts`)

Routes are organized by domain in separate files:

```typescript
export function registerUserRoutes(app: SyntroJS) {
  app.get('/users', {
    handler: () => userService.getAllUsers(),
  });
  
  app.post('/users', {
    body: userSchemas.create,
    handler: ({ body }) => userService.createUser(body),
  });
}
```

### 3. Service Layer (`services/*.ts`)

Business logic is separated in service classes:

```typescript
export class UserService {
  getAllUsers() {
    return { users: this.users };
  }
  
  createUser(data: { name: string; email: string }) {
    const newUser = { /* ... */ };
    this.users.push(newUser);
    return newUser;
  }
}
```

### 4. Schema Validation (`schemas/*.ts`)

Reusable validation schemas with Zod:

```typescript
export const userSchemas = {
  params: z.object({
    id: z.string().regex(/^\d+$/).transform(Number),
  }),
  
  create: z.object({
    name: z.string().min(2),
    email: z.string().email(),
  }),
};
```

## Quick Start

### 1. Run the Example

```bash
npx tsx src/06-modular-structure/modular-api.ts
```

### 2. Test the API

```bash
# Get all users
curl http://localhost:3000/users

# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'

# Get user by ID
curl http://localhost:3000/users/1
```

## Benefits

✅ **Clean Separation** - Routes, services, and schemas are separated  
✅ **Testable** - Easy to test individual components  
✅ **Scalable** - Add new features without cluttering  
✅ **Reusable** - Services and schemas can be shared  
✅ **Maintainable** - Find code quickly with clear structure

## API Endpoints

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /health` - Health check

## Next Steps

- Add middleware for authentication
- Add database integration
- Add more route modules
- Implement error handling middleware
- Add request logging
