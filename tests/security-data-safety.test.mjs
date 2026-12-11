// TASK 06 Automated Security & Data Stability Suite
// Covers: XSS DOM injection, secret exposure scan, email/translate abuse guards,
// backup/restore & prototype-pollution safety, Storage QuotaExceededError rollback in real Chrome CDP,
// and login/sync configuration verification.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const REPO = process.cwd();
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.md': 'text/markdown; charset=utf-8',
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// 1. Secret Exposure Scan across all public frontend & backend config files
const publicFiles = [
  'index.html', 'cloud-config.js', 'account-sync.js', 'pwa.js', 'sw.js',
  'data.js', 'manifest.json', 'release.json',
  'backend/feedback/worker.mjs', 'backend/feedback/wrangler.jsonc',
  'backend/translate/worker.mjs', 'backend/translate/wrangler.jsonc',
  'backend/translate/client-adapter.mjs',
];
const secretPatterns = [
  { name: 'Resend API key', re: /\bre_[A-Za-z0-9]{16,}\b/ },
  { name: 'JWT / Supabase service key', re: /\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\b/ },
  { name: 'Private admin email', re: /acestark\.zip@gmail\.com/i },
  { name: 'External Google Translate URL', re: /translate\.google\.com/i },
];
for (const rel of publicFiles) {
  const txt = fs.readFileSync(path.join(REPO, rel), 'utf8');
  for (const { name, re } of secretPatterns) {
    assert(!re.test(txt), `Security violation: ${name} found in ${rel}`);
  }
}

// 2. Verify cloud-config.js stays safely disabled for account-sync & exposes no secret keys
const cloudCfg = fs.readFileSync(path.join(REPO, 'cloud-config.js'), 'utf8');
assert(cloudCfg.includes('enabled:false'));
assert(!cloudCfg.includes('service_role'));

// 3. Verify Email & Translation Worker abuse-prevention guards present
const fbWorker = fs.readFileSync(path.join(REPO, 'backend/feedback/worker.mjs'), 'utf8');
assert(fbWorker.includes("Origin')!==origin"));
assert(fbWorker.includes('FEEDBACK_IP_LIMIT'));
assert(fbWorker.includes('FEEDBACK_GLOBAL_LIMIT'));
assert(fbWorker.includes('Idempotency-Key'));
assert(fbWorker.includes('length>14000'));
assert(fbWorker.includes('data.website'));

const trWorker = fs.readFileSync(path.join(REPO, 'backend/translate/worker.mjs'), 'utf8');
assert(trWorker.includes('reqOrigin !== ALLOWED_ORIGIN'));
assert(trWorker.includes('TRANSLATE_IP_LIMIT'));
assert(trWorker.includes('TRANSLATE_GLOBAL_LIMIT'));
assert(trWorker.includes('data.timed === true'));
assert(trWorker.includes('MAX_BODY_BYTES = 4096'));
assert(trWorker.includes('<source_text>'));

// 4. Real Chrome CDP Security & Data Stability Tests (XSS, Prototype Pollution, Backup/Restore, QuotaExceededError)
function startServer() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(REPO, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!filePath.startsWith(REPO) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404); res.end(); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` }));
  });
}

class CDP {
  constructor(wsUrl) { this.ws = new WebSocket(wsUrl); this.id = 0; this.pending = new Map(); this.listeners = new Map(); }
  async connect() {
    await new Promise((res, rej) => { this.ws.onopen = res; this.ws.onerror = rej; });
    this.ws.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id); this.pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    };
  }
  on(m, fn) { (this.listeners.get(m) || this.listeners.set(m, []).get(m)).push(fn); }
  send(method, params = {}) { return new Promise((res, rej) => { const id = ++this.id; this.pending.set(id, { res, rej }); this.ws.send(JSON.stringify({ id, method, params })); }); }
  async eval(expr) {
    const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
    return r.result?.value;
  }
  close() { try { this.ws.close(); } catch {} }
}

const { server, baseUrl } = await startServer();
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-sec-'));
const proc = spawn(CHROME, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${userDataDir}`,
  '--no-first-run', '--no-default-browser-check', '--window-size=390,844',
], { stdio: ['ignore', 'pipe', 'pipe'] });

