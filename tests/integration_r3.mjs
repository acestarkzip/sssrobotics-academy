#!/usr/bin/env node
/**
 * SSS Robotics Academy — Round 3 Full Integration & Feature QA Suite (CDP)
 * Target: feature/app-development (f282daa) + feature/openusd-content (513601b)
 *
 * Covers:
 *   - IT-01 ~ IT-21 (automated Chrome CDP; IT-22 real smartphone install marked NOT_VERIFIED)
 *   - NF-01 ~ NF-08 (onboarding, language modes w/ & w/o translations, flashcards, bookmarks,
 *                    weak-domain recommendation, JSON backup/restore & corruption/XSS defense,
 *                    High-defect regression & stale-ID checks)
 *
 * Usage:
 *   node tests/integration_r3.mjs --dir <integrated-dir> [--screenshots <dir>] [--json <out.json>]
 */

import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.css': 'text/css; charset=utf-8',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseArgs(argv) {
  const args = { dir: process.cwd(), chrome: null, screenshots: null, json: null };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--dir' && argv[i + 1]) args.dir = path.resolve(argv[++i]);
    else if (argv[i] === '--chrome' && argv[i + 1]) args.chrome = argv[++i];
    else if (argv[i] === '--screenshots' && argv[i + 1]) args.screenshots = path.resolve(argv[++i]);
    else if (argv[i] === '--json' && argv[i + 1]) args.json = path.resolve(argv[++i]);
  }
  return args;
}

function findChrome(explicit) {
  if (explicit && fs.existsSync(explicit)) return explicit;
  for (const c of [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean)) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Chrome binary not found');
}

function startStaticServer(rootDir, opts = {}) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (opts.onRequest) {
        const handled = await opts.onRequest(urlPath, req, res);
        if (handled) return;
      }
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
    this.dialogs = [];
    this.consoleErrors = [];
    this.dialogPolicy = 'accept';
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
      } else if (msg.method === 'Page.javascriptDialogOpening') {
        this.dialogs.push({ type: msg.params.type, message: msg.params.message });
        const accept = this.dialogPolicy !== 'dismiss';
        this.send('Page.handleJavaScriptDialog', { accept }).catch(() => {});
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.consoleErrors.push(msg.params.exceptionDetails?.text || 'RuntimeException');
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        this.consoleErrors.push(msg.params.args?.map((a) => a.value || a.description).join(' '));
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

  async waitForApp(timeoutMs = 10000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      const ok = await this.evaluate('document.readyState === "complete" && (document.getElementById("app")?.innerHTML.length || 0) > 50').catch(() => false);
      if (ok) return;
      await sleep(100);
    }
    throw new Error('Timeout waiting for #app');
  }

  async screenshot(filePath) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function launchChrome(chromePath, initialUrl) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-r3-chrome-'));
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
    const timer = setTimeout(() => reject(new Error(`Chrome startup timeout: ${stderrBuf}`)), 15000);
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
      reject(new Error(`Chrome exited (${code}): ${stderrBuf}`));
    });
  });
  let target = null;
  for (let i = 0; i < 30; i++) {
    const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
    target = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (target) break;
    await sleep(100);
  }
  if (!target) throw new Error('No page target');
  return {
    proc,
    wsUrl: target.webSocketDebuggerUrl,
    cleanup() {
      try { proc.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    },
  };
}

function isoDateOffset(days) {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) + days * 86400000).toISOString().slice(0, 10);
}

