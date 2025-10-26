# Production Deployment Guide

## 🚀 Deployment Targets

- [AWS](#aws-deployment)
- [Railway](#railway-deployment)

---

## AWS Deployment

### Prerequisites

- AWS Account
- AWS CLI installed and configured
- Docker installed locally
- ECR repository created

### Option 1: AWS ECS/Fargate

#### 1. Create ECR Repositories

```bash
# Set your AWS region and account ID
export AWS_REGION=us-east-1
export AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)

# Create repositories for each service
aws ecr create-repository --repository-name microservices-gateway --region $AWS_REGION
aws ecr create-repository --repository-name microservices-user-service --region $AWS_REGION
aws ecr create-repository --repository-name microservices-product-service --region $AWS_REGION
aws ecr create-repository --repository-name microservices-order-service --region $AWS_REGION
```

#### 2. Build and Push Docker Images

```bash
# Login to ECR
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Build and tag images
docker build -t microservices-gateway -f Dockerfile.gateway .
docker build -t microservices-user-service -f Dockerfile.user .
docker build -t microservices-product-service -f Dockerfile.product .
docker build -t microservices-order-service -f Dockerfile.order .

# Tag for ECR
docker tag microservices-gateway:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-gateway:latest
docker tag microservices-user-service:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-user-service:latest
docker tag microservices-product-service:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-product-service:latest
docker tag microservices-order-service:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-order-service:latest

# Push to ECR
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-gateway:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-user-service:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-product-service:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/microservices-order-service:latest
```

#### 3. Set Up Infrastructure

```bash
# Create NATS and PostgreSQL using AWS RDS/MemoryDB or external managed services
# Then configure environment variables in ECS Task Definitions

# Set environment variables:
# - NATS_URL
# - DATABASE_URL
```

#### 4. Deploy with ECS

```bash
# Create ECS cluster
aws ecs create-cluster --cluster-name microservices-cluster

# Create task definitions (one for each service)
# Use the AWS Console or CLI to create task definitions with:
# - Image URIs from ECR
# - Environment variables
# - Resource limits
# - Network configuration

# Create services
aws ecs create-service \
  --cluster microservices-cluster \
  --service-name gateway \
  --task-definition gateway \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx],securityGroups=[sg-xxx],assignPublicIp=ENABLED}"
```

### Option 2: AWS App Runner

```yaml
# apprunner.yaml
version: 1.0
runtime: docker
build:
  commands:
    build:
      - echo "Building microservices..."
run:
  runtime-version: latest
  command: npm start
  network:
    port: 3000
    env: PORT
  env:
    - name: NATS_URL
      value: "nats://your-nats-endpoint:4222"
    - name: DATABASE_URL
      value: "postgresql://user:password@endpoint:5432/db"
```

---

## Railway Deployment

### Prerequisites

- Railway account
- Railway CLI installed

### Deploy Services

#### 1. Install Railway CLI

```bash
npm install -g @railway/cli
```

#### 2. Login to Railway

```bash
railway login
```

#### 3. Initialize Project

```bash
cd src/09-microservices-docker
railway init
```

#### 4. Deploy Gateway

```bash
# Create a new service
railway up --service gateway

# Set environment variables
railway variables set NATS_URL="nats://your-nats-endpoint:4222"
railway variables set DATABASE_URL="postgresql://user:password@endpoint:5432/db"

# Deploy
railway up
```

#### 5. Deploy Microservices

Repeat for each service:

```bash
# User Service
railway link --service user-service
railway variables set NATS_URL="nats://your-nats-endpoint:4222"
railway up

# Product Service
railway link --service product-service
railway variables set NATS_URL="nats://your-nats-endpoint:4222"
railway up

# Order Service
railway link --service order-service
railway variables set NATS_URL="nats://your-nats-endpoint:4222"
railway up
```

### Railway Configuration

Create `railway.json`:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "DOCKERFILE",
    "dockerfilePath": "Dockerfile.gateway"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

---

## 🐳 Using Docker Compose in Cloud

For simpler deployments, you can use Docker Compose on any cloud provider:

### AWS EC2

```bash
# Install Docker on EC2
sudo yum update -y
sudo yum install docker -y
sudo service docker start

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Clone and deploy
git clone <your-repo>
cd src/09-microservices-docker
docker-compose up -d
```

### Google Cloud Platform (GCE)

```bash
# Create VM instance
gcloud compute instances create microservices-vm \
  --machine-type=e2-medium \
  --boot-disk-size=20GB \
  --image-family=cos-stable \
  --image-project=cos-cloud

# SSH into instance
gcloud compute ssh microservices-vm

# Install Docker
curl -fsSL https://get.docker.com | sh

# Deploy services
# (follow same steps as AWS EC2)
```

---

## 📊 Load Testing in Production

After deployment, run the same Artillery benchmarks:

```bash
# Install Artillery
npm install -g artillery

# Update artillery-config.yml with your production URL
# Then run:
artillery run artillery-config.yml > production-results.txt
```

Compare production results with local benchmarks!

---

## 🔐 Environment Variables

Required for all deployments:

```bash
NATS_URL=nats://your-nats-endpoint:4222
DATABASE_URL=postgresql://user:password@endpoint:5432/db
PORT=3000
```

Optional:
```bash
LOG_LEVEL=info
ENVIRONMENT=production
```

---

## 🎯 Monitoring & Observability

Recommended tools for production:

### AWS
- CloudWatch for logs and metrics
- X-Ray for distributed tracing
- Application Load Balancer for HTTP routing

### Railway
- Built-in metrics and logs
- Railway Vitals for monitoring
- Environment variables for secrets

### General
- Datadog / New Relic for APM
- Sentry for error tracking
- Grafana + Prometheus for metrics

---

## 🚨 Production Checklist

- [ ] Set up proper logging
- [ ] Configure health checks
- [ ] Set up auto-scaling policies
- [ ] Configure backup strategy for PostgreSQL
- [ ] Set up monitoring and alerting
- [ ] Configure SSL/TLS certificates
- [ ] Set up CI/CD pipeline
- [ ] Document rollback procedures
- [ ] Perform load testing
- [ ] Set up disaster recovery plan

---

## 🆘 Troubleshooting

### Services won't start
- Check environment variables
- Verify NATS is accessible
- Check database connection

### High latency in production
- Check database query performance
- Verify NATS connection pooling
- Consider adding caching layer

### Connection timeouts
- Check security group / firewall rules
- Verify NATS is reachable from all services
- Check network latency between services

---

**Ready to deploy?** Choose your platform and follow the guide! 🚀
