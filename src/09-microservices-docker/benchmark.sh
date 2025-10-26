#!/bin/bash

# Benchmark Script for Bun vs Node.js Microservices
# Usage: ./benchmark.sh [bun|node]

set -e

RUNTIME=${1:-bun}
RESULTS_DIR="benchmark-results"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

echo "🚀 Starting benchmark for $RUNTIME runtime..."

# Create results directory
mkdir -p $RESULTS_DIR

# Function to cleanup
cleanup() {
    echo "🧹 Cleaning up..."
    if [ "$RUNTIME" = "bun" ]; then
        docker-compose -f docker-compose.yml down
    else
        docker-compose -f docker-compose.node.yml down
    fi
}

# Trap cleanup on exit
trap cleanup EXIT

# Start services
echo "🐳 Starting $RUNTIME services..."
if [ "$RUNTIME" = "bun" ]; then
    docker-compose -f docker-compose.yml up -d --build
else
    docker-compose -f docker-compose.node.yml up -d --build
fi

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 30

# Check if services are running
echo "🔍 Checking service health..."
curl -f http://localhost:3000/health || {
    echo "❌ Services not ready, exiting..."
    exit 1
}

# Install Artillery if not present
if ! command -v artillery &> /dev/null; then
    echo "📦 Installing Artillery..."
    npm install -g artillery
fi

# Run benchmark
echo "⚡ Running load test..."
artillery run artillery-config.yml --output $RESULTS_DIR/${RUNTIME}_${TIMESTAMP}.json

# Generate report
echo "📊 Generating report..."
artillery report $RESULTS_DIR/${RUNTIME}_${TIMESTAMP}.json --output $RESULTS_DIR/${RUNTIME}_${TIMESTAMP}.html

# Collect Docker stats
echo "📈 Collecting Docker stats..."
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.NetIO}}\t{{.BlockIO}}" > $RESULTS_DIR/${RUNTIME}_${TIMESTAMP}_stats.txt

echo "✅ Benchmark completed for $RUNTIME!"
echo "📁 Results saved in: $RESULTS_DIR/${RUNTIME}_${TIMESTAMP}.*"
echo "🌐 HTML Report: $RESULTS_DIR/${RUNTIME}_${TIMESTAMP}.html"
