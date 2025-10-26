# Advanced E-commerce Example 🛒

> **Complete e-commerce API with SyntroJS** - Advanced routing, filtering, pagination, and comprehensive testing

## Overview

This example demonstrates a production-ready e-commerce API with advanced SyntroJS features including complex routing, multi-criteria filtering, pagination, nested resources, and comprehensive testing strategies.

## What You'll Learn

- ✅ **Advanced Routing Patterns** - Nested routes, complex query parameters, RESTful API design
- ✅ **Sophisticated Filtering** - Multi-criteria filtering with price ranges, categories, tags, and search
- ✅ **Pagination** - Efficient pagination with sorting and metadata
- ✅ **Nested Resources** - User-specific orders and resource relationships
- ✅ **Comprehensive Testing** - Boundary testing, contract testing, and mutation testing
- ✅ **Error Handling** - Custom error handling and validation
- ✅ **Performance Optimization** - Efficient data processing and response times

## Quick Start

### 1. Install SyntroJS

```bash
npm install syntrojs zod
```

### 2. Run the Example

```bash
# Run the example
npx tsx src/02-intermediate/advanced-ecommerce.ts

# Or with npm
npm run dev src/02-intermediate/advanced-ecommerce.ts
```

The server will start on `http://localhost:3000` with sample data pre-loaded.

## API Endpoints

### Products API

#### GET `/products`
Advanced product listing with filtering, pagination, and sorting.

**Query Parameters:**
- `page` (number, default: 1) - Page number
- `limit` (number, default: 20, max: 100) - Items per page
- `category` (string) - Filter by category
- `minPrice` (number) - Minimum price filter
- `maxPrice` (number) - Maximum price filter
- `inStock` (boolean) - Filter by stock availability
- `tags` (string) - Comma-separated tags to filter by
- `sortBy` (enum: name|price|createdAt) - Sort field
- `sortOrder` (enum: asc|desc) - Sort direction
- `search` (string) - Search in name and description

**Response:**
```json
{
  "items": [
    {
      "id": 1,
      "name": "Laptop Pro",
      "description": "High-performance laptop",
      "price": 1299.99,
      "category": "Electronics",
      "inStock": true,
      "tags": ["laptop", "electronics", "premium"],
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "pages": 3,
    "hasNext": true,
    "hasPrev": false
  }
}
```

**Example Requests:**
```bash
# Basic listing
curl "http://localhost:3000/products"

# Filter by category and price range
curl "http://localhost:3000/products?category=Electronics&minPrice=100&maxPrice=1500"

# Search and sort
curl "http://localhost:3000/products?search=laptop&sortBy=price&sortOrder=asc"

# Pagination
curl "http://localhost:3000/products?page=2&limit=10"

# Complex filtering
curl "http://localhost:3000/products?category=Accessories&inStock=true&tags=wireless,ergonomic&sortBy=name"
```

#### GET `/products/categories`
Returns all unique product categories.

**Response:**
```json
{
  "categories": ["Electronics", "Accessories", "Software"]
}
```

#### GET `/products/tags`
Returns all unique product tags.

**Response:**
```json
{
  "tags": ["laptop", "wireless", "ergonomic", "premium"]
}
```

#### GET `/products/:id`
Get a specific product by ID.

