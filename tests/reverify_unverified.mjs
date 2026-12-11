#!/usr/bin/env node
/**
 * SSS Robotics Academy — Automated Chrome DevTools Protocol (CDP) Re-verification Suite
 * Covers:
 *   - TC-11: D-Day boundary rendering (today, past D+3, >90d settings clamp)
 *   - TC-18: Timed mock auto-submission at 0:00 (15-min basic mock & 55Q/60-min weighted mock)
 *   - TC-30: Service Worker runtime activation, Cache Storage audit & real offline reload recovery
 *   - TC-31: PWA manifest, installability audit & icon asset wiring check
 *   - REG-01: BUG-002 regression check (wrong-answer retry marks concept completed in state.done)
 *
 * Requirements: Node.js 22+ (built-in fetch & WebSocket), Google Chrome / Chromium
 * Usage:
 *   node tests/reverify_unverified.mjs --dir <served-app-dir> [--chrome <path>] [--json <out.json>]
 */

import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.css': 'text/css; charset=utf-8',
};

function parseArgs(argv) {
  const args = { dir: process.cwd(), chrome: null, json: null };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--dir' && argv[i + 1]) args.dir = path.resolve(argv[++i]);
    else if (argv[i] === '--chrome' && argv[i + 1]) args.chrome = argv[++i];
    else if (argv[i] === '--json' && argv[i + 1]) args.json = path.resolve(argv[++i]);
  }
  return args;
}

