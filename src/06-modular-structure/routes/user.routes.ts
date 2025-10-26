/**
 * User Routes
 * 
 * Demonstrates how to organize routes in separate files
 * for better code organization and maintainability.
 */

import { z } from 'zod';
import type { SyntroJS } from 'syntrojs';
import { UserService } from '../services/user.service';
import { userSchemas } from '../schemas/user.schemas';

// Initialize service
const userService = new UserService();

/**
 * Register user routes to the SyntroJS app
 */
export function registerUserRoutes(app: SyntroJS) {
  // GET /users - Get all users
  app.get('/users', {
    tags: ['Users'],
    summary: 'Get all users',
    description: 'Retrieve a list of all users',
    handler: () => userService.getAllUsers(),
  });

  // GET /users/:id - Get user by ID
  app.get('/users/:id', {
    tags: ['Users'],
    summary: 'Get user by ID',
    description: 'Retrieve a user by their ID',
    params: userSchemas.params,
    handler: ({ params }) => userService.getUserById(Number(params.id)),
  });

  // POST /users - Create new user
  app.post('/users', {
    tags: ['Users'],
    summary: 'Create new user',
    description: 'Create a new user with the provided data',
    body: userSchemas.create,
    handler: ({ body }) => userService.createUser(body),
  });

  // PUT /users/:id - Update user
  app.put('/users/:id', {
    tags: ['Users'],
    summary: 'Update user',
    description: 'Update an existing user',
    params: userSchemas.params,
    body: userSchemas.update,
    handler: ({ params, body }) => 
      userService.updateUser(Number(params.id), body),
  });

  // DELETE /users/:id - Delete user
  app.delete('/users/:id', {
    tags: ['Users'],
    summary: 'Delete user',
    description: 'Delete a user by ID',
    params: userSchemas.params,
    handler: ({ params }) => userService.deleteUser(Number(params.id)),
  });
}
