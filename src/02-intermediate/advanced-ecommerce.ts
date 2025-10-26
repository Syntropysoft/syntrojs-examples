/**
 * Advanced E-commerce API Example
 * 
 * Demonstrates complex routing patterns, pagination, filtering, 
 * nested resources, and comprehensive testing with SyntroJS.
 */

import { SyntroJS, NotFoundException, BadRequestException, HTTPException } from 'syntrojs';
import { z } from 'zod';

// Create application
const app = new SyntroJS({
  title: 'E-commerce API',
  version: '2.0.0',
  description: 'Advanced e-commerce API with complex routing and filtering',
});

// Define schemas
const ProductSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  category: z.string(),
  tags: z.array(z.string()),
  inStock: z.boolean(),
  stockQuantity: z.number().min(0),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const CreateProductSchema = ProductSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

const UpdateProductSchema = CreateProductSchema.partial();

const OrderSchema = z.object({
  id: z.number(),
  userId: z.number(),
  items: z.array(z.object({
    productId: z.number(),
    quantity: z.number().positive(),
    price: z.number().positive(),
  })),
  total: z.number().positive(),
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  shippingAddress: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zipCode: z.string(),
    country: z.string(),
  }),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const CreateOrderSchema = OrderSchema.omit({ 
  id: true, 
  total: true, 
  createdAt: true, 
  updatedAt: true 
});

const UserSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(['customer', 'admin', 'moderator']),
  isActive: z.boolean(),
  createdAt: z.string().datetime(),
});

const CreateUserSchema = UserSchema.omit({ 
  id: true, 
  createdAt: true 
});

// Query schemas for filtering and pagination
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

const OrderQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']).optional(),
  userId: z.coerce.number().optional(),
  sortBy: z.enum(['createdAt', 'total', 'status']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// In-memory storage
const products = new Map<number, z.infer<typeof ProductSchema>>();
const orders = new Map<number, z.infer<typeof OrderSchema>>();
const users = new Map<number, z.infer<typeof UserSchema>>();

let nextProductId = 1;
let nextOrderId = 1;
let nextUserId = 1;

// Helper functions
function createProduct(data: z.infer<typeof CreateProductSchema>): z.infer<typeof ProductSchema> {
  const now = new Date().toISOString();
  const product: z.infer<typeof ProductSchema> = {
    id: nextProductId++,
    ...data,
    createdAt: now,
    updatedAt: now,
  };
  products.set(product.id, product);
  return product;
}

function createOrder(data: z.infer<typeof CreateOrderSchema>): z.infer<typeof OrderSchema> {
  const now = new Date().toISOString();
  
  // Calculate total
  const total = data.items.reduce((sum, item) => {
    const product = products.get(item.productId);
    if (!product) {
      throw new BadRequestException(`Product with ID ${item.productId} not found`);
    }
    return sum + (item.price * item.quantity);
  }, 0);

  const order: z.infer<typeof OrderSchema> = {
    id: nextOrderId++,
    ...data,
    total,
    createdAt: now,
    updatedAt: now,
  };
  
  orders.set(order.id, order);
  return order;
}

function createUser(data: z.infer<typeof CreateUserSchema>): z.infer<typeof UserSchema> {
  const now = new Date().toISOString();
  const user: z.infer<typeof UserSchema> = {
    id: nextUserId++,
    ...data,
    createdAt: now,
  };
  users.set(user.id, user);
  return user;
}

// Advanced filtering and pagination helper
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

// PRODUCTS ROUTES

// GET /products - List products with advanced filtering
app.get('/products', {
  tags: ['products'],
  summary: 'List products with filtering and pagination',
  description: 'Returns a paginated list of products with advanced filtering options',
  query: ProductQuerySchema,
  response: z.object({
    products: z.array(ProductSchema),
    pagination: z.object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      pages: z.number(),
      hasNext: z.boolean(),
      hasPrev: z.boolean(),
    }),
  }),
  handler: ({ query }) => {
    const allProducts = Array.from(products.values());
    
    const result = filterAndPaginate(
      allProducts,
      query,
      (product, q) => {
        // Category filter
        if (q.category && product.category !== q.category) return false;
        
        // Price range filter
        if (q.minPrice && product.price < q.minPrice) return false;
        if (q.maxPrice && product.price > q.maxPrice) return false;
        
        // Stock filter
        if (q.inStock !== undefined && product.inStock !== q.inStock) return false;
        
        // Tags filter
        if (q.tags) {
          const searchTags = q.tags.split(',').map(t => t.trim().toLowerCase());
          const productTags = product.tags.map(t => t.toLowerCase());
          if (!searchTags.some(tag => productTags.includes(tag))) return false;
        }
        
        // Search filter
        if (q.search) {
          const searchTerm = q.search.toLowerCase();
          if (!product.name.toLowerCase().includes(searchTerm) && 
              !product.description?.toLowerCase().includes(searchTerm)) {
            return false;
          }
        }
        
        return true;
      },
      (a, b, q) => {
        const sortBy = q.sortBy || 'name';
        const sortOrder = q.sortOrder || 'asc';
        
        let comparison = 0;
        if (sortBy === 'name') {
          comparison = a.name.localeCompare(b.name);
        } else if (sortBy === 'price') {
          comparison = a.price - b.price;
        } else if (sortBy === 'createdAt') {
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        
        return sortOrder === 'desc' ? -comparison : comparison;
      }
    );
    
    return {
      products: result.items,
      pagination: result.pagination,
    };
  },
});

