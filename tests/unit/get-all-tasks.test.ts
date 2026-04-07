import { GetAllTasks } from '../../src/application/use-cases/GetAllTasks';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';
import { Task } from '../../src/domain/entities/Task';

describe('GetAllTasks Unit Test', () => {
  let mockTaskRepository: jest.Mocked<ITaskRepository>;
  let getAllTasks: GetAllTasks;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByStatus: jest.fn(),
    };
    getAllTasks = new GetAllTasks(mockTaskRepository);
  });

  it('should return all tasks successfully', async () => {
    const expectedTasks: Task[] = [
      {
        id: '1',
        title: 'Task 1',
        description: 'Desc 1',
        status: TaskStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        title: 'Task 2',
        description: 'Desc 2',
        status: TaskStatus.IN_PROGRESS,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ] as Task[];

    mockTaskRepository.findAll.mockResolvedValue(expectedTasks);

    const result = await getAllTasks.execute();

    expect(result).toEqual(expectedTasks);
    expect(mockTaskRepository.findAll).toHaveBeenCalledTimes(1);
  });
});
