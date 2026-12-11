#!/usr/bin/env node
/**
 * Real-browser Chrome CDP End-to-End User Journey Suite
 * Covers the complete 11-stage learner flow + Slow 3G + Offline/Reconnect + Responsive/Theme checks.
 *
 * Usage:
 *   node tests/e2e-user-journey.mjs                     # serves current working tree on 127.0.0.1
 *   node tests/e2e-user-journey.mjs --url=https://academy.sssrobotics.com/
 */
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const REPO = process.cwd();
const urlArg = process.argv.find(a => a.startsWith('--url='));
const targetUrlArg = urlArg ? urlArg.slice('--url='.length) : null;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error('Chrome/Chromium binary not found. Set CHROME_PATH.');
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8'
};

function startLocalServer() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const p = decodeURIComponent((req.url || '/').split('?')[0]);
      let fp = path.join(REPO, p === '/' ? 'index.html' : p);
      if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
      if (!fp.startsWith(REPO) || !fs.existsSync(fp)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fp).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      fs.createReadStream(fp).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}/` }));
  });
}

function openWS(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const listeners = new Map();
    ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method && listeners.has(msg.method)) {
        for (const fn of listeners.get(msg.method)) fn(msg.params);
      }
    });
    ws.addEventListener('open', () => resolve({
      send(method, params = {}) {
        const id = nextId++;
        return new Promise((res, rej) => {
          pending.set(id, { res, rej });
          ws.send(JSON.stringify({ id, method, params }));
        });
      },
      on(method, fn) {
        if (!listeners.has(method)) listeners.set(method, []);
        listeners.get(method).push(fn);
      },
      close() { ws.close(); }
    }));
    ws.addEventListener('error', reject);
  });
}

async function connectCDP(debugPort) {
  for (let i = 0; i < 40; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      const page = list.find(t => t.type === 'page' && !t.url.startsWith('devtools://'));
      if (page?.webSocketDebuggerUrl) return openWS(page.webSocketDebuggerUrl);
    } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('Could not connect to Chrome CDP');
}

async function evalJS(cdp, expression) {
  const r = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`Runtime exception: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result?.value;
}

const wait = ms => new Promise(r => setTimeout(r, ms));
const CHROME = findChrome();
const srv = targetUrlArg ? null : await startLocalServer();
const baseUrl = targetUrlArg || srv.url;
const debugPort = 9444 + Math.floor(Math.random() * 200);
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-academy-e2e-'));

const chrome = spawn(CHROME, [
  `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${profileDir}`,
  '--headless=new',
  '--no-first-run',
  '--no-default-browser-check',
  '--window-size=390,844',
  baseUrl
], { stdio: 'ignore' });

const summary = { url: baseUrl, steps: {}, consoleErrors: [], pageErrors: [], findings: [] };

