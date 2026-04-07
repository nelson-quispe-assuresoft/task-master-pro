import { GetTaskById } from '../../src/application/use-cases/GetTaskById';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';
import { Task } from '../../src/domain/entities/Task';
import { NotFoundError } from '../../src/shared/errors/NotFoundError';

describe('GetTaskById Unit Test', () => {
  let mockTaskRepository: jest.Mocked<ITaskRepository>;
  let getTaskById: GetTaskById;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByStatus: jest.fn(),
    };
    getTaskById = new GetTaskById(mockTaskRepository);
  });

  it('should return a task by ID successfully', async () => {
    const expectedTask: Task = {
      id: '1',
      title: 'Task 1',
      description: 'Desc 1',
      status: TaskStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Task;

    mockTaskRepository.findById.mockResolvedValue(expectedTask);

    const result = await getTaskById.execute('1');

    expect(result).toEqual(expectedTask);
    expect(mockTaskRepository.findById).toHaveBeenCalledWith('1');
  });

  it('should throw NotFoundError if task not found', async () => {
    mockTaskRepository.findById.mockResolvedValue(null);

    await expect(getTaskById.execute('1')).rejects.toThrow(NotFoundError);
    expect(mockTaskRepository.findById).toHaveBeenCalledWith('1');
  });
});
