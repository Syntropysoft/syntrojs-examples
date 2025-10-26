#!/bin/bash

# Compare Benchmark Results Script
# Usage: ./compare-results.sh

set -e

RESULTS_DIR="benchmark-results"

echo "📊 Comparing Bun vs Node.js Benchmark Results..."

# Check if results exist
if [ ! -d "$RESULTS_DIR" ]; then
    echo "❌ No benchmark results found. Run benchmarks first:"
    echo "   ./benchmark.sh bun"
    echo "   ./benchmark.sh node"
    exit 1
fi

# Find latest results
BUN_RESULT=$(ls -t $RESULTS_DIR/bun_*.json 2>/dev/null | head -1)
NODE_RESULT=$(ls -t $RESULTS_DIR/node_*.json 2>/dev/null | head -1)

if [ -z "$BUN_RESULT" ] || [ -z "$NODE_RESULT" ]; then
    echo "❌ Missing benchmark results. Please run both benchmarks first."
    exit 1
fi

echo "🔍 Found results:"
echo "   Bun:  $BUN_RESULT"
echo "   Node: $NODE_RESULT"

# Extract key metrics using jq
echo ""
echo "📈 PERFORMANCE COMPARISON"
echo "════════════════════════════════════════════════════════════════"

# Total requests
BUN_REQUESTS=$(jq -r '.aggregate.counters."http.requests"' "$BUN_RESULT")
NODE_REQUESTS=$(jq -r '.aggregate.counters."http.requests"' "$NODE_RESULT")

echo "Total Requests:"
echo "  Bun:  $BUN_REQUESTS"
echo "  Node: $NODE_REQUESTS"

# Response times
BUN_P50=$(jq -r '.aggregate.summaries."http.response_time".p50' "$BUN_RESULT")
BUN_P95=$(jq -r '.aggregate.summaries."http.response_time".p95' "$BUN_RESULT")
BUN_P99=$(jq -r '.aggregate.summaries."http.response_time".p99' "$BUN_RESULT")

NODE_P50=$(jq -r '.aggregate.summaries."http.response_time".p50' "$NODE_RESULT")
NODE_P95=$(jq -r '.aggregate.summaries."http.response_time".p95' "$NODE_RESULT")
NODE_P99=$(jq -r '.aggregate.summaries."http.response_time".p99' "$NODE_RESULT")

echo ""
echo "Response Times (ms):"
echo "  P50 (median):"
echo "    Bun:  $BUN_P50"
echo "    Node: $NODE_P50"
echo "  P95:"
echo "    Bun:  $BUN_P95"
echo "    Node: $NODE_P95"
echo "  P99:"
echo "    Bun:  $BUN_P99"
echo "    Node: $NODE_P99"

# Calculate improvement
if [ "$NODE_P50" != "null" ] && [ "$BUN_P50" != "null" ]; then
    IMPROVEMENT=$(echo "scale=2; $NODE_P50 / $BUN_P50" | bc)
    echo ""
    echo "🚀 Bun is ${IMPROVEMENT}x faster than Node.js (P50)"
fi

# Error rates
BUN_ERRORS=$(jq -r '.aggregate.counters."http.codes.200" // 0' "$BUN_RESULT")
NODE_ERRORS=$(jq -r '.aggregate.counters."http.codes.200" // 0' "$NODE_RESULT")

echo ""
echo "Success Rate:"
echo "  Bun:  $BUN_ERRORS requests"
echo "  Node: $NODE_ERRORS requests"

# RPS
BUN_RPS=$(jq -r '.aggregate.rates."http.request_rate"' "$BUN_RESULT")
NODE_RPS=$(jq -r '.aggregate.rates."http.request_rate"' "$NODE_RESULT")

echo ""
echo "Requests Per Second:"
echo "  Bun:  $BUN_RPS"
echo "  Node: $NODE_RPS"

echo ""
echo "📁 Detailed reports available:"
echo "  Bun HTML:  $(ls -t $RESULTS_DIR/bun_*.html 2>/dev/null | head -1)"
echo "  Node HTML: $(ls -t $RESULTS_DIR/node_*.html 2>/dev/null | head -1)"

echo ""
echo "✅ Comparison complete!"
