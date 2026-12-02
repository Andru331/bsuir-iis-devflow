import express from 'express';
import { errorMiddleware, HttpError, recordId } from '../lr07-api/http.js';
import { Task } from './task-model.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '8kb' }));
  app.get('/api/tasks', async (_request, response) => {
    response.json(await Task.find().sort({ _id: 1 }).lean());
  });
  app.post('/api/tasks', async (request, response) => {
    const title = request.body?.title;
    if (typeof title !== 'string' || !title.trim() || title.length > 140) {
      throw new HttpError(400, 'Введите название от 1 до 140 символов.');
    }
    response.status(201).json(await Task.create({ title }));
  });
  app.patch('/api/tasks/:id', async (request, response) => {
    const id = recordId(request.params.id);
    const completed = request.body?.completed;
    if (typeof completed !== 'boolean') throw new HttpError(400, 'Ожидается логическое поле completed.');
    const task = await Task.findByIdAndUpdate(id, { completed }, { returnDocument: 'after', runValidators: true });
    if (!task) throw new HttpError(404, 'Задача не найдена.');
    response.json(task);
  });
  app.get('/api/analytics/summary', async (_request, response) => {
    const counts = await Task.aggregate([{ $group: { _id: '$completed', count: { $sum: 1 } } }]);
    const summary = { completed: 0, pending: 0 };
    for (const { _id, count } of counts) summary[_id ? 'completed' : 'pending'] = count;
    response.json(summary);
  });
  app.use((_request, response) => response.status(404).json({ error: 'Маршрут не найден.' }));
  app.use(errorMiddleware);
  return app;
}