let wsUrl = '', stderr = '';
proc.stderr.on('data', d => { stderr += d.toString(); const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) wsUrl = m[1]; });
while (!wsUrl) await sleep(100);
const targets = await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json/list`)).json();
const cdp = new CDP(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await cdp.connect();
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
const uncaught = [];
cdp.on('Runtime.exceptionThrown', p => uncaught.push(p.exceptionDetails?.text || 'exception'));
cdp.on('Page.javascriptDialogOpening', async () => { await cdp.send('Page.handleJavaScriptDialog', { accept: true }).catch(() => {}); });

try {
  await cdp.send('Page.navigate', { url: baseUrl + '/' });
  await sleep(1000);

  // 4A. XSS DOM injection tests across notes, expressions, markdown renderer
  const xssRes = await cdp.eval(`(async () => {
    window.__xss = 0;
    const payload = '<img src=x onerror="window.__xss=1"><script>window.__xss=2</script>';
    state.notes = { 'L-D1-01': payload };
    state.expressions = [{ text: payload, question: 'Q-D1-001', source: payload, ko: payload, translation: payload, created: Date.now() }];
    save();
    await loadLibrary();
    libraryLesson(0);
    await new Promise(r => setTimeout(r, 150));
    const lessonHtmlHasRawImg = document.getElementById('app').innerHTML.includes('<img src=x');
    await expressionsPage();
    await new Promise(r => setTimeout(r, 150));
    const exprHtmlHasRawImg = document.getElementById('app').innerHTML.includes('<img src=x');
    const mdOut = resourceMarkup('[bad](javascript:alert(1)) <svg onload="window.__xss=3"> **safe**', true);
    return {
      xssExecuted: window.__xss,
      lessonHtmlHasRawImg,
      exprHtmlHasRawImg,
      mdBlockedJsUrl: !mdOut.includes('javascript:'),
      mdEscapedSvg: !mdOut.includes('<svg'),
    };
  })()`);
  assert.equal(xssRes.xssExecuted, 0, 'XSS executed!');
  assert.equal(xssRes.lessonHtmlHasRawImg, false);
  assert.equal(xssRes.exprHtmlHasRawImg, false);
  assert.equal(xssRes.mdBlockedJsUrl, true);
  assert.equal(xssRes.mdEscapedSvg, true);

  // 4B. Prototype pollution & Backup/Restore round-trip
  const backupRes = await cdp.eval(`(() => {
    const evil = JSON.parse('{"__proto__":{"polluted":true},"notes":{"__proto__":"bad","L-D1-02":"clean note"},"termReview":{"constructor":{"level":1,"due":"2026-12-20"}},"bookmarks":["Q-D1-001"],"bankWrong":["Q-D1-002"]}');
    const cleaned = cleanState(evil);
    return {
      protoPolluted: Boolean(({}).polluted),
      hasEvilProtoNote: Object.prototype.hasOwnProperty.call(cleaned.notes || {}, '__proto__'),
      keptCleanNote: cleaned.notes?.['L-D1-02'] === 'clean note',
      blockedConstructorTerm: Object.prototype.hasOwnProperty.call(cleaned.termReview || {}, 'constructor'),
      keptBookmark: cleaned.bookmarks?.includes('Q-D1-001'),
      keptWrong: cleaned.bankWrong?.includes('Q-D1-002'),
    };
  })()`);
  assert.equal(backupRes.protoPolluted, false);
  assert.equal(backupRes.hasEvilProtoNote, false);
  assert.equal(backupRes.keptCleanNote, true);
  assert.equal(backupRes.blockedConstructorTerm, false);
  assert.equal(backupRes.keptBookmark, true);
  assert.equal(backupRes.keptWrong, true);

  // 4C. QuotaExceededError resilience & rollback test (wrong-note delete, wordbook save, quiz auto-save warning)
  const quotaRes = await cdp.eval(`(async () => {
    await loadBank();
    state.bankWrong = [bank[0].id, bank[1].id];
    state.expressions = [];
    save();
    await bankWrongPage();
    const origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function() { throw new DOMException('Quota exceeded', 'QuotaExceededError'); };
    try {
      deleteBankWrong(bank[0].id);
      const wrongRolledBack = state.bankWrong.length === 2;
      const wrongToast = document.getElementById('academyToast')?.textContent?.trim();

      wordSelection = { text: 'LayerStack', question: 'Q-D1-001', source: 'LayerStack', ko: '레이어스택', created: Date.now(), timed: false };
      saveSelectedWord();
      const exprRolledBack = state.expressions.length === 0;
      const exprToast = document.getElementById('academyToast')?.textContent?.trim();

      // Start quiz while storage fails -> must show visible auto-save failure warning without crashing
      bankRun = { id: 'quota-test', qs: [bank[0]], orders: [bank[0].options.slice()], answers: {}, pos: 0, timed: false, end: 0, started: Date.now(), source: 'bank' };
      bankScreen();
      const quotaAlertShown = document.getElementById('app')?.textContent?.includes('자동 저장 실패');

      return { wrongRolledBack, wrongToast, exprRolledBack, exprToast, quotaAlertShown };
    } finally {
      Storage.prototype.setItem = origSetItem;
    }
  })()`);
  assert.equal(quotaRes.wrongRolledBack, true, 'Wrong-note delete must rollback on QuotaExceededError');
  assert.equal(quotaRes.exprRolledBack, true, 'Wordbook save must rollback on QuotaExceededError');
  assert.equal(quotaRes.quotaAlertShown, true, 'Quiz screen must display auto-save failure alert on QuotaExceededError');

  // 4D. Login & Sync state inspection
  const syncRes = await cdp.eval(`({
    cloudEnabled: window.ACADEMY_CLOUD_CONFIG?.enabled,
    hasServiceKey: Boolean(window.ACADEMY_CLOUD_CONFIG?.serviceKey),
    hasFeedbackEndpoint: Boolean(window.ACADEMY_CLOUD_CONFIG?.feedbackEndpoint),
  })`);
  assert.equal(syncRes.cloudEnabled, false);
  assert.equal(syncRes.hasServiceKey, false);

  assert.equal(uncaught.length, 0, 'Uncaught JS exceptions during security/quota suite: ' + JSON.stringify(uncaught));
  console.log(JSON.stringify({ xssRes, backupRes, quotaRes, syncRes, uncaughtCount: uncaught.length }, null, 2));
  console.log('PASS: TASK 06 security (XSS, secrets, abuse guards, prototype pollution, QuotaExceededError rollback, sync state)');
} finally {
  cdp.close();
  proc.kill('SIGKILL');
  await sleep(350);
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  server.close();
}
