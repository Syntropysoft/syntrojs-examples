#!/bin/bash

# SyntroJS Examples - Test Coverage Script
# Runs comprehensive tests with coverage reporting

echo "🧪 SyntroJS Examples - Running Tests with Coverage"
echo "=================================================="

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the syntrojs-examples root directory"
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    pnpm install
fi

echo ""
echo "🔍 Running Basic Examples Tests..."
echo "---------------------------------"
pnpm test src/01-basic/ --coverage

echo ""
echo "🔍 Running Intermediate Examples Tests..."
echo "----------------------------------------"
pnpm test src/02-intermediate/ --coverage

echo ""
echo "🔍 Running Advanced Examples Tests..."
echo "------------------------------------"
pnpm test src/03-advanced/ --coverage

echo ""
echo "🔍 Running Testing Examples Tests..."
echo "-----------------------------------"
pnpm test src/04-testing/ --coverage

echo ""
echo "🔍 Running Real-world Examples Tests..."
echo "---------------------------------------"
pnpm test src/05-real-world/ --coverage

echo ""
echo "📊 Generating Coverage Report..."
echo "-------------------------------"
pnpm test:coverage

echo ""
echo "✅ All tests completed!"
echo ""
echo "📈 Coverage Report:"
echo "   - HTML Report: coverage/index.html"
echo "   - JSON Report: coverage/coverage-final.json"
echo "   - LCOV Report: coverage/lcov.info"
echo ""
echo "🎯 To view the HTML coverage report:"
echo "   open coverage/index.html"
echo ""
echo "🚀 To run specific test suites:"
echo "   pnpm test src/01-basic/          # Basic examples"
echo "   pnpm test src/02-intermediate/   # Intermediate examples"
echo "   pnpm test src/04-testing/       # Testing examples"
echo ""
echo "🧬 To run mutation testing:"
echo "   pnpm test:mutation"
echo ""
echo "🎉 Happy testing!"
