/**
 * User Microservice
 * 
 * Runs as a separate service and handles user operations via NATS
 */

import { UserMicroservice } from './user.service';
import { nats } from '../gateway/api-gateway';

export async function startUserService() {
  const userService = new UserMicroservice();

  // Subscribe to NATS messages
  nats.subscribe('user-service.getAllUsers', async () => {
    return await userService.getAllUsers();
  });

  nats.subscribe('user-service.getUserById', async (request) => {
    return await userService.getUserById(request.data.id);
  });

  nats.subscribe('user-service.createUser', async (request) => {
    return await userService.createUser(request.data);
  });

  console.log('✅ User Microservice started and listening on NATS');
}
