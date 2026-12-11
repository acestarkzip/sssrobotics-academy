import assert from 'node:assert/strict';
import worker from '../backend/feedback/worker.mjs';

const ORIGIN = 'https://academy.sssrobotics.com';
const URL = 'https://feedback.sssrobotics.test/feedback';
const okRate = { limit: async () => ({ success: true }) };
const failRate = { limit: async () => ({ success: false }) };

const ENV = {
  RESEND_API_KEY: 're_secret_never_leak_999',
  FEEDBACK_FROM: 'S급로봇연구소 아카데미 <noreply@example.com>',
  FEEDBACK_TO: 'private-admin@example.com',
  FEEDBACK_IP_LIMIT: okRate,
  FEEDBACK_GLOBAL_LIMIT: okRate,
};

const VALID = {
  category: '앱 오류',
  message: '모바일 문제 풀이 화면에서 확인 테스트를 진행합니다.',
  reply: 'learner@example.com',
  version: 'beta-v0.9.11-2026.12.11',
  requestId: '11111111-2222-4333-8444-555555555555',
};

const req = (body = VALID, opts = {}) =>
  new Request(opts.url || URL, {
    method: opts.method || 'POST',
    headers: {
      ...(opts.origin === null ? {} : { Origin: opts.origin || ORIGIN }),
      ...(opts.contentType === null ? {} : { 'Content-Type': opts.contentType || 'application/json' }),
      'CF-Connecting-IP': opts.ip || '203.0.113.10',
    },
    body: opts.method === 'GET' || opts.method === 'OPTIONS' ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
  });

const checkNoSecretLeak = async res => {
  const txt = await res.clone().text();
  assert(!txt.includes(ENV.RESEND_API_KEY), 'API key leaked in response body');
  assert(!txt.includes(ENV.FEEDBACK_TO), 'Admin email leaked in response body');
  assert(!txt.includes(ENV.FEEDBACK_FROM), 'Sender leaked in response body');
};

// 1. Path, Origin, Method, Content-Type
assert.equal((await worker.fetch(req(VALID, { url: 'https://feedback.sssrobotics.test/' }), ENV)).status, 404);
assert.equal((await worker.fetch(req(VALID, { origin: 'https://evil.example' }), ENV)).status, 403);
assert.equal((await worker.fetch(req(VALID, { origin: null }), ENV)).status, 403);
const preflight = await worker.fetch(req(null, { method: 'OPTIONS' }), ENV);
assert.equal(preflight.status, 204);
assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), ORIGIN);
assert.equal(preflight.headers.get('Vary'), 'Origin');
assert.equal((await worker.fetch(req(null, { method: 'GET' }), ENV)).status, 405);
assert.equal((await worker.fetch(req(VALID, { contentType: 'text/plain' }), ENV)).status, 415);

// 2. Missing secrets & rate limiting
assert.equal((await worker.fetch(req(), { ...ENV, RESEND_API_KEY: '' })).status, 503);
assert.equal((await worker.fetch(req(), { ...ENV, FEEDBACK_TO: 'not-an-email' })).status, 503);
assert.equal((await worker.fetch(req(), { ...ENV, FEEDBACK_IP_LIMIT: failRate })).status, 429);
assert.equal((await worker.fetch(req(), { ...ENV, FEEDBACK_GLOBAL_LIMIT: failRate })).status, 429);

// 3. Oversized payload & input validation
assert.equal((await worker.fetch(req({ ...VALID, message: 'x'.repeat(15000) }), ENV)).status, 413);
assert.equal((await worker.fetch(req('{not json'), ENV)).status, 400);
assert.equal((await worker.fetch(req({ ...VALID, category: '없는유형' }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ ...VALID, message: 'hi' }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ ...VALID, message: 'x'.repeat(2001) }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ ...VALID, reply: 'bad-email' }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ ...VALID, version: 'invalid' }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ ...VALID, requestId: 'short' }), ENV)).status, 400);

// 4. Honeypot spam, idempotent Resend delivery, semver versions, upstream failure & secret safety
const origFetch = globalThis.fetch;
const calls = [];
try {
  globalThis.fetch = async (url, opts) => {
    calls.push({ url, opts, body: JSON.parse(opts.body) });
    return new Response(JSON.stringify({ id: 'resend_msg_001' }), { status: 200 });
  };

  // Honeypot spam silently dropped with 0 upstream calls
  const spam = await worker.fetch(req({ ...VALID, website: 'http://spam.invalid' }), ENV);
  assert.equal(spam.status, 200);
  assert.equal(calls.length, 0);

  // Valid send with reply_to & idempotency key
  const ok = await worker.fetch(req(VALID), ENV);
  assert.equal(ok.status, 200);
  await checkNoSecretLeak(ok);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].opts.headers.Authorization, 'Bearer ' + ENV.RESEND_API_KEY);
  assert.equal(calls[0].opts.headers['Idempotency-Key'], 'academy-feedback/' + VALID.requestId);
  assert.equal(calls[0].body.reply_to, VALID.reply);
  assert.deepEqual(calls[0].body.to, [ENV.FEEDBACK_TO]);
  assert(calls[0].opts.signal, 'Expected AbortSignal timeout');

  // Future release version formats
  for (const v of ['rc-v1.0.0-2026.12.20', 'release-v1.0.0-2026.12.25', 'v1.0.0']) {
    const r = await worker.fetch(req({ ...VALID, reply: '', version: v }), ENV);
    assert.equal(r.status, 200);
  }
  assert.equal(calls[calls.length - 1].body.reply_to, undefined);

  // Upstream failure (500 / network error / missing id) -> 502 with zero secret leaks
  globalThis.fetch = async () => new Response('upstream error ' + ENV.RESEND_API_KEY, { status: 500 });
  const err500 = await worker.fetch(req(), ENV);
  assert.equal(err500.status, 502);
  await checkNoSecretLeak(err500);

  globalThis.fetch = async () => new Response(JSON.stringify({}), { status: 200 });
  assert.equal((await worker.fetch(req(), ENV)).status, 502);

  globalThis.fetch = async () => { throw new Error('network down'); };
  assert.equal((await worker.fetch(req(), ENV)).status, 502);
} finally {
  globalThis.fetch = origFetch;
}

console.log('PASS: TASK 01 feedback worker (14 security, rate-limit, honeypot, idempotency & error-handling checks)');
