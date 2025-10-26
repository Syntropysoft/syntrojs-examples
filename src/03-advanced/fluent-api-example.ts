/**
 * New Fluent API Example with CORS
 * 
 * Demonstrates the new fluent API for configuring plugins automatically.
 * Shows how CORS, Security, Compression, and Rate Limiting can be enabled
 * with simple method chaining.
 */

import { z } from 'zod';
import { SyntroJS } from 'syntrojs';

async function main() {
  // ==============================================
  // NEW FLUENT API - Simple and Powerful
  // ==============================================
  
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

  // Development vs Production example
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

  // ==============================================
  // Start Server
  // ==============================================

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 Fluent API Example running!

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
   
   # Configuration info
   curl http://localhost:${port}/config

💡 New Fluent API Features:
   - .withCors() - CORS with smart defaults
   - .withSecurity() - Security headers (Helmet)
   - .withCompression() - Response compression
   - .withRateLimit() - Rate limiting
   - .withOpenAPI() - Automatic documentation
   - .withLogging() - Request logging

🌐 Browser Test:
   Open browser console and try:
   fetch('http://localhost:${port}/cors-test')
     .then(r => r.json())
     .then(console.log)

✨ All plugins configured with simple method chaining!
  `);
}

// Run
main().catch((error) => {
  console.error('❌ Error starting server:', error);
  process.exit(1);
});
