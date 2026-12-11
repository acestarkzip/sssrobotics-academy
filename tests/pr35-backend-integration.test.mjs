// Final Backend QA: PR #35 Frontend <-> Feedback & Translation Workers Integration + Mobile/PWA/SW Stale-Cache Audit
// Runs read-only against origin/pr-35 (via temporary worktree) without modifying PR #35 or index.html/cloud-config.js.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import feedbackWorker from '../backend/feedback/worker.mjs';
import translateWorker from '../backend/translate/worker.mjs';

const REPO = process.cwd();
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.md': 'text/markdown; charset=utf-8',
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// 1. Contract & Security Audit on PR #35 source (without modifying PR #35)
const pr35Ref = 'origin/pr-35';
const pr35Sha = execFileSync('git', ['rev-parse', '--short', pr35Ref], { encoding: 'utf8' }).trim();
const mainSha = execFileSync('git', ['rev-parse', '--short', 'origin/main'], { encoding: 'utf8' }).trim();
const pr35Cloud = execFileSync('git', ['show', `${pr35Ref}:cloud-config.js`], { encoding: 'utf8' });
const pr35Html = execFileSync('git', ['show', `${pr35Ref}:index.html`], { encoding: 'utf8', maxBuffer: 5 * 1024 * 1024 });
const pr35Sw = execFileSync('git', ['show', `${pr35Ref}:sw.js`], { encoding: 'utf8' });
const mainSw = execFileSync('git', ['show', 'origin/main:sw.js'], { encoding: 'utf8' });
const pr35Rel = JSON.parse(execFileSync('git', ['show', `${pr35Ref}:release.json`], { encoding: 'utf8' }));
const mainRel = JSON.parse(execFileSync('git', ['show', 'origin/main:release.json`'.replace('`', '')], { encoding: 'utf8' }));

// Verify zero secrets/PII in PR #35 cloud-config.js & index.html
assert(!/\bre_[A-Za-z0-9]{16,}\b/.test(pr35Cloud + pr35Html), 'Resend key leaked in PR #35');
assert(!/acestark\.zip@gmail\.com/i.test(pr35Cloud + pr35Html), 'Admin email leaked in PR #35');
assert(pr35Cloud.includes('enabled:false'), 'Account sync should remain disabled in PR #35');
assert(pr35Cloud.includes("feedbackEndpoint:'https://sss-academy-feedback.acestark-zip.workers.dev/feedback'"));
assert(pr35Cloud.includes("translateEndpoint:'https://sss-academy-translate.acestark-zip.workers.dev/translate'"));

// Detect SW-001: PR #35 changed index.html + cloud-config.js without bumping sw.js CACHE or release.json build
const pr35SwCache = pr35Sw.match(/sss-academy-v\d+/)?.[0];
const mainSwCache = mainSw.match(/sss-academy-v\d+/)?.[0];
const swCacheNotBumped = pr35SwCache === mainSwCache;
const releaseBuildNotBumped = pr35Rel.build === mainRel.build;

// 2. Direct Contract Execution: PR #35 exact payloads -> actual Worker fetch handlers
const okRate = { limit: async () => ({ success: true }) };
const origFetch = globalThis.fetch;
try {
  globalThis.fetch = async (url, opts) => {
    assert.equal(url, 'https://api.resend.com/emails');
    return new Response(JSON.stringify({ id: 're_integration_ok' }), { status: 200 });
  };
  const fbReq = new Request('https://sss-academy-feedback.acestark-zip.workers.dev/feedback', {
    method: 'POST',
    headers: { Origin: 'https://academy.sssrobotics.com', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category: '기능 개선',
      message: '1. 불편했던 기능\n2. 개선 요청\n3. 추가 기능',
      reply: '',
      version: pr35Rel.version,
      requestId: crypto.randomUUID(),
    }),
  });
  const fbRes = await feedbackWorker.fetch(fbReq, {
    RESEND_API_KEY: 're_test_key',
    FEEDBACK_FROM: 'Academy <noreply@sssrobotics.com>',
    FEEDBACK_TO: 'admin@example.com',
    FEEDBACK_IP_LIMIT: okRate,
    FEEDBACK_GLOBAL_LIMIT: okRate,
  });
  assert.equal(fbRes.status, 200);
  assert.deepEqual(await fbRes.json(), { ok: true });
} finally {
  globalThis.fetch = origFetch;
}

