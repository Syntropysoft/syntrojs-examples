# Fluent API Example 🔗

> **Method Chaining for Plugin Configuration** - Simple and powerful fluent interface

## Overview

This example demonstrates SyntroJS's new fluent API for configuring plugins automatically. Show how CORS, Security, Compression, and Rate Limiting can be enabled with simple method chaining.

## What You'll Learn

- ✅ **Fluent API** - Method chaining for plugin configuration
- ✅ **CORS Configuration** - Simple CORS setup with smart defaults
- ✅ **Security Headers** - Automatic security with Helmet
- ✅ **Response Compression** - Automatic compression optimization
- ✅ **Rate Limiting** - Built-in rate limiting protection
- ✅ **Automatic Documentation** - OpenAPI documentation enabled
- ✅ **Request Logging** - Built-in logging system

## Quick Start

### 1. Install SyntroJS

```bash
npm install syntrojs zod @fastify/cors @fastify/helmet @fastify/compress @fastify/rate-limit
```

### 2. Create Your Fluent API

```javascript
import { SyntroJS } from 'syntrojs';

const app = new SyntroJS({
  title: 'Fluent API Example',
  version: '1.0.0',
  description: 'API demonstrating the new fluent plugin configuration',
})
  .withCors() // CORS enabled with smart defaults
  .withSecurity() // Security headers enabled
  .withCompression() // Response compression enabled
  .withRateLimit() // Rate limiting enabled
  .withOpenAPI() // Documentation enabled
  .withLogging(); // Logging enabled

app.get('/hello', {
  handler: () => ({ message: 'Hello, World!' })
});

await app.listen(3000);
```

### 3. Run the Example

```bash
npx tsx src/03-advanced/fluent-api-example.ts
```

The server will start on `http://localhost:3000`.

## API Endpoints

### GET `/hello`
Basic greeting endpoint to test functionality.

**Response:**
```json
{
  "message": "Hello, World!",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "features": [
    "CORS enabled",
    "Security headers",
    "Response compression",
    "Rate limiting",
    "Automatic documentation"
  ]
}
```

### GET `/cors-test`
Endpoint specifically designed to test CORS functionality.

**Response:**
```json
{
  "message": "CORS is working with fluent API!",
  "origin": "This endpoint can be called from any origin",
  "methods": ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  "headers": ["Content-Type", "Authorization", "X-Requested-With"],
  "timestamp": "2024-01-15T10:30:00.000Z",
  "fluent": "Configured with .withCors() method"
}
```

### POST `/cors-test`
Test CORS with POST method.

**Request Body:**
```json
{
  "message": "CORS test",
  "data": "any data"
}
```

**Response:**
```json
{
  "received": "CORS test",
  "data": "any data",
  "method": "POST",
  "cors": "CORS POST request successful",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "fluent": "Configured with .withCors() method"
}
```

### GET `/large`
Returns a large response to test compression.

**Response:**
```json
{
  "message": "Large response with automatic compression",
  "data": [/* 1000 items */],
  "compression": "This response should be compressed automatically",
  "fluent": "Configured with .withCompression() method"
}
```

### POST `/limited`
Rate-limited endpoint (100 requests per minute).

**Request Body:**
```json
{
  "message": "rate limit test"
}
```

**Response:**
```json
{
  "received": "rate limit test",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "rateLimit": "This endpoint is rate-limited to 100 requests per minute",
  "fluent": "Configured with .withRateLimit() method"
}
```

### GET `/secure`
Tests security headers provided automatically.

**Response:**
```json
{
  "message": "Check response headers for security headers",
  "headers": [
    "X-Content-Type-Options",
    "X-Frame-Options",
    "X-XSS-Protection",
    "Strict-Transport-Security",
    "Content-Security-Policy"
  ],
  "security": "This endpoint includes security headers automatically",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "fluent": "Configured with .withSecurity() method"
}
```

### GET `/config`
Shows current configuration and environment.

**Response:**
```json
{
  "environment": "development",
  "features": {
    "cors": "Enabled with smart defaults",
    "security": "Enabled with Helmet",
    "compression": "Enabled for responses > 1KB",
    "rateLimit": "Enabled (100 req/min)",
    "openapi": "Enabled with automatic docs",
    "logging": "Enabled"
  },
  "fluent": "All configured with method chaining",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Key Concepts

### Fluent API Configuration

```typescript
const app = new SyntroJS({
  title: 'Fluent API Example',
  version: '1.0.0',
  description: 'API demonstrating the new fluent plugin configuration',
})
  .withCors() // CORS enabled with smart defaults
  .withSecurity() // Security headers enabled
  .withCompression() // Response compression enabled
  .withRateLimit() // Rate limiting enabled
  .withOpenAPI() // Documentation enabled
  .withLogging(); // Logging enabled
