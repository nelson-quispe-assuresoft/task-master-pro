import { ITaskRepository } from '../../domain/repositories/ITaskRepository';
import { NotFoundError } from '../../shared/errors/NotFoundError';

export class DeleteTask {
  constructor(private taskRepository: ITaskRepository) {}

  async execute(id: string): Promise<void> {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new NotFoundError(`Task with ID ${id} not found`);
    }

    await this.taskRepository.delete(id);
  }
}
