# Smart Mutator Testing Example 🧪

> **Advanced Mutation Testing with SyntroJS** - Catch bugs that traditional tests miss

## Overview

This example demonstrates SyntroJS's advanced mutation testing capabilities using SmartMutator. Learn how to write tests that catch mutations and ensure code quality beyond traditional coverage metrics.

## What You'll Learn

- ✅ **Mutation Testing** - Find bugs that traditional tests miss
- ✅ **Boundary Testing** - Test edge cases and limits
- ✅ **Operator Testing** - Catch arithmetic and comparison mutations
- ✅ **Error Handling** - Validate error conditions
- ✅ **Performance Testing** - Ensure efficient operations
- ✅ **Comprehensive Coverage** - Test all methods and types

## Quick Start

### 1. Install Dependencies

```bash
npm install syntrojs zod vitest @stryker-mutator/core
```

### 2. Create Your Test File

```javascript
import { describe, it, expect } from 'vitest';

class CalculatorService {
  add(a: number, b: number): number {
    return a + b;
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error('Division by zero');
    }
    return a / b;
  }
}

describe('CalculatorService', () => {
  const calculator = new CalculatorService();

  it('should add two numbers correctly', () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  it('should handle division by zero', () => {
    expect(() => calculator.divide(5, 0)).toThrow('Division by zero');
  });
});
```

### 3. Run Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test:coverage

# Run mutation testing
npm test:mutation
```

## Mutation Testing Concepts

### What is Mutation Testing?

Mutation testing evaluates the quality of your tests by introducing small changes (mutations) to your code and checking if your tests catch them.

```typescript
// Original code
function add(a: number, b: number): number {
  return a + b;
}

// Mutated code (test should fail if it catches this)
function add(a: number, b: number): number {
  return a - b; // Changed + to -
}
```

### Why Mutation Testing Matters

**Traditional Coverage** - Tests run through code
**Mutation Testing** - Tests validate logic correctness

```typescript
// This test has 100% coverage but doesn't validate logic
it('tests add function', () => {
  const result = add(2, 3);
  expect(result).toBeDefined(); // This would pass even if add is broken!
});

// This test validates logic and catches mutations
it('tests add function', () => {
  expect(add(2, 3)).toBe(5); // If mutated to subtract, this would fail ✅
});
```

## Complete Example

### Calculator Service

```typescript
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

  max(a: number, b: number): number {
    return a > b ? a : b;
  }

  clamp(value: number, min: number, max: number): number {
    if (min > max) {
      [min, max] = [max, min];
    }
    if (value < min) return min;
    if (value > max) return max;
    return value;
  }
}
```

### Basic Arithmetic Tests

```typescript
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
    expect(calculator.multiply(2.5, 4)).toBe(10);
  });

  it('should divide two numbers correctly', () => {
    expect(calculator.divide(6, 3)).toBe(2);
    expect(calculator.divide(5, 2)).toBe(2.5);
    expect(calculator.divide(-6, 3)).toBe(-2);
  });
});
```

### Boundary Testing

```typescript
describe('Boundary Condition Tests', () => {
  it('should handle factorial boundary conditions', () => {
    expect(calculator.factorial(0)).toBe(1);
    expect(calculator.factorial(1)).toBe(1);
    expect(calculator.factorial(5)).toBe(120);
  });

  it('should handle fibonacci boundary conditions', () => {
    expect(calculator.fibonacci(0)).toBe(0);
    expect(calculator.fibonacci(1)).toBe(1);
    expect(calculator.fibonacci(5)).toBe(5);
  });

  it('should handle clamp boundary conditions', () => {
    expect(calculator.clamp(5, 0, 10)).toBe(5);
    expect(calculator.clamp(-1, 0, 10)).toBe(0);
    expect(calculator.clamp(11, 0, 10)).toBe(10);
    expect(calculator.clamp(5, 10, 0)).toBe(5); // Handles min > max
  });
});
```

### Mutation Testing Scenarios

```typescript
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
    // Test max function - this should catch mutations
    expect(calculator.max(5, 3)).toBe(5);
    expect(calculator.max(3, 5)).toBe(5);
    expect(calculator.max(5, 5)).toBe(5);
  });
});
```

### Error Handling Tests

```typescript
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
```

### Performance Testing

```typescript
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
```

## Key Takeaways

1. **Mutation Testing** - Tests that catch code mutations validate logic correctness
2. **Boundary Testing** - Test exact limits, not just valid inputs
3. **Operator Testing** - Catch arithmetic and comparison operator mutations
4. **Error Handling** - Test error conditions, not just success cases
5. **Performance** - Ensure operations complete within acceptable time
6. **Comprehensive Coverage** - Test all methods, types, and edge cases

## Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test:coverage

# Run specific test file
npm test src/04-testing/smart-mutator-example.test.ts

# Run mutation testing
npm test:mutation

# Update snapshots
npm test -- --u
```

## Mutation Score

Mutation score indicates test quality:

- **100%** - All mutations caught (perfect tests)
- **80-99%** - Very good test quality
- **60-79%** - Good test quality
- **<60%** - Need more/better tests

## Common Mutations

### Arithmetic Operators
```typescript
// Original
return a + b;

// Mutations
return a - b;  // Addition → Subtraction
return a * b;  // Addition → Multiplication
return a / b;  // Addition → Division
```

### Comparison Operators
```typescript
// Original
return a > b;

// Mutations
return a < b;   // Greater than → Less than
return a >= b;  // Greater than → Greater than or equal
return a == b;  // Greater than → Equal to
```

### Logical Operators
```typescript
// Original
return num % 2 === 0;

// Mutations
return num % 2 !== 0;  // Equal → Not equal
return num % 2 == 0;   // Strict → Loose equality
return num % 2 > 0;    // Equality → Comparison
```

## Next Steps

After understanding this mutation testing example, you can explore:

- [Advanced E-commerce](../intermediate/advanced-ecommerce.md) - Real-world application testing
- [Simple CRUD](../basic/simple-crud.md) - Basic CRUD operations
- [Dual Runtime Example](../advanced/dual-runtime.md) - Testing across runtimes

## Related Examples

- [Advanced E-commerce Testing](../intermediate/advanced-ecommerce.test.ts) - Integration tests
- [Simple CRUD](../basic/simple-crud.md) - Basic CRUD operations
- [Hello World](../basic/hello-world.md) - Basic API concepts

---

**Mutation testing ensures your tests actually validate logic, not just code coverage!** 🧪
