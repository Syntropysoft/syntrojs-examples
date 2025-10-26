/**
 * User Service Entry Point
 */

import { startUserService } from './user-service';

async function main() {
  await startUserService();
  
  // Keep the process alive
  process.on('SIGINT', () => {
    console.log('👋 User Service shutting down...');
    process.exit(0);
  });
  
  console.log('🔄 User Service running, waiting for requests...');
}

main().catch(console.error);
