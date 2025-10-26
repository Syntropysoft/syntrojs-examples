/**
 * Modular API Example
 * 
 * Demonstrates how to organize SyntroJS API with:
 * - Separate route files
 * - Service layer for business logic
 * - Schema validation layer
 * - Clean separation of concerns
 */

import { SyntroJS } from 'syntrojs';
import { registerUserRoutes } from './routes/user.routes';
import { registerAuthRoutes } from './routes/auth.routes';

async function main() {
  // Create SyntroJS app instance
  const app = new SyntroJS({
    title: 'Modular API Example',
    version: '1.0.0',
    description: 'API demonstrating modular architecture with separated routes and services',
  });

  // ==============================================
  // Register Routes
  // ==============================================
  
  registerUserRoutes(app);  // User management routes
  registerAuthRoutes(app);  // Authentication routes

  // ==============================================
  // Health Check Endpoint
  // ==============================================
  
  app.get('/health', {
    tags: ['Health'],
    summary: 'Health check',
    description: 'Check API health status',
    handler: () => ({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    }),
  });

  // ==============================================
  // Start Server
  // ==============================================

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 Modular API Example running!

📖 Documentation:
   - Swagger UI: http://localhost:${port}/docs
   - ReDoc:      http://localhost:${port}/redoc
   - OpenAPI:    http://localhost:${port}/openapi.json

🔗 Available Endpoints:
   
   ### Health Check
   GET    ${port}/health
   
   ### Authentication
   POST   ${port}/auth/login
   POST   ${port}/auth/register
   GET    ${port}/auth/me
   
   ### Users
   GET    ${port}/users         - Get all users
   GET    ${port}/users/:id     - Get user by ID
   POST   ${port}/users         - Create new user
   PUT    ${port}/users/:id     - Update user
   DELETE ${port}/users/:id     - Delete user

💡 Try these examples:
   # Health check
   curl http://localhost:${port}/health
   
   # Get all users
   curl http://localhost:${port}/users
   
   # Create a user
   curl -X POST http://localhost:${port}/users \\
     -H "Content-Type: application/json" \\
     -d '{"name":"Jane Doe","email":"jane@example.com"}'
   
   # Register a new user
   curl -X POST http://localhost:${port}/auth/register \\
     -H "Content-Type: application/json" \\
     -d '{"name":"John","email":"john@example.com","password":"password123"}'

📁 Project Structure:
   modular-api.ts         - Main entry point, registers routes
   routes/                - Route definitions
     ├── user.routes.ts  - User CRUD routes
     └── auth.routes.ts  - Authentication routes
   services/              - Business logic
     └── user.service.ts - User operations
   schemas/               - Validation schemas
     └── user.schemas.ts - Zod schemas for users

✨ Benefits of this structure:
   - Clear separation of concerns
   - Easy to test individual components
   - Scalable for large applications
   - Reusable services and schemas
  `);
}

// Run
main().catch((error) => {
  console.error('❌ Error starting server:', error);
  process.exit(1);
});
