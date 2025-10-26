/**
 * Authentication API Example
 * 
 * Complete authentication system with:
 * - User registration
 * - Login with JWT
 * - Token verification
 * - Password reset
 */

import { SyntroJS } from 'syntrojs';
import { registerAuthRoutes } from './routes/auth.routes';

async function main() {
  const app = new SyntroJS({
    title: 'Authentication API Example',
    version: '1.0.0',
    description: 'Complete authentication system with JWT tokens',
  });

  // Register authentication routes
  registerAuthRoutes(app);

  // Health check
  app.get('/health', {
    tags: ['Health'],
    summary: 'Health check',
    handler: () => ({
      status: 'healthy',
      service: 'auth-api',
      timestamp: new Date().toISOString(),
    }),
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  console.log(`
🚀 Authentication API running!

📖 Documentation:
   - Swagger UI: http://localhost:${port}/docs
   - ReDoc:      http://localhost:${port}/redoc

🔗 Authentication Endpoints:
   POST   /auth/register         - Register new user
   POST   /auth/login            - Login user
   GET    /auth/me               - Get current user (requires token)
   POST   /auth/forgot-password  - Request password reset
   POST   /auth/reset-password   - Reset password
   GET    /auth/users            - Get all users (requires token)

💡 Example usage:
   # 1. Register a new user
   curl -X POST http://localhost:${port}/auth/register \\
     -H "Content-Type: application/json" \\
     -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

   # 2. Login and get token
   curl -X POST http://localhost:${port}/auth/login \\
     -H "Content-Type: application/json" \\
     -d '{"email":"john@example.com","password":"password123"}'

   # 3. Access protected route with token
   curl http://localhost:${port}/auth/me \\
     -H "Authorization: Bearer YOUR_TOKEN_HERE"

🔐 Security Features:
   ✅ JWT token-based authentication
   ✅ Password hashing
   ✅ Token verification
   ✅ Protected routes
   ✅ Password reset flow

📝 Token Format:
   Include token in Authorization header:
   Authorization: Bearer <token>

   The token contains user information and is used to verify identity
   across protected endpoints.
  `);
}

main().catch((error) => {
  console.error('❌ Error starting server:', error);
  process.exit(1);
});
