import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = (process.env.API_URL ?? 'http://127.0.0.1:4128') + '/api/projects';

async function request(method, path, status, body) {
  const response = await fetch(base + path, {
    method,
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const result = status === 204 ? await response.text() : await response.json();
  console.log(method, '/api/projects' + path, '→', response.status);
  if (body) console.log('  request:', JSON.stringify(body));
  if (Array.isArray(result)) console.log('  projects:', result.length);
  else if (result) console.log('  response:', JSON.stringify(result));
  assert.equal(response.status, status);
  return result;
}

test('MongoDB CRUD, validation and missing record', async () => {
  const draft = { title: 'Пробный проект', description: 'Проверка CRUD', imageUrl: '/assets/signal.svg' };
  const created = await request('POST', '', 201, draft);
  const path = '/' + created._id;
  let deleted = false;
  try {
    assert.equal(created.title, draft.title);
    const list = await request('GET', '', 200);
    assert.ok(list.some((project) => project._id === created._id));
    const saved = await request('GET', path, 200);
    assert.equal(saved.description, draft.description);
    const updated = await request('PUT', path, 200, { ...draft, title: 'Обновлённый проект' });
    assert.equal(updated.title, 'Обновлённый проект');
    await request('POST', '', 400, { title: ' ' });
    await request('PUT', path, 400, { title: 'Данные', description: 123 });
    await request('GET', '/bad-id', 400);
    await request('DELETE', path, 204);
    deleted = true;
    await request('GET', path, 404);
  } finally {
    if (!deleted) await fetch(base + path, { method: 'DELETE' });
  }
});
