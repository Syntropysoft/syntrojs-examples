/**
 * Order Service Entry Point
 */

import { startOrderService } from './order-service';

async function main() {
  await startOrderService();
  
  // Keep the process alive
  process.on('SIGINT', () => {
    console.log('👋 Order Service shutting down...');
    process.exit(0);
  });
  
  console.log('🔄 Order Service running, waiting for requests...');
}

main().catch(console.error);