// GET /products/categories - Get all categories
app.get('/products/categories', {
  tags: ['products'],
  summary: 'Get all product categories',
  description: 'Returns a list of all unique product categories',
  response: z.object({
    categories: z.array(z.string()),
    total: z.number(),
  }),
  handler: () => {
    const categories = [...new Set(Array.from(products.values()).map(p => p.category))];
    return {
      categories,
      total: categories.length,
    };
  },
});

// GET /products/tags - Get all tags
app.get('/products/tags', {
  tags: ['products'],
  summary: 'Get all product tags',
  description: 'Returns a list of all unique product tags',
  response: z.object({
    tags: z.array(z.string()),
    total: z.number(),
  }),
  handler: () => {
    const allTags = Array.from(products.values()).flatMap(p => p.tags);
    const uniqueTags = [...new Set(allTags)];
    return {
      tags: uniqueTags,
      total: uniqueTags.length,
    };
  },
});

// GET /products/:id - Get product by ID
app.get('/products/:id', {
  tags: ['products'],
  summary: 'Get product by ID',
  description: 'Returns a single product by its ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: ProductSchema,
  handler: ({ params }) => {
    const product = products.get(params.id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${params.id} not found`);
    }
    return product;
  },
});

// POST /products - Create product
app.post('/products', {
  tags: ['products'],
  summary: 'Create new product',
  description: 'Creates a new product',
  body: CreateProductSchema,
  response: ProductSchema,
  status: 201,
  handler: ({ body }) => {
    return createProduct(body);
  },
});

// PUT /products/:id - Update product
app.put('/products/:id', {
  tags: ['products'],
  summary: 'Update product',
  description: 'Updates an existing product',
  params: z.object({
    id: z.coerce.number(),
  }),
  body: UpdateProductSchema,
  response: ProductSchema,
  handler: ({ params, body }) => {
    const existing = products.get(params.id);
    if (!existing) {
      throw new NotFoundException(`Product with ID ${params.id} not found`);
    }
    
    const updated: z.infer<typeof ProductSchema> = {
      ...existing,
      ...body,
      updatedAt: new Date().toISOString(),
    };
    
    products.set(params.id, updated);
    return updated;
  },
});

// DELETE /products/:id - Delete product
app.delete('/products/:id', {
  tags: ['products'],
  summary: 'Delete product',
  description: 'Deletes a product by ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: z.object({
    success: z.boolean(),
    deletedId: z.number(),
  }),
  handler: ({ params }) => {
    if (!products.has(params.id)) {
      throw new NotFoundException(`Product with ID ${params.id} not found`);
    }
    
    products.delete(params.id);
    return {
      success: true,
      deletedId: params.id,
    };
  },
});

// ORDERS ROUTES

// GET /orders - List orders with filtering
app.get('/orders', {
  tags: ['orders'],
  summary: 'List orders with filtering and pagination',
  description: 'Returns a paginated list of orders with filtering options',
  query: OrderQuerySchema,
  response: z.object({
    orders: z.array(OrderSchema),
    pagination: z.object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      pages: z.number(),
      hasNext: z.boolean(),
      hasPrev: z.boolean(),
    }),
  }),
  handler: ({ query }) => {
    const allOrders = Array.from(orders.values());
    
    const result = filterAndPaginate(
      allOrders,
      query,
      (order, q) => {
        if (q.status && order.status !== q.status) return false;
        if (q.userId && order.userId !== q.userId) return false;
        return true;
      },
      (a, b, q) => {
        const sortBy = q.sortBy || 'createdAt';
        const sortOrder = q.sortOrder || 'desc';
        
        let comparison = 0;
        if (sortBy === 'createdAt') {
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else if (sortBy === 'total') {
          comparison = a.total - b.total;
        } else if (sortBy === 'status') {
          comparison = a.status.localeCompare(b.status);
        }
        
        return sortOrder === 'desc' ? -comparison : comparison;
      }
    );
    
    return {
      orders: result.items,
      pagination: result.pagination,
    };
  },
});

// GET /orders/:id - Get order by ID
app.get('/orders/:id', {
  tags: ['orders'],
  summary: 'Get order by ID',
  description: 'Returns a single order by its ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: OrderSchema,
  handler: ({ params }) => {
    const order = orders.get(params.id);
    if (!order) {
      throw new NotFoundException(`Order with ID ${params.id} not found`);
    }
    return order;
  },
});

// POST /orders - Create order
app.post('/orders', {
  tags: ['orders'],
  summary: 'Create new order',
  description: 'Creates a new order',
  body: CreateOrderSchema,
  response: OrderSchema,
  status: 201,
  handler: ({ body }) => {
    return createOrder(body);
  },
});

// PATCH /orders/:id/status - Update order status
app.patch('/orders/:id/status', {
  tags: ['orders'],
  summary: 'Update order status',
  description: 'Updates the status of an existing order',
  params: z.object({
    id: z.coerce.number(),
  }),
  body: z.object({
    status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  }),
  response: OrderSchema,
  handler: ({ params, body }) => {
    const order = orders.get(params.id);
    if (!order) {
      throw new NotFoundException(`Order with ID ${params.id} not found`);
    }
    
    const updated: z.infer<typeof OrderSchema> = {
      ...order,
      status: body.status,
      updatedAt: new Date().toISOString(),
    };
    
    orders.set(params.id, updated);
    return updated;
  },
});

// NESTED ROUTES - Orders by User

// GET /users/:userId/orders - Get orders for a specific user
app.get('/users/:userId/orders', {
  tags: ['users', 'orders'],
  summary: 'Get orders for a specific user',
  description: 'Returns all orders for a specific user',
  params: z.object({
    userId: z.coerce.number(),
  }),
  query: OrderQuerySchema.omit({ userId: true }),
  response: z.object({
    orders: z.array(OrderSchema),
    pagination: z.object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      pages: z.number(),
      hasNext: z.boolean(),
      hasPrev: z.boolean(),
    }),
  }),
  handler: ({ params, query }) => {
    const userOrders = Array.from(orders.values()).filter(order => order.userId === params.userId);
    
    const result = filterAndPaginate(
      userOrders,
      { ...query, userId: params.userId },
      (order, q) => {
        if (q.status && order.status !== q.status) return false;
        return true;
      },
      (a, b, q) => {
        const sortBy = q.sortBy || 'createdAt';
        const sortOrder = q.sortOrder || 'desc';
        
        let comparison = 0;
        if (sortBy === 'createdAt') {
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else if (sortBy === 'total') {
          comparison = a.total - b.total;
        } else if (sortBy === 'status') {
          comparison = a.status.localeCompare(b.status);
        }
        
        return sortOrder === 'desc' ? -comparison : comparison;
      }
    );
    
    return {
      orders: result.items,
      pagination: result.pagination,
    };
  },
});

// USERS ROUTES

// GET /users - List users
app.get('/users', {
  tags: ['users'],
  summary: 'List users',
  description: 'Returns a list of all users',
  response: z.object({
    users: z.array(UserSchema),
    total: z.number(),
  }),
  handler: () => {
    const allUsers = Array.from(users.values());
    return {
      users: allUsers,
      total: allUsers.length,
    };
  },
});

// POST /users - Create user
app.post('/users', {
  tags: ['users'],
  summary: 'Create new user',
  description: 'Creates a new user',
  body: CreateUserSchema,
  response: UserSchema,
  status: 201,
  handler: ({ body }) => {
    return createUser(body);
  },
});

// Initialize with sample data
function initializeSampleData() {
  // Create sample products
  createProduct({
    name: 'Laptop Pro',
    description: 'High-performance laptop for professionals',
    price: 1299.99,
    category: 'Electronics',
    tags: ['laptop', 'professional', 'high-performance'],
    inStock: true,
    stockQuantity: 50,
  });
  
  createProduct({
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse',
    price: 29.99,
    category: 'Accessories',
    tags: ['mouse', 'wireless', 'ergonomic'],
    inStock: true,
    stockQuantity: 200,
  });
  
  createProduct({
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard',
    price: 149.99,
    category: 'Accessories',
    tags: ['keyboard', 'mechanical', 'rgb'],
    inStock: false,
    stockQuantity: 0,
  });
  
  // Create sample users
  createUser({
    email: 'gaby@example.com',
    name: 'Gaby',
    role: 'admin',
    isActive: true,
  });
  
  createUser({
    email: 'customer@example.com',
    name: 'John Customer',
    role: 'customer',
    isActive: true,
  });
}

// Start server
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT).then((address) => {
  // Initialize sample data
  initializeSampleData();
  
  console.log('\n🚀 Advanced E-commerce API');
  console.log(`Server running at ${address}\n`);
  console.log('📖 Interactive Documentation:');
  console.log(`   Swagger UI: ${address}/docs`);
  console.log(`   ReDoc:      ${address}/redoc\n`);
  console.log('🔗 Available Endpoints:');
  console.log(`   Products:`);
  console.log(`     GET    ${address}/products`);
  console.log(`     GET    ${address}/products/categories`);
  console.log(`     GET    ${address}/products/tags`);
  console.log(`     GET    ${address}/products/:id`);
  console.log(`     POST   ${address}/products`);
  console.log(`     PUT    ${address}/products/:id`);
  console.log(`     DELETE ${address}/products/:id`);
  console.log(`   Orders:`);
  console.log(`     GET    ${address}/orders`);
  console.log(`     GET    ${address}/orders/:id`);
  console.log(`     POST   ${address}/orders`);
  console.log(`     PATCH  ${address}/orders/:id/status`);
  console.log(`   Users:`);
  console.log(`     GET    ${address}/users`);
  console.log(`     POST   ${address}/users`);
  console.log(`     GET    ${address}/users/:userId/orders`);
  console.log(`\n💡 Try these advanced examples:`);
  console.log(`   # Filter products by category and price range`);
  console.log(`   curl "${address}/products?category=Electronics&minPrice=100&maxPrice=1500"`);
  console.log(`   `);
  console.log(`   # Search products by name`);
  console.log(`   curl "${address}/products?search=laptop"`);
  console.log(`   `);
  console.log(`   # Get products with specific tags`);
  console.log(`   curl "${address}/products?tags=wireless,ergonomic"`);
  console.log(`   `);
  console.log(`   # Get orders with pagination`);
  console.log(`   curl "${address}/orders?page=1&limit=10&sortBy=total&sortOrder=desc"`);
  console.log(`   `);
  console.log(`   # Get orders for a specific user`);
  console.log(`   curl "${address}/users/1/orders?status=pending"\n`);
});
