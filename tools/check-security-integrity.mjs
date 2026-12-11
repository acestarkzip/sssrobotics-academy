import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
const pwa = fs.readFileSync('pwa.js', 'utf8');
const cloudCfg = fs.readFileSync('cloud-config.js', 'utf8');
const accountSync = fs.readFileSync('account-sync.js', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const extract = (a, b) => {
  const start = script.indexOf(a);
  const end = script.indexOf(b, start);
  assert.ok(start >= 0 && end > start, `Cannot extract ${a}..${b}`);
  return script.slice(start, end);
};

// 1. XSS & Input Sanitization Checks
const paths = JSON.parse(script.match(/const resourceDocs=(\[[^;]+\]);/)[1]);
const lessonsV2 = JSON.parse(fs.readFileSync('content/associate-v2/lessons.json', 'utf8')).lessons;
const renderMd = new Function('esc', 'resourceDocs', 'library', extract('function resourceMarkup(md)', 'let planMarkdown') + 'return resourceMarkup')(esc, paths, lessonsV2);
const xssPayloads = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '<svg onload=alert(1)>',
  '[click](javascript:alert(1))',
  '[click](data:text/html,<script>alert(1)</script>)',
  '[click](https://example.com/" onmouseover="alert(1))',
  '**<iframe src="javascript:alert(1)"></iframe>**'
];
for (const payload of xssPayloads) {
  const out = renderMd(payload);
  assert.ok(!/<(?:script|img|svg|iframe|a)\b/i.test(out), `XSS payload escaped improperly: ${payload} -> ${out}`);
}

const cleanH = new Function(extract('function cleanHighlights(raw)', 'function highlightedText') + 'return cleanHighlights')();
const cleanDraft = new Function(extract('function cleanBankDraft(d)', 'function serializeBank') + 'return cleanBankDraft')();
const cleanState = new Function('lessons', 'dayNum', 'cleanHighlights', 'cleanBankDraft', extract('function termKey(term)', 'async function importProgress') + 'return cleanState')(
  Array(12).fill({}),
  s => Date.parse(s + 'T00:00:00Z') / 86400000,
  cleanH,
  cleanDraft
);
const dirty = cleanState({
  done: [0, 0, -1, 999, 'bad'],
  wrong: [1, 1, 99],
  libraryDone: ['L-D1-01', 'L-D1-01', '<script>x</script>'],
  bankWrong: ['Q-D1-001', 'Q-D1-001', '../../etc/passwd'],
  bookmarks: ['Q-D1-002', 'Q-D1-002', '<img onerror=1>'],
  total: 10,
  right: 999,
  target: '2026-02-31',
  notes: { 'L-D1-01': 'ok', '__proto__': 'bad', constructor: 'bad' },
  termStatus: { stage: 'known', __proto__: 'known', constructor: 'known' },
  expressions: [
    { text: 'Stage', question: 'L-D1-01', created: Date.now(), source: 'Stage', ko: '스테이지' },
    { text: ' stage ', question: 'L-D1-01', created: Date.now(), source: 'Stage', ko: '스테이지' },
    { text: 'bad', question: '../evil', created: Date.now(), source: 'bad', ko: '' }
  ]
});
assert.deepEqual(dirty.done, [0]);
assert.deepEqual(dirty.libraryDone, ['L-D1-01']);
assert.deepEqual(dirty.bankWrong, ['Q-D1-001']);
assert.deepEqual(dirty.bookmarks, ['Q-D1-002']);
assert.equal(dirty.right, 10);
assert.equal(dirty.target, undefined);
assert.equal(Object.hasOwn(dirty.notes, 'constructor'), false);
assert.equal(Object.hasOwn(dirty.termStatus, 'constructor'), false);
assert.equal(dirty.expressions.length, 1);

