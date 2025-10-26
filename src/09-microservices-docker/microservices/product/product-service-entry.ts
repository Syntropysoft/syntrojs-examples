/**
 * Product Service Entry Point
 */

import { startProductService } from './product-service';

async function main() {
  await startProductService();
  
  // Keep the process alive
  process.on('SIGINT', () => {
    console.log('👋 Product Service shutting down...');
    process.exit(0);
  });
  
  console.log('🔄 Product Service running, waiting for requests...');
}

main().catch(console.error);
