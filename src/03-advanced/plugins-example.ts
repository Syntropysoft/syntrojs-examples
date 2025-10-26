/**
 * Plugins Example with CORS
 * 
 * Demonstrates how to use SyntroJS plugins for production features.
 * Shows CORS, Security Headers, Compression, and Rate Limiting.
 */

import { z } from 'zod';
import {
  SyntroJS,
  registerCompression,
  registerCors,
  registerHelmet,
  registerRateLimit,
} from 'syntrojs';

async function main() {
  const app = new SyntroJS({
    title: 'Plugins Example API',
    version: '1.0.0',
    description: 'API with CORS, Security Headers, Compression, and Rate Limiting',
  });

  // ==============================================
  // 1. CORS Plugin - Essential for browser access
  // ==============================================
  try {
    await registerCors(app.getRawFastify(), {
      origin: '*', // Allow all origins (adjust for production)
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    });
    console.log('✅ CORS enabled - API accessible from browsers');
  } catch (error) {
    console.log('⚠️  CORS plugin not available (install @fastify/cors)');
  }

  // ==============================================
  // 2. Helmet Plugin - Security headers
  // ==============================================
  try {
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
    console.log('✅ Security headers enabled (Helmet)');
  } catch (error) {
    console.log('⚠️  Helmet plugin not available (install @fastify/helmet)');
  }

  // ==============================================
  // 3. Compression Plugin - Performance optimization
  // ==============================================
  try {
    await registerCompression(app.getRawFastify(), {
      threshold: 1024, // Only compress responses > 1KB
      zlibOptions: {
        level: 6, // Compression level (0-9)
      },
    });
    console.log('✅ Response compression enabled');
  } catch (error) {
    console.log('⚠️  Compression plugin not available (install @fastify/compress)');
  }

  // ==============================================
  // 4. Rate Limiting Plugin - Abuse protection
  // ==============================================
  try {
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
    console.log('✅ Rate limiting enabled (100 req/min)');
  } catch (error) {
    console.log('⚠️  Rate Limit plugin not available (install @fastify/rate-limit)');
  }

  // ==============================================
  // API Routes
  // ==============================================

  // Simple endpoint
  app.get('/hello', {
    tags: ['General'],
    summary: 'Hello endpoint',
    description: 'Simple greeting endpoint to test basic functionality',
    handler: () => ({ 
      message: 'Hello, World!',
      timestamp: new Date().toISOString(),
      cors: 'This response includes CORS headers for browser access'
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

  // Large response (will be compressed if threshold is met)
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

  // OPTIONS endpoint for CORS preflight
  app.options('/cors-test', {
    tags: ['CORS'],
    summary: 'CORS preflight endpoint',
    description: 'Handles CORS preflight requests',
    handler: () => ({
      message: 'CORS preflight successful',
      method: 'OPTIONS',
      cors: 'This handles CORS preflight requests',
    }),
  });

  // ==============================================
  // Start Server
  // ==============================================

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 Plugins Example API running!

📖 Documentation:
   - Swagger UI: http://localhost:${port}/docs
   - ReDoc:      http://localhost:${port}/redoc
   - OpenAPI:    http://localhost:${port}/openapi.json

🔧 Test endpoints:
   # Basic functionality
   curl http://localhost:${port}/hello
   
   # CORS test (try from browser console)
   curl http://localhost:${port}/cors-test
   curl -X POST http://localhost:${port}/cors-test -H "Content-Type: application/json" -d '{"message":"CORS test"}'
   
   # Performance test
   curl http://localhost:${port}/large
   
   # Rate limiting test
   curl -X POST http://localhost:${port}/limited -H "Content-Type: application/json" -d '{"message":"rate limit test"}'
   
   # Security headers test
   curl -I http://localhost:${port}/secure

💡 Installed plugins:
   - CORS: Cross-Origin Resource Sharing (essential for browser access)
   - Helmet: Security headers (XSS protection, CSRF, etc.)
   - Compression: Gzip/Brotli compression (performance)
   - Rate Limiting: 100 requests per minute (abuse protection)

🌐 Browser Test:
   Open browser console and try:
   fetch('http://localhost:${port}/cors-test')
     .then(r => r.json())
     .then(console.log)

⚠️  If plugins are not available, install them:
   npm install @fastify/cors @fastify/helmet @fastify/compress @fastify/rate-limit
  `);
}

// Run
main().catch((error) => {
  console.error('❌ Error starting server:', error);
  process.exit(1);
});
