import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { fetchContact } from '../api/contact.ts';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });
const valid = { name: 'Visitor', email: 'visitor@example.com', message: 'Hello' };
const post = (body, headers = {}) => new Request('https://portfolio.example/api/contact', {
  method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body),
});
const google = (status, path = '/forms/d/e/form/formResponse') => {
  const response = new Response('', { status });
  Object.defineProperty(response, 'url', { value: `https://docs.google.com${path}` });
  return response;
};

test('contact reports success only when Google accepts the message', async () => {
  let sent;
  globalThis.fetch = async (_, options) => { sent = options.body; return google(200); };
  assert.equal((await fetchContact(post(valid))).status, 200);
  assert.deepEqual([...sent.values()], ['Visitor', 'visitor@example.com', 'Hello']);

  globalThis.fetch = async () => google(400);
  assert.equal((await fetchContact(post(valid))).status, 502);
  globalThis.fetch = async () => google(200, '/forms/d/e/form/closedform');
  assert.equal((await fetchContact(post(valid))).status, 502);
  globalThis.fetch = async () => { throw new TypeError('network'); };
  assert.equal((await fetchContact(post(valid))).status, 502);
});

test('contact rejects invalid requests without calling Google', async () => {
  globalThis.fetch = async () => assert.fail('Google must not be called');
  for (const body of ['{', 'null', {}, { ...valid, message: '  ' }, { ...valid, email: 'nope' }, { ...valid, message: 'x'.repeat(5001) }])
    assert.equal((await fetchContact(post(body))).status, 400);
  assert.equal((await fetchContact(post(valid, { Origin: 'https://evil.example' }))).status, 403);
  assert.equal((await fetchContact(new Request('https://portfolio.example/api/contact'))).status, 405);
});

test('contact limits repeated messages from one visitor', async () => {
  globalThis.fetch = async () => google(200);
  const send = ip => fetchContact(post(valid, { 'X-Forwarded-For': ip }));
  for (let i = 0; i < 5; i++) assert.equal((await send('192.0.2.1')).status, 200);
  const limited = await send('192.0.2.1');
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
  assert.equal((await send('192.0.2.2')).status, 200);
});
