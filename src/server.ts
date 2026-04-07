import express from 'express';
import cors from 'cors';
import { taskRoutes } from './presentation/routes/task-routes';
import { errorHandler } from './presentation/middleware/error-handler';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Error Handler
app.use(errorHandler);

export { app };
