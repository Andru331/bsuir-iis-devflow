import { Router } from 'express';
import { Project } from './project-model.js';
import { HttpError, recordId } from './http.js';

function validatedProject(body) {
  if (!body || typeof body.title !== 'string' || !body.title.trim()) {
    throw new HttpError(400, 'Поле title обязательно.');
  }
  const { title, description = '', imageUrl = '' } = body;
  if (typeof description !== 'string' || typeof imageUrl !== 'string') {
    throw new HttpError(400, 'Поля description и imageUrl должны быть строками.');
  }
  return { title, description, imageUrl };
}

function requireProject(project) {
  if (!project) throw new HttpError(404, 'Проект не найден.');
  return project;
}

function handle(operation) {
  return async (request, response, next) => {
    try {
      await operation(request, response);
    } catch (error) {
      next(error);
    }
  };
}

export const projectsRouter = Router();

projectsRouter.get('/', handle(async (_request, response) => {
  response.json(await Project.find().sort({ _id: 1 }).lean());
}));

projectsRouter.get('/:id', handle(async (request, response) => {
  response.json(requireProject(await Project.findById(recordId(request.params.id)).lean()));
}));

projectsRouter.post('/', handle(async (request, response) => {
  const project = await Project.create(validatedProject(request.body));
  response.location('/api/projects/' + project.id).status(201).json(project);
}));

projectsRouter.put('/:id', handle(async (request, response) => {
  const id = recordId(request.params.id);
  const fields = validatedProject(request.body);
  const project = await Project.findByIdAndUpdate(id, { $set: fields }, {
    returnDocument: 'after',
    runValidators: true,
  });
  response.json(requireProject(project));
}));

projectsRouter.delete('/:id', handle(async (request, response) => {
  requireProject(await Project.findByIdAndDelete(recordId(request.params.id)));
  response.status(204).end();
}));
