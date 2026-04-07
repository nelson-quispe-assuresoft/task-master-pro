import { z } from 'zod';
import { TaskStatus } from '../../domain/enums/TaskStatus';

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
    status: z.nativeEnum(TaskStatus).optional(),
  }),
});

export const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    status: z.nativeEnum(TaskStatus).optional(),
  }),
  params: z.object({
    id: z.string().uuid('Invalid task ID format'),
  }),
});

export const taskIdSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid task ID format'),
  }),
});

export const statusParamSchema = z.object({
  params: z.object({
    status: z.nativeEnum(TaskStatus),
  }),
});
