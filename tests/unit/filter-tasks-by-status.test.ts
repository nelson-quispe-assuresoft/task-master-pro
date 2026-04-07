import { FilterTasksByStatus } from '../../src/application/use-cases/FilterTasksByStatus';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';
import { Task } from '../../src/domain/entities/Task';

describe('FilterTasksByStatus Unit Test', () => {
  let mockTaskRepository: jest.Mocked<ITaskRepository>;
  let filterTasksByStatus: FilterTasksByStatus;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findByStatus: jest.fn(),
    };
    filterTasksByStatus = new FilterTasksByStatus(mockTaskRepository);
  });

  it('should filter tasks by status successfully', async () => {
    const expectedTasks: Task[] = [
      {
        id: '1',
        title: 'Task 1',
        description: 'Desc 1',
        status: TaskStatus.COMPLETED,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ] as Task[];

    mockTaskRepository.findByStatus.mockResolvedValue(expectedTasks);

    const result = await filterTasksByStatus.execute(TaskStatus.COMPLETED);

    expect(result).toEqual(expectedTasks);
    expect(mockTaskRepository.findByStatus).toHaveBeenCalledWith(TaskStatus.COMPLETED);
  });
});
