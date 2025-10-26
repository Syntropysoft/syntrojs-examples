/**
 * API Gateway with NATS
 * 
 * Demonstrates how to create an API Gateway that routes requests
 * to microservices using NATS messaging
 */

import { SyntroJS } from 'syntrojs';
import { z } from 'zod';
import type { ServiceRequest, ServiceResponse } from '../types/services';

// Simulate NATS client (in production, use actual NATS client)
class NATSClient {
  private subscriptions = new Map<string, (data: any) => Promise<any>>();

  async publish(subject: string, data: any): Promise<any> {
    const handler = this.subscriptions.get(subject);
    if (handler) {
      return await handler(data);
    }
    return { success: false, error: 'No handler found' };
  }

  subscribe(subject: string, handler: (data: any) => Promise<any>) {
    this.subscriptions.set(subject, handler);
  }
}

// Create NATS client instance
const nats = new NATSClient();

async function main() {
  const app = new SyntroJS({
    title: 'API Gateway with NATS',
    version: '1.0.0',
    description: 'API Gateway that routes to microservices via NATS',
  });

  // ==============================================
  // API Gateway Endpoints
  // ==============================================

  // GET /api/users - Get all users from microservice
  app.get('/api/users', {
    tags: ['Gateway'],
    summary: 'Get all users',
    handler: async () => {
      const request: ServiceRequest = {
        service: 'user-service',
        action: 'getAllUsers',
      };
      
      const response: ServiceResponse = await nats.publish('user-service.getAllUsers', request);
      return response;
    },
  });

  // GET /api/users/:id - Get user by ID
  app.get('/api/users/:id', {
    tags: ['Gateway'],
    params: z.object({
      id: z.string().regex(/^\d+$/).transform(Number),
    }),
    handler: async ({ params }) => {
      const request: ServiceRequest = {
        service: 'user-service',
        action: 'getUserById',
        data: { id: params.id },
      };
      
      const response: ServiceResponse = await nats.publish('user-service.getUserById', request);
      return response;
    },
  });

  // POST /api/users - Create user via microservice
  app.post('/api/users', {
    tags: ['Gateway'],
    body: z.object({
      name: z.string().min(2),
      email: z.string().email(),
    }),
    handler: async ({ body }) => {
      const request: ServiceRequest = {
        service: 'user-service',
        action: 'createUser',
        data: body,
      };
      
      const response: ServiceResponse = await nats.publish('user-service.createUser', request);
      return response;
    },
  });

  // Health check
  app.get('/health', {
    tags: ['Health'],
    handler: () => ({
      status: 'healthy',
      service: 'api-gateway',
      timestamp: new Date().toISOString(),
    }),
  });

  // ==============================================
  // Start Gateway
  // ==============================================

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 API Gateway with NATS running!

📖 Documentation:
   - Swagger UI: http://localhost:${port}/docs
   - ReDoc:      http://localhost:${port}/redoc

🔗 Gateway Endpoints:
   GET    /api/users       - Get all users (via microservice)
   GET    /api/users/:id   - Get user by ID (via microservice)
   POST   /api/users       - Create user (via microservice)
   GET    /health          - Health check

💡 Try these examples:
   # Get all users
   curl http://localhost:${port}/api/users
   
   # Create a user
   curl -X POST http://localhost:${port}/api/users \\
     -H "Content-Type: application/json" \\
     -d '{"name":"Alice","email":"alice@example.com"}'

📡 Architecture:
   API Gateway → NATS → Microservices
   
   Gateway handles HTTP requests
   NATS routes to appropriate microservices
   Each microservice handles business logic
  `);

  return { app, nats };
}

// Export for use in other files
export { main, nats };
