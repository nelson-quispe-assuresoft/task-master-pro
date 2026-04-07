import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { Task } from '../../domain/entities/Task';
import { TaskStatus } from '../../domain/enums/TaskStatus';

interface CreateTaskRequest {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export class CreateTask {
  constructor(private taskRepository: ITaskRepository) {}

  async execute(request: CreateTaskRequest): Promise<Task> {
    const { title, description, status } = request;
    return this.taskRepository.create({
      title,
      description: description ?? null,
      status: status ?? TaskStatus.PENDING,
    });
  }
}
