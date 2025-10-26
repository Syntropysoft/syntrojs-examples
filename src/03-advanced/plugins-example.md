# Plugins Example 🔌

> **Production-ready Plugin Configuration** - CORS, Security, Compression, and Rate Limiting

## Overview

This comprehensive example demonstrates how to use SyntroJS plugins for production-ready APIs. Learn how to configure CORS, security headers, compression, and rate limiting with detailed examples.

## What You'll Learn

- ✅ **CORS Configuration** - Essential for browser-based applications
- ✅ **Security Headers** - Protection against common web vulnerabilities
- ✅ **Response Compression** - Performance optimization for large responses
- ✅ **Rate Limiting** - Protection against abuse and DoS attacks
- ✅ **Plugin Management** - How to handle optional dependencies gracefully
- ✅ **Production Readiness** - Real-world API configuration patterns

## Quick Start

### 1. Install SyntroJS

```bash
npm install syntrojs zod @fastify/cors @fastify/helmet @fastify/compress @fastify/rate-limit
```

### 2. Create Your Plugin-Enabled API

```javascript
import { SyntroJS } from 'syntrojs';

const app = new SyntroJS({
  title: 'Plugins Example API',
  version: '1.0.0',
  description: 'API demonstrating SyntroJS plugins',
});

// Register plugins
await registerCors(app.getRawFastify(), {
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
});

await registerHelmet(app.getRawFastify());
await registerCompression(app.getRawFastify());
await registerRateLimit(app.getRawFastify());

app.get('/hello', {
  handler: () => ({ message: 'Hello, World!' })
});

await app.listen(3000);
```

### 3. Run the Example

```bash
# Run the example
npx tsx src/03-advanced/plugins-example.ts

# Or with npm
npm run dev src/03-advanced/plugins-example.ts
```

The server will start on `http://localhost:3000` with all plugins enabled.

## API Endpoints

### GET `/hello`
Basic greeting endpoint to test functionality.

**Response:**
```json
{
  "message": "Hello, World!",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "cors": "This response includes CORS headers for browser access"
}
```

### GET `/cors-test`
Endpoint specifically designed to test CORS functionality.

