import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { fetchChat } from '../api/chat.ts';
import { sendChatMessage } from '../src/services/chatService.ts';
import { createRateLimiter } from '../src/lib/rateLimit.ts';

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

test('limiter enforces every window and frees visitors over time', () => {
  const limit = createRateLimiter([{ limit: 2, ms: 1000 }, { limit: 3, ms: 10_000 }]);
  assert.equal(limit('a', 0), 0);
  assert.equal(limit('a', 100), 0);
  assert.equal(limit('a', 200), 1);
  assert.equal(limit('b', 200), 0);
  assert.equal(limit('a', 1000), 0);
  assert.equal(limit('a', 5000), 5);
  assert.equal(limit('a', 10_000), 0);
});

test('limiter forgets the least recent visitor instead of growing forever', () => {
  const limit = createRateLimiter([{ limit: 1, ms: 1000 }], 2);
  for (const visitor of ['a', 'b', 'c']) assert.equal(limit(visitor, 0), 0);
  assert.equal(limit('c', 1), 1);
  assert.equal(limit('a', 1), 0);
});

test('chat stops calling the provider once a visitor passes the limit', async () => {
  const env = { CHATBOT_BASE_URL: 'https://provider.example/v1', CHATBOT_API_KEY: 'test', CHATBOT_MODEL: 'test' };
  let calls = 0;
  globalThis.fetch = async () => { calls++; return Response.json({ choices: [{ message: { content: 'Reply' } }] }); };
  const send = (ip, message = 'Hello') => fetchChat(new Request('https://portfolio.example/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip }, body: JSON.stringify({ message }),
  }), env);
  assert.equal((await send('198.51.100.1', '')).status, 400); // Invalid requests are not counted.
  for (let i = 0; i < 60; i++) assert.equal((await send('198.51.100.1')).status, 200);
  const limited = await send('198.51.100.1');
  assert.equal(limited.status, 429);
  assert.equal((await limited.clone().json()).code, 'VISITOR_RATE_LIMITED');
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
  assert.equal(calls, 60);
  assert.equal((await send('198.51.100.2')).status, 200);

  globalThis.fetch = async () => limited;
  await assert.rejects(sendChatMessage('Hello'), { code: 'VISITOR_RATE_LIMITED' });
});
