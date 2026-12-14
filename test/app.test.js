const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('adds and lists notes', async () => {
  const notes = [];
  const store = { list: async () => notes, add: async (text) => notes.push({ text }) };
  const server = createApp(store).listen(0);
  const url = `http://127.0.0.1:${server.address().port}/api/notes`;
  const post = (body) => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  assert.deepStrictEqual(await (await fetch(`${url}/count`)).json(), { count: 0 });
  assert.strictEqual((await post({ text: 'hello' })).status, 201);
  assert.strictEqual((await post({})).status, 400);
  assert.deepStrictEqual(await (await fetch(url)).json(), [{ text: 'hello' }]);
  assert.deepStrictEqual(await (await fetch(`${url}/count`)).json(), { count: 1 });
  server.close();
});
