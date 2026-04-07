const request = require('supertest');
import { app } from '../../src/server';
import prisma from '../../src/infrastructure/database/prisma-client';
import { TaskStatus } from '../../src/domain/enums/TaskStatus';

describe('Task API Integration Test', () => {
  beforeAll(async () => {
    await prisma.task.deleteMany();
  });

  afterAll(async () => {
    await prisma.task.deleteMany();
    await prisma.$disconnect();
  });

  let taskId: string;

  it('POST /api/tasks - should create a task', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({
        title: 'Integration Test Task',
        description: 'Testing the full lifecycle',
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe('Integration Test Task');
    expect(response.body.data.status).toBe(TaskStatus.PENDING);
    
    taskId = response.body.data.id;
  });

  it('GET /api/tasks - should get all tasks', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it('GET /api/tasks/:id - should get task by ID', async () => {
    const response = await request(app).get(`/api/tasks/${taskId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.id).toBe(taskId);
  });

  it('PUT /api/tasks/:id - should update task status', async () => {
    const response = await request(app)
      .put(`/api/tasks/${taskId}`)
      .send({
        status: TaskStatus.IN_PROGRESS,
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe(TaskStatus.IN_PROGRESS);
  });

  it('GET /api/tasks/status/:status - should filter by status', async () => {
    const response = await request(app).get(`/api/tasks/status/${TaskStatus.IN_PROGRESS}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.some((t: any) => t.id === taskId)).toBe(true);
  });

  it('DELETE /api/tasks/:id - should delete a task', async () => {
    const response = await request(app).delete(`/api/tasks/${taskId}`);

    expect(response.status).toBe(204);
  });

  it('GET /api/tasks/:id - should return 404 for deleted task', async () => {
    const response = await request(app).get(`/api/tasks/${taskId}`);

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });
});
