import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from './app.js';

let server;
let url;

before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => server.once('listening', resolve).once('error', reject));
  url = 'http://127.0.0.1:' + server.address().port + '/api/contact';
});

after(() => new Promise((resolve) => server.close(resolve)));

function submit(body) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

test('cleans harmless formatting in all fields and sends protective headers', async () => {
  const response = await submit({
    name: '<b>Тест</b>', email: '<i>demo@example.com</i>', message: '<p>Нужен <em>каталог</em>.</p>',
  });
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { receipt: { name: 'Тест', message: 'Нужен каталог.' } });
  assert.match(response.headers.get('content-security-policy'), /(?:^|;)script-src 'self'(?:;|$)/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

test('rejects invalid email, non-string content, overlong and empty cleaned fields', async () => {
  const valid = { name: 'Тест', email: 'demo@example.com', message: 'Каталог.' };
  for (const invalid of [{ email: 'bad' }, { message: [] }, { name: 'а'.repeat(101) }, { message: '<em> </em>' }]) {
    const response = await submit({ ...valid, ...invalid });
    assert.equal(response.status, 400);
    assert.ok((await response.json()).error);
  }
});

test('preserves readable text while removing nested formatting and attributes', async () => {
  const message = '<p class="note">Цена <strong>5 &amp; 6</strong> BYN</p>';
  const response = await submit({ name: 'Тест', email: 'demo@example.com', message });
  assert.equal(response.status, 202);
  const { receipt } = await response.json();
  assert.equal(receipt.message, 'Цена 5 & 6 BYN');
  console.log({ message, result: receipt.message, status: response.status });
});