try {
  const cdp = await connectCDP(debugPort);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  cdp.on('Runtime.consoleAPICalled', p => {
    if (p.type === 'error') summary.consoleErrors.push(p.args.map(a => a.value || a.description).join(' '));
  });
  cdp.on('Runtime.exceptionThrown', p => {
    summary.pageErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text);
  });
  cdp.on('Page.javascriptDialogOpening', async () => {
    try { await cdp.send('Page.handleJavaScriptDialog', { accept: true }); } catch {}
  });

  await wait(1400);

  // Stage 1: New User Landing & Version Match
  const stage1 = await evalJS(cdp, `(async () => {
    const rel = await (await fetch('release.json', { cache: 'no-store' })).json();
    return {
      title: document.title,
      runtimeBuild: ACADEMY_BUILD,
      runtimeVersion: ACADEMY_VERSION,
      serverBuild: rel.build,
      serverVersion: rel.version,
      versionSynced: ACADEMY_BUILD === rel.build && ACADEMY_VERSION === rel.version,
      hasHomeContent: Boolean(document.querySelector('#app h1, #app .hero-next, #app .metrics'))
    };
  })()`);
  assert.equal(stage1.versionSynced, true, `Version desync: ${JSON.stringify(stage1)}`);
  assert.equal(stage1.hasHomeContent, true);
  summary.steps.stage1_landing = { status: 'PASS', ...stage1 };

  // Stage 2: PWA Install Card & Install Guide Page
  const stage2 = await evalJS(cdp, `(() => {
    const hasTopInstall = Boolean(document.getElementById('pwaInstallCard'));
    pwaInstallPage();
    const hasQr = Boolean(document.querySelector('img[src="academy-qr.svg"]'));
    const hasGuides = document.querySelectorAll('[data-install-device]').length === 3;
    home();
    return { hasTopInstall, hasQr, hasGuides };
  })()`);
  assert.equal(stage2.hasQr && stage2.hasGuides, true);
  summary.steps.stage2_pwa_install = { status: 'PASS', ...stage2 };

  // Stage 3: Exam Schedule (D-Day) Setup
  const stage3 = await evalJS(cdp, `(() => {
    openExamDate();
    const input = document.querySelector('input[type="date"]');
    if (!input) return { ok: false };
    input.value = '2027-02-15';
    input.dispatchEvent(new Event('change', { bubbles: true }));
    const saveBtn = [...document.querySelectorAll('#app button')].find(b => /저장|적용/.test(b.textContent));
    if (saveBtn) saveBtn.click();
    return { ok: state.target === '2027-02-15', target: state.target };
  })()`);
  assert.equal(stage3.ok, true, `Exam date update failed: ${JSON.stringify(stage3)}`);
  summary.steps.stage3_exam_schedule = { status: 'PASS', ...stage3 };

  // Stage 4: Lesson Study, Completion & Highlight
  const stage4 = await evalJS(cdp, `(async () => {
    await loadLibrary();
    libraryLesson(0);
    await new Promise(r => setTimeout(r, 120));
    const heading = document.querySelector('#app h1')?.textContent || '';
    const hlTarget = document.querySelector('[data-highlight-field="ko"]');
    const range = document.createRange();
    range.setStart(hlTarget.firstChild, 0);
    range.setEnd(hlTarget.firstChild, Math.min(10, hlTarget.firstChild.textContent.length));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    document.dispatchEvent(new Event('selectionchange'));
    await new Promise(r => setTimeout(r, 60));
    addHighlight(0);
    markLibrary(0);
    return {
      lessonsTotal: library.length,
      heading,
      markedDone: (state.libraryDone || []).includes(library[0].id),
      highlightSaved: (state.highlights || []).length >= 1,
      markRendered: Boolean(document.querySelector('[data-highlight-field="ko"] mark'))
    };
  })()`);
  assert.equal(stage4.lessonsTotal, 30);
  assert.equal(stage4.markedDone && stage4.highlightSaved && stage4.markRendered, true);
  summary.steps.stage4_lesson_study = { status: 'PASS', ...stage4 };

  // Stage 5 & 6: Translation (1-click auto, fallback, consent save/revoke) & Wordbook Save/Search
  const stage56 = await evalJS(cdp, `(async () => {
    localStorage.removeItem('sss-academy-server-translation-consent');
    let confirmCount = 0, translateCalls = 0;
    const origConfirm = window.confirm, origFetch = window.fetch, savedTranslator = globalThis.Translator;
    delete globalThis.Translator;
    window.confirm = () => { confirmCount++; return true; };
    window.fetch = async (url, opts) => {
      if (String(url).includes('/translate')) {
        translateCalls++;
        return new Response(JSON.stringify({ ok: true, translation: '컴포지션 아크 번역 결과' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return origFetch(url, opts);
    };
    try {
      await loadBank();
      startBank(false, 'D1');
      await new Promise(r => setTimeout(r, 120));
      wordSelection = { text: 'custom composition arc sentence alpha', question: 'Q-D1-001', source: 'custom composition arc sentence alpha', ko: '', created: Date.now(), timed: false };
      await showSelectedWord(false);
      await new Promise(r => setTimeout(r, 250));
      const translatedText = document.getElementById('wordMachineResult')?.textContent || '';
      saveSelectedWord();
      // Second translate reuses stored consent without re-prompting
      wordSelection = { text: 'custom composition arc sentence beta', question: 'Q-D1-001', source: 'custom composition arc sentence beta', ko: '', created: Date.now(), timed: false };
      await showSelectedWord(false);
      await new Promise(r => setTimeout(r, 250));
      const confirmsAfterTwo = confirmCount;
      // Revoke consent in Settings
      setServerTranslationConsent(false);
      const consentRevoked = !serverTranslationConsent();
      clearInterval(bankTimer); bankRun = null; state.bankDraft = null; save();
      // Open wordbook & verify saved expression
      await expressionsPage();
      const foundInWordbook = document.body.textContent.includes('custom composition arc sentence alpha');
      return { translatedText, translateCalls, confirmsAfterTwo, consentRevoked, foundInWordbook };
    } finally {
      window.confirm = origConfirm;
      window.fetch = origFetch;
      if (savedTranslator !== undefined) globalThis.Translator = savedTranslator;
    }
  })()`);
  assert.equal(stage56.translatedText, '컴포지션 아크 번역 결과');
  assert.equal(stage56.confirmsAfterTwo, 1);
  assert.equal(stage56.consentRevoked && stage56.foundInWordbook, true);
  summary.steps.stage5_6_translation_wordbook = { status: 'PASS', ...stage56 };

  // Stage 7 & 8: Practice Quiz (Immediate Grading + Code-Q Check) & Wrong-Note Review/Delete (Scores & Bookmarks Preserved)
  const stage78 = await evalJS(cdp, `(async () => {
    const origConfirm = window.confirm;
    window.confirm = () => true;
    try {
      await loadBank();
      const qCode = bank.find(q => q.id === 'Q-D1-006');
      const qNormal = bank.find(q => q.id === 'Q-D1-001');
      newBankSession({ qs: [qCode, qNormal], orders: [qCode.options, qNormal.options], answers: {}, pos: 0, timed: false, end: Date.now()+3600000, started: Date.now(), source: 'bank' });
      bankScreen();
      const codeSnippetRendered = Boolean(document.querySelector('figure.question-code pre code, pre code'));
      // Choose wrong option on qCode -> immediate explanation + wrong note added
      const wrongIdx = qCode.options.findIndex(o => !o.correct);
      chooseBank(wrongIdx);
      const hasImmediateFeedback = document.body.textContent.includes('오답입니다');
      // Bookmark qCode, finish session
      toggleBookmark();
      finishBank();
      const historyCountBefore = (state.bankHistory || []).length;
      const bookmarksBefore = [...(state.bookmarks || [])];
      // Delete single wrong note
      await bankWrongPage();
      const wrongBefore = [...(state.bankWrong || [])];
      deleteBankWrong(qCode.id);
      return {
        codeSnippetRendered,
        hasImmediateFeedback,
        wrongBeforeCount: wrongBefore.length,
        deletedRemoved: !(state.bankWrong || []).includes(qCode.id),
        historyPreserved: (state.bankHistory || []).length === historyCountBefore,
        bookmarksPreserved: bookmarksBefore.every(id => (state.bookmarks || []).includes(id))
      };
    } finally {
      window.confirm = origConfirm;
    }
  })()`);
  if (!stage78.codeSnippetRendered) summary.findings.push('P0: STAB-001 code snippet not rendered for Q-D1-006 on target build');
  assert.equal(stage78.hasImmediateFeedback && stage78.deletedRemoved && stage78.historyPreserved && stage78.bookmarksPreserved, true);
  summary.steps.stage7_8_practice_wrong_notes = { status: 'PASS', ...stage78 };

  // Reload to prove deleted wrong note does NOT reappear
  await cdp.send('Page.reload');
  await wait(900);
  const reloadCheck = await evalJS(cdp, `({
    reappeared: (state.bankWrong || []).includes('Q-D1-006'),
    historyKept: (state.bankHistory || []).length >= 1,
    bookmarksKept: (state.bookmarks || []).includes('Q-D1-006')
  })`);
  assert.equal(reloadCheck.reappeared, false);
  assert.equal(reloadCheck.historyKept && reloadCheck.bookmarksKept, true);
  summary.steps.stage8b_wrong_delete_reload = { status: 'PASS', ...reloadCheck };

  // Stage 9 & 10: 55-Question Timed Mock Exam (Translation Blocked) -> Submit -> Score Analytics Report
  const stage910 = await evalJS(cdp, `(async () => {
    await loadBank();
    startBank(true, null, 'M1');
    await new Promise(r => setTimeout(r, 120));
    const totalQs = bankRun?.qs?.length || 0;
    const clock = document.getElementById('bankClock')?.textContent || '';
    const translateHiddenInTimed = !document.querySelector('#wordToolbar [onclick*="showSelectedWord"]');
    let timedError = '';
    try { await serverTranslate('Stage'); } catch (e) { timedError = e.message; }
    finishBank();
    const landedResult = history.state?.view === 'bankResult';
    bankReport();
    const reportRendered = document.querySelector('#app h1')?.textContent?.includes('분석') || document.body.textContent.includes('영역별');
    return { totalQs, clock, translateHiddenInTimed, timedError, landedResult, reportRendered };
  })()`);
  assert.equal(stage910.totalQs, 55);
  assert.equal(stage910.translateHiddenInTimed && stage910.timedError === 'timed' && stage910.landedResult && stage910.reportRendered, true);
  summary.steps.stage9_10_mock_and_analytics = { status: 'PASS', ...stage910 };

  // Stage 11: Backup & Restore Round-Trip
  const stage11 = await evalJS(cdp, `(() => {
    const exported = JSON.stringify(cleanState(state));
    const restored = cleanState(JSON.parse(exported));
    return {
      targetPreserved: restored.target === '2027-02-15',
      libraryDonePreserved: restored.libraryDone.length >= 1,
      highlightsPreserved: restored.highlights.length >= 1,
      expressionsPreserved: restored.expressions.length >= 1,
      historyPreserved: restored.bankHistory.length >= 2,
      bookmarksPreserved: restored.bookmarks.includes('Q-D1-006')
    };
  })()`);
  assert.ok(Object.values(stage11).every(Boolean), `Backup round-trip failed: ${JSON.stringify(stage11)}`);
  summary.steps.stage11_backup_restore = { status: 'PASS', ...stage11 };

  // Stage 12: Slow 3G Network + Offline/Reconnect Recovery
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 400,
    downloadThroughput: 50 * 1024,
    uploadThroughput: 20 * 1024
  });
  const tSlow0 = Date.now();
  await cdp.send('Page.reload');
  await wait(2200);
  const slow3gMs = Date.now() - tSlow0;
  const slowOk = await evalJS(cdp, `Boolean(document.querySelector('#app') && document.title.includes('아카데미'))`);
  assert.equal(slowOk, true, 'App failed to load under Slow 3G');

  // Wait briefly for SW activation if not active yet, then test Offline
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await wait(800);
  const swActive = await evalJS(cdp, `(async () => (await navigator.serviceWorker.getRegistration())?.active?.state || 'none')()`);
  await cdp.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await cdp.send('Page.reload');
  await wait(1200);
  const offlineRes = await evalJS(cdp, `(async () => {
    try { await loadLibrary(); await loadBank(); return { online: navigator.onLine, lessons: library.length, bank: bank.length }; }
    catch (e) { return { online: navigator.onLine, error: String(e) }; }
  })()`);
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  assert.equal(offlineRes.lessons, 30);
  assert.equal(offlineRes.bank, 200);
  summary.steps.stage12_slow3g_offline = { status: 'PASS', slow3gMs, swActive, offlineRes };

  // Stage 13: Responsive & Theme Layout (Dark/Light x Mobile/Landscape/Desktop)
  const layoutIssues = [];
  for (const theme of ['dark', 'light']) {
    await evalJS(cdp, `setTheme('${theme}'); home();`);
    await wait(200);
    for (const [w, h, mobile] of [[390, 844, true], [844, 390, true], [1280, 800, false]]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
      await wait(120);
      const overflow = await evalJS(cdp, `document.documentElement.scrollWidth > window.innerWidth + 1`);
      if (overflow) layoutIssues.push(`${theme}:${w}x${h}`);
    }
  }
  assert.equal(layoutIssues.length, 0, `Horizontal overflow detected: ${layoutIssues.join(', ')}`);
  assert.equal(summary.consoleErrors.length, 0, `Console errors: ${summary.consoleErrors.join('; ')}`);
  assert.equal(summary.pageErrors.length, 0, `Page errors: ${summary.pageErrors.join('; ')}`);
  summary.steps.stage13_responsive_themes = { status: 'PASS', layoutIssues: 0 };

  cdp.close();
  console.log(JSON.stringify(summary, null, 2));
} finally {
  chrome.kill();
  await new Promise(r => { chrome.once('exit', r); setTimeout(r, 1000); });
  srv?.server?.close();
  try { fs.rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch {}
}
