/**
 * SyntroJS HTTP Server for Benchmarking
 * Measures latencies with our framework
 */

import { SyntroJS } from 'syntrojs';

// @ts-ignore
const runtime = typeof Bun !== 'undefined' ? 'Bun' : 'Node.js';
console.log(`🚀 Starting SyntroJS Server (${runtime})...`);

const app = new SyntroJS({
  title: 'SyntroJS Bench',
});

// Simple ping endpoint - minimal
app.get('/ping', {
  handler: async () => {
    return { message: 'pong' };
  },
});

// Users endpoint - minimal
app.get('/users', {
  handler: async () => {
    return [
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' },
      { id: 3, name: 'Bob' },
    ];
  },
});

// Single user endpoint - minimal, no validation
app.get('/users/:id', {
  handler: async ({ params }) => {
    const id = parseInt((params as any).id, 10);
    const users: Record<number, { id: number; name: string }> = {
      1: { id: 1, name: 'John' },
      2: { id: 2, name: 'Jane' },
      3: { id: 3, name: 'Bob' },
    };
    return users[id] || { error: 'Not found' };
  },
});

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT).then((address) => {
  console.log(`✅ SyntroJS server running on ${address}`);
  console.log(`📊 Endpoints:`);
  console.log(`   GET http://localhost:${PORT}/ping`);
  console.log(`   GET http://localhost:${PORT}/users`);
  console.log(`   GET http://localhost:${PORT}/users/:id`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down...');
  process.exit(0);
});
