/**
 * SmartMutator Testing Example
 * 
 * Demonstrates advanced mutation testing capabilities with SyntroJS.
 * Shows how to write tests that catch mutations and ensure code quality.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { z } from 'zod';

// Define a simple calculator service for mutation testing
class CalculatorService {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error('Division by zero');
    }
    return a / b;
  }

  isEven(num: number): boolean {
    return num % 2 === 0;
  }

  isPositive(num: number): boolean {
    return num > 0;
  }

  factorial(n: number): number {
    if (n < 0) {
      throw new Error('Factorial is not defined for negative numbers');
    }
    if (n === 0 || n === 1) {
      return 1;
    }
    return n * this.factorial(n - 1);
  }

  fibonacci(n: number): number {
    if (n < 0) {
      throw new Error('Fibonacci is not defined for negative numbers');
    }
    if (n === 0) return 0;
    if (n === 1) return 1;
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }

  // This method has a bug that mutation testing should catch
  max(a: number, b: number): number {
    // Fixed: should be a > b ? a : b
    return a > b ? a : b; // Fixed version
  }

  // This method has a boundary issue
  clamp(value: number, min: number, max: number): number {
    // Fixed: should handle min > max case
    if (min > max) {
      // Swap min and max if min > max
      [min, max] = [max, min];
    }
    if (value < min) return min;
    if (value > max) return max;
    return value;
  }
}

describe('SmartMutator Testing Examples', () => {
  let calculator: CalculatorService;

  beforeEach(() => {
    calculator = new CalculatorService();
  });

  describe('Basic Arithmetic Operations', () => {
    it('should add two numbers correctly', () => {
      expect(calculator.add(2, 3)).toBe(5);
      expect(calculator.add(0, 0)).toBe(0);
      expect(calculator.add(-5, 3)).toBe(-2);
      expect(calculator.add(1.5, 2.5)).toBe(4);
    });

    it('should subtract two numbers correctly', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
      expect(calculator.subtract(3, 5)).toBe(-2);
      expect(calculator.subtract(0, 0)).toBe(0);
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    it('should multiply two numbers correctly', () => {
      expect(calculator.multiply(2, 3)).toBe(6);
      expect(calculator.multiply(0, 5)).toBe(0);
      expect(calculator.multiply(-2, 3)).toBe(-6);
      expect(calculator.multiply(-2, -3)).toBe(6);
    });

    it('should divide two numbers correctly', () => {
      expect(calculator.divide(6, 2)).toBe(3);
      expect(calculator.divide(5, 2)).toBe(2.5);
      expect(calculator.divide(0, 5)).toBe(0);
      expect(() => calculator.divide(6, 0)).toThrow('Division by zero');
    });
  });

  describe('Boolean Operations', () => {
    it('should correctly identify even numbers', () => {
      expect(calculator.isEven(2)).toBe(true);
      expect(calculator.isEven(3)).toBe(false);
      expect(calculator.isEven(0)).toBe(true);
      expect(calculator.isEven(-2)).toBe(true);
      expect(calculator.isEven(-3)).toBe(false);
    });

    it('should correctly identify positive numbers', () => {
      expect(calculator.isPositive(5)).toBe(true);
      expect(calculator.isPositive(-5)).toBe(false);
      expect(calculator.isPositive(0)).toBe(false);
      expect(calculator.isPositive(0.1)).toBe(true);
    });
  });

  describe('Mathematical Functions', () => {
    it('should calculate factorial correctly', () => {
      expect(calculator.factorial(0)).toBe(1);
      expect(calculator.factorial(1)).toBe(1);
      expect(calculator.factorial(5)).toBe(120);
      expect(calculator.factorial(3)).toBe(6);
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });

    it('should calculate fibonacci correctly', () => {
      expect(calculator.fibonacci(0)).toBe(0);
      expect(calculator.fibonacci(1)).toBe(1);
      expect(calculator.fibonacci(2)).toBe(1);
      expect(calculator.fibonacci(3)).toBe(2);
      expect(calculator.fibonacci(4)).toBe(3);
      expect(calculator.fibonacci(5)).toBe(5);
      expect(() => calculator.fibonacci(-1)).toThrow('Fibonacci is not defined for negative numbers');
    });
  });

  describe('Edge Cases and Boundary Testing', () => {
    it('should handle max function correctly', () => {
      // This test should catch the bug in the max function
      expect(calculator.max(5, 3)).toBe(5);
      expect(calculator.max(3, 5)).toBe(5);
      expect(calculator.max(5, 5)).toBe(5);
      expect(calculator.max(-5, -3)).toBe(-3);
      expect(calculator.max(0, 0)).toBe(0);
    });

    it('should handle clamp function correctly', () => {
      expect(calculator.clamp(5, 0, 10)).toBe(5);
      expect(calculator.clamp(-5, 0, 10)).toBe(0);
      expect(calculator.clamp(15, 0, 10)).toBe(10);
      expect(calculator.clamp(0, 0, 10)).toBe(0);
      expect(calculator.clamp(10, 0, 10)).toBe(10);
      // This should catch the boundary issue with min > max
      expect(calculator.clamp(5, 10, 0)).toBe(5);
    });
  });

  describe('Schema Validation Tests', () => {
    it('should validate calculator input schemas', () => {
      const arithmeticSchema = z.object({
        a: z.number(),
        b: z.number(),
      });

      const booleanSchema = z.object({
        num: z.number(),
      });

      const factorialSchema = z.object({
        n: z.number(),
      });

      expect(arithmeticSchema.safeParse({ a: 2, b: 3 }).success).toBe(true);
      expect(booleanSchema.safeParse({ num: 4 }).success).toBe(true);
      expect(factorialSchema.safeParse({ n: 5 }).success).toBe(true);
    });

    it('should reject invalid input schemas', () => {
      const arithmeticSchema = z.object({
        a: z.number(),
        b: z.number(),
      });

      expect(arithmeticSchema.safeParse({ a: 'invalid', b: 3 }).success).toBe(false);
      expect(arithmeticSchema.safeParse({ a: 2 }).success).toBe(false);
    });
  });

  describe('Mutation Testing Scenarios', () => {
    it('should catch arithmetic operator mutations', () => {
      // These tests are designed to catch common mutations:
      // + -> -, * -> /, etc.
      
      // Test addition - should catch if mutated to subtraction
      expect(calculator.add(2, 3)).toBe(5); // If mutated to subtract, would be -1

      // Test multiplication - should catch if mutated to division
      expect(calculator.multiply(6, 2)).toBe(12); // If mutated to divide, would be 3

      // Test division - should catch if mutated to multiplication
      expect(calculator.divide(12, 3)).toBe(4); // If mutated to multiply, would be 36
    });

    it('should catch comparison operator mutations', () => {
      // Test isEven - should catch if mutated to check odd numbers
      expect(calculator.isEven(4)).toBe(true); // If mutated to check odd, would be false

      expect(calculator.isEven(3)).toBe(false); // If mutated to check odd, would be true

      // Test isPositive - should catch if mutated to check negative numbers
      expect(calculator.isPositive(5)).toBe(true); // If mutated to check negative, would be false

      expect(calculator.isPositive(-5)).toBe(false); // If mutated to check negative, would be true
    });

    it('should catch boundary condition mutations', () => {
      // Test factorial boundary - should catch if mutated to handle negative numbers
      expect(calculator.factorial(0)).toBe(1); // If mutated to return 0, test would fail

      // Test fibonacci boundary - should catch if mutated to return different values
      expect(calculator.fibonacci(0)).toBe(0); // If mutated to return 1, test would fail

      expect(calculator.fibonacci(1)).toBe(1); // If mutated to return 0, test would fail
    });

    it('should catch logical operator mutations', () => {
      // Test max function - this should catch the intentional bug
      expect(calculator.max(5, 3)).toBe(5); // Current bug returns 3, test should fail
      
      // When SmartMutator fixes the bug (a > b ? a : b), this test will pass
      // This demonstrates how mutation testing catches logic errors
    });
  });

  describe('Performance and Stress Testing', () => {
    it('should handle multiple operations efficiently', () => {
      const operations = [
        () => calculator.add(1, 2),
        () => calculator.multiply(3, 4),
        () => calculator.factorial(5),
        () => calculator.fibonacci(5),
      ];

      const startTime = Date.now();
      
      for (const op of operations) {
        const result = op();
        expect(typeof result).toBe('number');
      }
      
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      expect(duration).toBeLessThan(1000); // All operations should complete within 1 second
    });

    it('should handle edge case inputs efficiently', () => {
      const edgeCases = [
        () => calculator.add(Number.MAX_SAFE_INTEGER, 1),
        () => calculator.multiply(0, Number.MAX_SAFE_INTEGER),
        () => calculator.factorial(10),
      ];

      for (const testCase of edgeCases) {
        const result = testCase();
        expect(typeof result).toBe('number');
      }
    });
  });

  describe('Error Handling Tests', () => {
    it('should handle division by zero', () => {
      expect(() => calculator.divide(5, 0)).toThrow('Division by zero');
    });

    it('should handle negative factorial', () => {
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });

    it('should handle negative fibonacci', () => {
      expect(() => calculator.fibonacci(-1)).toThrow('Fibonacci is not defined for negative numbers');
    });
  });

  describe('Comprehensive Test Coverage', () => {
    it('should test all calculator methods', () => {
      // Test all methods to ensure comprehensive coverage
      expect(typeof calculator.add).toBe('function');
      expect(typeof calculator.subtract).toBe('function');
      expect(typeof calculator.multiply).toBe('function');
      expect(typeof calculator.divide).toBe('function');
      expect(typeof calculator.isEven).toBe('function');
      expect(typeof calculator.isPositive).toBe('function');
      expect(typeof calculator.factorial).toBe('function');
      expect(typeof calculator.fibonacci).toBe('function');
      expect(typeof calculator.max).toBe('function');
      expect(typeof calculator.clamp).toBe('function');
    });

    it('should validate all method return types', () => {
      expect(typeof calculator.add(1, 2)).toBe('number');
      expect(typeof calculator.subtract(1, 2)).toBe('number');
      expect(typeof calculator.multiply(1, 2)).toBe('number');
      expect(typeof calculator.divide(1, 2)).toBe('number');
      expect(typeof calculator.isEven(2)).toBe('boolean');
      expect(typeof calculator.isPositive(2)).toBe('boolean');
      expect(typeof calculator.factorial(2)).toBe('number');
      expect(typeof calculator.fibonacci(2)).toBe('number');
      expect(typeof calculator.max(1, 2)).toBe('number');
      expect(typeof calculator.clamp(1, 0, 2)).toBe('number');
    });
  });
});