import { UpdateTask } from '../../src/application/use-cases/UpdateTask';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';
import { Task } from '../../src/domain/entities/Task';
import { NotFoundError } from '../../src/shared/errors/NotFoundError';

describe('UpdateTask Unit Test', () => {
  let mockTaskRepository: jest.Mocked<ITaskRepository>;
  let updateTask: UpdateTask;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByStatus: jest.fn(),
    };
    updateTask = new UpdateTask(mockTaskRepository);
  });

  it('should update a task successfully', async () => {
    const existingTask: Task = {
      id: '1',
      title: 'Old Title',
      description: 'Old Desc',
      status: TaskStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updateData = {
      title: 'New Title',
      status: TaskStatus.COMPLETED,
    };

    const expectedTask = { ...existingTask, ...updateData };

    mockTaskRepository.findById.mockResolvedValue(existingTask);
    mockTaskRepository.update.mockResolvedValue(expectedTask);

    const result = await updateTask.execute('1', updateData);

    expect(result).toEqual(expectedTask);
    expect(mockTaskRepository.update).toHaveBeenCalledWith('1', updateData);
  });

  it('should throw NotFoundError if task to update does not exist', async () => {
    mockTaskRepository.findById.mockResolvedValue(null);

    await expect(updateTask.execute('1', { title: 'New' })).rejects.toThrow(NotFoundError);
  });
});
