import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { modelsFor } from '../api/chat.js';

function makeRes() {
  const headers = {};
  return {
    statusCode: 200,
    headers,
    body: null,
    setHeader(k, v) { headers[k.toLowerCase()] = v; },
    status(c) { this.statusCode = c; return this; },
    json(d) { this.body = d; return this; },
    end(d) { this.body = d; return this; }
  };
}

test('TokenHarbor uses both free models and falls back on 429', async () => {
  const prevEnv = { ...process.env };
  const prevFetch = globalThis.fetch;
  try {
    delete process.env.NVIDIA_API_KEY;
    delete process.env.AI_API_KEY;
    process.env.HARBOR_API_KEY = 'thk_test_key';
    process.env.HARBOR_BASE_URL = 'https://tokenharbor.ai';

    assert.deepStrictEqual(modelsFor('import', 'harbor'), ['deepseek-v4.1-flash:free', 'mimo-v2.6-flash:free']);
    assert.deepStrictEqual(modelsFor('writing', 'harbor'), ['deepseek-v4.1-flash:free', 'mimo-v2.6-flash:free']);
    assert.deepStrictEqual(modelsFor('chat', 'harbor'), ['mimo-v2.6-flash:free', 'deepseek-v4.1-flash:free']);

    const calls = [];
    globalThis.fetch = async (url, init) => {
      const payload = JSON.parse(init.body);
      calls.push({ url, model: payload.model });
      if (calls.length === 1) {
        return new Response(JSON.stringify({ error: 'rate limit' }), { status: 429 });
      }
      return new Response(JSON.stringify({ choices: [{ message: { content: 'Hello!' }, finish_reason: 'stop' }] }), { status: 200 });
    };

    const res = makeRes();
    await handler({ method: 'POST', body: { task: 'chat', messages: [{ role: 'user', content: 'Hi' }] } }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(calls.length, 2);
    assert.equal(calls[0].url, 'https://tokenharbor.ai/v1/chat/completions');
    assert.equal(calls[0].model, 'mimo-v2.6-flash:free');
    assert.equal(calls[1].model, 'deepseek-v4.1-flash:free');
    assert.equal(res.headers['x-ai-model'], 'deepseek-v4.1-flash:free');
  } finally {
    globalThis.fetch = prevFetch;
    process.env = prevEnv;
  }
});