```

### Method Chaining Benefits

```typescript
// Before: Verbose plugin configuration
const app = new SyntroJS({ title: 'My API' });
await registerCors(app.getRawFastify(), { origin: '*' });
await registerHelmet(app.getRawFastify());
await registerCompression(app.getRawFastify());

// After: Clean fluent API
const app = new SyntroJS({ title: 'My API' })
  .withCors()
  .withSecurity()
  .withCompression();
```

### Smart Defaults

Each method comes with smart defaults:

```typescript
.withCors()
// Equivalent to:
await registerCors(app.getRawFastify(), {
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
});
```

### Custom Configuration

You can still customize each plugin:

```typescript
const app = new SyntroJS({ title: 'My API' })
  .withCors({ origin: ['https://example.com'] })
  .withSecurity({ contentSecurityPolicy: { directives: { ... } } })
  .withCompression({ threshold: 512 });
```

## Available Methods

### `.withCors(options?)`
Enable CORS with smart defaults.

**Default Options:**
```typescript
{
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
}
```

### `.withSecurity(options?)`
Enable security headers with Helmet.

**Default Options:**
```typescript
{
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
}
```

### `.withCompression(options?)`
Enable response compression.

**Default Options:**
```typescript
{
  threshold: 1024, // Only compress responses > 1KB
  zlibOptions: { level: 6 },
}
```

### `.withRateLimit(options?)`
Enable rate limiting.

**Default Options:**
```typescript
{
  max: 100, // Maximum 100 requests
  timeWindow: '1 minute',
  addHeaders: {
    'x-ratelimit-limit': true,
    'x-ratelimit-remaining': true,
    'x-ratelimit-reset': true,
    'retry-after': true,
  },
}
```

### `.withOpenAPI()`
Enable automatic OpenAPI documentation.

### `.withLogging()`
Enable request logging.

## Complete Example

```typescript
import { z } from 'zod';
import { SyntroJS } from 'syntrojs';

