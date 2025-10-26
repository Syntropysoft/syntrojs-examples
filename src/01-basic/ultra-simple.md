# Ultra Simple Example ⚡

> **The absolute minimum SyntroJS API** - Just 4 lines of code to get started

## Overview

This example demonstrates the absolute minimum SyntroJS API possible. With just 4 lines of code, you'll have a fully functional API with automatic documentation, validation, and high performance.

## What You'll Learn

- ✅ The absolute minimum SyntroJS setup
- ✅ How SyntroJS handles everything automatically
- ✅ Zero configuration API creation
- ✅ Automatic documentation generation
- ✅ Performance optimization out of the box

## The Magic: 4 Lines of Code

```javascript
import { SyntroJS } from 'syntrojs';

const app = new SyntroJS({ title: 'Simple API' });
app.get('/hello', { handler: () => ({ message: 'Hello World!' }) });
await app.listen(8080);
```

**That's it!** 🎉 You now have:
- ✅ Automatic validation
- ✅ Type safety  
- ✅ Interactive docs at [http://localhost:8080/docs](http://localhost:8080/docs)
- ✅ High performance
- ✅ Dual runtime support (Node.js + Bun)

## Quick Start

### 1. Install SyntroJS

```bash
npm install syntrojs zod
```

### 2. Create Your Ultra Simple API

```javascript
import { SyntroJS } from 'syntrojs';

// Create API in 4 lines
const app = new SyntroJS({ title: 'Simple API' });
app.get('/hello', { handler: () => ({ message: 'Hello World!' }) });
app.listen(8080).then((address) => {
  console.log('\n🚀 Simple API');
  console.log(`Server running at ${address}\n`);
  console.log('📖 Interactive Documentation:');
  console.log(`   Swagger UI: ${address}/docs`);
  console.log(`   ReDoc:      ${address}/redoc\n`);
  console.log('🔗 Available Endpoints:');
  console.log(`   GET    ${address}/hello\n`);
  console.log('💡 Try this example:');
  console.log(`   curl ${address}/hello\n`);
});
```

### 3. Run the Example

```bash
# Run the example
npx tsx src/01-basic/ultra-simple-working.ts
```

The server will start on `http://localhost:8080`.

## API Endpoints

### GET `/hello`
Returns a simple greeting message.

**Response:**
```json
{
  "message": "Hello World!"
}
```

## What Happens Automatically

### 1. **Automatic Documentation**
- Swagger UI at `/docs`
- ReDoc at `/redoc`
- OpenAPI spec at `/openapi.json`

### 2. **Automatic Validation**
- Request/response validation
- Type safety with TypeScript
- Error handling

### 3. **Automatic Optimization**
- Runtime detection (Node.js vs Bun)
- Performance optimization
- Memory management

### 4. **Automatic Features**
- CORS handling
- Security headers
- Error responses
- Logging

## Complete Example

Here's the complete ultra-simple example:

```javascript
/**
 * Ultra Simple API Example - 4 Lines
 * 
 * The simplest possible SyntroJS API that actually works.
 */

import { SyntroJS } from 'syntrojs';

// Create API in 4 lines
const app = new SyntroJS({ title: 'Simple API' });
app.get('/hello', { handler: () => ({ message: 'Hello World!' }) });
app.listen(8080).then((address) => {
  console.log('\n🚀 Simple API');
  console.log(`Server running at ${address}\n`);
  console.log('📖 Interactive Documentation:');
  console.log(`   Swagger UI: ${address}/docs`);
  console.log(`   ReDoc:      ${address}/redoc\n`);
  console.log('🔗 Available Endpoints:');
  console.log(`   GET    ${address}/hello\n`);
  console.log('💡 Try this example:');
  console.log(`   curl ${address}/hello\n`);
});
```

## Testing the API

```bash
# Test the hello endpoint
curl http://localhost:8080/hello

# Expected response:
# {"message":"Hello World!"}
```

## Interactive Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:8080/docs
- **ReDoc**: http://localhost:8080/redoc
- **OpenAPI Spec**: http://localhost:8080/openapi.json

## Why This Matters

### **For Beginners:**
- **Instant gratification** - See results immediately
- **No configuration** - SyntroJS handles everything
- **Learn by doing** - Start coding right away

### **For Experienced Developers:**
- **Rapid prototyping** - Build APIs in seconds
- **Zero boilerplate** - Focus on business logic
- **Production ready** - Same code works in production

### **For Teams:**
- **Consistent patterns** - Everyone follows the same approach
- **Automatic documentation** - No manual doc maintenance
- **Type safety** - Catch errors at compile time

## Key Takeaways

1. **Minimal Setup**: SyntroJS requires almost no configuration
2. **Automatic Everything**: Documentation, validation, optimization
3. **Type Safety**: Full TypeScript support out of the box
4. **Performance**: Optimized for both Node.js and Bun
5. **Production Ready**: Same code works everywhere

## Comparison with Other Frameworks

| Framework | Lines of Code | Documentation | Validation | Type Safety |
|-----------|---------------|---------------|------------|-------------|
| **Express** | 15+ lines | Manual | Manual | Manual |
| **Fastify** | 10+ lines | Manual | Manual | Manual |
| **NestJS** | 20+ lines | Manual | Manual | Manual |
| **SyntroJS** | **4 lines** | **Automatic** | **Automatic** | **Automatic** |

## Next Steps

After understanding this ultra-simple example, you can move on to:

- [Hello World Example](./hello-world.md) - Learn basic concepts
- [Simple CRUD Example](./simple-crud.md) - Build complete APIs
- [Dual Runtime Example](../advanced/dual-runtime.md) - Explore advanced features

## Related Examples

- [Hello World](./hello-world.md) - Basic API concepts
- [Simple CRUD](./simple-crud.md) - Complete CRUD operations
- [Dual Runtime](../advanced/dual-runtime.md) - Node.js and Bun support

## Advanced Usage

### Adding More Endpoints
```javascript
const app = new SyntroJS({ title: 'Simple API' });

// Multiple endpoints
app.get('/hello', { handler: () => ({ message: 'Hello World!' }) });
app.get('/time', { handler: () => ({ time: new Date().toISOString() }) });
app.get('/status', { handler: () => ({ status: 'ok' }) });

await app.listen(8080);
```

### Adding Validation
```javascript
import { z } from 'zod';

const app = new SyntroJS({ title: 'Simple API' });

app.post('/echo', {
  body: z.object({
    message: z.string(),
  }),
  handler: ({ body }) => ({ echo: body.message }),
});

await app.listen(8080);
```

### Adding Path Parameters
```javascript
const app = new SyntroJS({ title: 'Simple API' });

app.get('/hello/:name', {
  params: z.object({
    name: z.string(),
  }),
  handler: ({ params }) => ({ message: `Hello, ${params.name}!` }),
});

await app.listen(8080);
```

---

**This example proves that SyntroJS makes API development incredibly simple while maintaining all the power and features you need.** ⚡
