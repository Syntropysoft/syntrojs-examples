/**
 * Order Microservice
 */

import { connect, NatsConnection, StringCodec } from 'nats';

// NATS client
let nats: NatsConnection | null = null;
const sc = StringCodec();

async function getNATS(): Promise<NatsConnection> {
  if (!nats) {
    const natsUrl = process.env.NATS_URL || 'nats://localhost:4222';
    nats = await connect({ servers: natsUrl });
    console.log(`🔗 Order Service connected to NATS at ${natsUrl}`);
  }
  return nats;
}

interface Order {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  status: string;
}

const orders: Order[] = [];

export async function startOrderService() {
  const nc = await getNATS();

  // Subscribe to order service requests
  const sub = nc.subscribe('order-service.getAll');
  (async () => {
    for await (const msg of sub) {
      const response = { success: true, data: orders };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  const subCreate = nc.subscribe('order-service.create');
  (async () => {
    for await (const msg of subCreate) {
      const data = JSON.parse(sc.decode(msg.data));
      const order: Order = {
        id: orders.length + 1,
        userId: data.userId,
        productId: data.productId,
        quantity: data.quantity,
        status: 'pending',
      };
      orders.push(order);
      const response = { success: true, data: order };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  console.log('✅ Order Service started and subscribed to NATS');
}
