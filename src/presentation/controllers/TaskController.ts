import { Request, Response, NextFunction } from 'express';
import { CreateTask } from '../../application/use-cases/CreateTask';
import { GetAllTasks } from '../../application/use-cases/GetAllTasks';
import { GetTaskById } from '../../application/use-cases/GetTaskById';
import { UpdateTask } from '../../application/use-cases/UpdateTask';
import { DeleteTask } from '../../application/use-cases/DeleteTask';
import { FilterTasksByStatus } from '../../application/use-cases/FilterTasksByStatus';
import { TaskStatus } from '../../domain/enums/TaskStatus';

export class TaskController {
  constructor(
    private createTask: CreateTask,
    private getAllTasks: GetAllTasks,
    private getTaskById: GetTaskById,
    private updateTask: UpdateTask,
    private deleteTask: DeleteTask,
    private filterTasksByStatus: FilterTasksByStatus
  ) {}

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await this.createTask.execute(req.body);
      res.status(201).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const tasks = await this.getAllTasks.execute();
      res.status(200).json({ success: true, data: tasks });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await this.getTaskById.execute(req.params.id);
      res.status(200).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await this.updateTask.execute(req.params.id, req.body);
      res.status(200).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await this.deleteTask.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async filterByStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const tasks = await this.filterTasksByStatus.execute(req.params.status as TaskStatus);
      res.status(200).json({ success: true, data: tasks });
    } catch (error) {
      next(error);
    }
  }
}
