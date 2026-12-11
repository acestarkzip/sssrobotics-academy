import assert from 'node:assert/strict';
import worker from '../backend/translate/worker.mjs';
import { translateWithFallbackServer, validateTranslateEndpoint } from '../backend/translate/client-adapter.mjs';
import { lookupExactGlossary, findGlossaryTerms } from '../backend/translate/glossary.mjs';

const ORIGIN = 'https://academy.sssrobotics.com';
const URL = 'https://translate.sssrobotics.test/translate';
const okRate = { limit: async () => ({ success: true }) };
const failRate = { limit: async () => ({ success: false }) };

const req = (body, opts = {}) =>
  new Request(opts.url || URL, {
    method: opts.method || 'POST',
    headers: {
      ...(opts.origin === null ? {} : { Origin: opts.origin || ORIGIN }),
      ...(opts.contentType === null ? {} : { 'Content-Type': opts.contentType || 'application/json' }),
      'CF-Connecting-IP': opts.ip || '198.51.100.42',
    },
    body: opts.method === 'GET' || opts.method === 'OPTIONS' ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
  });

// 1. Glossary exact lookup & OpenUSD term extraction
assert.equal(lookupExactGlossary('Composition Arc'), '컴포지션 아크(Composition Arc)');
assert.equal(lookupExactGlossary('  LayerStack  '), '레이어스택(LayerStack)');
const terms = findGlossaryTerms('A Composition Arc combines LayerStack opinions using LIVRPS.');
assert(terms.some(t => t.term === 'composition arc'));
assert(terms.some(t => t.term === 'layerstack'));
assert(terms.some(t => t.term === 'livrps'));

// 2. Health check, Origin lock, CORS, Method, Content-Type, Rate limits
const mockAi = {
  calls: [],
  async run(model, input) {
    this.calls.push({ model, input });
    if (model.includes('gemma') || model.includes('llama')) {
      return { response: '컴포지션 아크(Composition Arc)는 여러 레이어스택(LayerStack)을 하나의 스테이지(Stage)로 합성합니다.' };
    }
    return { translated_text: '컴포지션 아크는 여러 레이어를 하나로 결합합니다.' };
  },
};
const ENV = {
  AI: mockAi,
  TRANSLATE_IP_LIMIT: okRate,
  TRANSLATE_GLOBAL_LIMIT: okRate,
};

const health = await worker.fetch(req(null, { url: 'https://translate.sssrobotics.test/health', method: 'GET' }), ENV);
assert.equal(health.status, 200);
assert.equal((await health.json()).providers.workersAi, true);

assert.equal((await worker.fetch(req({ text: 'Hello' }, { url: 'https://translate.sssrobotics.test/' }), ENV)).status, 404);
assert.equal((await worker.fetch(req({ text: 'Hello' }, { origin: 'https://evil.example' }), ENV)).status, 403);
assert.equal((await worker.fetch(req(null, { method: 'OPTIONS' }), ENV)).status, 204);
assert.equal((await worker.fetch(req(null, { method: 'GET' }), ENV)).status, 405);
assert.equal((await worker.fetch(req({ text: 'Hello' }, { contentType: 'text/plain' }), ENV)).status, 415);
assert.equal((await worker.fetch(req({ text: 'Hello' }), {})).status, 503);
assert.equal((await worker.fetch(req({ text: 'Hello' }), { ...ENV, TRANSLATE_IP_LIMIT: failRate })).status, 429);
assert.equal((await worker.fetch(req({ text: 'Hello' }), { ...ENV, TRANSLATE_GLOBAL_LIMIT: failRate })).status, 429);

// 3. Timed exam guard (403) & validation (400 / 413)
assert.equal((await worker.fetch(req({ text: 'What is a Prim?', timed: true }), ENV)).status, 403);
assert.equal((await worker.fetch(req({ text: 'a'.repeat(5000) }), ENV)).status, 413);
assert.equal((await worker.fetch(req({ text: 'a'.repeat(501) }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ text: '12345' }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ text: 'Hello', target: 'ja' }), ENV)).status, 400);
assert.equal((await worker.fetch(req({ text: 'Hello', mode: 'evil' }), ENV)).status, 400);

// 4. Exact glossary hit uses 0 AI calls
mockAi.calls = [];
const glossaryRes = await worker.fetch(req({ text: 'Composition Arc' }), ENV);
assert.equal(glossaryRes.status, 200);
const glossaryJson = await glossaryRes.json();
assert.equal(glossaryJson.provider, 'glossary');
assert.equal(glossaryJson.translation, '컴포지션 아크(Composition Arc)');
assert.equal(mockAi.calls.length, 0);

