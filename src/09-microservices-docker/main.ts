/**
 * Microservices Architecture
 * 
 * Starts API Gateway and all microservices
 */

import { main } from './gateway/api-gateway';
import { startUserService } from './microservices/user/user-service';
import { startProductService } from './microservices/product/product-service';
import { startOrderService } from './microservices/order/order-service';

async function start() {
  // Start all microservices first
  await startUserService();
  await startProductService();
  await startOrderService();

  // Start gateway
  await main();

  console.log(`
🎉 Microservices Architecture Running!

📡 Architecture:
   Gateway (HTTP) → NATS → Microservices
   
✅ Services Running:
   - API Gateway on port 3000
   - User Service
   - Product Service
   - Order Service

💡 Test:
   curl http://localhost:3000/api/users
   curl http://localhost:3000/api/products
  `);
}

start().catch(console.error);
