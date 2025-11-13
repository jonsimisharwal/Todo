import { z } from 'zod';

// Schema for a single todo
export const todoSchema = z.object({
  _id: z.string().optional(),
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  description: z.string().max(500, 'Description too long').optional(),
  completed: z.boolean().default(false),
  userId: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

// Schema for todo form (create/update)
export const todoFormSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters'),
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional()
    .or(z.literal('')),
});

// Schema for todo list response from API
export const todoListSchema = z.object({
  success: z.boolean(),
  todos: z.array(todoSchema),
});

// Schema for single todo response
export const todoResponseSchema = z.object({
  success: z.boolean(),
  todo: todoSchema,
});