import { CreateTask } from '../../src/application/use-cases/CreateTask';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';
import { Task } from '../../src/domain/entities/Task';

describe('CreateTask Unit Test', () => {
  let mockTaskRepository: jest.Mocked<ITaskRepository>;
  let createTask: CreateTask;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByStatus: jest.fn(),
    };
    createTask = new CreateTask(mockTaskRepository);
  });

  it('should create a task successfully', async () => {
    const taskData = {
      title: 'Test Task',
      description: 'Test Description',
    };

    const expectedTask: Task = {
      id: '1',
      ...taskData,
      status: TaskStatus.PENDING,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Task;

    mockTaskRepository.create.mockResolvedValue(expectedTask);

    const result = await createTask.execute(taskData);

    expect(result).toEqual(expectedTask);
    expect(mockTaskRepository.create).toHaveBeenCalledWith({
      ...taskData,
      status: TaskStatus.PENDING,
    });
  });
});
