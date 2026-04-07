import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { Task } from '../../domain/entities/Task';
import { TaskStatus } from '../../domain/enums/TaskStatus';
import { NotFoundError } from '../../shared/errors/NotFoundError';

interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export class UpdateTask {
  constructor(private taskRepository: ITaskRepository) {}

  async execute(id: string, request: UpdateTaskRequest): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundError(`Task with ID ${id} not found`);
    }

    return this.taskRepository.update(id, request);
  }
}