**Response:**
```json
{
  "message": "CORS is working!",
  "origin": "This endpoint can be called from any origin",
  "methods": ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  "headers": ["Content-Type", "Authorization", "X-Requested-With"],
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### POST `/cors-test`
Test CORS with POST method.

**Request Body:**
```json
{
  "message": "CORS test",
  "data": { "any": "data" }
}
```

**Response:**
```json
{
  "received": "CORS test",
  "data": { "any": "data" },
  "method": "POST",
  "cors": "CORS POST request successful",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### GET `/large`
Returns a large response to test compression.

**Response:**
```json
{
  "message": "Large response with compression",
  "data": [/* 1000 items */],
  "compression": "This response should be compressed if > 1KB"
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
  "rateLimit": "This endpoint is rate-limited to 100 requests per minute"
}
```

### GET `/secure`
Tests security headers provided by Helmet.

**Response:**
```json
{
  "message": "Check response headers for security headers (Helmet)",
  "headers": [
    "X-Content-Type-Options",
    "X-Frame-Options",
    "X-XSS-Protection",
    "Strict-Transport-Security",
    "Content-Security-Policy"
  ],
  "security": "This endpoint includes security headers",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Key Concepts

### CORS Configuration

```typescript
await registerCors(app.getRawFastify(), {
  origin: '*', // Allow all origins (adjust for production)
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
});
```

**Production CORS Configuration:**
```typescript
await registerCors(app.getRawFastify(), {
  origin: ['https://yourdomain.com', 'https://app.yourdomain.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
```

### Security Headers (Helmet)

```typescript
await registerHelmet(app.getRawFastify(), {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
});
```

### Response Compression

```typescript
await registerCompression(app.getRawFastify(), {
  threshold: 1024, // Only compress responses > 1KB
  zlibOptions: {
    level: 6, // Compression level (0-9)
  },
});
```

### Rate Limiting

```typescript
await registerRateLimit(app.getRawFastify(), {
  max: 100, // Maximum 100 requests
  timeWindow: '1 minute', // Per 1 minute
  addHeaders: {
    'x-ratelimit-limit': true,
    'x-ratelimit-remaining': true,
    'x-ratelimit-reset': true,
    'retry-after': true,
  },
});
```

## Complete Example

```typescript
import { SyntroJS } from 'syntrojs';
import { z } from 'zod';

async function main() {
  const app = new SyntroJS({
    title: 'Plugins Example API',
    version: '1.0.0',
    description: 'API demonstrating SyntroJS plugins',
  });

  // Register plugins
  await registerCors(app.getRawFastify(), {
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  });

  await registerHelmet(app.getRawFastify());
  await registerCompression(app.getRawFastify());
  await registerRateLimit(app.getRawFastify());

  // Simple endpoint
  app.get('/hello', {
    tags: ['General'],
    summary: 'Hello endpoint',
    description: 'Simple greeting endpoint to test basic functionality',
    handler: () => ({
      message: 'Hello, World!',
      timestamp: new Date().toISOString(),
      cors: 'This response includes CORS headers for browser access',
    }),
  });

  // CORS test endpoint
  app.get('/cors-test', {
    tags: ['CORS'],
    summary: 'CORS test endpoint',
    description: 'Endpoint specifically designed to test CORS functionality',
    handler: () => ({
      message: 'CORS is working!',
      origin: 'This endpoint can be called from any origin',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      headers: ['Content-Type', 'Authorization', 'X-Requested-With'],
      timestamp: new Date().toISOString(),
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
    }),
  });

  // Large response (will be compressed)
  app.get('/large', {
    tags: ['Performance'],
    summary: 'Large response (tests compression)',
    description: 'Returns a large response to test compression functionality',
    handler: () => ({
      message: 'Large response with compression',
      data: Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        name: `Item ${i}`,
        description: 'This is a large response to test compression',
        timestamp: new Date().toISOString(),
      })),
      compression: 'This response should be compressed if > 1KB',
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
    }),
  });

  // Security headers test
  app.get('/secure', {
    tags: ['Security'],
    summary: 'Tests security headers',
    description: 'Endpoint to test security headers provided by Helmet',
    handler: () => ({
      message: 'Check response headers for security headers (Helmet)',
      headers: [
        'X-Content-Type-Options',
        'X-Frame-Options',
        'X-XSS-Protection',
        'Strict-Transport-Security',
        'Content-Security-Policy',
      ],
      security: 'This endpoint includes security headers',
      timestamp: new Date().toISOString(),
    }),
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 Plugins Example running!

📖 Documentation:
   - Swagger UI: http://localhost:${port}/docs
   - ReDoc:      http://localhost:${port}/redoc
   - OpenAPI:    http://localhost:${port}/openapi.json

🔧 Test endpoints:
   curl http://localhost:${port}/hello
   curl http://localhost:${port}/cors-test
   curl http://localhost:${port}/large
  `);
}

main().catch((error) => {
  console.error('❌ Error starting server:', error);
  process.exit(1);
});
```

## Testing

### Browser Testing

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

### Command Line Testing

```bash
# Test basic functionality
curl http://localhost:3000/hello

# Test CORS headers
curl -H "Origin: http://localhost:3000" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS \
     http://localhost:3000/cors-test

# Test compression
curl -H "Accept-Encoding: gzip" http://localhost:3000/large

# Test rate limiting
for i in {1..5}; do
  curl -X POST http://localhost:3000/limited \
       -H "Content-Type: application/json" \
       -d '{"message":"test '$i'"}'
done

# Test security headers
curl -I http://localhost:3000/secure
```

## Plugin Management

### Graceful Plugin Loading

```typescript
try {
  await registerCors(app.getRawFastify(), options);
  console.log('✅ CORS enabled');
} catch (error) {
  console.log('⚠️  CORS plugin not available (install @fastify/cors)');
}
```

### Required Dependencies

```bash
# Install all plugin dependencies
npm install @fastify/cors @fastify/helmet @fastify/compress @fastify/rate-limit

# Or install individually
npm install @fastify/cors        # CORS support
npm install @fastify/helmet      # Security headers
npm install @fastify/compress    # Response compression
npm install @fastify/rate-limit  # Rate limiting
```

## Production Considerations

### CORS Security

- **Never use `origin: '*'` in production**
- **Specify exact domains** that should access your API
- **Use environment variables** for different environments

```typescript
const allowedOrigins = process.env.NODE_ENV === 'production' 
  ? ['https://yourdomain.com']
  : ['http://localhost:3000', 'http://localhost:3001'];

await registerCors(app.getRawFastify(), {
  origin: allowedOrigins,
  credentials: true,
});
```

### Rate Limiting Strategy

- **Different limits for different endpoints**
- **IP-based and user-based limiting**
- **Graceful degradation**

```typescript
// Different rate limits for different routes
await registerRateLimit(app.getRawFastify(), {
  max: 1000, // Higher limit for read operations
  timeWindow: '1 minute',
});

// Stricter limits for write operations
app.post('/api/write', {
  // ... route config
  rateLimit: {
    max: 10,
    timeWindow: '1 minute',
  }
});
```

### Security Headers

- **Content Security Policy** for XSS protection
- **HSTS** for HTTPS enforcement
- **Frame Options** for clickjacking protection

## Performance Impact

### Compression Benefits

- **Reduces bandwidth usage** by 60-80%
- **Improves page load times**
- **Reduces server costs**

### Rate Limiting Benefits

- **Prevents abuse** and DoS attacks
- **Ensures fair usage** of resources
- **Protects against** brute force attacks

## Key Takeaways

1. **Plugin Configuration** - Configure plugins before defining routes
2. **CORS Setup** - Essential for browser-based applications
3. **Security Headers** - Protect against common vulnerabilities
4. **Compression** - Automatic optimization for large responses
5. **Rate Limiting** - Protect against abuse and DoS attacks
6. **Production Ready** - All essential plugins configured

## Next Steps

After understanding this plugins example, you can explore:

- [Fluent API Example](./fluent-api-example.md) - Method chaining for plugins
- [Dual Runtime Example](./dual-runtime.md) - Node.js and Bun support
- [Advanced E-commerce](../intermediate/advanced-ecommerce.md) - Real-world application

## Related Examples

- [Fluent API Example](./fluent-api-example.md) - Clean method chaining
- [Simple CRUD](../basic/simple-crud.md) - Basic CRUD operations
- [Hello World](../basic/hello-world.md) - Basic API concepts

---

**SyntroJS plugins make your API production-ready with essential security and performance features!** 🚀
