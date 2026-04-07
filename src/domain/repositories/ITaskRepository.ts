import { Task } from '../entities/Task';
import { TaskStatus } from '../enums/TaskStatus';

export interface ITaskRepository {
  create(data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>;
  findAll(): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  update(id: string, data: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Task>;
  delete(id: string): Promise<void>;
  findByStatus(status: TaskStatus): Promise<Task[]>;
}
