import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import mongoose from 'mongoose';
import { createApp } from './app.js';

test('summary counts tasks in a fresh MongoDB database', async () => {
  const uri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017';
  await mongoose.connect(uri, {
    dbName: 'task_tracker_test_' + randomUUID().replaceAll('-', ''),
    serverSelectionTimeoutMS: 3000,
  });
  const server = createApp().listen(0, '127.0.0.1');
  try {
    await new Promise((resolve, reject) => server.once('listening', resolve).once('error', reject));
    const base = 'http://127.0.0.1:' + server.address().port;
    async function summary(expected) {
      const response = await fetch(base + '/api/analytics/summary');
      assert.equal(response.status, 200);
      const data = await response.json();
      console.log('GET /api/analytics/summary →', JSON.stringify(data));
      assert.deepEqual(data, expected);
    }
    await summary({ completed: 0, pending: 0 });
    const create = await fetch(base + '/api/tasks', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Проверить график' }),
    });
    assert.equal(create.status, 201);
    const { _id } = await create.json();
    await summary({ completed: 0, pending: 1 });
    const toggle = await fetch(base + '/api/tasks/' + _id, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ completed: true }),
    });
    assert.equal(toggle.status, 200);
    await summary({ completed: 1, pending: 0 });
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
});