const trReq = new Request('https://sss-academy-translate.acestark-zip.workers.dev/translate', {
  method: 'POST',
  headers: { Origin: 'https://academy.sssrobotics.com', 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'Composition Arc', source: 'en', target: 'ko', mode: 'technical' }),
});
const trRes = await translateWorker.fetch(trReq, {
  AI: { run: async () => ({ response: '컴포지션 아크(Composition Arc)' }) },
  TRANSLATE_IP_LIMIT: okRate,
  TRANSLATE_GLOBAL_LIMIT: okRate,
});
assert.equal(trRes.status, 200);
const trJson = await trRes.json();
assert.equal(trJson.ok, true);
assert.equal(trJson.translation, '컴포지션 아크(Composition Arc)');

// 3. Real Chrome CDP Integration on temporary read-only worktrees (origin/main -> origin/pr-35)
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-pr35-qa-'));
const mainDir = path.join(tmpRoot, 'main');
const pr35Dir = path.join(tmpRoot, 'pr35');
const userDataDir = path.join(tmpRoot, 'chrome-profile');
fs.mkdirSync(userDataDir, { recursive: true });

execFileSync('git', ['worktree', 'add', '--detach', mainDir, 'origin/main'], { stdio: 'ignore' });
execFileSync('git', ['worktree', 'add', '--detach', pr35Dir, pr35Ref], { stdio: 'ignore' });

