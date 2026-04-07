import { DeleteTask } from '../../src/application/use-cases/DeleteTask';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';
import { Task } from '../../src/domain/entities/Task';
import { NotFoundError } from '../../src/shared/errors/NotFoundError';

describe('DeleteTask Unit Test', () => {
  let mockTaskRepository: jest.Mocked<ITaskRepository>;
  let deleteTask: DeleteTask;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByStatus: jest.fn(),
    };
    deleteTask = new DeleteTask(mockTaskRepository);
  });

  it('should delete a task successfully', async () => {
    const existingTask: Task = {
      id: '1',
      title: 'Task',
      description: 'Desc',
      status: TaskStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockTaskRepository.findById.mockResolvedValue(existingTask);
    mockTaskRepository.delete.mockResolvedValue(undefined);

    await deleteTask.execute('1');

    expect(mockTaskRepository.delete).toHaveBeenCalledWith('1');
  });

  it('should throw NotFoundError if task to delete does not exist', async () => {
    mockTaskRepository.findById.mockResolvedValue(null);

    await expect(deleteTask.execute('1')).rejects.toThrow(NotFoundError);
  });
});
