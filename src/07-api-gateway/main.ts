/**
 * Main Entry Point
 * 
 * Starts the API Gateway and registers microservices
 */

import { main } from './gateway/api-gateway';
import { startUserService } from './services/user-service';

async function start() {
  // Start the API Gateway
  await main();
  
  // Start the User Microservice
  await startUserService();
  
  console.log(`
🎉 Complete API Gateway with NATS is running!

Architecture:
┌─────────────────┐
│   API Gateway   │ (HTTP Interface)
└────────┬────────┘
         │ NATS
         ↓
┌─────────────────┐
│ User Service    │ (Business Logic)
└─────────────────┘

The gateway routes HTTP requests to microservices via NATS messaging.
  `);
}

start().catch((error) => {
  console.error('❌ Error starting services:', error);
  process.exit(1);
});
