import mongoose from 'mongoose';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function errorMiddleware(error, _request, response, next) {
  if (response.headersSent) return next(error);
  if (error instanceof HttpError) return response.status(error.status).json({ error: error.message });
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return response.status(400).json({ error: 'Данные не прошли проверку модели.' });
  }
  if (error.type === 'entity.parse.failed') return response.status(400).json({ error: 'Некорректный JSON.' });
  if (error.type === 'entity.too.large') return response.status(413).json({ error: 'Слишком большой запрос.' });
  console.error(error);
  return response.status(500).json({ error: 'Внутренняя ошибка сервера.' });
}

export function recordId(id) {
  if (!mongoose.isObjectIdOrHexString(id)) throw new HttpError(400, 'Некорректный идентификатор.');
  return id;
}
