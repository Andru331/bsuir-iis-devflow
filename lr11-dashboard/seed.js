import mongoose from 'mongoose';
import { connect, Task } from './task-model.js';

const samples = [
  ['research', 'Уточнить состав дашборда', true],
  ['prototype', 'Собрать прототип экрана задач', true],
  ['schema', 'Описать модель Task', true],
  ['demo', 'Подготовить сценарий демонстрации', false],
  ['mobile', 'Проверить мобильную версию', false],
];
await connect();
try {
  await Task.init();
  for (const [seedKey, title, completed] of samples) {
    await Task.updateOne({ seedKey }, { $setOnInsert: { title, completed } }, { upsert: true });
  }
  console.log('Демонстрационные задачи доступны.');
} finally {
  await mongoose.disconnect();
}
