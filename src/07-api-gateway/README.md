# API Gateway with NATS 🚪

> **Microservices Architecture** - Route requests to microservices via NATS messaging

## Overview

This example demonstrates how to build an API Gateway using SyntroJS that routes HTTP requests to microservices using NATS messaging. The same modular structure applies perfectly to distributed systems.

## Architecture

```
Client → API Gateway (HTTP) → NATS → Microservices → Business Logic
```

### Components

1. **API Gateway** - Handles HTTP requests
2. **NATS** - Message broker for service communication
3. **Microservices** - Independent services handling business logic

## Project Structure

```
api-gateway/
├── main.ts                 # Entry point
├── gateway/
│   └── api-gateway.ts     # Gateway logic
├── services/
│   ├── user.service.ts    # User business logic
│   └── user-service.ts    # User microservice handler
└── types/
    └── services.ts        # Type definitions
```

## Key Concepts

### 1. API Gateway Pattern

The gateway receives HTTP requests and routes them to appropriate microservices:

```typescript
app.get('/api/users', {
  handler: async () => {
    const response = await nats.publish('user-service.getAllUsers', request);
    return response;
  },
});
```

### 2. Microservice Communication

Microservices communicate via NATS subjects:

```typescript
// Subscribe to messages
nats.subscribe('user-service.getAllUsers', async () => {
  return await userService.getAllUsers();
});
```

### 3. Service Types

Type-safe communication between gateway and services:

```typescript
interface ServiceRequest<T> {
  service: string;
  action: string;
  data?: T;
}

interface ServiceResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

## Quick Start

### 1. Run the Gateway

```bash
npx tsx src/07-api-gateway/main.ts
```

### 2. Test the API

```bash
# Get all users via gateway
curl http://localhost:3000/api/users

# Create user via gateway
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@example.com"}'
```

## Benefits

✅ **Scalable** - Add new microservices without changing gateway  
✅ **Decoupled** - Services communicate via messaging  
✅ **Resilient** - Services can fail independently  
✅ **Distributed** - Run services on different machines  
✅ **Modern** - Event-driven architecture

## Real NATS Integration

In production, use the actual NATS client:

```bash
npm install nats
```

```typescript
import { connect } from 'nats';

const nc = await connect({ servers: 'nats://localhost:4222' });

// Publish
await nc.publish('user-service.getAllUsers', JSON.stringify(request));

// Subscribe
nc.subscribe('user-service.getAllUsers', {
  callback: async (err, msg) => {
    // Handle message
  },
});
```

## Extending the Gateway

### Add More Microservices

1. Create service handler:
```typescript
// services/product-service.ts
export async function startProductService() {
  nats.subscribe('product-service.getAll', async () => {
    return await productService.getAll();
  });
}
```

2. Register in gateway:
```typescript
import { startProductService } from './services/product-service';
await startProductService();
```

### Add Authentication

```typescript
app.get('/api/users', {
  beforeHandler: async (request) => {
    // Verify token
    const token = request.headers.authorization;
    if (!isValid(token)) {
      throw new Error('Unauthorized');
    }
  },
  handler: async () => { /* ... */ }
});
```

## Next Steps

- Add actual NATS client
- Implement service discovery
- Add load balancing
- Add circuit breakers
- Add distributed tracing
- Deploy as separate services