let activeDir = mainDir;
const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  let filePath = path.join(activeDir, cleanUrl === '/' ? 'index.html' : cleanUrl);
  if (!filePath.startsWith(activeDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(filePath).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

const proc = spawn(CHROME, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${userDataDir}`,
  '--no-first-run', '--no-default-browser-check', '--window-size=390,844',
], { stdio: ['ignore', 'pipe', 'pipe'] });

let wsUrl = '', stderr = '';
proc.stderr.on('data', d => { stderr += d.toString(); const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) wsUrl = m[1]; });
while (!wsUrl) await sleep(100);
const targets = await (await fetch(`http://127.0.0.1:${new URL(wsUrl).port}/json/list`)).json();
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0;
const pending = new Map();
const dialogs = [];
const consoleErrors = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id); pending.delete(m.id);
    m.error ? rej(new Error(m.error.message)) : res(m.result);
  } else if (m.method === 'Page.javascriptDialogOpening') {
    dialogs.push(m.params.message);
    ws.send(JSON.stringify({ id: ++id, method: 'Page.handleJavaScriptDialog', params: { accept: true } }));
  } else if (m.method === 'Runtime.exceptionThrown') {
    consoleErrors.push(m.params.exceptionDetails?.text || 'exception');
  }
};
const send = (method, params = {}) => new Promise((res, rej) => { const k = ++id; pending.set(k, { res, rej }); ws.send(JSON.stringify({ id: k, method, params })); });
const ev = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
  return r.result?.value;
};

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  // Step A: Load origin/main first so SW sss-academy-v28 caches OLD cloud-config.js (empty endpoints)
  await send('Page.navigate', { url: baseUrl + '/' });
  await sleep(1400);
  await ev(`(async () => { const end = Date.now() + 8000; while (!navigator.serviceWorker?.controller && Date.now() < end) await new Promise(r => setTimeout(r, 200)); })()`);
  const oldState = await ev(`(async () => ({ fb: window.ACADEMY_CLOUD_CONFIG?.feedbackEndpoint, tr: window.ACADEMY_CLOUD_CONFIG?.translateEndpoint, build: ACADEMY_BUILD, sw: (await caches.keys()) }))()`);

  // Step B: Switch backend static origin to PR #35 WITHOUT changing SW version -> check offline stale cache & update notice!
  activeDir = pr35Dir;
  await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await send('Page.reload', { ignoreCache: false });
  await sleep(1000);
  const offlineAfterDeployWithoutSwBump = await ev(`({ fb: window.ACADEMY_CLOUD_CONFIG?.feedbackEndpoint, tr: window.ACADEMY_CLOUD_CONFIG?.translateEndpoint })`);

  // Step C: Go online, reload to get PR #35, verify AcademyPWA.check() fails to detect new release because release.json build wasn't bumped!
  await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await send('Page.reload', { ignoreCache: true });
  await sleep(1100);
  await ev(`(async () => { pwaInstallPage(); await AcademyPWA.check(); })()`);
  await sleep(300);
  const pwaCheckOnPr35 = await ev(`document.getElementById('pwaCheckStatus')?.textContent?.trim()`);

  // Step D: Mobile (390px & 320px) + Standalone PWA Integration of PR #35 Feedback & Server Translation
  await ev(`Object.defineProperty(navigator, 'standalone', { value: true, configurable: true }); AcademyPWA.refresh(); settings(); const d=document.getElementById('adminFeedback'); if(d)d.open=true;`);
  await sleep(300);
  const feedbackMobilePr35 = await ev(`(async () => {
    const submitBtn = document.getElementById('feedbackSubmit');
    const summaryAlign = getComputedStyle(document.querySelector('.feedback-card summary')).textAlign;
    const placeholder = document.getElementById('feedbackMessage')?.placeholder || '';
    const installCardHidden = !document.getElementById('settingsInstallCard');
    const overflow390 = document.documentElement.scrollWidth > window.innerWidth;

    // Intercept fetch to verify exact PR #35 feedback request + 429 + 200 handling
    const origFetch = window.fetch;
    const captured = [];
    window.fetch = async (url, opts) => {
      captured.push({ url, method: opts.method, credentials: opts.credentials, body: JSON.parse(opts.body) });
      if (captured.length === 1) return new Response('rate limited text', { status: 429 });
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };
    try {
      document.getElementById('feedbackMessage').value = '모바일 통합 테스트 메시지입니다.';
      document.getElementById('feedbackConsent').checked = true;
      await submitAdminFeedback({ preventDefault(){}, currentTarget: document.getElementById('adminFeedbackForm') });
      const statusAfter429 = document.getElementById('feedbackStatus')?.textContent?.trim();
      const keptMessageAfter429 = document.getElementById('feedbackMessage')?.value === '모바일 통합 테스트 메시지입니다.';
      await submitAdminFeedback({ preventDefault(){}, currentTarget: document.getElementById('adminFeedbackForm') });
      const statusAfter200 = document.getElementById('feedbackStatus')?.textContent?.trim();
      const sameRequestIdOnRetry = captured[0].body.requestId === captured[1].body.requestId;
      return {
        submitEnabled: !submitBtn?.disabled,
        summaryAlign,
        hasNumberedPlaceholder: placeholder.includes('1.') && placeholder.includes('2.') && placeholder.includes('3.'),
        installCardHidden,
        overflow390,
        capturedUrl: captured[0].url,
        credentialsOmit: captured[0].credentials === 'omit',
        statusAfter429,
        keptMessageAfter429,
        statusAfter200,
        sameRequestIdOnRetry,
      };
    } finally {
      window.fetch = origFetch;
    }
  })()`);
  assert.equal(feedbackMobilePr35.submitEnabled, true);
  assert.equal(feedbackMobilePr35.summaryAlign, 'center');
  assert.equal(feedbackMobilePr35.hasNumberedPlaceholder, true);
  assert.equal(feedbackMobilePr35.installCardHidden, true);
  assert.equal(feedbackMobilePr35.overflow390, false);
  assert.equal(feedbackMobilePr35.keptMessageAfter429, true);
  assert.equal(feedbackMobilePr35.sameRequestIdOnRetry, true);

  // Step E: Unsupported Mobile Browser (iOS/Android: no window.Translator) -> PR #35 Server Translation Fallback + Timed Exam Guard
  await ev(`(async () => { state.lang = 'both'; save(); await loadBank(); startBank(false, 'D1'); })()`);
  await sleep(350);
  const translateMobilePr35 = await ev(`(async () => {
    const origTranslator = globalThis.Translator;
    const origFetch = window.fetch;
    const captured = [];
    delete globalThis.Translator;
    window.fetch = async (url, opts) => {
      captured.push({ url, method: opts.method, credentials: opts.credentials, body: JSON.parse(opts.body) });
      return new Response(JSON.stringify({ ok: true, translation: '컴포지션 아크(Composition Arc)는 레이어를 결합합니다.' }), { status: 200 });
    };
    try {
      const el = document.querySelector('.selectable-english');
      wordSelection = { text: 'A composition arc combines layers.', question: el.dataset.question, source: el.dataset.source, ko: el.dataset.ko, created: Date.now(), timed: false };
      await showSelectedWord(true);
      await new Promise(r => setTimeout(r, 150));
      const initialHint = document.getElementById('wordMachineResult')?.textContent?.trim();
      await translateSelectedWord();
      const translatedText = document.getElementById('wordMachineResult')?.textContent?.trim();
      const providerLabel = document.getElementById('wordMachineLabel')?.textContent?.trim();

      // Verify timed exam blocks serverTranslate with 0 fetch calls
      const callsBeforeTimed = captured.length;
      const savedRun = bankRun;
      bankRun = { timed: true };
      let timedError = '';
      try { await serverTranslate('Stage'); } catch (e) { timedError = e.message; }
      bankRun = savedRun;
      return {
        initialHint,
        translatedText,
        providerLabel,
        capturedUrl: captured[0]?.url,
        capturedBody: captured[0]?.body,
        credentialsOmit: captured[0]?.credentials === 'omit',
        timedError,
        timedMadeZeroFetches: captured.length === callsBeforeTimed,
      };
    } finally {
      globalThis.Translator = origTranslator;
      window.fetch = origFetch;
    }
  })()`);
  assert.equal(translateMobilePr35.capturedUrl, 'https://sss-academy-translate.acestark-zip.workers.dev/translate');
  assert.deepEqual(translateMobilePr35.capturedBody, { text: 'A composition arc combines layers.', source: 'en', target: 'ko', mode: 'technical' });
  assert.equal(translateMobilePr35.translatedText, '컴포지션 아크(Composition Arc)는 레이어를 결합합니다.');
  assert.equal(translateMobilePr35.timedError, 'timed');
  assert.equal(translateMobilePr35.timedMadeZeroFetches, true);

  // Check 320px narrow mobile overflow on PR #35 Home + Settings + Quiz
  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 2, mobile: true });
  await sleep(150);
  const overflow320 = await ev(`(async () => {
    const out = {};
    bankRun = null; state.bankDraft = null; save();
    home(); await new Promise(r => setTimeout(r, 200));
    out.home = document.documentElement.scrollWidth > window.innerWidth;
    settings(); const d=document.getElementById('adminFeedback'); if(d)d.open=true; await new Promise(r => setTimeout(r, 150));
    out.settings = document.documentElement.scrollWidth > window.innerWidth;
    await expressionsPage(); await new Promise(r => setTimeout(r, 150));
    out.expressions = document.documentElement.scrollWidth > window.innerWidth;
    return out;
  })()`);
  assert.equal(overflow320.home, false);
  assert.equal(overflow320.settings, false);
  assert.equal(overflow320.expressions, false);
  assert.equal(consoleErrors.length, 0, 'Console errors on PR #35: ' + JSON.stringify(consoleErrors));

  console.log(JSON.stringify({
    refs: { mainSha, pr35Sha },
    swCacheAudit: {
      mainSwCache, pr35SwCache, swCacheNotBumped,
      mainBuild: mainRel.build, pr35Build: pr35Rel.build, releaseBuildNotBumped,
      oldState,
      offlineAfterDeployWithoutSwBump,
      pwaCheckOnPr35,
    },
    feedbackMobilePr35,
    translateMobilePr35,
    overflow320,
    dialogs,
    consoleErrors,
  }, null, 2));
  console.log('PASS: PR #35 <-> Feedback & Translation Workers integration, mobile, standalone PWA & SW cache audit');
} finally {
  ws.close();
  proc.kill('SIGKILL');
  await sleep(350);
  server.close();
  try { execFileSync('git', ['worktree', 'remove', '--force', mainDir], { stdio: 'ignore' }); } catch {}
  try { execFileSync('git', ['worktree', 'remove', '--force', pr35Dir], { stdio: 'ignore' }); } catch {}
  try { fs.rmSync(tmpRoot, { recursive: true, force: true }); } catch {}
}