// 2. Secret, Token & External Script Hygiene Scan across App & Backend Files
const scanFiles = [
  'index.html', 'pwa.js', 'sw.js', 'cloud-config.js', 'account-sync.js', 'data.js',
  'backend/feedback/worker.mjs', 'backend/translate/worker.mjs'
].filter(f => fs.existsSync(f));
const secretPatterns = [
  /re_[A-Za-z0-9_]{20,}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /gho_[A-Za-z0-9]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /service_role/i
];
for (const file of scanFiles) {
  const txt = fs.readFileSync(file, 'utf8');
  for (const pat of secretPatterns) {
    assert.ok(!pat.test(txt), `Potential secret matched ${pat} in ${file}`);
  }
}
assert.ok(!/<script[^>]+src=["']https?:/i.test(html), 'index.html must not load unpinned external remote scripts');
for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
  assert.ok(/rel="[^"]*noopener[^"]*noreferrer[^"]*"/i.test(m[0]), `External _blank link missing noopener noreferrer: ${m[0]}`);
}
assert.ok(!cloudCfg.includes('RESEND_API_KEY') && !cloudCfg.includes('acestark.zip@gmail.com'), 'cloud-config.js must not expose server secrets or admin email');

// 3. Feedback & Translate Backend Abuse Protection (Real Worker Handler Verification)
const feedbackWorker = (await import('../backend/feedback/worker.mjs')).default;
const okRate = { limit: async () => ({ success: true }) };
const blockRate = { limit: async () => ({ success: false }) };
const fbEnv = {
  RESEND_API_KEY: 'dummy-key',
  FEEDBACK_FROM: 'Academy <noreply@example.com>',
  FEEDBACK_TO: 'admin@example.com',
  FEEDBACK_IP_LIMIT: okRate,
  FEEDBACK_GLOBAL_LIMIT: okRate
};
const fbReq = (body, origin = 'https://academy.sssrobotics.com') =>
  new Request('https://worker.invalid/feedback', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
assert.equal((await feedbackWorker.fetch(fbReq({ category: '앱 오류', message: '테스트 내용' }, 'https://evil.example'), fbEnv)).status, 403);
assert.equal((await feedbackWorker.fetch(fbReq({ category: '앱 오류', message: '테스트 내용' }), { ...fbEnv, FEEDBACK_IP_LIMIT: blockRate })).status, 429);
assert.equal((await feedbackWorker.fetch(fbReq({ category: '앱 오류', message: 'a'.repeat(5000) }), fbEnv)).status, 400);

if (fs.existsSync('backend/translate/worker.mjs')) {
  const translateWorker = (await import('../backend/translate/worker.mjs')).default;
  const trEnv = { TRANSLATE_IP_LIMIT: okRate, TRANSLATE_GLOBAL_LIMIT: okRate };
  const trReq = (body, origin = 'https://academy.sssrobotics.com') =>
    new Request('https://worker.invalid/translate', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  assert.equal((await translateWorker.fetch(trReq({ text: 'Stage', source: 'en', target: 'ko' }, 'https://evil.example'), trEnv)).status, 403);
  assert.equal((await translateWorker.fetch(trReq({ text: 'Stage', source: 'en', target: 'ko', timed: true }), trEnv)).status, 403);
  assert.equal((await translateWorker.fetch(trReq({ text: 'Stage', source: 'en', target: 'ko' }), { ...trEnv, TRANSLATE_IP_LIMIT: blockRate })).status, 429);
  assert.equal((await translateWorker.fetch(trReq({ text: 'a'.repeat(600), source: 'en', target: 'ko' }), trEnv)).status, 400);
}

// 4. Data Integrity & Concurrency Conflict Guard (Account Sync + Storage Rollback)
assert.ok(accountSync.includes('conflict'), 'account-sync.js must handle revision conflicts');
assert.ok(!sw.includes('localStorage'), 'Service Worker must never touch localStorage');
assert.ok(html.includes("credentials:'omit'") || html.includes('credentials:"omit"'), 'API calls must omit ambient cookies');

console.log('PASS: security & data integrity checks (XSS, prototype pollution, secret scan, Worker CORS/rate-limit/timed abuse guards, storage isolation)');
