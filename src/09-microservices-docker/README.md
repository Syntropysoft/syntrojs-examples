# Microservices with Docker 🐳

> **Complete microservices architecture** - API Gateway + 3 microservices + NATS + PostgreSQL

## 📊 Performance Benchmarks

**NEW**: We've run comprehensive performance benchmarks comparing Bun vs Node.js! 

📈 **[View Detailed Benchmarks →](./BENCHMARKS.md)**

**Quick Summary**:
- 🏆 **Bun** wins overall: Better P95 consistency (76% faster)
- 🥈 **Node.js** better for edge cases: Better tail latency (P99 is 57% better)
- Both achieve ~87.5% success rate at 160+ req/s sustained load

## Overview

This example demonstrates a complete microservices architecture running in Docker containers with:
- **API Gateway** - Routes HTTP requests
- **3 Microservices** - User, Product, Order services
- **NATS** - Message broker
- **PostgreSQL** - Database
- **Docker** - Container orchestration

## Architecture

```
Client → API Gateway (HTTP) → NATS → Microservices → PostgreSQL
```

### Services

1. **API Gateway** (Port 3000)
   - HTTP interface
   - Routes requests to microservices
   - Exposes Swagger documentation

2. **User Service** (Port 3001)
   - User management
   - Creates, reads user data

3. **Product Service** (Port 3002)
   - Product catalog
   - Product CRUD operations

4. **Order Service** (Port 3003)
   - Order management
   - Creates and tracks orders

5. **NATS** (Port 4222)
   - Message broker
   - Service communication

6. **PostgreSQL** (Port 5432)
   - Database
   - Persists data

## Quick Start

### Option 1: Step-by-Step Setup (Recommended)

```bash
# 1. Install dependencies
npm install

# 2. Start NATS and PostgreSQL first
npm run docker:nats:up

# 3. Wait a few seconds for NATS to be ready, then start services

# For Bun runtime:
npm run docker:services:up:bun

# OR for Node.js runtime:
npm run docker:services:up:node

# 4. Stop everything when done
npm run docker:all:down
```

### Option 2: Run with Docker Compose (All at once)

```bash
# Start all services
npm run docker:up:bun

# Or manually
cd src/09-microservices-docker
docker compose up --build

# Stop all services
npm run docker:down:bun
```

### Option 3: Run Locally (Development)

```bash
# Start all services in one terminal
npm run start:all
```

## Access the Services

### API Gateway
- Swagger UI: http://localhost:3000/docs
- ReDoc: http://localhost:3000/redoc

### Endpoints

```bash
# Users
curl http://localhost:3000/api/users
curl http://localhost:3000/api/users/1
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'

# Products
curl http://localhost:3000/api/products
curl http://localhost:3000/api/products/1
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"MacBook","price":1999.99}'

# Orders
curl http://localhost:3000/api/orders
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"userId":1,"productId":1,"quantity":2}'
```

## Docker Configuration

### docker-compose.yml

```yaml
services:
  gateway:      # API Gateway
  user-service: # User microservice
  product-service: # Product microservice
  order-service: # Order microservice
  nats:        # Message broker
  postgres:    # Database
```

### Environment Variables

**Database Connection:**
- Host: 192.168.1.10:5432
- User: postgres
- Password: postgres
- Database: postgres

## Project Structure

```
09-microservices-docker/
├── gateway/
│   └── api-gateway.ts    # API Gateway
├── microservices/
│   ├── user/
│   │   └── user-service.ts
│   ├── product/
│   │   └── product-service.ts
│   └── order/
│       └── order-service.ts
├── docker/
│   ├── Dockerfile.gateway
│   ├── Dockerfile.user
│   ├── Dockerfile.product
│   └── Dockerfile.order
├── docker-compose.yml
├── main.ts              # Start all services
└── README.md
```

## Benefits

✅ **Scalable** - Scale each service independently  
✅ **Resilient** - Services can fail independently  
✅ **Distributed** - Services can run on different machines  
✅ **Containerized** - Easy deployment with Docker  
✅ **Message-Driven** - Asynchronous communication  
✅ **Database Integration** - PostgreSQL for persistence

## Troubleshooting

### Services Not Starting

If services exit immediately, try the step-by-step approach:

```bash
# 1. Clean up everything
npm run docker:all:down

# 2. Start infrastructure first
npm run docker:nats:up

# 3. Wait 10 seconds for NATS to be ready
sleep 10

# 4. Start services
npm run docker:services:up:bun
```

### Check Service Logs

```bash
# Check individual service logs
docker logs syntrojs-examples-gateway-1
docker logs syntrojs-examples-user-service-1
docker logs syntrojs-examples-product-service-1
docker logs syntrojs-examples-order-service-1
docker logs syntrojs-examples-nats-1
```

### Verify NATS is Running

```bash
# Check NATS status
curl http://localhost:8222/varz

# Should return NATS server info
```

### Common Issues

1. **Gateway can't connect to NATS**: Wait longer for NATS to start
2. **Services exit with code 0**: Check if NATS is running and accessible
3. **Port conflicts**: Make sure ports 3000, 4222, 5432 are available

## 📚 Additional Documentation

- 🎯 **[Standalone Benchmark](./BENCHMARK_STANDALONE.md)** - Clean Bun vs Node.js comparison (RECOMMENDED!)
- 📊 **[Performance Benchmarks](./BENCHMARKS.md)** - Full microservices benchmark
- 🔍 **[Benchmark Analysis](./BENCHMARKS_ANALYSIS.md)** - Bottleneck analysis
- 🚀 **[Faster Alternatives](./FASTER_ALTERNATIVES.md)** - Alternatives to NATS
- 🚀 **[Production Deployment Guide](./DEPLOYMENT.md)** - Deploy to AWS or Railway

## Production Considerations

- Add health checks
- Implement service discovery
- Add load balancing
- Configure volumes for data persistence
- Set up monitoring and logging
- Add authentication
- Implement circuit breakers
- Add distributed tracing
