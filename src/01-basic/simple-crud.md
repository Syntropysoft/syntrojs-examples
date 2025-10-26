# Simple CRUD Example 📝

> **Complete CRUD operations with SyntroJS** - Learn how to build a full task management API

## Overview

This example demonstrates comprehensive CRUD operations with SyntroJS. You'll learn how to handle different HTTP methods, implement validation, manage data, and handle errors in a real-world scenario.

## What You'll Learn

- ✅ Complete CRUD operations (Create, Read, Update, Delete)
- ✅ Request and response validation with Zod schemas
- ✅ Path parameters and request body handling
- ✅ Error handling with custom exceptions
- ✅ Different HTTP methods (GET, POST, PUT, PATCH, DELETE)
- ✅ Custom endpoint patterns and business logic

## Quick Start

### 1. Install SyntroJS

```bash
npm install syntrojs zod
```

### 2. Create Your CRUD API

```javascript
import { SyntroJS, NotFoundException } from 'syntrojs';
import { z } from 'zod';

// Create application
const app = new SyntroJS({
  title: 'Simple CRUD API',
  version: '1.0.0',
  description: 'Basic CRUD operations with SyntroJS',
});

// Define schemas
const TaskSchema = z.object({
  id: z.number(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const CreateTaskSchema = TaskSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

// In-memory storage
const tasks = new Map();
let nextId = 1;

// Create endpoint
app.post('/tasks', {
  body: CreateTaskSchema,
  response: TaskSchema,
  status: 201,
  handler: ({ body }) => {
    const task = {
      id: nextId++,
      ...body,
      completed: body.completed ?? false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.set(task.id, task);
    return task;
  },
});

await app.listen(3000);
```

### 3. Run the Example

```bash
# Run the example
npx tsx src/01-basic/simple-crud.ts
```

The server will start on `http://localhost:3000`.

## API Endpoints

### GET `/tasks`
Returns a list of all tasks.

