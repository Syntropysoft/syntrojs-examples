/**
 * User Service Standalone
 * Direct HTTP endpoint for benchmarking Bun vs Node.js
 */

import { SyntroJS } from 'syntrojs';
import { z } from 'zod';

interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// In-memory database (for benchmarking)
const users: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35 },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 28 },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 32 },
];

async function main() {
  console.log('🚀 Starting User Service (Standalone)...');
  // @ts-ignore
  console.log(`Runtime: ${typeof Bun !== 'undefined' ? 'Bun' : 'Node.js'}`);
  
  const app = new SyntroJS({
    title: 'User Service',
    version: '1.0.0',
    description: 'Standalone User Service for Benchmarking',
  });

  // GET /users - Get all users
  app.get('/users', {
    tags: ['Users'],
    summary: 'Get all users',
    handler: async () => {
      return {
        success: true,
        data: users,
        count: users.length,
      };
    },
  });

  // GET /users/:id - Get user by ID
  app.get('/users/:id', {
    tags: ['Users'],
    summary: 'Get user by ID',
    params: z.object({
      id: z.string(),
    }),
    handler: async ({ params }) => {
      const userId = parseInt(params.id, 10);
      const user = users.find((u) => u.id === userId);
      
      if (!user) {
        return {
          success: false,
          error: 'User not found',
        };
      }

      return {
        success: true,
        data: user,
      };
    },
  });

  // POST /users - Create user
  app.post('/users', {
    tags: ['Users'],
    summary: 'Create a new user',
    body: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      age: z.number().int().positive().optional(),
    }),
    handler: async ({ body }) => {
      const newUser: User = {
        id: users.length + 1,
        name: body.name,
        email: body.email,
        age: body.age,
      };

      users.push(newUser);

      return {
        success: true,
        data: newUser,
      };
    },
  });

  // PUT /users/:id - Update user
  app.put('/users/:id', {
    tags: ['Users'],
    summary: 'Update user',
    params: z.object({
      id: z.string(),
    }),
    body: z.object({
      name: z.string().min(2).optional(),
      email: z.string().email().optional(),
      age: z.number().int().positive().optional(),
    }),
    handler: async ({ params, body }) => {
      const userId = parseInt(params.id, 10);
      const index = users.findIndex((u) => u.id === userId);
      
      if (index === -1) {
        return {
          success: false,
          error: 'User not found',
        };
      }

      users[index] = {
        ...users[index],
        ...body,
      };

      return {
        success: true,
        data: users[index],
      };
    },
  });

  // DELETE /users/:id - Delete user
  app.delete('/users/:id', {
    tags: ['Users'],
    summary: 'Delete user',
    params: z.object({
      id: z.string(),
    }),
    handler: async ({ params }) => {
      const userId = parseInt(params.id, 10);
      const index = users.findIndex((u) => u.id === userId);
      
      if (index === -1) {
        return {
          success: false,
          error: 'User not found',
        };
      }

      const deleted = users.splice(index, 1)[0];

      return {
        success: true,
        data: deleted,
      };
    },
  });

  const port = Number(process.env.PORT) || 3001;
  const server = await app.listen(port);

  console.log(`✅ User Service running on http://localhost:${port}`);
  console.log(`📚 API Docs: http://localhost:${port}/docs`);
  
  // Handle shutdown
  process.on('SIGINT', async () => {
    console.log('\n👋 Shutting down User Service...');
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    console.log('\n👋 Shutting down User Service...');
    process.exit(0);
  });
}

// Start the server
main().catch((error) => {
  console.error('❌ Failed to start User Service:', error);
  process.exit(1);
});
