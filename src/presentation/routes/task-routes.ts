import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { PrismaTaskRepository } from '../../infrastructure/repositories/PrismaTaskRepository';
import { CreateTask } from '../../application/use-cases/CreateTask';
import { GetAllTasks } from '../../application/use-cases/GetAllTasks';
import { GetTaskById } from '../../application/use-cases/GetTaskById';
import { UpdateTask } from '../../application/use-cases/UpdateTask';
import { DeleteTask } from '../../application/use-cases/DeleteTask';
import { FilterTasksByStatus } from '../../application/use-cases/FilterTasksByStatus';
import { validateRequest } from '../middleware/validate-request';
import {
  createTaskSchema,
  updateTaskSchema,
  taskIdSchema,
  statusParamSchema,
} from '../schemas/task-schemas';

const router = Router();

// Dependency Injection
const taskRepository = new PrismaTaskRepository();
const createTask = new CreateTask(taskRepository);
const getAllTasks = new GetAllTasks(taskRepository);
const getTaskById = new GetTaskById(taskRepository);
const updateTask = new UpdateTask(taskRepository);
const deleteTask = new DeleteTask(taskRepository);
const filterTasksByStatus = new FilterTasksByStatus(taskRepository);

const taskController = new TaskController(
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  filterTasksByStatus
);

// Routes
router.post(
  '/',
  validateRequest(createTaskSchema),
  (req, res, next) => taskController.create(req, res, next)
);

router.get(
  '/',
  (req, res, next) => taskController.getAll(req, res, next)
);

router.get(
  '/:id',
  validateRequest(taskIdSchema),
  (req, res, next) => taskController.getById(req, res, next)
);

router.put(
  '/:id',
  validateRequest(updateTaskSchema),
  (req, res, next) => taskController.update(req, res, next)
);

router.delete(
  '/:id',
  validateRequest(taskIdSchema),
  (req, res, next) => taskController.delete(req, res, next)
);

router.get(
  '/status/:status',
  validateRequest(statusParamSchema),
  (req, res, next) => taskController.filterByStatus(req, res, next)
);

export { router as taskRoutes };
