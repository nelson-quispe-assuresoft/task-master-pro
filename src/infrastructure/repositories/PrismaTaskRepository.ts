import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { Task } from '../../domain/entities/Task';
import { TaskStatus } from '../../domain/enums/TaskStatus';
import prisma from '../database/prisma-client';

export class PrismaTaskRepository implements ITaskRepository {
  async create(data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status,
      },
    });
    return task as Task;
  }

  async findAll(): Promise<Task[]> {
    const tasks = await prisma.task.findMany();
    return tasks as Task[];
  }

  async findById(id: string): Promise<Task | null> {
    const task = await prisma.task.findUnique({
      where: { id },
    });
    return task as Task | null;
  }

  async update(id: string, data: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Task> {
    const task = await prisma.task.update({
      where: { id },
      data,
    });
    return task as Task;
  }

  async delete(id: string): Promise<void> {
    await prisma.task.delete({
      where: { id },
    });
  }

  async findByStatus(status: TaskStatus): Promise<Task[]> {
    const tasks = await prisma.task.findMany({
      where: { status },
    });
    return tasks as Task[];
  }
}
