/**
 * Simple CRUD Example
 * 
 * Demonstrates basic CRUD operations with SyntroJS.
 * Shows how to handle different HTTP methods and basic validation.
 */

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
