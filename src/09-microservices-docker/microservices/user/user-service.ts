/**
 * User Microservice
 */

import { connect, NatsConnection, StringCodec } from 'nats';

// NATS client
let nats: NatsConnection | null = null;
const sc = StringCodec();

async function getNATS(): Promise<NatsConnection> {
  if (!nats) {
    const natsUrl = process.env.NATS_URL || 'nats://localhost:4222';
    nats = await connect({ servers: natsUrl });
    console.log(`🔗 User Service connected to NATS at ${natsUrl}`);
  }
  return nats;
}

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

export async function startUserService() {
  const nc = await getNATS();

  // Subscribe to user service requests
  const sub = nc.subscribe('user-service.getAll');
  (async () => {
    for await (const msg of sub) {
      const response = { success: true, data: users };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  const subById = nc.subscribe('user-service.getById');
  (async () => {
    for await (const msg of subById) {
      const data = JSON.parse(sc.decode(msg.data));
      const user = users.find(u => u.id === Number(data.id));
      const response = user ? { success: true, data: user } : { success: false, error: 'Not found' };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  const subCreate = nc.subscribe('user-service.create');
  (async () => {
    for await (const msg of subCreate) {
      const data = JSON.parse(sc.decode(msg.data));
      const user: User = { id: users.length + 1, name: data.name, email: data.email };
      users.push(user);
      const response = { success: true, data: user };
      msg.respond(sc.encode(JSON.stringify(response)));
    }
  })();

  console.log('✅ User Service started and subscribed to NATS');
}
