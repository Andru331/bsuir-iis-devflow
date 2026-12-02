import express from 'express';
import { errorMiddleware } from '../lr07-api/http.js';
import { projectsRouter } from '../lr07-api/projects-router.js';
import { acceptContact, securityHeaders } from './security.js';

export function createApp(pageHandler) {
  const app = express();
  app.disable('x-powered-by');
  app.use(securityHeaders);
  app.use('/api', express.json({ limit: '16kb' }));
  app.post('/api/contact', acceptContact);
  app.use('/api/projects', projectsRouter);
  app.use('/api', (_request, response) => response.status(404).json({ error: 'Маршрут не найден.' }));
  if (pageHandler) app.use(pageHandler);
  app.use(errorMiddleware);
  return app;
}