**Response:**
```json
{
  "id": 1,
  "name": "Laptop Pro",
  "description": "High-performance laptop",
  "price": 1299.99,
  "category": "Electronics",
  "inStock": true,
  "tags": ["laptop", "electronics", "premium"],
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

#### POST `/products`
Create a new product.

**Request Body:**
```json
{
  "name": "Gaming Mouse",
  "description": "High-precision gaming mouse",
  "price": 79.99,
  "category": "Accessories",
  "inStock": true,
  "tags": ["gaming", "mouse", "wireless"]
}
```

#### PUT `/products/:id`
Update an existing product (full update).

#### DELETE `/products/:id`
Delete a product by ID.

### Orders API

#### GET `/orders`
List orders with filtering and pagination.

**Query Parameters:**
- `page`, `limit` - Pagination
- `status` - Filter by order status
- `userId` - Filter by user ID
- `sortBy` (enum: createdAt|total|status) - Sort field
- `sortOrder` (enum: asc|desc) - Sort direction

**Response:**
```json
{
  "items": [
    {
      "id": 1,
      "userId": 1,
      "items": [
        {
          "productId": 1,
          "quantity": 2,
          "price": 1299.99
        }
      ],
      "total": 2599.98,
      "status": "pending",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 10,
    "pages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

#### GET `/orders/:id`
Get a specific order by ID.

#### POST `/orders`
Create a new order with automatic total calculation.

**Request Body:**
```json
{
  "userId": 1,
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 1299.99
    }
  ]
}
```

#### PATCH `/orders/:id/status`
Update order status.

**Request Body:**
```json
{
  "status": "completed"
}
```

### Users API

#### GET `/users`
List all users.

#### POST `/users`
Create a new user.

#### GET `/users/:userId/orders`
Get all orders for a specific user (nested resource).

**Response:**
```json
{
  "items": [
    {
      "id": 1,
      "userId": 1,
      "items": [
        {
          "productId": 1,
          "quantity": 2,
          "price": 1299.99
        }
      ],
      "total": 2599.98,
      "status": "pending",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "pages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

## Key Concepts

### Advanced Filtering and Pagination

```typescript
function filterAndPaginate<T>(
  items: T[],
  query: any,
  filterFn?: (item: T, query: any) => boolean,
  sortFn?: (a: T, b: T, query: any) => number
) {
  let filtered = items;
  
  if (filterFn) {
    filtered = items.filter(item => filterFn(item, query));
  }
  
  if (sortFn) {
    filtered.sort((a, b) => sortFn(a, b, query));
  }
  
  const page = query.page || 1;
  const limit = query.limit || 20;
  const start = (page - 1) * limit;
  const end = start + limit;
  
  return {
    items: filtered.slice(start, end),
    pagination: {
      page,
      limit,
      total: filtered.length,
      pages: Math.ceil(filtered.length / limit),
      hasNext: end < filtered.length,
      hasPrev: page > 1,
    },
  };
}
```

### Complex Query Validation

```typescript
const ProductQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  category: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  inStock: z.coerce.boolean().optional(),
  tags: z.string().optional(), // comma-separated tags
  sortBy: z.enum(['name', 'price', 'createdAt']).default('name'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  search: z.string().optional(),
});
```

### Nested Resource Routes

```typescript
// GET /users/:userId/orders - Get orders for a specific user
app.get('/users/:userId/orders', {
  params: z.object({
    userId: z.coerce.number(),
  }),
  query: OrderQuerySchema.omit({ userId: true }),
  handler: ({ params, query }) => {
    const userOrders = Array.from(orders.values())
      .filter(order => order.userId === params.userId);
    
    return filterAndPaginate(userOrders, { ...query, userId: params.userId });
  },
});
```

### Multi-Criteria Filtering

```typescript
// Complex filtering logic
function filterProduct(product: Product, q: Query) {
  if (q.category && product.category !== q.category) return false;
  if (q.minPrice && product.price < q.minPrice) return false;
  if (q.maxPrice && product.price > q.maxPrice) return false;
  if (q.inStock !== undefined && product.inStock !== q.inStock) return false;
  if (q.tags) {
    const searchTags = q.tags.split(',').map(t => t.trim().toLowerCase());
    const productTags = product.tags.map(t => t.toLowerCase());
    if (!searchTags.some(tag => productTags.includes(tag))) return false;
  }
  if (q.search) {
    const searchLower = q.search.toLowerCase();
    if (!product.name.toLowerCase().includes(searchLower) && 
        !product.description.toLowerCase().includes(searchLower)) return false;
  }
  return true;
}
```

### Dynamic Sorting

```typescript
// Flexible sorting implementation
function sortProducts(a: Product, b: Product, query: Query) {
  let comparison = 0;
  if (query.sortBy === 'name') {
    comparison = a.name.localeCompare(b.name);
  } else if (query.sortBy === 'price') {
    comparison = a.price - b.price;
  } else if (query.sortBy === 'createdAt') {
    comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  }
  return query.sortOrder === 'desc' ? -comparison : comparison;
}
```

### Automatic Calculations

```typescript
// Order total calculation
function calculateOrderTotal(data: CreateOrderData) {
  const total = data.items.reduce((sum, item) => {
    const product = products.get(item.productId);
    if (!product) {
      throw new BadRequestException(`Product with ID ${item.productId} not found`);
    }
    return sum + (item.price * item.quantity);
  }, 0);
  
  return {
    ...data,
    total,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}
```

## Testing Strategy

### Comprehensive Test Coverage

The example includes extensive tests demonstrating:

1. **Boundary Testing** - Testing edge cases and limits
2. **Contract Testing** - Validating API contracts
3. **Mutation Testing** - Ensuring test quality with SmartMutator
4. **Integration Testing** - End-to-end workflow testing
5. **Performance Testing** - Response time validation

### Test Categories

#### Unit Tests
- Individual function testing
- Schema validation
- Error handling

#### Integration Tests
- API endpoint testing
- Database operations
- Cross-service communication

#### Contract Tests
- Request/response schema validation
- API contract compliance
- Version compatibility

#### Mutation Tests
- Test quality validation
- Logic error detection
- Boundary condition testing

### Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test:coverage

# Run specific test file
npm test src/02-intermediate/advanced-ecommerce.test.ts

# Run mutation testing
npm test:mutation
```

## Performance Considerations

### Efficient Filtering
- Indexed filtering for large datasets
- Optimized sorting algorithms
- Memory-efficient pagination

### Response Optimization
- Minimal data transfer
- Compressed responses
- Caching strategies

### Scalability Patterns
- Stateless design
- Horizontal scaling support
- Database optimization

## Production Considerations

### Error Handling
- Comprehensive error responses
- Proper HTTP status codes
- Detailed error logging

### Security
- Input validation
- SQL injection prevention
- Rate limiting

### Monitoring
- Performance metrics
- Error tracking
- Usage analytics

## Interactive Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/docs
- **ReDoc**: http://localhost:3000/redoc
- **OpenAPI Spec**: http://localhost:3000/openapi.json

The interactive documentation includes all endpoints with examples and allows you to test the API directly from the browser.

## Key Takeaways

1. **Advanced Routing** - Complex nested routes and query parameters
2. **Smart Filtering** - Multi-criteria filtering with validation
3. **Efficient Pagination** - Memory-efficient data pagination
4. **Nested Resources** - Resource relationships and hierarchies
5. **Comprehensive Testing** - Complete test coverage strategies
6. **Performance** - Optimized for production workloads

## Next Steps

After understanding this advanced example, you can explore:

- [Dual Runtime Example](../advanced/dual-runtime.md) - Node.js and Bun support
- [Testing Examples](../testing/smart-mutator-example.md) - Advanced testing patterns
- [Real-world Applications](../real-world/) - Complete applications

## Related Examples

- [Simple CRUD](../basic/simple-crud.md) - Basic CRUD operations
- [Hello World](../basic/hello-world.md) - Basic API concepts
- [Ultra Simple](../basic/ultra-simple.md) - Minimal 4-line API

---

**This example demonstrates how SyntroJS handles complex real-world scenarios with elegance and performance.** 🚀
