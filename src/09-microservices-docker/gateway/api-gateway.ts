/**
 * API Gateway
 * 
 * Routes HTTP requests to microservices via NATS
 */

console.log('📁 Loading API Gateway...');

import { SyntroJS } from 'syntrojs';
import { z } from 'zod';
import { connect, NatsConnection, StringCodec } from 'nats';

console.log('📦 Imports loaded successfully');

// NATS client
let nats: NatsConnection | null = null;
const sc = StringCodec();

async function getNATS(): Promise<NatsConnection> {
  if (!nats) {
    const natsUrl = process.env.NATS_URL || 'nats://localhost:4222';
    nats = await connect({ servers: natsUrl });
    console.log(`🔗 Connected to NATS at ${natsUrl}`);
  }
  return nats;
}

async function publish(subject: string, data: any): Promise<any> {
  try {
    const nc = await getNATS();
    const response = await nc.request(subject, sc.encode(JSON.stringify(data)), { timeout: 5000 });
    return JSON.parse(sc.decode(response.data));
  } catch (error) {
    console.error(`Error publishing to ${subject}:`, error);
    return { success: false, error: 'Service not available' };
  }
}

async function main() {
  console.log('🚀 Starting API Gateway...');
  
  try {
    // Test NATS connection first
    await getNATS();
    console.log('✅ NATS connection successful');
  } catch (error) {
    console.error('❌ Failed to connect to NATS:', error);
    process.exit(1);
  }

  const app = new SyntroJS({
    title: 'API Gateway',
    version: '1.0.0',
    description: 'API Gateway routing to microservices via NATS',
  });

  // User Service Routes
  app.get('/api/users', {
    tags: ['Users'],
    handler: async () => publish('user-service.getAll', {}),
  });

  app.get('/api/users/:id', {
    tags: ['Users'],
    params: z.object({ id: z.string() }),
    handler: async ({ params }) => publish('user-service.getById', { id: params.id }),
  });

  app.post('/api/users', {
    tags: ['Users'],
    body: z.object({ name: z.string(), email: z.string() }),
    handler: async ({ body }) => publish('user-service.create', body),
  });

  // Product Service Routes
  app.get('/api/products', {
    tags: ['Products'],
    handler: async () => publish('product-service.getAll', {}),
  });

  app.get('/api/products/:id', {
    tags: ['Products'],
    params: z.object({ id: z.string() }),
    handler: async ({ params }) => publish('product-service.getById', { id: params.id }),
  });

  app.post('/api/products', {
    tags: ['Products'],
    body: z.object({ name: z.string(), price: z.number() }),
    handler: async ({ body }) => publish('product-service.create', body),
  });

  // Order Service Routes
  app.get('/api/orders', {
    tags: ['Orders'],
    handler: async () => publish('order-service.getAll', {}),
  });

  app.post('/api/orders', {
    tags: ['Orders'],
    body: z.object({ userId: z.number(), productId: z.number(), quantity: z.number() }),
    handler: async ({ body }) => publish('order-service.create', body),
  });

  // Health check
  app.get('/health', {
    tags: ['Health'],
    handler: () => ({ status: 'healthy', service: 'gateway' }),
  });

  const port = Number(process.env.PORT) || 3000;
  console.log(`🌐 Starting server on port ${port}...`);
  
  await app.listen(port);

  console.log(`\n🚀 API Gateway running on port ${port}`);
  console.log(`📖 Swagger: http://localhost:${port}/docs\n`);

  return { app };
}

console.log('📤 Exporting main function...');
export { main };
console.log('✅ API Gateway module loaded successfully');

// If this file is executed directly, start the gateway
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('🚀 Starting gateway as main script...');
  main().catch(console.error);
}
