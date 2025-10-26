# Hello World Example 🚀

> **The simplest possible SyntroJS application** - Perfect for understanding the basic structure and getting started

## Overview

This example demonstrates the fundamental concepts of SyntroJS with the simplest possible API. You'll learn how to create endpoints, handle parameters, and generate automatic documentation.

## What You'll Learn

- ✅ How to create a SyntroJS application
- ✅ Basic GET and POST endpoints
- ✅ Path parameters with validation
- ✅ Request body handling
- ✅ Automatic API documentation
- ✅ Health check patterns

## Quick Start

### 1. Install SyntroJS

```bash
npm install syntrojs zod
```

### 2. Create Your First API

```javascript
import { SyntroJS } from 'syntrojs';
import { z } from 'zod';

// Create a new SyntroJS application
const app = new SyntroJS({
  title: 'Hello World API',
  version: '1.0.0',
  description: 'The simplest SyntroJS application possible',
});

// Simple GET endpoint
app.get('/hello', {
  tags: ['greeting'],
  summary: 'Say hello',
  description: 'Returns a simple greeting message',
  handler: () => {
    return {
      message: 'Hello, World!',
      timestamp: new Date().toISOString(),
    };
  },
});

await app.listen(3000);
```

### 3. Run the Example

```bash
# Run the example
npx tsx src/01-basic/hello-world.ts

# Or with npm
npm run dev src/01-basic/hello-world.ts
```

The server will start on `http://localhost:3000`.

## API Endpoints

### GET `/hello`
Returns a simple greeting message.

