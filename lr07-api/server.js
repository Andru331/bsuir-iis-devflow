import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import { errorMiddleware, HttpError } from './http.js';
import { projectsRouter } from './projects-router.js';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use('/api/projects', projectsRouter);
app.post('/api/contact', (request, response) => {
  const { name, email, message } = request.body ?? {};
  if (typeof name !== 'string' || !name.trim()
    || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    || typeof message !== 'string' || !message.trim()) {
    throw new HttpError(400, 'Заполните имя, email и сообщение.');
  }
  response.status(202).json({ accepted: true });
});
app.use((_request, response) => response.status(404).json({ error: 'Маршрут не найден.' }));
app.use(errorMiddleware);

const port = Number(process.env.PORT ?? 4128);
if (!process.env.MONGODB_URI) throw new Error('Создайте lr07-api/.env по .env.example');
await mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 3000,
});
app.listen(port, '127.0.0.1', () => console.log('DEVFLOW API http://127.0.0.1:' + port));
