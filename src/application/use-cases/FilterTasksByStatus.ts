import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { Task } from '../../domain/entities/Task';
import { TaskStatus } from '../../domain/enums/TaskStatus';

export class FilterTasksByStatus {
  constructor(private taskRepository: ITaskRepository) {}

  async execute(status: TaskStatus): Promise<Task[]> {
    return this.taskRepository.findByStatus(status);
  }
}