**Response:**
```json
{
  "message": "Hello, World!",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### GET `/hello/:name`
Returns a personalized greeting message with path parameter validation.

**Parameters:**
- `name` (path): The name to greet

**Response:**
```json
{
  "message": "Hello, Gaby!",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### POST `/greet`
Creates a personalized greeting with request body validation.

**Request Body:**
```json
{
  "name": "Gaby",
  "greeting": "¡Hola!"
}
```

**Response:**
```json
{
  "message": "Hello, Gaby!",
  "greeting": "¡Hola!",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### GET `/health`
Returns the health status of the API.

**Response:**
```json
{
  "status": "healthy",
  "uptime": 123.456,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Key Concepts

### Application Creation
```javascript
const app = new SyntroJS({
  title: 'Hello World API',
  version: '1.0.0',
  description: 'The simplest SyntroJS application possible',
});
```

### Basic Endpoint
```javascript
app.get('/hello', {
  tags: ['greeting'],
  summary: 'Say hello',
  description: 'Returns a simple greeting message',
  handler: () => {
    return {
      message: 'Hello, World!',
      timestamp: new Date().toISOString(),
    };
  },
});
```

### Path Parameters with Validation
```javascript
app.get('/hello/:name', {
  tags: ['greeting'],
  summary: 'Personalized greeting',
  description: 'Returns a personalized greeting message',
  params: z.object({
    name: z.string(),
  }),
  handler: ({ params }) => {
    return {
      message: `Hello, ${params.name}!`,
      timestamp: new Date().toISOString(),
    };
  },
});
```

### Request Body Validation
```javascript
app.post('/greet', {
  tags: ['greeting'],
  summary: 'Create a greeting',
  description: 'Creates a personalized greeting with additional data',
  body: z.object({
    name: z.string(),
    greeting: z.string().optional(),
  }),
  handler: ({ body }) => {
    return {
      message: `Hello, ${body.name}!`,
      greeting: body.greeting || 'Nice to meet you!',
      timestamp: new Date().toISOString(),
    };
  },
});
```

### Health Check Pattern
```javascript
app.get('/health', {
  tags: ['system'],
  summary: 'Health check',
  description: 'Returns the health status of the API',
  handler: () => {
    return {
      status: 'healthy',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  },
});
```

## Interactive Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/docs
- **ReDoc**: http://localhost:3000/redoc
- **OpenAPI Spec**: http://localhost:3000/openapi.json

## Testing the API

You can test the endpoints using curl:

```bash
# Test GET /hello
curl http://localhost:3000/hello

# Test GET /hello/:name
curl http://localhost:3000/hello/Gaby

# Test POST /greet
curl -X POST http://localhost:3000/greet \
  -H "Content-Type: application/json" \
  -d '{"name":"Gaby","greeting":"¡Hola!"}'

# Test GET /health
curl http://localhost:3000/health
```

## Complete Example

Here's the complete hello-world example:

```javascript
import { SyntroJS } from 'syntrojs';
import { z } from 'zod';

// Create a new SyntroJS application
const app = new SyntroJS({
  title: 'Hello World API',
  version: '1.0.0',
  description: 'The simplest SyntroJS application possible',
});

// Simple GET endpoint
app.get('/hello', {
  tags: ['greeting'],
  summary: 'Say hello',
  description: 'Returns a simple greeting message',
  handler: () => {
    return {
      message: 'Hello, World!',
      timestamp: new Date().toISOString(),
    };
  },
});

// GET endpoint with path parameter
app.get('/hello/:name', {
  tags: ['greeting'],
  summary: 'Personalized greeting',
  description: 'Returns a personalized greeting message',
  params: z.object({
    name: z.string(),
  }),
  handler: ({ params }) => {
    return {
      message: `Hello, ${params.name}!`,
      timestamp: new Date().toISOString(),
    };
  },
});

// POST endpoint with request body
app.post('/greet', {
  tags: ['greeting'],
  summary: 'Create a greeting',
  description: 'Creates a personalized greeting with additional data',
  body: z.object({
    name: z.string(),
    greeting: z.string().optional(),
  }),
  handler: ({ body }) => {
    return {
      message: `Hello, ${body.name}!`,
      greeting: body.greeting || 'Nice to meet you!',
      timestamp: new Date().toISOString(),
    };
  },
});

// Health check endpoint
app.get('/health', {
  tags: ['system'],
  summary: 'Health check',
  description: 'Returns the health status of the API',
  handler: () => {
    return {
      status: 'healthy',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  },
});

// Start the server
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT).then((address) => {
  console.log('\n🚀 Hello World API');
  console.log(`Server running at ${address}\n`);
  console.log('📖 Interactive Documentation:');
  console.log(`   Swagger UI: ${address}/docs`);
  console.log(`   ReDoc:      ${address}/redoc\n`);
  console.log('🔗 Available Endpoints:');
  console.log(`   GET    ${address}/hello`);
  console.log(`   GET    ${address}/hello/:name`);
  console.log(`   POST   ${address}/greet`);
  console.log(`   GET    ${address}/health\n`);
  console.log('💡 Try these examples:');
  console.log(`   curl ${address}/hello`);
  console.log(`   curl ${address}/hello/Gaby`);
  console.log(`   curl -X POST ${address}/greet \\`);
  console.log('     -H "Content-Type: application/json" \\');
  console.log('     -d \'{"name":"Gaby","greeting":"¡Hola!"}\'\n');
});
```

## Key Takeaways

1. **Minimal Setup**: SyntroJS requires minimal configuration to get started
2. **Automatic Validation**: Path parameters and request bodies are automatically validated
3. **Type Safety**: Full TypeScript support with automatic type inference
4. **Interactive Docs**: Swagger UI and ReDoc are generated automatically
5. **Clean API**: Simple, intuitive API that follows REST conventions

## Next Steps

After understanding this basic example, you can move on to:

- [Simple CRUD Example](./simple-crud.md) - Learn about validation and CRUD operations
- [Ultra Simple Example](./ultra-simple.md) - The absolute minimum SyntroJS API
- [Advanced Examples](../advanced/dual-runtime.md) - Explore advanced features

## Related Examples

- [Simple CRUD](./simple-crud.md) - Full CRUD operations with validation
- [Ultra Simple](./ultra-simple.md) - Minimal 4-line API
- [Dual Runtime](../advanced/dual-runtime.md) - Node.js and Bun support

---

**This example demonstrates the core concepts that make SyntroJS powerful and easy to use.** 🚀