function findChrome(explicit) {
  if (explicit && fs.existsSync(explicit)) return explicit;
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome/Chromium binary not found. Pass --chrome <path> or set CHROME_PATH.');
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.resolve(rootDir, rel);
      if (!fullPath.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      fs.readFile(fullPath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.code}: ${msg.error.message}`));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`JS Exception: ${res.exceptionDetails.text} ${JSON.stringify(res.exceptionDetails.exception || {})}`);
    }
    return res.result ? res.result.value : undefined;
  }

  async waitForLoad(timeoutMs = 10000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const ready = await this.evaluate('document.readyState').catch(() => null);
      const hasApp = await this.evaluate('Boolean(document.getElementById("app") && document.getElementById("app").innerHTML.length > 0)').catch(() => false);
      if (ready === 'complete' && hasApp) return;
      await sleep(100);
    }
    throw new Error('Timed out waiting for app render');
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launchChrome(chromePath, initialUrl) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-qa-chrome-'));
  const proc = spawn(
    chromePath,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      initialUrl,
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let stderrBuf = '';
  const port = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Chrome startup timeout. stderr: ${stderrBuf}`)), 15000);
    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      const m = stderrBuf.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
      if (m) {
        clearTimeout(timer);
        resolve(Number(m[1]));
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}). stderr: ${stderrBuf}`));
    });
  });

  // Discover page target
  let target = null;
  for (let i = 0; i < 30; i++) {
    const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
    target = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (target) break;
    await sleep(100);
  }
  if (!target) throw new Error('No Chrome page target found');

  return {
    proc,
    port,
    userDataDir,
    wsUrl: target.webSocketDebuggerUrl,
    cleanup() {
      try { proc.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    },
  };
}

function isoDateOffset(days) {
  const d = new Date();
  const utc = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) + days * 86400000;
  return new Date(utc).toISOString().slice(0, 10);
}

async function runSuite() {
  const args = parseArgs(process.argv);
  const chromePath = findChrome(args.chrome);
  const { server, baseUrl } = await startStaticServer(args.dir);
  const chrome = await launchChrome(chromePath, `${baseUrl}/`);
  const cdp = new CDPClient(chrome.wsUrl);
  const results = [];

  const record = (id, name, status, details) => {
    results.push({ id, name, status, details });
    console.log(`[${status}] ${id} — ${name}`);
    console.log(`       ${JSON.stringify(details)}`);
  };

  try {
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.waitForLoad();

    // -----------------------------------------------------------------------
    // TC-11: D-Day boundary rendering (today, past D+3, >90d settings clamp)
    // -----------------------------------------------------------------------
    {
      const todayStr = isoDateOffset(0);
      const past3Str = isoDateOffset(-3);
      const future95Str = isoDateOffset(95);

      // 11a: D-DAY (today)
      await cdp.evaluate(`localStorage.setItem('sss-academy-v1', JSON.stringify({done:[],wrong:[],total:0,right:0,target:${JSON.stringify(todayStr)},period:1}))`);
      await cdp.send('Page.reload', { ignoreCache: true });
      await sleep(300);
      await cdp.waitForLoad();
      const ddayText = await cdp.evaluate(`document.querySelector('.big')?.textContent?.trim()`);

      // 11b: Past 3 days (D+3 · 종료)
      await cdp.evaluate(`localStorage.setItem('sss-academy-v1', JSON.stringify({done:[],wrong:[],total:0,right:0,target:${JSON.stringify(past3Str)},period:1}))`);
      await cdp.send('Page.reload', { ignoreCache: true });
      await sleep(300);
      await cdp.waitForLoad();
      const pastText = await cdp.evaluate(`document.querySelector('.big')?.textContent?.trim()`);

      // 11c: >90 days saved target -> open settings -> save without editing
      await cdp.evaluate(`localStorage.setItem('sss-academy-v1', JSON.stringify({done:[],wrong:[],total:0,right:0,target:${JSON.stringify(future95Str)},period:90}))`);
      await cdp.send('Page.reload', { ignoreCache: true });
      await sleep(300);
      await cdp.waitForLoad();
      await cdp.evaluate(`settings()`);
      const settingsSnap = await cdp.evaluate(`({period: document.getElementById('period')?.value, target: document.getElementById('target')?.value})`);
      await cdp.evaluate(`applyPlan()`);
      const errAfterSave = await cdp.evaluate(`document.getElementById('err')?.textContent?.trim() || ''`);
      const savedBig = await cdp.evaluate(`document.querySelector('.big')?.textContent?.trim()`);

      const ok = ddayText === 'D-DAY' && pastText === 'D+3 · 종료' && errAfterSave === '' && savedBig === 'D-90';
      record('TC-11', 'D-Day 당일(D-DAY), 경과일(D+3), 95일 초과 설정 클램프 런타임 검증', ok ? 'PASS' : 'FAIL', {
        todayStr, ddayText, past3Str, pastText, future95Str, settingsSnap, errAfterSave, savedBig,
      });
    }

    // Reset state cleanly
    await cdp.evaluate(`localStorage.clear()`);
    await cdp.send('Page.reload', { ignoreCache: true });
    await sleep(300);
    await cdp.waitForLoad();

    // -----------------------------------------------------------------------
    // REG-01: BUG-002 regression check (wrong-answer retry marks state.done)
    // -----------------------------------------------------------------------
    {
      const reg = await cdp.evaluate(`(() => {
        lesson(0);
        start([0], true);
        answer(1); // deliberate wrong answer
        const afterWrong = JSON.parse(localStorage.getItem('sss-academy-v1'));
        wrong();
        const retryBtn = document.querySelector('#app button');
        retryBtn.click(); // calls start([0], true) in 3eb531d
        answer(0); // correct answer
        const afterRetry = JSON.parse(localStorage.getItem('sss-academy-v1'));
        return {
          wrongAfterFail: afterWrong.wrong,
          doneAfterFail: afterWrong.done,
          wrongAfterRetry: afterRetry.wrong,
          doneAfterRetry: afterRetry.done,
        };
      })()`);
      const ok = reg.wrongAfterFail.includes(0) && reg.wrongAfterRetry.length === 0 && reg.doneAfterRetry.includes(0);
      record('REG-01', 'BUG-002 회귀 검증: 오답노트 재풀이 정답 시 완료 개념(state.done) 반영', ok ? 'PASS' : 'FAIL', reg);
    }

    // -----------------------------------------------------------------------
    // TC-18A: Basic 15-min Mock Auto-Submission at 0:00
    // -----------------------------------------------------------------------
    {
      await cdp.evaluate(`localStorage.clear(); location.reload();`);
      await sleep(400);
      await cdp.waitForLoad();
      await cdp.evaluate(`beginMock(); pickMock(0); mock.end = Date.now() + 1100;`);
      const beforeHeading = await cdp.evaluate(`document.querySelector('h1')?.textContent || ''`);
      await sleep(1800);
      const afterBasic = await cdp.evaluate(`({
        heading: document.querySelector('h1')?.textContent?.trim(),
        big: document.querySelector('.big')?.textContent?.trim(),
        mockActive: mock !== null,
        state: JSON.parse(localStorage.getItem('sss-academy-v1') || '{}'),
      })`);
      const ok =
        afterBasic.heading === '모의 연습 결과' &&
        afterBasic.mockActive === false &&
        Array.isArray(afterBasic.state.history) &&
        afterBasic.state.history.length === 1 &&
        afterBasic.state.history[0].correct === 1 &&
        afterBasic.state.wrong.length === 0; // unanswered no longer added to wrong in 3eb531d!
      record('TC-18A', '기초 15분 모의고사 타이머 만료(0:00) 자동 제출 및 미응답 오답 미편입 검증', ok ? 'PASS' : 'FAIL', {
        beforeHeading,
        heading: afterBasic.heading,
        big: afterBasic.big,
        mockActive: afterBasic.mockActive,
        historyCount: afterBasic.state.history?.length || 0,
        history0: afterBasic.state.history?.[0],
        wrongCount: afterBasic.state.wrong?.length,
      });
    }

    // -----------------------------------------------------------------------
    // TC-18B: Weighted 55Q / 60-min Bank Mock Auto-Submission at 0:00 (if content/questions.json exists)
    // -----------------------------------------------------------------------
    const hasQuestions = fs.existsSync(path.join(args.dir, 'content', 'questions.json'));
    if (hasQuestions) {
      await cdp.evaluate(`(async () => { await loadBank(); startBank(true); })()`);
      await sleep(300);
      const bankMeta = await cdp.evaluate(`(() => {
        const counts = {};
        for (const q of bankRun.qs) counts[q.domainId] = (counts[q.domainId] || 0) + 1;
        const firstCorrectIdx = bankRun.orders[0].findIndex(o => o.correct);
        chooseBank(firstCorrectIdx);
        const clockBefore = document.getElementById('bankClock')?.textContent;
        bankRun.end = Date.now() + 1100;
        return { totalQs: bankRun.qs.length, domainCounts: counts, clockBefore };
      })()`);
      await sleep(1800);
      const afterBank = await cdp.evaluate(`({
        heading: document.querySelector('h1')?.textContent?.trim(),
        big: document.querySelector('.big')?.textContent?.trim(),
        bankActive: bankRun !== null,
        bankHistory: JSON.parse(localStorage.getItem('sss-academy-v1') || '{}').bankHistory || [],
        bankWrongCount: (JSON.parse(localStorage.getItem('sss-academy-v1') || '{}').bankWrong || []).length,
      })`);
      const ok =
        bankMeta.totalQs === 55 &&
        bankMeta.domainCounts.D1 === 15 &&
        bankMeta.domainCounts.D2 === 14 &&
        bankMeta.domainCounts.D3 === 13 &&
        bankMeta.domainCounts.D4 === 13 &&
        afterBank.heading === '시험 결과' &&
        afterBank.bankActive === false &&
        afterBank.bankHistory.length === 1 &&
        afterBank.bankHistory[0].total === 55 &&
        afterBank.bankHistory[0].correct === 1 &&
        afterBank.bankWrongCount === 0;
      record('TC-18B', '55문항·60분 가중 모의고사(D1:15/D2:14/D3:13/D4:13) 만료 자동 제출 검증', ok ? 'PASS' : 'FAIL', {
        ...bankMeta,
        heading: afterBank.heading,
        big: afterBank.big,
        bankActive: afterBank.bankActive,
        bankHistory0: afterBank.bankHistory[0],
        bankWrongCount: afterBank.bankWrongCount,
      });
    } else {
      record('TC-18B', '55문항·60분 가중 모의고사 만료 자동 제출 검증', 'SKIPPED', {
        reason: 'content/questions.json not present in target dir',
      });
    }

    // -----------------------------------------------------------------------
    // TC-30: Service Worker runtime activation, Cache Storage & Offline Reload
    // -----------------------------------------------------------------------
    {
      // Also visit library & bank if available to verify dynamic cache.put in sw.js v3
      if (fs.existsSync(path.join(args.dir, 'content', 'lessons.json'))) {
        await cdp.evaluate(`openLibrary()`);
        await sleep(400);
      }
      const swInfo = await cdp.evaluate(`(async () => {
        if (!('serviceWorker' in navigator)) return { supported: false };
        const reg = await navigator.serviceWorker.ready;
        const regs = await navigator.serviceWorker.getRegistrations();
        const keys = await caches.keys();
        const cachedUrls = {};
        for (const k of keys) {
          const c = await caches.open(k);
          const reqs = await c.keys();
          cachedUrls[k] = reqs.map(r => new URL(r.url).pathname).sort();
        }
        return {
          supported: true,
          scope: reg.scope,
          activeState: reg.active?.state,
          scriptURL: reg.active?.scriptURL,
          regCount: regs.length,
          cacheKeys: keys,
          cachedUrls,
        };
      })()`);

      // Reload once online so SW controls the client
      await cdp.send('Page.reload');
      await sleep(400);
      await cdp.waitForLoad();
      const controlled = await cdp.evaluate(`Boolean(navigator.serviceWorker.controller)`);

      // Switch to OFFLINE via CDP and reload both / and /index.html
      await cdp.send('Network.emulateNetworkConditions', {
        offline: true,
        latency: 0,
        downloadThroughput: 0,
        uploadThroughput: 0,
      });
      await cdp.send('Page.reload');
      await sleep(700);
      const offlineRoot = await cdp.evaluate(`({
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.trim(),
        onlineFlag: navigator.onLine,
      })`).catch((e) => ({ error: e.message }));

      // Restore online
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1,
      });

      const ok =
        swInfo.supported &&
        swInfo.activeState === 'activated' &&
        controlled &&
        swInfo.cacheKeys.length >= 1 &&
        Boolean(offlineRoot.h1) &&
        !offlineRoot.error;

      record('TC-30', 'Service Worker 활성화, Cache Storage 실측 및 실제 오프라인 새로고침 복구', ok ? 'PASS' : 'FAIL', {
        ...swInfo,
        controlled,
        offlineRoot,
      });
    }

    // -----------------------------------------------------------------------
    // TC-31: PWA Manifest, Installability Errors & Icon Wiring Audit
    // -----------------------------------------------------------------------
    {
      const manifestRes = await cdp.send('Page.getAppManifest');
      const installability = await cdp.send('Page.getInstallabilityErrors').catch(() => ({ installabilityErrors: [] }));
      const headAudit = await cdp.evaluate(`(async () => {
        const iconLinks = [...document.querySelectorAll('link[rel*="icon"]')].map(l => ({ rel: l.rel, href: l.getAttribute('href'), sizes: l.getAttribute('sizes'), type: l.type }));
        const manifest = await fetch('manifest.json').then(r => r.json());
        const probeFiles = ['icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png', 'favicon.ico'];
        const assetStatus = {};
        for (const f of probeFiles) {
          const r = await fetch(f);
          assetStatus[f] = r.status;
        }
        return { iconLinks, manifestIcons: manifest.icons, manifestName: manifest.name, assetStatus };
      })()`);

      const hasPng192InManifest = headAudit.manifestIcons.some((i) => i.src.includes('192') && i.type === 'image/png');
      const hasPng512InManifest = headAudit.manifestIcons.some((i) => i.src.includes('512') && i.type === 'image/png');
      const hasMaskableInManifest = headAudit.manifestIcons.some((i) => (i.purpose || '').includes('maskable'));
      const hasAppleTouchIconLink = headAudit.iconLinks.some((l) => l.rel === 'apple-touch-icon');
      const allAssets200 = Object.values(headAudit.assetStatus).every((s) => s === 200);
      const installErrors = installability.installabilityErrors || [];

      const fullyWired =
        hasPng192InManifest &&
        hasPng512InManifest &&
        hasMaskableInManifest &&
        hasAppleTouchIconLink &&
        allAssets200 &&
        installErrors.length === 0;

      record(
        'TC-31',
        'PWA 매니페스트·아이콘 연결·Chrome Installability 감사 (실기기 설치 전 자동 점검)',
        fullyWired ? 'PASS' : 'FAIL',
        {
          manifestErrors: manifestRes.errors || [],
          installabilityErrors: installErrors,
          hasPng192InManifest,
          hasPng512InManifest,
          hasMaskableInManifest,
          hasAppleTouchIconLink,
          allAssets200,
          ...headAudit,
        }
      );
    }

    if (args.json) {
      fs.mkdirSync(path.dirname(args.json), { recursive: true });
      fs.writeFileSync(args.json, JSON.stringify({ testedAt: new Date().toISOString(), dir: args.dir, results }, null, 2));
    }

    const failed = results.filter((r) => r.status === 'FAIL').length;
    console.log(`\nSummary: total=${results.length}, pass=${results.filter((r) => r.status === 'PASS').length}, fail=${failed}, skipped=${results.filter((r) => r.status === 'SKIPPED').length}`);
    process.exitCode = failed > 0 ? 1 : 0;
  } finally {
    cdp.close();
    chrome.cleanup();
    server.close();
  }
}

runSuite().catch((err) => {
  console.error('FATAL:', err);
  process.exit(2);
});
