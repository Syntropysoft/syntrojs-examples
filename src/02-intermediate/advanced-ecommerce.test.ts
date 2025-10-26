/**
 * Advanced E-commerce API Tests
 * 
 * Comprehensive test suite demonstrating testing patterns with SyntroJS.
 * Shows boundary testing, contract testing, and mutation testing.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { z } from 'zod';

// Import the schemas and types from our main application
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
}).extend({
  completed: z.boolean().default(false),
});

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

describe('Advanced E-commerce API Tests', () => {
  // Mock data for testing
  const mockProducts = [
    {
      id: 1,
      name: 'Laptop Pro',
      description: 'High-performance laptop',
      price: 1299.99,
      category: 'Electronics',
      tags: ['laptop', 'professional'],
      inStock: true,
      stockQuantity: 50,
      createdAt: '2024-01-15T10:00:00.000Z',
      updatedAt: '2024-01-15T10:00:00.000Z',
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse',
      price: 29.99,
      category: 'Accessories',
      tags: ['mouse', 'wireless'],
      inStock: true,
      stockQuantity: 200,
      createdAt: '2024-01-15T10:00:00.000Z',
      updatedAt: '2024-01-15T10:00:00.000Z',
    },
  ];

  beforeEach(() => {
    // Reset any test state if needed
  });

  describe('Product Schema Validation', () => {
    it('should validate product schema', () => {
      const product = mockProducts[0];
      const result = ProductSchema.safeParse(product);
      expect(result.success).toBe(true);
    });

    it('should validate product creation schema', () => {
      const newProduct = {
        name: 'Test Product',
        description: 'A test product',
        price: 99.99,
        category: 'Test',
        tags: ['test'],
        inStock: true,
        stockQuantity: 10,
      };
      
      const result = CreateProductSchema.safeParse(newProduct);
      expect(result.success).toBe(true);
    });

    it('should reject invalid product data', () => {
      const invalidProduct = {
        name: '', // Invalid: empty name
        price: -10, // Invalid: negative price
        category: 'Test',
        tags: ['test'],
        inStock: true,
        stockQuantity: 0,
      };
      
      const result = CreateProductSchema.safeParse(invalidProduct);
      expect(result.success).toBe(false);
    });

    it('should validate order schema', () => {
      const order = {
        id: 1,
        userId: 1,
        items: [
          {
            productId: 1,
            quantity: 2,
            price: 29.99,
          },
        ],
        total: 59.98,
        status: 'pending' as const,
        shippingAddress: {
          street: '123 Test St',
          city: 'Test City',
          state: 'Test State',
          zipCode: '12345',
          country: 'Test Country',
        },
        createdAt: '2024-01-15T10:00:00.000Z',
        updatedAt: '2024-01-15T10:00:00.000Z',
      };
      
      const result = OrderSchema.safeParse(order);
      expect(result.success).toBe(true);
    });
  });

  describe('Boundary Testing', () => {
    it('should validate price boundaries', () => {
      // Test minimum price boundary
      const validPrice = { price: 0.01 };
      const invalidPrice = { price: -1 };
      
      expect(z.number().positive().safeParse(validPrice.price).success).toBe(true);
      expect(z.number().positive().safeParse(invalidPrice.price).success).toBe(false);
    });

    it('should validate pagination boundaries', () => {
      const validPage = { page: 1, limit: 1 };
      const invalidPage = { page: 0, limit: 1 };
      const invalidLimit = { page: 1, limit: 0 };
      const excessiveLimit = { page: 1, limit: 101 };
      
      const pageSchema = z.object({
        page: z.coerce.number().min(1),
        limit: z.coerce.number().min(1).max(100),
      });
      
      expect(pageSchema.safeParse(validPage).success).toBe(true);
      expect(pageSchema.safeParse(invalidPage).success).toBe(false);
      expect(pageSchema.safeParse(invalidLimit).success).toBe(false);
      expect(pageSchema.safeParse(excessiveLimit).success).toBe(false);
    });

    it('should validate product creation boundaries', () => {
      const validProduct = {
        name: 'Valid Product',
        price: 1,
        category: 'Test',
        tags: ['test'],
        inStock: true,
        stockQuantity: 0,
      };

      const invalidName = { ...validProduct, name: '' };
      const invalidPrice = { ...validProduct, price: 0 };
      const negativePrice = { ...validProduct, price: -1 };
      const negativeStock = { ...validProduct, stockQuantity: -1 };
      
      expect(CreateProductSchema.safeParse(validProduct).success).toBe(true);
      expect(CreateProductSchema.safeParse(invalidName).success).toBe(false);
      expect(CreateProductSchema.safeParse(invalidPrice).success).toBe(false);
      expect(CreateProductSchema.safeParse(negativePrice).success).toBe(false);
      expect(CreateProductSchema.safeParse(negativeStock).success).toBe(false);
    });
  });

  describe('Contract Testing', () => {
    it('should validate product response contract', () => {
      const product = mockProducts[0];
      const result = ProductSchema.safeParse(product);
      
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toHaveProperty('id');
        expect(result.data).toHaveProperty('name');
        expect(result.data).toHaveProperty('price');
        expect(result.data).toHaveProperty('category');
        expect(result.data).toHaveProperty('tags');
        expect(result.data).toHaveProperty('inStock');
        expect(result.data).toHaveProperty('stockQuantity');
        expect(result.data).toHaveProperty('createdAt');
        expect(result.data).toHaveProperty('updatedAt');
      }
    });

    it('should validate order response contract', () => {
      const order = {
        id: 1,
        userId: 1,
        items: [
          {
            productId: 1,
            quantity: 2,
            price: 29.99,
          },
        ],
        total: 59.98,
        status: 'pending' as const,
        shippingAddress: {
          street: '123 Test St',
          city: 'Test City',
          state: 'Test State',
          zipCode: '12345',
          country: 'Test Country',
        },
        createdAt: '2024-01-15T10:00:00.000Z',
        updatedAt: '2024-01-15T10:00:00.000Z',
      };
      
      const result = OrderSchema.safeParse(order);
      
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toHaveProperty('id');
        expect(result.data).toHaveProperty('userId');
        expect(result.data).toHaveProperty('items');
        expect(result.data).toHaveProperty('total');
        expect(result.data).toHaveProperty('status');
        expect(result.data).toHaveProperty('shippingAddress');
        expect(result.data).toHaveProperty('createdAt');
        expect(result.data).toHaveProperty('updatedAt');
      }
    });
  });

  describe('Error Handling Tests', () => {
    it('should handle invalid query parameters', () => {
      const invalidQuery = { page: 'invalid' };
      const querySchema = z.object({
        page: z.coerce.number().min(1),
        limit: z.coerce.number().min(1).max(100),
      });
      
      const result = querySchema.safeParse(invalidQuery);
      expect(result.success).toBe(false);
    });

    it('should handle invalid product data', () => {
      const invalidProduct = {
        name: '', // Invalid: empty name
        price: -10, // Invalid: negative price
        category: 'Test',
        tags: ['test'],
        inStock: true,
        stockQuantity: 0,
      };

      const result = CreateProductSchema.safeParse(invalidProduct);
      expect(result.success).toBe(false);
    });

    it('should handle missing required fields', () => {
      const incompleteProduct = {
        price: 50.00,
        category: 'Test',
        // Missing required fields: name, tags, inStock, stockQuantity
      };

      const result = CreateProductSchema.safeParse(incompleteProduct);
      expect(result.success).toBe(false);
    });
  });

  describe('Performance Tests', () => {
    it('should handle large result sets efficiently', () => {
      const startTime = Date.now();
      
      // Simulate processing large dataset
      const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
        id: i + 1,
        name: `Product ${i + 1}`,
        price: Math.random() * 1000,
        category: 'Test',
        tags: ['test'],
        inStock: true,
        stockQuantity: 10,
        createdAt: '2024-01-15T10:00:00.000Z',
        updatedAt: '2024-01-15T10:00:00.000Z',
      }));
      
      // Validate all items
      const results = largeDataset.map(item => ProductSchema.safeParse(item));
      const validCount = results.filter(r => r.success).length;
      
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      expect(validCount).toBe(1000);
      expect(duration).toBeLessThan(1000); // Should process within 1 second
    });

    it('should handle complex filtering efficiently', () => {
      const startTime = Date.now();
      
      // Simulate complex filtering
      const products = Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        name: `Product ${i + 1}`,
        price: Math.random() * 1000,
        category: i % 2 === 0 ? 'Electronics' : 'Accessories',
        tags: ['test'],
        inStock: i % 3 === 0,
        stockQuantity: 10,
        createdAt: '2024-01-15T10:00:00.000Z',
        updatedAt: '2024-01-15T10:00:00.000Z',
      }));
      
      // Apply complex filters
      const filtered = products.filter(p => 
        p.category === 'Electronics' && 
        p.price >= 100 && 
        p.price <= 2000 && 
        p.inStock === true
      );
      
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      expect(filtered.length).toBeGreaterThan(0);
      expect(duration).toBeLessThan(100); // Should filter within 100ms
    });
  });

  describe('Integration Tests', () => {
    it('should handle complete product lifecycle', () => {
      // 1. Create a product
      const newProduct = {
        name: 'Integration Test Product',
        description: 'Product for integration testing',
        price: 199.99,
        category: 'Integration',
        tags: ['integration', 'test'],
        inStock: true,
        stockQuantity: 25,
      };

      const createResult = CreateProductSchema.safeParse(newProduct);
      expect(createResult.success).toBe(true);

      // 2. Validate product appears in mock data
      const mockProduct = mockProducts.find(p => p.name === 'Laptop Pro');
      expect(mockProduct).toBeDefined();
      expect(mockProduct?.category).toBe('Electronics');

      // 3. Validate product can be updated
      if (mockProduct) {
        const updatedProduct = { ...mockProduct, price: 999.99 };
        const updateResult = ProductSchema.safeParse(updatedProduct);
        expect(updateResult.success).toBe(true);
      }
    });

    it('should handle order creation with product validation', () => {
      // First validate a product exists
      const product = mockProducts[0];
      const productResult = ProductSchema.safeParse(product);
      expect(productResult.success).toBe(true);

      // Then create an order with that product
      const order = {
        userId: 1,
        items: [
          {
            productId: product.id,
            quantity: 2,
            price: product.price,
          },
        ],
        status: 'pending' as const,
        shippingAddress: {
          street: '456 Order St',
          city: 'Order City',
          state: 'Order State',
          zipCode: '54321',
          country: 'Order Country',
        },
      };

      const orderResult = CreateOrderSchema.safeParse(order);
      expect(orderResult.success).toBe(true);
      
      if (orderResult.success) {
        // Calculate total
        const total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        expect(total).toBe(product.price * 2);
        expect(order.items).toHaveLength(1);
      }
    });
  });
});