**Response:**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Learn SyntroJS",
      "description": "Build amazing APIs",
      "completed": false,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "total": 1
}
```

### GET `/tasks/:id`
Returns a single task by its ID.

**Parameters:**
- `id` (path): The task ID

**Response:**
```json
{
  "id": 1,
  "title": "Learn SyntroJS",
  "description": "Build amazing APIs",
  "completed": false,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:35:00.000Z"
}
```

### POST `/tasks`
Creates a new task.

**Request Body:**
```json
{
  "title": "Learn SyntroJS",
  "description": "Build amazing APIs",
  "completed": false
}
```

**Response:** (Status 201)
```json
{
  "id": 1,
  "title": "Learn SyntroJS",
  "description": "Build amazing APIs",
  "completed": false,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### PUT `/tasks/:id`
Updates an existing task (full update).

**Parameters:**
- `id` (path): The task ID

**Request Body:**
```json
{
  "title": "Master SyntroJS",
  "description": "Build production-ready APIs",
  "completed": true
}
```

### PATCH `/tasks/:id`
Partially updates an existing task.

**Parameters:**
- `id` (path): The task ID

**Request Body:**
```json
{
  "completed": true
}
```

### DELETE `/tasks/:id`
Deletes a task by ID.

**Parameters:**
- `id` (path): The task ID

**Response:**
```json
{
  "success": true,
  "deletedId": 1
}
```

### GET `/tasks/completed`
Returns all completed tasks.

**Response:**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Learn SyntroJS",
      "description": "Build amazing APIs",
      "completed": true,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:35:00.000Z"
    }
  ],
  "total": 1
}
```

### POST `/tasks/:id/complete`
Marks a task as completed.

**Parameters:**
- `id` (path): The task ID

**Response:**
```json
{
  "id": 1,
  "title": "Learn SyntroJS",
  "description": "Build amazing APIs",
  "completed": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:35:00.000Z"
}
```

## Key Concepts

### Schema Definition
```javascript
const TaskSchema = z.object({
  id: z.number(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const CreateTaskSchema = TaskSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

const UpdateTaskSchema = CreateTaskSchema.partial();
```

### CRUD Operations

#### Create (POST)
```javascript
app.post('/tasks', {
  tags: ['tasks'],
  summary: 'Create new task',
  description: 'Creates a new task and returns the created task data',
  body: CreateTaskSchema,
  response: TaskSchema,
  status: 201,
  handler: ({ body }) => {
    const taskData = {
      ...body,
      completed: body.completed ?? false,
    };
    return createTask(taskData);
  },
});
```

#### Read (GET)
```javascript
app.get('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Get task by ID',
  description: 'Returns a single task by its ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: TaskSchema,
  handler: ({ params }) => {
    const task = tasks.get(params.id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${params.id} not found`);
    }
    return task;
  },
});
```

#### Update (PUT/PATCH)
```javascript
app.put('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Update task',
  description: 'Updates an existing task',
  params: z.object({
    id: z.coerce.number(),
  }),
  body: UpdateTaskSchema,
  response: TaskSchema,
  handler: ({ params, body }) => {
    return updateTask(params.id, body);
  },
});
```

#### Delete (DELETE)
```javascript
app.delete('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Delete task',
  description: 'Deletes a task by ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: z.object({
    success: z.boolean(),
    deletedId: z.number(),
  }),
  handler: ({ params }) => {
    const task = tasks.get(params.id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${params.id} not found`);
    }
    
    tasks.delete(params.id);
    return {
      success: true,
      deletedId: params.id,
    };
  },
});
```

### Error Handling
```javascript
// Helper function to update a task
function updateTask(id: number, data: z.infer<typeof UpdateTaskSchema>): z.infer<typeof TaskSchema> {
  const existing = tasks.get(id);
  if (!existing) {
    throw new NotFoundException(`Task with ID ${id} not found`);
  }
  
  const updated: z.infer<typeof TaskSchema> = {
    ...existing,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  
  tasks.set(id, updated);
  return updated;
}
```

### Custom Endpoints
```javascript
// GET /tasks/completed - Get completed tasks
app.get('/tasks/completed', {
  tags: ['tasks'],
  summary: 'Get completed tasks',
  description: 'Returns all completed tasks',
  response: z.object({
    tasks: z.array(TaskSchema),
    total: z.number(),
  }),
  handler: () => {
    const completedTasks = Array.from(tasks.values()).filter(task => task.completed);
    return {
      tasks: completedTasks,
      total: completedTasks.length,
    };
  },
});

// POST /tasks/:id/complete - Mark task as completed
app.post('/tasks/:id/complete', {
  tags: ['tasks'],
  summary: 'Mark task as completed',
  description: 'Marks a task as completed',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: TaskSchema,
  handler: ({ params }) => {
    return updateTask(params.id, { completed: true });
  },
});
```

## Testing the API

```bash
# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn SyntroJS","description":"Build amazing APIs"}'

# Get all tasks
curl http://localhost:3000/tasks

# Get a specific task
curl http://localhost:3000/tasks/1

# Update a task (full update)
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Master SyntroJS","description":"Build production-ready APIs","completed":true}'

# Partially update a task
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Mark task as completed
curl -X POST http://localhost:3000/tasks/1/complete

# Get completed tasks
curl http://localhost:3000/tasks/completed

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1
```

## Interactive Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/docs
- **ReDoc**: http://localhost:3000/redoc
- **OpenAPI Spec**: http://localhost:3000/openapi.json

## Complete Example

Here's the complete simple-crud example:

```javascript
import { SyntroJS, NotFoundException, HTTPException } from 'syntrojs';
import { z } from 'zod';

// Create application
const app = new SyntroJS({
  title: 'Simple CRUD API',
  version: '1.0.0',
  description: 'Basic CRUD operations with SyntroJS',
});

// Define schemas
const TaskSchema = z.object({
  id: z.number(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean().default(false),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const CreateTaskSchema = TaskSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

const UpdateTaskSchema = CreateTaskSchema.partial();

// In-memory storage (in a real app, this would be a database)
const tasks = new Map<number, z.infer<typeof TaskSchema>>();
let nextId = 1;

// Helper function to create a task
function createTask(data: z.infer<typeof CreateTaskSchema>): z.infer<typeof TaskSchema> {
  const now = new Date().toISOString();
  const task: z.infer<typeof TaskSchema> = {
    id: nextId++,
    ...data,
    completed: data.completed ?? false,
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

// Helper function to update a task
function updateTask(id: number, data: z.infer<typeof UpdateTaskSchema>): z.infer<typeof TaskSchema> {
  const existing = tasks.get(id);
  if (!existing) {
    throw new NotFoundException(`Task with ID ${id} not found`);
  }
  
  const updated: z.infer<typeof TaskSchema> = {
    ...existing,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  
  tasks.set(id, updated);
  return updated;
}

// GET /tasks - List all tasks
app.get('/tasks', {
  tags: ['tasks'],
  summary: 'List all tasks',
  description: 'Returns a list of all tasks',
  response: z.object({
    tasks: z.array(TaskSchema),
    total: z.number(),
  }),
  handler: () => {
    const allTasks = Array.from(tasks.values());
    return {
      tasks: allTasks,
      total: allTasks.length,
    };
  },
});

// GET /tasks/:id - Get task by ID
app.get('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Get task by ID',
  description: 'Returns a single task by its ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: TaskSchema,
  handler: ({ params }) => {
    const task = tasks.get(params.id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${params.id} not found`);
    }
    return task;
  },
});

// POST /tasks - Create new task
app.post('/tasks', {
  tags: ['tasks'],
  summary: 'Create new task',
  description: 'Creates a new task and returns the created task data',
  body: CreateTaskSchema,
  response: TaskSchema,
  status: 201,
  handler: ({ body }) => {
    const taskData = {
      ...body,
      completed: body.completed ?? false,
    };
    return createTask(taskData);
  },
});

// PUT /tasks/:id - Update task
app.put('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Update task',
  description: 'Updates an existing task',
  params: z.object({
    id: z.coerce.number(),
  }),
  body: UpdateTaskSchema,
  response: TaskSchema,
  handler: ({ params, body }) => {
    return updateTask(params.id, body);
  },
});

// PATCH /tasks/:id - Partial update task
app.patch('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Partially update task',
  description: 'Partially updates an existing task',
  params: z.object({
    id: z.coerce.number(),
  }),
  body: UpdateTaskSchema,
  response: TaskSchema,
  handler: ({ params, body }) => {
    return updateTask(params.id, body);
  },
});

// DELETE /tasks/:id - Delete task
app.delete('/tasks/:id', {
  tags: ['tasks'],
  summary: 'Delete task',
  description: 'Deletes a task by ID',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: z.object({
    success: z.boolean(),
    deletedId: z.number(),
  }),
  handler: ({ params }) => {
    const task = tasks.get(params.id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${params.id} not found`);
    }
    
    tasks.delete(params.id);
    return {
      success: true,
      deletedId: params.id,
    };
  },
});

// GET /tasks/completed - Get completed tasks
app.get('/tasks/completed', {
  tags: ['tasks'],
  summary: 'Get completed tasks',
  description: 'Returns all completed tasks',
  response: z.object({
    tasks: z.array(TaskSchema),
    total: z.number(),
  }),
  handler: () => {
    const completedTasks = Array.from(tasks.values()).filter(task => task.completed);
    return {
      tasks: completedTasks,
      total: completedTasks.length,
    };
  },
});

// POST /tasks/:id/complete - Mark task as completed
app.post('/tasks/:id/complete', {
  tags: ['tasks'],
  summary: 'Mark task as completed',
  description: 'Marks a task as completed',
  params: z.object({
    id: z.coerce.number(),
  }),
  response: TaskSchema,
  handler: ({ params }) => {
    return updateTask(params.id, { completed: true });
  },
});

// Start server
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT).then((address) => {
  console.log('\n🚀 Simple CRUD API');
  console.log(`Server running at ${address}\n`);
  console.log('📖 Interactive Documentation:');
  console.log(`   Swagger UI: ${address}/docs`);
  console.log(`   ReDoc:      ${address}/redoc\n`);
  console.log('🔗 Available Endpoints:');
  console.log(`   GET    ${address}/tasks`);
  console.log(`   GET    ${address}/tasks/:id`);
  console.log(`   POST   ${address}/tasks`);
  console.log(`   PUT    ${address}/tasks/:id`);
  console.log(`   PATCH  ${address}/tasks/:id`);
  console.log(`   DELETE ${address}/tasks/:id`);
  console.log(`   GET    ${address}/tasks/completed`);
  console.log(`   POST   ${address}/tasks/:id/complete\n`);
  console.log('💡 Try these examples:');
  console.log(`   # Create a task`);
  console.log(`   curl -X POST ${address}/tasks \\`);
  console.log(`     -H "Content-Type: application/json" \\`);
  console.log(`     -d '{"title":"Learn SyntroJS","description":"Build amazing APIs"}'`);
  console.log(`   `);
  console.log(`   # Get all tasks`);
  console.log(`   curl ${address}/tasks`);
  console.log(`   `);
  console.log(`   # Complete a task`);
  console.log(`   curl -X POST ${address}/tasks/1/complete\n`);
});
```

## Key Takeaways

1. **Complete CRUD**: All standard CRUD operations with proper HTTP methods
2. **Schema Validation**: Request and response validation with Zod
3. **Error Handling**: Proper error handling with custom exceptions
4. **Type Safety**: Full TypeScript support with automatic type inference
5. **Custom Logic**: Business logic with custom endpoints
6. **Interactive Docs**: Automatic API documentation generation

## Next Steps

After understanding this CRUD example, you can move on to:

- [Ultra Simple Example](./ultra-simple.md) - The absolute minimum SyntroJS API
- [Advanced E-commerce](../intermediate/advanced-ecommerce.md) - Complex business logic
- [Testing Examples](../testing/smart-mutator-example.md) - Learn about testing

## Related Examples

- [Hello World](./hello-world.md) - Basic API concepts
- [Ultra Simple](./ultra-simple.md) - Minimal 4-line API
- [Advanced E-commerce](../intermediate/advanced-ecommerce.md) - Real-world application

---

**This example demonstrates how SyntroJS makes building complete APIs simple and intuitive.** 🚀