// 5. Technical LLM mode injects OpenUSD glossary & isolates prompt in <source_text>
const techRes = await worker.fetch(
  req({ text: 'A composition arc combines LayerStack opinions into a single Stage.', mode: 'technical' }),
  ENV
);
assert.equal(techRes.status, 200);
const techJson = await techRes.json();
assert.equal(techJson.provider, 'workers-ai');
assert(techJson.model.includes('llama-3.3-70b'));
assert(techJson.translation.includes('컴포지션 아크'));
assert(mockAi.calls[0].input.messages[1].content.includes('<source_text>'));
assert(mockAi.calls[0].input.messages[0].content.includes('composition arc => 컴포지션 아크'));

// 6. Fast NMT mode uses m2m100-1.2b
mockAi.calls = [];
const fastRes = await worker.fetch(req({ text: 'Layers are authored independently.', mode: 'fast' }), ENV);
assert.equal(fastRes.status, 200);
const fastJson = await fastRes.json();
assert.equal(fastJson.model, '@cf/meta/m2m100-1.2b');
assert.equal(mockAi.calls[0].model, '@cf/meta/m2m100-1.2b');

// 7. Automatic fallback from LLM failure -> M2M100
const fallbackAi = {
  async run(model) {
    if (model.includes('gemma') || model.includes('llama')) throw new Error('llm_busy');
    return { translated_text: '폴백 번역 결과입니다.' };
  },
};
const fbRes = await worker.fetch(req({ text: 'Fallback test sentence.', mode: 'technical' }), { ...ENV, AI: fallbackAi });
assert.equal(fbRes.status, 200);
assert.equal((await fbRes.json()).model, '@cf/meta/m2m100-1.2b');

// 7B. TR-001 regression: non-Korean CJK (Hanzi/Japanese) leak in primary LLM automatically falls back
const cjkLeakAi = {
  async run(model) {
    if (model.includes('llama-3.3-70b')) return { response: '디스크上的 파일을 수정하지 않습니다.' };
    if (model.includes('llama-3.1-8b')) return { response: '디스크의 파일을 수정하지 않습니다.' };
    return { translated_text: '디스크 파일을 수정하지 않습니다.' };
  },
};
const cjkRes = await worker.fetch(req({ text: 'Do not modify files on disk.', mode: 'technical' }), { ...ENV, AI: cjkLeakAi });
assert.equal(cjkRes.status, 200);
const cjkJson = await cjkRes.json();
assert(!/[\u3040-\u30ff\u4e00-\u9fff]/.test(cjkJson.translation), 'Non-Korean CJK characters must not leak');
assert.equal(cjkJson.model, '@cf/meta/llama-3.1-8b-instruct-fast');
assert(findGlossaryTerms('Payloads and References').some(t => t.term === 'payloads'));
assert(findGlossaryTerms('Payloads and References').some(t => t.term === 'references'));

// 8. Optional DeepL Free provider & secret non-leak
const origFetch = globalThis.fetch;
try {
  globalThis.fetch = async (url, opts) => {
    assert.equal(url, 'https://api-free.deepl.com/v2/translate');
    assert.equal(opts.headers.Authorization, 'DeepL-Auth-Key test-key:fx');
    return new Response(JSON.stringify({ translations: [{ text: 'DeepL 번역 결과' }] }), { status: 200 });
  };
  const dlRes = await worker.fetch(
    req({ text: 'Payloads enable deferred loading.' }),
    { ...ENV, DEEPL_API_KEY: 'test-key:fx' }
  );
  assert.equal(dlRes.status, 200);
  const dlBody = await dlRes.text();
  assert(!dlBody.includes('test-key:fx'));
  assert.equal(JSON.parse(dlBody).provider, 'deepl');
} finally {
  globalThis.fetch = origFetch;
}

// 9. Client fallback adapter validation & timed-exam protection
assert.equal(validateTranslateEndpoint('http://insecure.example/translate'), '');
assert.equal(validateTranslateEndpoint('https://sss-academy-translate.workers.dev/translate'), 'https://sss-academy-translate.workers.dev/translate');
await assert.rejects(
  translateWithFallbackServer({ text: 'Stage', endpoint: 'https://x.test/translate', timed: true }),
  /timed_exam_blocked/
);
const adapterOut = await translateWithFallbackServer({
  text: 'Stage composition',
  endpoint: 'https://x.test/translate',
  fetchImpl: async () => new Response(JSON.stringify({ ok: true, translation: '스테이지 합성', provider: 'workers-ai', model: 'm2m100' }), { status: 200 }),
});
assert.equal(adapterOut.translation, '스테이지 합성');

console.log('PASS: TASK 02 universal translation worker, glossary, LLM/NMT fallback, DeepL & client adapter');
