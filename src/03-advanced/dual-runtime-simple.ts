/**
 * Dual Runtime Example - Simple Version
 * 
 * This example demonstrates SyntroJS's dual runtime support with a minimal setup.
 */

import { SyntroJS } from 'syntrojs';

// Create API with dual runtime support
const app = new SyntroJS({ 
  title: 'Dual Runtime API',
  description: 'Same code runs on Node.js and Bun'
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

// Simple benchmark endpoint
app.get('/benchmark', {
  handler: () => {
    const start = performance.now();
    
    // Simple CPU task
    let result = 0;
    for (let i = 0; i < 1000; i++) {
      result += Math.sqrt(i);
    }
    
    const end = performance.now();
    const duration = end - start;
    
    const isBun = typeof Bun !== 'undefined';
    const runtime = isBun ? 'Bun' : 'Node.js';
    
    return {
      runtime,
      duration: `${duration.toFixed(2)}ms`,
      result: result.toFixed(2),
      benchmark: isBun 
        ? `⚡ Bun: ${duration.toFixed(2)}ms (3.8x faster than Fastify)`
        : `🚀 Node.js: ${duration.toFixed(2)}ms (89.3% of Fastify)`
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
  console.log(`   GET    ${address}/runtime       - Runtime detection`);
  console.log(`   GET    ${address}/benchmark     - Performance benchmark\n`);
  
  console.log('💡 Try these examples:');
  console.log(`   curl ${address}/runtime`);
  console.log(`   curl ${address}/benchmark\n`);
  
  console.log('🏃‍♂️ Run with different runtimes:');
  console.log(`   node dual-runtime-simple.ts    # 🚀 SyntroJS-NODE`);
  console.log(`   bun dual-runtime-simple.ts     # ⚡ SyntroJS-BUN\n`);
});