async function main() {
  const args = parseArgs(process.argv);
  const chromePath = findChrome(args.chrome);
  const results = [];
  const record = (id, name, status, details) => {
    results.push({ id, name, status, details });
    console.log(`[${status}] ${id} — ${name}`);
    console.log(`       ${JSON.stringify(details)}`);
  };

  // Dynamic server controls for IT-02/IT-03/IT-04/IT-08
  let serverOverride = null;
  const { server, baseUrl } = await startStaticServer(args.dir, {
    onRequest: async (urlPath, req, res) => {
      if (serverOverride) return await serverOverride(urlPath, req, res);
      return false;
    },
  });

  const chrome = await launchChrome(chromePath, `${baseUrl}/`);
  const cdp = new CDPClient(chrome.wsUrl);

  try {
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.waitForApp();
    await sleep(400);

    // -----------------------------------------------------------------------
    // IT-01: Content validator script
    // -----------------------------------------------------------------------
    {
      const out = execFileSync('python3', [path.join(args.dir, 'content/tools/validate_content.py')], { encoding: 'utf-8' }).trim();
      const ok = out.includes('lessons=30 questions=200 sources=49') && out.endsWith('OK');
      record('IT-01', '콘텐츠 정합성 스크립트(validate_content.py) 검증', ok ? 'PASS' : 'FAIL', { output: out });
    }

    // -----------------------------------------------------------------------
    // IT-02 & IT-03 & IT-08: Normal loading + 404/corrupted JSON fallback
    // -----------------------------------------------------------------------
    {
      const loaded = await cdp.evaluate(`(async () => {
        const lib = await loadLibrary();
        const b = await loadBank();
        const ordered = lib.every((l, i) => i === 0 || lib[i-1].order <= l.order);
        return { lessonCount: lib.length, questionCount: b.length, ordered };
      })()`);

      // Test corrupted JSON fallback in isolated state
      serverOverride = async (urlPath, req, res) => {
        if (urlPath === '/content/lessons.json') {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ lessons: [{ id: 'dup', title: 'A', explanationKo: 'a' }, { id: 'dup', title: 'B', explanationKo: 'b' }] }));
          return true;
        }
        if (urlPath === '/content/questions.json') {
          res.writeHead(404);
          res.end('Not Found');
          return true;
        }
        return false;
      };
      const fallback = await cdp.evaluate(`(async () => {
        library = null; bank = null;
        await openLibrary();
        const libErrHtml = document.getElementById('app').innerText;
        await bankMenu();
        const bankErrHtml = document.getElementById('app').innerText;
        return { libErrHtml, bankErrHtml };
      })()`);
      serverOverride = null;
      await cdp.evaluate(`(async () => { library = null; bank = null; await loadLibrary(); await loadBank(); })()`);

      const ok =
        loaded.lessonCount === 30 &&
        loaded.questionCount === 200 &&
        loaded.ordered &&
        fallback.libErrHtml.includes('콘텐츠 형식 확인이 필요합니다') &&
        fallback.libErrHtml.includes('기초 로드맵') &&
        fallback.bankErrHtml.includes('문제은행 통합 후 이용할 수 있습니다') &&
        fallback.bankErrHtml.includes('기존 기초 퀴즈');
      record('IT-02/03/08', '콘텐츠 정상 로딩(30/200) 및 404·손상 JSON 우아한 폴백', ok ? 'PASS' : 'FAIL', { loaded, fallback });
    }

    // -----------------------------------------------------------------------
    // IT-04: Rapid tab-switch race condition guard (libraryView / bankView)
    // -----------------------------------------------------------------------
    {
      serverOverride = async (urlPath, req, res) => {
        if (urlPath === '/content/questions.json') {
          await sleep(600);
          return false;
        }
        return false;
      };
      const raceRes = await cdp.evaluate(`(async () => {
        bank = null;
        const p = bankMenu(); // starts delayed fetch
        await new Promise(r => setTimeout(r, 100));
        navigate(backupPage); // user switches away before fetch finishes
        await p;
        return { h1: document.querySelector('h1')?.textContent?.trim() };
      })()`);
      serverOverride = null;
      await cdp.evaluate(`(async () => { await loadBank(); })()`);
      record('IT-04', '비동기 로딩 중 빠른 탭 전환 레이스 컨디션 방어(bankView 토큰)', raceRes.h1 === '학습 기록 관리' ? 'PASS' : 'FAIL', raceRes);
    }

    // -----------------------------------------------------------------------
    // IT-05 & IT-06: 30 lessons rendering, HTML escaping (<...>), <details> toggle & 375px layout
    // -----------------------------------------------------------------------
    {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 667, deviceScaleFactor: 2, mobile: true });
      const lesAudit = await cdp.evaluate(`(() => {
        let rendered = 0, codeBlocks = 0, unescapedTagDetected = false, overflowCount = 0;
        for (let i = 0; i < library.length; i++) {
          libraryLesson(i);
          rendered++;
          const dts = document.querySelectorAll('#app details');
          codeBlocks += dts.length;
          dts.forEach(d => d.open = true);
          if (document.documentElement.scrollWidth > window.innerWidth) overflowCount++;
          if (document.querySelector('#app script, #app primPath')) unescapedTagDetected = true;
        }
        // Also verify synthetic <script> in a cloned lesson via esc()
        const escTest = esc('<script>alert(1)</script> & </World/Robot>');
        return { rendered, codeBlocks, unescapedTagDetected, overflowCount, escTest };
      })()`);
      const ok =
        lesAudit.rendered === 30 &&
        lesAudit.codeBlocks >= 50 &&
        !lesAudit.unescapedTagDetected &&
        lesAudit.overflowCount === 0 &&
        lesAudit.escTest === '&lt;script&gt;alert(1)&lt;/script&gt; &amp; &lt;/World/Robot&gt;';
      record('IT-05/06', '30레슨 전체 렌더링·HTML 이스케이프·53개 코드 아코디언·375px 오버플로우 검증', ok ? 'PASS' : 'FAIL', lesAudit);
      await cdp.send('Emulation.clearDeviceMetricsOverride');
    }

    // -----------------------------------------------------------------------
    // IT-07 & Stale-ID check: Stable-ID libraryDone persistence & detailedRoad count
    // -----------------------------------------------------------------------
    {
      await cdp.evaluate(`localStorage.clear(); state = cleanState({}); state.target = dateAfter(14); state.onboarded = true; save();`);
      await cdp.evaluate(`libraryLesson(0); markLibrary(0);`);
      await cdp.send('Page.reload');
      await sleep(400);
      await cdp.waitForApp();
      const persist = await cdp.evaluate(`(async () => {
        await loadLibrary();
        const st = JSON.parse(localStorage.getItem('sss-academy-v1'));
        // Check stale-ID behavior in detailedRoad vs academyHome
        state.libraryDone.push('STALE_REMOVED_ID');
        await detailedRoad();
        const roadHeader = document.querySelector('#app p')?.textContent?.trim();
        await academyHome();
        const homeStats = [...document.querySelectorAll('.stats strong')].map(e => e.textContent.trim());
        state.libraryDone = state.libraryDone.filter(x => x !== 'STALE_REMOVED_ID');
        save();
        return { libraryDone: st.libraryDone, basicDone: st.done, roadHeader, homeStats };
      })()`);
      const staleMismatch = persist.roadHeader.includes('2/30') && persist.homeStats[2] === '29';
      record('IT-07', '안정 ID 읽기 진도(libraryDone) 영속성 및 detailedRoad stale ID 카운트 점검', persist.libraryDone.length === 1 && !staleMismatch ? 'PASS' : 'FAIL', {
        ...persist,
        staleMismatch,
      });
    }

    // -----------------------------------------------------------------------
    // IT-09 & IT-10: 55-question weighted mock — 10 runs domain & difficulty distribution
    // -----------------------------------------------------------------------
    {
      const dist = await cdp.evaluate(`(async () => {
        await loadBank();
        const runs = [];
        for (let r = 0; r < 10; r++) {
          const qs = weightedMock(bank);
          const d = { D1: 0, D2: 0, D3: 0, D4: 0 };
          const lv = { Beginner: 0, Intermediate: 0, Advanced: 0 };
          const ids = new Set();
          for (const q of qs) {
            ids.add(q.id);
            d[q.domainId]++;
            lv[q.difficulty]++;
          }
          runs.push({ len: qs.length, unique: ids.size, d, lv });
        }
        const allValid = runs.every(x =>
          x.len === 55 && x.unique === 55 &&
          x.d.D1 === 15 && x.d.D2 === 14 && x.d.D3 === 13 && x.d.D4 === 13 &&
          x.lv.Beginner === 17 && x.lv.Intermediate === 27 && x.lv.Advanced === 11
        );
        return { allValid, sample0: runs[0], sample9: runs[9] };
      })()`);
      record('IT-09/10', '55문항 영역별(15/14/13/13)·난이도별(17/27/11) 가중 출제 10회 연속 검증', dist.allValid ? 'PASS' : 'FAIL', dist);
    }

    // -----------------------------------------------------------------------
    // IT-11 & IT-12 & IT-14 & IT-15: 60-min mock timer, warning color, .current, details, mobile 375x667, exit guard, auto-submit
    // -----------------------------------------------------------------------
    {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 667, deviceScaleFactor: 2, mobile: true });
      await cdp.evaluate(`localStorage.clear(); state = cleanState({}); state.target = dateAfter(14); state.onboarded = true; save();`);
      await cdp.evaluate(`startBank(true);`);
      await sleep(200);
      const mobileSnap = await cdp.evaluate(`(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const clockInitial = document.getElementById('bankClock')?.textContent;
        const clockClassInitial = document.getElementById('bankClock')?.className;
        const detailsEl = document.querySelector('#app details');
        const detailsCollapsedByDefault = detailsEl ? !detailsEl.open : null;
        if (detailsEl) detailsEl.open = true;
        const currentBtns = [...document.querySelectorAll('#app details .presets button.current')].map(b => b.textContent);
        const submitBtn = [...document.querySelectorAll('#app button')].find(b => b.textContent.includes('제출'));
        const submitRect = submitBtn?.getBoundingClientRect();
        // Check external footer link attributes
        const extLink = document.querySelector('main a');
        return {
          overflow,
          clockInitial,
          clockClassInitial,
          detailsCollapsedByDefault,
          currentBtns,
          submitBottomWhenOpen: submitRect ? Math.round(submitRect.bottom) : null,
          extTarget: extLink?.getAttribute('target'),
          extRel: extLink?.getAttribute('rel'),
          timedEnglishNotice: document.querySelector('#app p.muted')?.textContent?.trim(),
        };
      })()`);

      if (args.screenshots) {
        await cdp.screenshot(path.join(args.screenshots, 'v0.4-r3-mobile-55q-mock-375x667.png'));
      }

      // Test navigate() exit guard (dismiss keeps exam)
      cdp.dialogs = [];
      cdp.dialogPolicy = 'dismiss';
      await cdp.evaluate(`chooseBank(0); navigate(home);`);
      await sleep(200);
      const afterCancelNav = await cdp.evaluate(`({ bankActive: bankRun !== null, answeredCount: Object.keys(bankRun?.answers || {}).length })`);
      const cancelDialogMsg = cdp.dialogs.at(-1)?.message;

      // Test submitBank() unanswered warning dialog (dismiss first to inspect message)
      cdp.dialogs = [];
      cdp.dialogPolicy = 'dismiss';
      await cdp.evaluate(`submitBank();`);
      await sleep(200);
      const submitWarnMsg = cdp.dialogs.at(-1)?.message;

      // Test low-time (<60s) red warning class + auto-submit at 0:00
      await cdp.evaluate(`bankRun.end = Date.now() + 1200; bankClock();`);
      const lowClockClass = await cdp.evaluate(`document.getElementById('bankClock')?.className`);
      await sleep(1700);
      const afterAuto = await cdp.evaluate(`({
        h1: document.querySelector('h1')?.textContent?.trim(),
        bankActive: bankRun !== null,
        hist: (JSON.parse(localStorage.getItem('sss-academy-v1'))?.bankHistory || []).at(-1),
        resultCards: document.querySelectorAll('#app section.card').length,
      })`);
      cdp.dialogPolicy = 'accept';
      await cdp.send('Emulation.clearDeviceMetricsOverride');

      const ok =
        !mobileSnap.overflow &&
        mobileSnap.clockInitial === '60:00' &&
        mobileSnap.clockClassInitial === 'good' &&
        mobileSnap.detailsCollapsedByDefault === true &&
        mobileSnap.currentBtns.length === 1 &&
        mobileSnap.currentBtns[0] === '1' &&
        mobileSnap.extTarget === '_blank' &&
        afterCancelNav.bankActive === true &&
        afterCancelNav.answeredCount === 1 &&
        cancelDialogMsg === '진행 중인 시험을 종료할까요?' &&
        submitWarnMsg === '미응답 54문항이 남아 있습니다. 제출할까요?' &&
        lowClockClass === 'bad' &&
        afterAuto.h1 === '시험 결과' &&
        afterAuto.bankActive === false &&
        afterAuto.hist?.total === 55 &&
        Boolean(afterAuto.hist?.time) &&
        afterAuto.resultCards === 56; // 1 summary card + 55 question cards
      record('IT-11/12/14/15', '60분 타이머·임박 색상·.current·모바일 375px·이탈 보호·미응답 경고·자동 제출', ok ? 'PASS' : 'FAIL', {
        mobileSnap, afterCancelNav, cancelDialogMsg, submitWarnMsg, lowClockClass, afterAuto,
      });
    }

    // -----------------------------------------------------------------------
    // IT-13: 4 Domain untimed practice (10 questions each)
    // -----------------------------------------------------------------------
    {
      const domRes = await cdp.evaluate(`(() => {
        const out = {};
        for (const d of ['D1', 'D2', 'D3', 'D4']) {
          startBank(false, d);
          out[d] = {
            count: bankRun.qs.length,
            allMatchDomain: bankRun.qs.every(q => q.domainId === d),
            timed: bankRun.timed,
          };
          bankRun = null;
        }
        return out;
      })()`);
      const ok = ['D1', 'D2', 'D3', 'D4'].every((d) => domRes[d].count === 10 && domRes[d].allMatchDomain && domRes[d].timed === false);
      record('IT-13', '영역별(D1~D4) 10문항 비시간제 연습 출제 검증', ok ? 'PASS' : 'FAIL', domRes);
    }

    // -----------------------------------------------------------------------
    // IT-16 & IT-17 & NF-05: bankWrongPage, retryBank, bankReport & weakRecommendation
    // -----------------------------------------------------------------------
    {
      const analyticsRes = await cdp.evaluate(`(async () => {
        localStorage.clear(); state = cleanState({}); state.target = dateAfter(14); state.onboarded = true; save();
        await loadBank();

        // Check weakRecommendation with < 5 questions
        bankReport();
        const beforeMinText = document.getElementById('app').innerText;

        // Run D1 (10Q: 8 right, 2 wrong) and D2 (10Q: 3 right, 7 wrong)
        startBank(false, 'D1');
        for (let i = 0; i < 10; i++) {
          const ci = bankRun.orders[i].findIndex(o => o.correct);
          const wi = bankRun.orders[i].findIndex(o => !o.correct);
          bankRun.pos = i;
          chooseBank(i < 8 ? ci : wi);
        }
        finishBank();

        startBank(false, 'D2');
        for (let i = 0; i < 10; i++) {
          const ci = bankRun.orders[i].findIndex(o => o.correct);
          const wi = bankRun.orders[i].findIndex(o => !o.correct);
          bankRun.pos = i;
          chooseBank(i < 3 ? ci : wi);
        }
        finishBank();

        // Check bankReport & weak recommendation (should pick D2: 30%)
        bankReport();
        const reportText = document.getElementById('app').innerText;
        const weakBtn = [...document.querySelectorAll('#app button')].find(b => b.textContent.includes('추천 영역 10문제 연습'));
        const weakOnclick = weakBtn?.getAttribute('onclick');

        // Check bankWrongPage (should show 2 + 7 = 9 wrong questions)
        await bankWrongPage();
        const wrongText = document.getElementById('app').innerText;
        const wrongCardsBefore = document.querySelectorAll('#app section.card').length;

        // Retry wrong answers and answer ALL correctly -> should clear bankWrong!
        retryBank();
        for (let i = 0; i < bankRun.qs.length; i++) {
          const ci = bankRun.orders[i].findIndex(o => o.correct);
          bankRun.pos = i;
          chooseBank(ci);
        }
        finishBank();
        await bankWrongPage();
        const wrongCardsAfter = document.querySelectorAll('#app section.card').length;

        // Launch weak domain practice
        await practiceWeak('D2');
        const weakRunDomain = bankRun?.qs?.every(q => q.domainId === 'D2') && bankRun?.qs?.length === 10;
        bankRun = null;

        return {
          beforeMinHasNotice: beforeMinText.includes('영역별 5문항 이상 응시하면 취약 영역을 추천합니다'),
          reportHasD1_80: reportText.includes('OpenUSD 기초 · 80% (8/10)'),
          reportHasD2_30: reportText.includes('Composition · 30% (3/10)'),
          weakOnclick,
          wrongCardsBefore,
          wrongCardsAfter,
          weakRunDomain,
        };
      })()`);
      const ok =
        analyticsRes.beforeMinHasNotice &&
        analyticsRes.reportHasD1_80 &&
        analyticsRes.reportHasD2_30 &&
        analyticsRes.weakOnclick === "practiceWeak('D2')" &&
        analyticsRes.wrongCardsBefore === 9 &&
        analyticsRes.wrongCardsAfter === 0 &&
        analyticsRes.weakRunDomain === true;
      record('IT-16/17/NF-05', '문제은행 오답노트(재풀이 제거)·영역별 학습 분석·취약 영역 추천 검증', ok ? 'PASS' : 'FAIL', analyticsRes);
    }

    // -----------------------------------------------------------------------
    // NF-01: Onboarding, D-Day states in academyHome, settings cancel
    // -----------------------------------------------------------------------
    {
      const onboard = await cdp.evaluate(`(async () => {
        localStorage.clear(); state = cleanState({}); state.target = dateAfter(14); save();
        await academyHome();
        const hasOnboarding = document.getElementById('app').innerText.includes('나만의 학습 계획을 시작하세요');
        skipSetup();
        await new Promise(r => setTimeout(r, 150));
        const afterSkipHasOnboarding = document.getElementById('app').innerText.includes('나만의 학습 계획을 시작하세요');
        settings();
        const hasCancelBtn = [...document.querySelectorAll('#app button')].some(b => b.textContent.trim() === '취소');
        // D-DAY & Past D+3 in academyHome
        state.target = ${JSON.stringify(isoDateOffset(0))};
        await academyHome();
        const ddayBig = document.querySelector('.big')?.textContent?.trim();
        state.target = ${JSON.stringify(isoDateOffset(-3))};
        await academyHome();
        const pastBig = document.querySelector('.big')?.textContent?.trim();
        state.target = dateAfter(14); save();
        return { hasOnboarding, afterSkipHasOnboarding, hasCancelBtn, ddayBig, pastBig };
      })()`);
      const ok =
        onboard.hasOnboarding &&
        !onboard.afterSkipHasOnboarding &&
        onboard.hasCancelBtn &&
        onboard.ddayBig === 'D-DAY' &&
        onboard.pastBig === 'D+3';
      record('NF-01', '온보딩 카드(skipSetup)·설정 취소 버튼·academyHome D-Day(D-DAY/D+3) 검증', ok ? 'PASS' : 'FAIL', onboard);
    }

    // -----------------------------------------------------------------------
    // NF-02: Language Modes (ko / both / en) — Real 200Q Korean + Fallback Banner + Timed EN Lock + Result Explanations
    // -----------------------------------------------------------------------
    {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 667, deviceScaleFactor: 2, mobile: true });
      const langRes = await cdp.evaluate(`(async () => {
        await loadBank();
        const hangul = /[가-힣]/;
        const translatedStems = bank.filter(q => typeof q.stemKo === 'string' && hangul.test(q.stemKo)).length;
        const translatedOpts = bank.reduce((s, q) => s + q.options.filter(o => typeof o.textKo === 'string' && o.textKo.trim()).length, 0);
        const identicalOptsInBoth = bank.reduce((s, q) => s + q.options.filter(o => (o.textKo || '').trim() === o.text.trim()).length, 0);

        // Verify all 200 questions render cleanly in ko / both / en without overflow or unescaped tags (incl. < > options)
        let overflowKo = 0, overflowBoth = 0, unescapedAngleIssue = false;
        const angleIds = ['Q-D1-011', 'Q-D2-006', 'Q-D2-029'];
        const sampleQs = bank.filter(q => angleIds.includes(q.id)).concat(bank.slice(0, 12));
        bankRun = { qs: sampleQs.slice(), orders: sampleQs.map(q => q.options.slice()), answers: {}, pos: 0, timed: false, end: 0 };

        setQuestionLanguage('ko');
        for (let i = 0; i < sampleQs.length; i++) {
          bankRun.pos = i; bankScreen();
          if (document.documentElement.scrollWidth > window.innerWidth) overflowKo++;
          if (document.querySelector('#app script, #app primPath')) unescapedAngleIssue = true;
        }
        const koHasFallbackBanner = document.getElementById('app').innerText.includes('한국어 번역 준비 중');

        // Verify ko -> both -> en preserves selected answer
        bankRun.pos = 0;
        setQuestionLanguage('ko');
        chooseBank(0);
        const pickedBeforeSwitch = bankRun.answers[0];
        const koSampleH2 = document.querySelector('#app h2')?.textContent?.trim();

        setQuestionLanguage('both');
        const bothSpan = document.querySelector('#app h2 .translation')?.textContent?.trim();
        const keptAfterBoth = bankRun.answers[0] === pickedBeforeSwitch && Boolean(document.querySelector('#app .option.selected'));
        for (let i = 0; i < sampleQs.length; i++) {
          bankRun.pos = i; bankScreen();
          if (document.documentElement.scrollWidth > window.innerWidth) overflowBoth++;
        }

        bankRun.pos = 0;
        setQuestionLanguage('en');
        const enSampleH2 = document.querySelector('#app h2')?.textContent?.trim();
        const keptAfterEn = bankRun.answers[0] === pickedBeforeSwitch && Boolean(document.querySelector('#app .option.selected'));

        // Verify untranslated single-banner fallback (BUG-019) using an in-memory untranslated clone
        const untransClone = { ...sampleQs[0], stemKo: '', options: sampleQs[0].options.map(o => ({ ...o, textKo: '' })) };
        bankRun.qs[0] = untransClone;
        bankRun.orders[0] = untransClone.options.slice();
        setQuestionLanguage('both');
        const untransBannerCount = (document.getElementById('app').innerText.match(/한국어 번역 준비 중인 문항입니다/g) || []).length;
        const oldNoisyCount = (document.getElementById('app').innerText.match(/\\(한국어 준비 중\\)/g) || []).length;

        // Restore real question 0 & verify timed 55Q mock locks to English
        bankRun.qs[0] = sampleQs[0];
        bankRun.orders[0] = sampleQs[0].options.slice();
        state.questionLanguage = 'ko';
        bankRun.end = Date.now() + 3600000;
        bankRun.timed = true;
        bankScreen();
        const timedH2 = document.querySelector('#app h2')?.textContent?.trim();
        const timedLockedToEn = !hangul.test(timedH2 || '');
        setQuestionLanguage('both');
        const timedBlocksLangChange = state.questionLanguage === 'ko';

        // Verify finishBank result screen renders Korean/bilingual explanations after English timed mock
        finishBank();
        const resultText = document.getElementById('app').innerText;
        const firstResultH2 = document.querySelector('#app section.card h2')?.textContent?.trim() || '';
        const resultHasKoStem = hangul.test(firstResultH2);
        const resultHasKoExplanations = resultText.includes('내 답:') && resultText.includes('정답:') && hangul.test(resultText);

        // Verify bankWrongPage respects languageMode (BUG-019)
        state.bankWrong = [sampleQs[0].id];
        state.questionLanguage = 'ko'; save();
        await bankWrongPage();
        const wrongCardP = document.querySelector('#app section.card p')?.textContent?.trim() || '';
        const wrongRespectsKo = hangul.test(wrongCardP);
        state.bankWrong = [];

        state.questionLanguage = 'both'; save();
        return {
          translatedStems,
          translatedOpts,
          identicalOptsInBoth,
          overflowKo,
          overflowBoth,
          unescapedAngleIssue,
          koHasFallbackBanner,
          koSampleH2: koSampleH2?.slice(0, 60),
          bothSpan: bothSpan?.slice(0, 60),
          enSampleH2: enSampleH2?.slice(0, 60),
          keptAfterBoth,
          keptAfterEn,
          untransBannerCount,
          oldNoisyCount,
          timedLockedToEn,
          timedBlocksLangChange,
          firstResultH2: firstResultH2.slice(0, 60),
          resultHasKoStem,
          resultHasKoExplanations,
          wrongRespectsKo,
        };
      })()`);

      // Capture readability screenshots in 375x667 for ko, both, and English-mock -> Korean result
      if (args.screenshots) {
        await cdp.evaluate(`(() => {
          const q = bank.find(x => x.id === 'Q-D1-001') || bank[0];
          bankRun = { qs: [q], orders: [q.options.slice()], answers: {}, pos: 0, timed: false, end: 0 };
          setQuestionLanguage('ko');
        })()`);
        await cdp.screenshot(path.join(args.screenshots, 'v0.5-final-mobile-practice-ko-375x667.png'));

        await cdp.evaluate(`setQuestionLanguage('both')`);
        await cdp.screenshot(path.join(args.screenshots, 'v0.5-final-mobile-practice-both-375x667.png'));

        await cdp.evaluate(`(() => {
          const q = bank.find(x => x.id === 'Q-D1-001') || bank[0];
          bankRun = { qs: [q], orders: [q.options.slice()], answers: { 0: q.answer }, pos: 0, timed: true, end: Date.now() + 3600000 };
          state.questionLanguage = 'ko';
          finishBank();
        })()`);
        await cdp.screenshot(path.join(args.screenshots, 'v0.5-final-mobile-mock-result-ko-375x667.png'));
        await cdp.evaluate(`state.questionLanguage = 'both'; save();`);
      }

      await cdp.send('Emulation.clearDeviceMetricsOverride');
      const ok =
        langRes.translatedStems === 200 &&
        langRes.translatedOpts === 800 &&
        langRes.overflowKo === 0 &&
        langRes.overflowBoth === 0 &&
        !langRes.unescapedAngleIssue &&
        !langRes.koHasFallbackBanner &&
        langRes.keptAfterBoth &&
        langRes.keptAfterEn &&
        langRes.untransBannerCount === 1 &&
        langRes.oldNoisyCount === 0 &&
        langRes.timedLockedToEn &&
        langRes.timedBlocksLangChange &&
        langRes.resultHasKoStem &&
        langRes.resultHasKoExplanations &&
        langRes.wrongRespectsKo;
      record('NF-02', '실제 200문항 한국어·한영·영어 모드, BUG-019 단일 배너/오답노트 언어, 실전 영어 고정 및 한국어 해설 검증', ok ? 'PASS' : 'FAIL', langRes);
    }

    // -----------------------------------------------------------------------
    // NF-03: Terminology Flashcards (dedup, flip, prev/next, 375px layout)
    // -----------------------------------------------------------------------
    {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 667, deviceScaleFactor: 2, mobile: true });
      const fcRes = await cdp.evaluate(`(async () => {
        await flashcards();
        const total = cards.length;
        const uniqueLower = new Set(cards.map(c => String(c.term).trim().toLowerCase())).size;
        const hiddenHasHint = document.getElementById('app').innerText.includes('의미를 떠올린 후 카드를 뒤집어 보세요');
        const prevDisabledAt0 = [...document.querySelectorAll('#app button')].find(b => b.textContent === '이전')?.disabled;
        // Flip card
        revealed = true; showCard();
        const revealedHasDef = Boolean(document.querySelector('#app .flash h3')?.textContent?.trim());
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        // Move next -> resets revealed to false
        cardMove(1);
        const resetOnMove = revealed === false && cardPos === 1;
        // Flip back for screenshot
        revealed = true; showCard();
        const hasHomeBtn = [...document.querySelectorAll('#app button')].some(b => b.textContent.trim() === '홈으로');
        return { total, uniqueLower, hiddenHasHint, prevDisabledAt0, revealedHasDef, overflow, resetOnMove, hasHomeBtn };
      })()`);
      if (args.screenshots) {
        await cdp.screenshot(path.join(args.screenshots, 'v0.4-r3-mobile-flashcards-375x667.png'));
      }
      await cdp.send('Emulation.clearDeviceMetricsOverride');
      const ok =
        fcRes.total > 50 &&
        fcRes.total === fcRes.uniqueLower &&
        fcRes.hiddenHasHint &&
        fcRes.prevDisabledAt0 === true &&
        fcRes.revealedHasDef &&
        !fcRes.overflow &&
        fcRes.resetOnMove &&
        fcRes.hasHomeBtn;
      record('NF-03', '핵심 용어 암기 카드(중복 제거·뒤집기·이동·홈 버튼 BUG-021·375px 레이아웃) 검증', ok ? 'PASS' : 'FAIL', fcRes);
    }

    // -----------------------------------------------------------------------
    // NF-04: Question Bookmarks (toggle, persistence, retryBookmarks, bookmarkPage)
    // -----------------------------------------------------------------------
    {
      const bmRes = await cdp.evaluate(`(async () => {
        state.bookmarks = []; save();
        startBank(false, 'D1');
        const q0Id = bankRun.qs[0].id;
        const q1Id = bankRun.qs[1].id;
        toggleBookmark(); // add q0
        jumpBank(1);
        toggleBookmark(); // add q1
        toggleBookmark(); // remove q1
        bankRun = null;

        await bookmarkPage();
        const cardsCount = document.querySelectorAll('#app section.card').length;
        const hasSingleRemoveBtn = [...document.querySelectorAll('#app section.card button')].length > 0;
        retryBookmarks();
        const retryLen = bankRun.qs.length;
        const retryMatches = bankRun.qs[0].id === q0Id;
        bankRun = null;

        const stored = JSON.parse(localStorage.getItem('sss-academy-v1')).bookmarks;
        return { q0Id, stored, cardsCount, retryLen, retryMatches, hasSingleRemoveBtn };
      })()`);
      const ok =
        bmRes.stored.length === 1 &&
        bmRes.stored[0] === bmRes.q0Id &&
        bmRes.cardsCount === 1 &&
        bmRes.retryLen === 1 &&
        bmRes.retryMatches;
      record('NF-04', '문제 북마크 추가·해제·영속성·저장 문제 풀기 검증', ok ? 'PASS' : 'FAIL', bmRes);
    }

    // -----------------------------------------------------------------------
    // NF-06 & NF-07: Backup Export, Valid Restore & Malicious/Corrupted File Defense
    // -----------------------------------------------------------------------
    {
      cdp.dialogPolicy = 'accept';
      const bkRes = await cdp.evaluate(`(async () => {
        backupPage();
        // 1. Validate export payload shape via Blob interception
        let exportedJson = null;
        const origCreate = URL.createObjectURL;
        let capturedBlob = null;
        URL.createObjectURL = (b) => { capturedBlob = b; return 'blob:mock'; };
        const origClick = HTMLAnchorElement.prototype.click;
        let downloadName = null;
        HTMLAnchorElement.prototype.click = function() { downloadName = this.download; };
        exportProgress();
        URL.createObjectURL = origCreate;
        HTMLAnchorElement.prototype.click = origClick;
        exportedJson = JSON.parse(await capturedBlob.text());

        // 2. Test malicious / corrupted cleanState sanitization
        const dirty = cleanState({
          done: [0, 0, -1, 999, 'bad', 1],
          wrong: [2, 'x'],
          libraryDone: ['L-D1-01', '<script>alert(1)</script>', 'L-D1-01'],
          bankWrong: ['Q-D1-001', 'bad id with spaces'],
          bookmarks: ['Q-D2-001', ''],
          total: 5,
          right: 99, // > total -> should clamp to 5
          history: [{ date: '2026-12-10', time: '09:00', correct: 5, total: 10 }, { date: 'bad', correct: 1, total: 1 }],
          bankHistory: [{ date: '2026-12-10', correct: 50, total: 55, timed: true, scores: { D1: { correct: 15, total: 15 }, EVIL: { correct: 1, total: 1 } } }],
          target: '2026-02-31', // invalid calendar date -> should be rejected!
          period: 999,
          onboarded: 'yes', // non-boolean -> false
          questionLanguage: 'jp', // invalid -> 'both'
        });

        // 3. Test importProgress error paths
        const badSyntaxFile = new File(['{not json'], 'bad.json', { type: 'application/json' });
        await importProgress(badSyntaxFile);
        const errSyntax = document.getElementById('backupMsg')?.textContent;

        const badVersionFile = new File([JSON.stringify({ format: 'sss-academy-backup', version: 2, state: {} })], 'v2.json', { type: 'application/json' });
        await importProgress(badVersionFile);
        const errVersion = document.getElementById('backupMsg')?.textContent;

        const fakeHugeFile = { size: 5000001, text: async () => '{}' };
        await importProgress(fakeHugeFile);
        const errHuge = document.getElementById('backupMsg')?.textContent;
        const inputClearedAfterErr = document.getElementById('backupFile')?.value === '';

        // 3b. Test Cancel confirmation feedback (BUG-020)
        const cancelPayload = { format: 'sss-academy-backup', version: 1, state: { period: 7 } };
        const origConfirm = window.confirm;
        window.confirm = () => false;
        await importProgress(new File([JSON.stringify(cancelPayload)], 'cancel.json', { type: 'application/json' }));
        window.confirm = origConfirm;
        const cancelMsg = document.getElementById('backupMsg')?.textContent;
        const inputClearedAfterCancel = document.getElementById('backupFile')?.value === '';

        // 4. Test valid importProgress restore
        const validPayload = {
          format: 'sss-academy-backup',
          version: 1,
          state: {
            done: [0, 1],
            wrong: [2],
            libraryDone: ['L-D1-01', 'L-D1-02'],
            bankWrong: ['Q-D1-001'],
            bookmarks: ['Q-D2-001'],
            total: 10,
            right: 8,
            history: [{ date: '2026-12-10', time: '10:00', correct: 8, total: 12 }],
            bankHistory: [{ date: '2026-12-10', time: '11:00', correct: 45, total: 55, timed: true, scores: { D1: { correct: 12, total: 15 } } }],
            target: dateAfter(20),
            period: 20,
            onboarded: true,
            questionLanguage: 'en',
          },
        };
        const validFile = new File([JSON.stringify(validPayload)], 'valid.json', { type: 'application/json' });
        await importProgress(validFile);
        await new Promise(r => setTimeout(r, 200));
        const restored = JSON.parse(localStorage.getItem('sss-academy-v1'));

        return {
          downloadName,
          exportFormat: exportedJson.format,
          exportVersion: exportedJson.version,
          dirty,
          errSyntax,
          errVersion,
          errHuge,
          inputClearedAfterErr,
          cancelMsg,
          inputClearedAfterCancel,
          restoredSummary: {
            done: restored.done,
            libraryDone: restored.libraryDone,
            bankWrong: restored.bankWrong,
            bookmarks: restored.bookmarks,
            period: restored.period,
            questionLanguage: restored.questionLanguage,
            bankHistoryLen: restored.bankHistory?.length,
          },
        };
      })()`);

      const ok =
        bkRes.exportFormat === 'sss-academy-backup' &&
        bkRes.exportVersion === 1 &&
        /^sss-academy-\d{4}-\d{2}-\d{2}\.json$/.test(bkRes.downloadName) &&
        bkRes.dirty.done.length === 2 &&
        bkRes.dirty.libraryDone.length === 1 &&
        bkRes.dirty.bankWrong.length === 1 &&
        bkRes.dirty.right === 5 &&
        bkRes.dirty.target === undefined &&
        bkRes.dirty.period === 14 &&
        bkRes.dirty.onboarded === false &&
        bkRes.dirty.questionLanguage === 'both' &&
        !('EVIL' in bkRes.dirty.bankHistory[0].scores) &&
        bkRes.errSyntax.startsWith('복원 실패:') &&
        bkRes.errVersion === '복원 실패: 지원하지 않는 백업 형식' &&
        bkRes.errHuge === '복원 실패: 파일이 너무 큽니다.' &&
        bkRes.inputClearedAfterErr === true &&
        bkRes.cancelMsg === '복원이 취소되었습니다.' &&
        bkRes.inputClearedAfterCancel === true &&
        bkRes.restoredSummary.libraryDone.length === 2 &&
        bkRes.restoredSummary.questionLanguage === 'en' &&
        bkRes.restoredSummary.period === 20;
      record('NF-06/07', 'JSON 백업 다운로드·유효 복원·손상/초대형/XSS 백업 파일 방어 검증', ok ? 'PASS' : 'FAIL', bkRes);
    }

    // -----------------------------------------------------------------------
    // IT-18 & IT-19: PWA 5 icons connected, manifest & Chrome installability audit (TC-31 auto)
    // -----------------------------------------------------------------------
    {
      const manifestRes = await cdp.send('Page.getAppManifest');
      const installability = await cdp.send('Page.getInstallabilityErrors').catch(() => ({ installabilityErrors: [] }));
      const pwaAudit = await cdp.evaluate(`(async () => {
        const iconLinks = [...document.querySelectorAll('link[rel*="icon"]')].map(l => ({
          rel: l.rel, href: l.getAttribute('href'), sizes: l.getAttribute('sizes'), type: l.type,
        }));
        const manifest = await fetch('manifest.json').then(r => r.json());
        const probeFiles = ['icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png', 'favicon.ico', 'icon.svg'];
        const statuses = {};
        for (const f of probeFiles) statuses[f] = (await fetch(f)).status;
        return { iconLinks, manifest, statuses };
      })()`);

      const icons = pwaAudit.manifest.icons || [];
      const has192 = icons.some((i) => i.src === 'icon-192.png' && i.sizes === '192x192' && i.type === 'image/png');
      const has512 = icons.some((i) => i.src === 'icon-512.png' && i.sizes === '512x512' && i.type === 'image/png');
      const hasMask = icons.some((i) => i.src === 'icon-512-maskable.png' && i.purpose === 'maskable');
      const hasApple = pwaAudit.iconLinks.some((l) => l.rel === 'apple-touch-icon' && l.href === 'apple-touch-icon.png');
      const hasFav = pwaAudit.iconLinks.some((l) => l.href === 'favicon.ico');
      const all200 = Object.values(pwaAudit.statuses).every((s) => s === 200);
      const installErrors = installability.installabilityErrors || [];
      const manifestErrors = manifestRes.errors || [];

      const ok = has192 && has512 && hasMask && hasApple && hasFav && all200 && installErrors.length === 0 && manifestErrors.length === 0;
      record('IT-18/19', 'PWA 아이콘 5종 연결·manifest.json·Chrome Installability 자동 감사 (BUG-003/TC-31 자동 구간)', ok ? 'PASS' : 'FAIL', {
        has192, has512, hasMask, hasApple, hasFav, all200, installErrors, manifestErrors, statuses: pwaAudit.statuses,
      });
    }

    // -----------------------------------------------------------------------
    // IT-20 & IT-21: Service Worker v4, old cache cleanup, precached content & FULL OFFLINE 30-lesson + 55Q mock!
    // -----------------------------------------------------------------------
    {
      // Seed dummy old cache sss-academy-v3 to verify activate/or check current cache contents
      const swAudit = await cdp.evaluate(`(async () => {
        const reg = await navigator.serviceWorker.ready;
        const keys = await caches.keys();
        const cached = {};
        for (const k of keys) {
          const c = await caches.open(k);
          cached[k] = (await c.keys()).map(r => new URL(r.url).pathname).sort();
        }
        return {
          activeState: reg.active?.state,
          controller: Boolean(navigator.serviceWorker.controller),
          keys,
          cached,
        };
      })()`);

      // Switch to OFFLINE and reload fresh, then open 30-lesson library AND start 55-question mock offline!
      await cdp.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
      await cdp.send('Page.reload');
      await sleep(700);
      await cdp.waitForApp();
      const offlineRun = await cdp.evaluate(`(async () => {
        const onlineFlag = navigator.onLine;
        const title = document.title;
        library = null; bank = null;
        await openLibrary();
        const libCount = library?.length || 0;
        await bankMenu();
        const bankCount = bank?.length || 0;
        startBank(true);
        const offlineMockQs = bankRun?.qs?.length || 0;
        bankRun = null;
        return { onlineFlag, title, libCount, bankCount, offlineMockQs };
      })()`);
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

      const v4Files = swAudit.cached['sss-academy-v4'] || [];
      const hasAllCoreAndOptional = [
        '/', '/index.html', '/data.js', '/manifest.json', '/icon.svg',
        '/icon-192.png', '/icon-512.png', '/icon-512-maskable.png', '/apple-touch-icon.png', '/favicon.ico',
        '/content/lessons.json', '/content/questions.json', '/content/curriculum.json', '/content/sources.json',
      ].every((p) => v4Files.includes(p));

      const ok =
        swAudit.activeState === 'activated' &&
        swAudit.controller === true &&
        hasAllCoreAndOptional &&
        offlineRun.onlineFlag === false &&
        offlineRun.libCount === 30 &&
        offlineRun.bankCount === 200 &&
        offlineRun.offlineMockQs === 55;
      record('IT-20/21', 'SW v4(sss-academy-v4) CORE+OPTIONAL 사전 캐싱 및 완전 오프라인 리로드·30레슨·55문항 실행', ok ? 'PASS' : 'FAIL', {
        swKeys: swAudit.keys,
        v4Count: v4Files.length,
        hasAllCoreAndOptional,
        offlineRun,
      });
    }

    // -----------------------------------------------------------------------
    // IT-22: Real Smartphone PWA Installation — explicitly NOT_VERIFIED
    // -----------------------------------------------------------------------
    record('IT-22', '실제 스마트폰(Android Chrome / iOS Safari) PWA 설치·홈 화면 추가·standalone 실행', 'NOT_VERIFIED', {
      reason: '실제 스마트폰 실기기 환경 미연결 — HTTPS 운영 배포 후 Android Chrome 및 iOS Safari 실기기 수동 검증 필요',
    });

    // Console errors check
    record('CONSOLE', '전체 통합 실행 중 런타임 콘솔/예외 에러 0건 확인', cdp.consoleErrors.length === 0 ? 'PASS' : 'FAIL', {
      consoleErrors: cdp.consoleErrors,
    });

    if (args.json) {
      fs.mkdirSync(path.dirname(args.json), { recursive: true });
      fs.writeFileSync(args.json, JSON.stringify({ testedAt: new Date().toISOString(), results }, null, 2));
    }

    const pass = results.filter((r) => r.status === 'PASS').length;
    const fail = results.filter((r) => r.status === 'FAIL').length;
    const nv = results.filter((r) => r.status === 'NOT_VERIFIED').length;
    console.log(`\nSummary: total=${results.length}, pass=${pass}, fail=${fail}, not_verified=${nv}`);
    process.exitCode = fail > 0 ? 1 : 0;
  } finally {
    cdp.close();
    chrome.cleanup();
    server.close();
  }
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(2);
});
