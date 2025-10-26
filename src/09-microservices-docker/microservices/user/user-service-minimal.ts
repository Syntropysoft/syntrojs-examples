/**
 * Minimal HTTP Server for Benchmarking
 * Pure latency test - no frameworks, no overhead
 */

import { createServer } from 'http';
import { parse } from 'url';

// @ts-ignore
const runtime = typeof Bun !== 'undefined' ? 'Bun' : 'Node.js';
console.log(`🚀 Starting Minimal Server (${runtime})...`);

const server = createServer((req, res) => {
  const parsedUrl = parse(req.url || '', true);
  const pathname = parsedUrl.pathname;

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  // OPTIONS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Routes
  if (pathname === '/ping' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: 'pong' }));
    return;
  }

  if (pathname === '/users' && req.method === 'GET') {
    const users = [
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' },
      { id: 3, name: 'Bob' },
    ];
    res.writeHead(200);
    res.end(JSON.stringify(users));
    return;
  }

  // 404
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

const PORT = Number(process.env.PORT) || 3001;
server.listen(PORT, () => {
  console.log(`✅ Minimal server running on http://localhost:${PORT}`);
  console.log(`📊 Endpoints:`);
  console.log(`   GET http://localhost:${PORT}/ping`);
  console.log(`   GET http://localhost:${PORT}/users`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down...');
  server.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down...');
  server.close();
  process.exit(0);
});
