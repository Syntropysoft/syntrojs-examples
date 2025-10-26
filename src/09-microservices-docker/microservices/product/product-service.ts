/**
 * Product Microservice
 */

import { connect, NatsConnection, StringCodec } from 'nats';

// NATS client
let nats: NatsConnection | null = null;
const sc = StringCodec();

async function getNATS(): Promise<NatsConnection> {
  if (!nats) {
    const natsUrl = process.env.NATS_URL || 'nats://localhost:4222';
    nats = await connect({ servers: natsUrl });
    console.log(`🔗 Product Service connected to NATS at ${natsUrl}`);
  }
  return nats;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Phone', price: 699.99 },
];

export async function startProductService() {
  const nc = await getNATS();

  // Subscribe to product service requests
  const sub = nc.subscribe('product-service.getAll');
  (async () => {
    for await (const msg of sub) {
      const response = { success: true, data: products };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  const subById = nc.subscribe('product-service.getById');
  (async () => {
    for await (const msg of subById) {
      const data = JSON.parse(sc.decode(msg.data));
      const product = products.find(p => p.id === Number(data.id));
      const response = product ? { success: true, data: product } : { success: false, error: 'Not found' };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  const subCreate = nc.subscribe('product-service.create');
  (async () => {
    for await (const msg of subCreate) {
      const data = JSON.parse(sc.decode(msg.data));
      const product: Product = { id: products.length + 1, name: data.name, price: data.price };
      products.push(product);
      const response = { success: true, data: product };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  console.log('✅ Product Service started and subscribed to NATS');
}
