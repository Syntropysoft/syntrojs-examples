/**
 * Hello World Example
 * 
 * This is the simplest possible SyntroJS application.
 * Perfect for understanding the basic structure and getting started.
 */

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
