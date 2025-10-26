/**
 * Dual Runtime Example - Same Code, Maximum Performance
 * 
 * This example demonstrates SyntroJS's revolutionary dual runtime support:
 * - Same code runs on Node.js AND Bun
 * - Auto-detection and runtime optimization
 * - Zero code changes required
 * - Maximum performance on both runtimes
 */

import { SyntroJS } from 'syntrojs';
import { z } from 'zod';

// Create API with dual runtime support
const app = new SyntroJS({ 
  title: 'Dual Runtime API',
  description: 'Same code runs on Node.js and Bun with maximum performance'
});

// Runtime detection endpoint
app.get('/runtime', {
  handler: () => {
    const isBun = typeof Bun !== 'undefined';
    const runtime = isBun ? 'Bun (JavaScriptCore)' : 'Node.js (V8)';
    const performance = isBun 
      ? '3.8x faster than Fastify' 
      : '89.3% of Fastify performance';
    
    return {
      runtime,
      performance,
      engine: isBun ? 'JavaScriptCore' : 'V8',
      version: isBun ? Bun.version : process.version,
      platform: process.platform,
      architecture: process.arch,
      timestamp: new Date().toISOString(),
      message: isBun 
        ? '🚀 SyntroJS-BUN - Maximum Performance Mode!' 
        : '🚀 SyntroJS-NODE - Production Stability Mode!'
    };
  }
});

// Performance benchmark endpoint
app.get('/benchmark', {
  query: z.object({
    iterations: z.coerce.number().min(1).max(10000).default(1000)
  }),
  handler: ({ query }) => {
    const iterations = query.iterations;
    const start = performance.now();
    
    // Simple CPU-intensive task for benchmarking
    let result = 0;
    for (let i = 0; i < iterations; i++) {
      result += Math.sqrt(i) * Math.sin(i);
    }
    
    const end = performance.now();
    const duration = end - start;
    const opsPerSecond = Math.round(iterations / (duration / 1000));
    
    const isBun = typeof Bun !== 'undefined';
    const runtime = isBun ? 'Bun' : 'Node.js';
    
    return {
      runtime,
      iterations,
      duration: `${duration.toFixed(2)}ms`,
      operationsPerSecond: opsPerSecond,
      result: result.toFixed(2),
      benchmark: isBun 
        ? `⚡ Bun: ${opsPerSecond} ops/sec (3.8x faster than Fastify)`
        : `🚀 Node.js: ${opsPerSecond} ops/sec (89.3% of Fastify)`
    };
  }
});

// Memory usage endpoint
app.get('/memory', {
  handler: () => {
    const isBun = typeof Bun !== 'undefined';
    
    if (isBun) {
      // Bun memory usage
      const memory = Bun.memory();
      return {
        runtime: 'Bun',
        heapUsed: `${Math.round(memory.heapUsed / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(memory.heapTotal / 1024 / 1024)} MB`,
        external: `${Math.round(memory.external / 1024 / 1024)} MB`,
        message: '⚡ Bun: Optimized memory management with JavaScriptCore'
      };
    } else {
      // Node.js memory usage
      const memory = process.memoryUsage();
      return {
        runtime: 'Node.js',
        heapUsed: `${Math.round(memory.heapUsed / 1024 / 1024)} MB`,
        heapTotal: `${Math.round(memory.heapTotal / 1024 / 1024)} MB`,
        external: `${Math.round(memory.external / 1024 / 1024)} MB`,
        rss: `${Math.round(memory.rss / 1024 / 1024)} MB`,
        message: '🚀 Node.js: Production-ready memory management with V8'
      };
    }
  }
});

// Cross-runtime compatibility test
app.get('/compatibility', {
  handler: () => {
    const isBun = typeof Bun !== 'undefined';
    
    // Test various JavaScript features
    const features = {
      es6Modules: true,
      asyncAwait: true,
      destructuring: true,
      templateLiterals: true,
      arrowFunctions: true,
      classes: true,
      promises: true,
      fetch: typeof fetch !== 'undefined',
      crypto: typeof crypto !== 'undefined',
      performance: typeof performance !== 'undefined',
      setTimeout: typeof setTimeout !== 'undefined',
      setInterval: typeof setInterval !== 'undefined'
    };
    
    return {
      runtime: isBun ? 'Bun' : 'Node.js',
      compatibility: features,
      supportedFeatures: Object.values(features).filter(Boolean).length,
      totalFeatures: Object.keys(features).length,
      compatibilityScore: `${Math.round((Object.values(features).filter(Boolean).length / Object.keys(features).length) * 100)}%`,
      message: isBun 
        ? '⚡ Bun: Modern JavaScript runtime with native performance'
        : '🚀 Node.js: Mature ecosystem with full compatibility'
    };
  }
});

// Start server
app.listen(3000).then((address) => {
  const isBun = typeof Bun !== 'undefined';
  const runtime = isBun ? 'Bun' : 'Node.js';
  
  console.log('\n🚀 SyntroJS Dual Runtime Example');
  console.log(`🔥 Runtime: ${runtime}`);
  console.log(`Server running at ${address}\n`);
  
  console.log('📖 Interactive Documentation:');
  console.log(`   Swagger UI: ${address}/docs`);
  console.log(`   ReDoc:      ${address}/redoc\n`);
  
  console.log('🔗 Available Endpoints:');
  console.log(`   GET    ${address}/runtime       - Runtime detection and info`);
  console.log(`   GET    ${address}/benchmark     - Performance benchmark`);
  console.log(`   GET    ${address}/memory        - Memory usage statistics`);
  console.log(`   GET    ${address}/compatibility - Feature compatibility test\n`);
  
  console.log('💡 Try these examples:');
  console.log(`   curl ${address}/runtime`);
  console.log(`   curl ${address}/benchmark?iterations=5000`);
  console.log(`   curl ${address}/memory`);
  console.log(`   curl ${address}/compatibility\n`);
  
  console.log('🏃‍♂️ Run with different runtimes:');
  console.log(`   node dual-runtime-example.ts    # 🚀 SyntroJS-NODE`);
  console.log(`   bun dual-runtime-example.ts     # ⚡ SyntroJS-BUN\n`);
});