async function main() {
  const app = new SyntroJS({
    title: 'Fluent API Example',
    version: '1.0.0',
    description: 'API demonstrating the new fluent plugin configuration',
  })
    .withCors() // CORS enabled with smart defaults
    .withSecurity() // Security headers enabled
    .withCompression() // Response compression enabled
    .withRateLimit() // Rate limiting enabled
    .withOpenAPI() // Documentation enabled
    .withLogging(); // Logging enabled

  // Simple endpoint
  app.get('/hello', {
    tags: ['General'],
    summary: 'Hello endpoint',
    description: 'Simple greeting endpoint to test basic functionality',
    handler: () => ({ 
      message: 'Hello, World!',
      timestamp: new Date().toISOString(),
      features: [
        'CORS enabled',
        'Security headers',
        'Response compression',
        'Rate limiting',
        'Automatic documentation'
      ]
    }),
  });

  // CORS test endpoint
  app.get('/cors-test', {
    tags: ['CORS'],
    summary: 'CORS test endpoint',
    description: 'Endpoint specifically designed to test CORS functionality',
    handler: () => ({
      message: 'CORS is working with fluent API!',
      origin: 'This endpoint can be called from any origin',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      headers: ['Content-Type', 'Authorization', 'X-Requested-With'],
      timestamp: new Date().toISOString(),
      fluent: 'Configured with .withCors() method'
    }),
  });

  // POST endpoint to test CORS with different methods
  app.post('/cors-test', {
    tags: ['CORS'],
    summary: 'CORS POST test',
    description: 'Test CORS with POST method',
    body: z.object({
      message: z.string(),
      data: z.any().optional(),
    }),
    handler: ({ body }) => ({
      received: body.message,
      data: body.data,
      method: 'POST',
      cors: 'CORS POST request successful',
      timestamp: new Date().toISOString(),
      fluent: 'Configured with .withCors() method'
    }),
  });

  // Large response (will be compressed)
  app.get('/large', {
    tags: ['Performance'],
    summary: 'Large response (tests compression)',
    description: 'Returns a large response to test compression functionality',
    handler: () => ({
      message: 'Large response with automatic compression',
      data: Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        name: `Item ${i}`,
        description: 'This is a large response to test compression',
        timestamp: new Date().toISOString(),
      })),
      compression: 'This response should be compressed automatically',
      fluent: 'Configured with .withCompression() method'
    }),
  });

  // Rate-limited endpoint
  app.post('/limited', {
    tags: ['Rate Limiting'],
    summary: 'Rate-limited endpoint',
    description: 'Endpoint with rate limiting (100 requests per minute)',
    body: z.object({
      message: z.string(),
    }),
    handler: ({ body }) => ({
      received: body.message,
      timestamp: new Date().toISOString(),
      rateLimit: 'This endpoint is rate-limited to 100 requests per minute',
      fluent: 'Configured with .withRateLimit() method'
    }),
  });

  // Security headers test
  app.get('/secure', {
    tags: ['Security'],
    summary: 'Tests security headers',
    description: 'Endpoint to test security headers provided automatically',
    handler: () => ({
      message: 'Check response headers for security headers',
      headers: [
        'X-Content-Type-Options',
        'X-Frame-Options',
        'X-XSS-Protection',
        'Strict-Transport-Security',
        'Content-Security-Policy',
      ],
      security: 'This endpoint includes security headers automatically',
      timestamp: new Date().toISOString(),
      fluent: 'Configured with .withSecurity() method'
    }),
  });

  // Configuration info
  app.get('/config', {
    tags: ['Configuration'],
    summary: 'Configuration info',
    description: 'Shows current configuration and environment',
    handler: () => ({
      environment: process.env.NODE_ENV || 'development',
      features: {
        cors: 'Enabled with smart defaults',
        security: 'Enabled with Helmet',
        compression: 'Enabled for responses > 1KB',
        rateLimit: 'Enabled (100 req/min)',
        openapi: 'Enabled with automatic docs',
        logging: 'Enabled'
      },
      fluent: 'All configured with method chaining',
      timestamp: new Date().toISOString(),
    }),
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 Fluent API Example running!

📖 Documentation:
   - Swagger UI: http://localhost:${port}/docs
   - ReDoc:      http://localhost:${port}/redoc
   - OpenAPI:    http://localhost:${port}/openapi.json

🔧 Test endpoints:
   curl http://localhost:${port}/hello
   curl http://localhost:${port}/cors-test
   curl http://localhost:${port}/large

💡 New Fluent API Features:
   - .withCors() - CORS with smart defaults
   - .withSecurity() - Security headers (Helmet)
   - .withCompression() - Response compression
   - .withRateLimit() - Rate limiting
   - .withOpenAPI() - Automatic documentation
   - .withLogging() - Request logging
  `);
}

main().catch((error) => {
  console.error('❌ Error starting server:', error);
  process.exit(1);
});
```

## Testing the API

```bash
# Basic functionality
curl http://localhost:3000/hello

# CORS test (try from browser console)
curl http://localhost:3000/cors-test

# CORS with POST
curl -X POST http://localhost:3000/cors-test \
  -H "Content-Type: application/json" \
  -d '{"message":"CORS test"}'

# Performance test
curl http://localhost:3000/large

# Rate limiting test
curl -X POST http://localhost:3000/limited \
  -H "Content-Type: application/json" \
  -d '{"message":"rate limit test"}'

# Security headers test
curl -I http://localhost:3000/secure

# Configuration info
curl http://localhost:3000/config
```

## Browser Testing

Open your browser console and test CORS:

```javascript
// Test basic CORS
fetch('http://localhost:3000/cors-test')
  .then(r => r.json())
  .then(console.log);

// Test CORS with POST
fetch('http://localhost:3000/cors-test', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ message: 'Browser CORS test' })
})
  .then(r => r.json())
  .then(console.log);
```

## Key Takeaways

1. **Fluent API** - Clean method chaining for plugin configuration
2. **Smart Defaults** - Sensible defaults for all plugins
3. **Flexibility** - Customize any plugin with options
4. **Production Ready** - All essential plugins configured
5. **Developer Experience** - Simple and intuitive API

## Next Steps

After understanding this fluent API example, you can explore:

- [Plugins Example](./plugins-example.md) - Detailed plugin configuration
- [Dual Runtime Example](./dual-runtime.md) - Node.js and Bun support
- [Advanced E-commerce](../intermediate/advanced-ecommerce.md) - Real-world application

## Related Examples

- [Plugins Example](./plugins-example.md) - Detailed plugin configuration
- [Simple CRUD](../basic/simple-crud.md) - Basic CRUD operations
- [Hello World](../basic/hello-world.md) - Basic API concepts

---

**The fluent API makes SyntroJS even more developer-friendly with clean method chaining!** 🚀
