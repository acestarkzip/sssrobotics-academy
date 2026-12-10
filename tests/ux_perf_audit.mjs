#!/usr/bin/env node
/**
 * SSS Robotics Academy — Pre-Launch UX, Accessibility & Performance CDP Audit
 * Target: origin/release/beta-integration (c5f9ca4)
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const args = { dir: process.cwd(), screenshots: null, json: null };
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === '--dir' && process.argv[i + 1]) args.dir = path.resolve(process.argv[++i]);
  else if (process.argv[i] === '--screenshots' && process.argv[i + 1]) args.screenshots = path.resolve(process.argv[++i]);
  else if (process.argv[i] === '--json' && process.argv[i + 1]) args.json = path.resolve(process.argv[++i]);
}

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// 1. Asset payload size & gzip efficiency audit
function auditAssetSizes(rootDir) {
  const files = [
    'index.html', 'data.js', 'manifest.json', 'sw.js', 'icon.svg',
    'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png', 'favicon.ico',
    'content/lessons.json', 'content/questions.json', 'content/curriculum.json', 'content/sources.json',
  ];
  const rows = [];
  let totalRaw = 0, totalGzip = 0;
  for (const rel of files) {
    const p = path.join(rootDir, rel);
    if (!fs.existsSync(p)) continue;
    const buf = fs.readFileSync(p);
    const gz = zlib.gzipSync(buf, { level: 9 }).length;
    totalRaw += buf.length;
    totalGzip += gz;
    rows.push({ file: rel, rawBytes: buf.length, gzipBytes: gz });
  }
  return { files: rows, totalRawBytes: totalRaw, totalGzipBytes: totalGzip };
}

// 2. WCAG 2.1 relative luminance & contrast ratio calculator
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function relLum([r, g, b]) {
  const f = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrastRatio(fg, bg) {
  const l1 = relLum(hexToRgb(fg));
  const l2 = relLum(hexToRgb(bg));
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

function auditContrast() {
  const pairs = [
    { name: '본문 텍스트 on 기본 배경', fg: '#eef4ef', bg: '#101512', size: 'normal' },
    { name: '본문 텍스트 on 카드 배경', fg: '#eef4ef', bg: '#1b251e', size: 'normal' },
    { name: '보조 small 텍스트 on 카드 배경', fg: '#9aa99f', bg: '#1b251e', size: 'normal' },
    { name: '보조 small 텍스트 on 기본 배경', fg: '#9aa99f', bg: '#101512', size: 'normal' },
    { name: 'muted 텍스트 on 카드 배경', fg: '#a7b6ac', bg: '#1b251e', size: 'normal' },
    { name: '한영 병행 .translation on 옵션 버튼', fg: '#b5c8bb', bg: '#202c24', size: 'normal' },
    { name: '한영 병행 .translation on 선택된 옵션(.selected)', fg: '#b5c8bb', bg: '#314c39', size: 'normal' },
    { name: '브랜드/링크/정답(.good) on 카드 배경', fg: '#86e0a2', bg: '#1b251e', size: 'normal' },
    { name: 'Primary 버튼 텍스트 on Primary 버튼', fg: '#102017', bg: '#86e0a2', size: 'normal' },
    { name: '오답/오류(.bad/#err) on 카드 배경', fg: '#ffb394', bg: '#1b251e', size: 'normal' },
    { name: '일반 버튼 텍스트 on 버튼 배경', fg: '#eef4ef', bg: '#202c24', size: 'normal' },
    { name: '하단 nav 버튼 텍스트 on nav 버튼', fg: '#eef4ef', bg: '#202c24', size: 'normal' },
    { name: 'Hero D-Day 숫자(.big) on Hero 시작색', fg: '#86e0a2', bg: '#233b2a', size: 'large' },
    { name: 'Hero small 텍스트 on Hero 시작색', fg: '#9aa99f', bg: '#233b2a', size: 'normal' },
  ];
  return pairs.map((p) => {
    const ratio = contrastRatio(p.fg, p.bg);
    const aa = p.size === 'large' ? ratio >= 3.0 : ratio >= 4.5;
    const aaa = p.size === 'large' ? ratio >= 4.5 : ratio >= 7.0;
    return { ...p, ratio, aa, aaa };
  });
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.resolve(rootDir, rel);
      if (!fullPath.startsWith(rootDir)) { res.writeHead(403); res.end(); return; }
      fs.readFile(fullPath, (err, data) => {
        if (err) { res.writeHead(404); res.end('Not Found'); return; }
        const ext = path.extname(fullPath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

class CDP {
  constructor(wsUrl) { this.wsUrl = wsUrl; this.id = 1; this.pending = new Map(); this.consoleErrors = []; }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((res, rej) => { this.ws.addEventListener('open', res, { once: true }); this.ws.addEventListener('error', rej, { once: true }); });
    this.ws.addEventListener('message', (e) => {
      const m = JSON.parse(e.data.toString());
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id);
        this.pending.delete(m.id);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      } else if (m.method === 'Runtime.exceptionThrown') {
        this.consoleErrors.push(m.params.exceptionDetails?.text || 'Exception');
      } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        this.consoleErrors.push(m.params.args?.map((a) => a.value || a.description).join(' '));
      }
    });
  }
  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + JSON.stringify(r.exceptionDetails.exception || {}));
    return r.result?.value;
  }
  async shot(filePath) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
  }
  close() { if (this.ws) this.ws.close(); }
}

async function launchChrome(url) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-ux-'));
  const proc = spawn(chromePath, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`, '--no-first-run', '--no-default-browser-check', url,
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  let err = '';
  const port = await new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error(err)), 15000);
    proc.stderr.on('data', (c) => {
      err += c.toString();
      const m = err.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
      if (m) { clearTimeout(t); res(Number(m[1])); }
    });
  });
  let target = null;
  for (let i = 0; i < 30; i++) {
    const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
    target = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (target) break;
    await sleep(100);
  }
  return {
    wsUrl: target.webSocketDebuggerUrl,
    cleanup() { try { proc.kill('SIGKILL'); } catch {} try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {} },
  };
}

async function main() {
  const assets = auditAssetSizes(args.dir);
  const contrast = auditContrast();
  const { server, baseUrl } = await startStaticServer(args.dir);
  const chrome = await launchChrome(`${baseUrl}/`);
  const cdp = new CDP(chrome.wsUrl);
  const report = { assets, contrast, viewports: [], bug023_024: {}, keyboardA11y: {}, performance: {}, consoleErrors: [] };

  try {
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await sleep(600);

    // Cold load performance metrics
    const coldPerf = await cdp.eval(`(async () => {
      const nav = performance.getEntriesByType('navigation')[0];
      const paints = Object.fromEntries(performance.getEntriesByType('paint').map(p => [p.name, Number(p.startTime.toFixed(2))]));
      const t0 = performance.now();
      library = null; await loadLibrary();
      const libMs = Number((performance.now() - t0).toFixed(2));
      const t1 = performance.now();
      bank = null; await loadBank();
      const bankMs = Number((performance.now() - t1).toFixed(2));
      // Measure 55Q finishBank render performance & DOM node count
      startBank(true);
      const t2 = performance.now();
      finishBank();
      const render55Ms = Number((performance.now() - t2).toFixed(2));
      const domNodes55 = document.querySelectorAll('*').length;
      localStorage.clear(); state = cleanState({}); state.target = dateAfter(14); save();
      await academyHome();
      return {
        ttfbMs: Number((nav.responseStart - nav.requestStart).toFixed(2)),
        domInteractiveMs: Number(nav.domInteractive.toFixed(2)),
        domContentLoadedMs: Number(nav.domContentLoadedEventEnd.toFixed(2)),
        loadMs: Number(nav.loadEventEnd.toFixed(2)),
        paints,
        libLoadMs: libMs,
        bankLoadMs: bankMs,
        render55ResultMs: render55Ms,
        domNodes55Result: domNodes55,
      };
    })()`);

    // Identify longest question stem/options and richest lesson
    const extremes = await cdp.eval(`(() => {
      let longestQ = bank[0], longestScore = 0;
      for (const q of bank) {
        const s = (q.stem?.length || 0) + (q.stemKo?.length || 0) + q.options.reduce((a, o) => a + (o.text?.length || 0) + (o.textKo?.length || 0), 0);
        if (s > longestScore) { longestScore = s; longestQ = q; }
      }
      let richestLIdx = 0, richestLen = 0;
      for (let i = 0; i < library.length; i++) {
        const l = library[i];
        const s = (l.explanationKo?.length || 0) + (l.codeExamples || []).reduce((a, c) => a + (c.code?.length || 0), 0);
        if (s > richestLen) { richestLen = s; richestLIdx = i; }
      }
      return {
        longestQId: longestQ.id,
        longestQStemLen: longestQ.stem.length,
        longestQStemKoLen: longestQ.stemKo.length,
        richestLessonIdx: richestLIdx,
        richestLessonId: library[richestLIdx].id,
        richestLessonTitle: library[richestLIdx].title,
      };
    })()`);
    report.extremes = extremes;

    // -----------------------------------------------------------------------
    // BUG-023 & BUG-024 Verification
    // -----------------------------------------------------------------------
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 667, deviceScaleFactor: 2, mobile: true });
    const b2324 = await cdp.eval(`(() => {
      // BUG-023: Q-D1-051 has 4 identical EN/KO options: doc, defaultPrim, startTimeCode, kind
      const q51 = bank.find(q => q.id === 'Q-D1-051');
      bankRun = { qs: [q51], orders: [q51.options.slice()], answers: {}, pos: 0, timed: false, end: 0 };
      setQuestionLanguage('both');
      const optSpans = [...document.querySelectorAll('#app .option .translation')].length;
      const optTexts = [...document.querySelectorAll('#app .option')].map(b => b.textContent.trim());
      const stemSpan = document.querySelector('#app h2 .translation')?.textContent?.trim();
      return { qId: q51.id, optSpansOnIdenticalKeywords: optSpans, optTexts, hasStemTranslation: Boolean(stemSpan) };
    })()`);
    if (args.screenshots) await cdp.shot(path.join(args.screenshots, 'ux-375px-bug023-keyword-dedup.png'));

    const b24 = await cdp.eval(`(() => {
      const q1 = bank.find(q => q.id === 'Q-D1-001');
      // Test ko mode finishBank
      bankRun = { qs: [q1], orders: [q1.options.slice()], answers: { 0: q1.options[0].id }, pos: 0, timed: true, end: Date.now() + 3600000 };
      state.questionLanguage = 'ko';
      finishBank();
      const psKo = [...document.querySelectorAll('#app section.card p')].map(p => p.textContent.trim());
      const myAnsKo = psKo.find(t => t.startsWith('내 답:'));
      const rightAnsKo = psKo.find(t => t.startsWith('정답:'));
      return { myAnsKo, rightAnsKo };
    })()`);
    if (args.screenshots) await cdp.shot(path.join(args.screenshots, 'ux-375px-bug024-result-ko.png'));

    const b24Both = await cdp.eval(`(() => {
      const q1 = bank.find(q => q.id === 'Q-D1-001');
      bankRun = { qs: [q1], orders: [q1.options.slice()], answers: { 0: q1.answer }, pos: 0, timed: true, end: Date.now() + 3600000 };
      state.questionLanguage = 'both';
      finishBank();
      const resultCard = document.querySelectorAll('#app section.card')[1];
      const hasMyAnsTranslationSpan = Boolean(resultCard?.querySelectorAll('p')[0]?.querySelector('.translation'));
      const hasRightAnsTranslationSpan = Boolean(resultCard?.querySelectorAll('p')[1]?.querySelector('.translation'));
      return { hasMyAnsTranslationSpan, hasRightAnsTranslationSpan };
    })()`);
    report.bug023_024 = { bug023: b2324, bug024Ko: b24, bug024Both: b24Both };

    // -----------------------------------------------------------------------
    // Responsive Viewports: 320, 375, 390, 430, 768, 1280
    // -----------------------------------------------------------------------
    const vpList = [
      { name: 'mobile-320', width: 320, height: 568, mobile: true },
      { name: 'mobile-375', width: 375, height: 667, mobile: true },
      { name: 'mobile-390', width: 390, height: 844, mobile: true },
      { name: 'mobile-430', width: 430, height: 932, mobile: true },
      { name: 'tablet-768', width: 768, height: 1024, mobile: true },
      { name: 'desktop-1280', width: 1280, height: 800, mobile: false },
    ];

    for (const vp of vpList) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width, height: vp.height, deviceScaleFactor: vp.mobile ? 2 : 1, mobile: vp.mobile,
      });

      // Reset to fresh onboarding state
      await cdp.eval(`(async () => { localStorage.clear(); state = cleanState({}); state.target = dateAfter(14); save(); await academyHome(); })()`);
      await sleep(150);

      const measureScreen = async (screenName) => {
        return await cdp.eval(`(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const scrollWidth = document.documentElement.scrollWidth;
          const innerWidth = window.innerWidth;
          const navBtns = [...document.querySelectorAll('nav button')].map(b => {
            const r = b.getBoundingClientRect();
            return { text: b.textContent.trim(), w: Math.round(r.width), h: Math.round(r.height), y: Math.round(r.y) };
          });
          const navSingleRow = new Set(navBtns.map(b => b.y)).size === 1;
          const appBtns = [...document.querySelectorAll('#app button')].map(b => {
            const r = b.getBoundingClientRect();
            return { text: b.textContent.trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) };
          });
          const smallTouchTargets = [...navBtns, ...appBtns].filter(b => b.w < 44 || b.h < 44);
          return { screen: ${JSON.stringify(screenName)}, overflow, scrollWidth, innerWidth, navSingleRow, navBtns, smallTouchCount: smallTouchTargets.length, smallTouchSample: smallTouchTargets.slice(0, 8) };
        })()`);
      };

      const homeM = await measureScreen('home_onboarding');
      if (args.screenshots && vp.width === 320) await cdp.shot(path.join(args.screenshots, 'ux-320px-home-onboarding.png'));
      if (args.screenshots && vp.width === 768) await cdp.shot(path.join(args.screenshots, 'ux-768px-tablet-home.png'));
      if (args.screenshots && vp.width === 1280) await cdp.shot(path.join(args.screenshots, 'ux-1280px-desktop-home.png'));

      // Longest question in bilingual mode
      await cdp.eval(`(() => {
        const q = bank.find(x => x.id === ${JSON.stringify(extremes.longestQId)});
        bankRun = { qs: [q], orders: [q.options.slice()], answers: {}, pos: 0, timed: false, end: 0 };
        setQuestionLanguage('both');
      })()`);
      const longestM = await measureScreen('longest_bilingual_question');
      if (args.screenshots && vp.width === 375) await cdp.shot(path.join(args.screenshots, 'ux-375px-longest-bilingual.png'));
      await cdp.eval(`bankRun = null;`);

      // Richest detailed lesson (with code block opened)
      await cdp.eval(`(() => { libraryLesson(${extremes.richestLessonIdx}); const d = document.querySelector('#app details'); if (d) d.open = true; })()`);
      const lessonM = await measureScreen('richest_lesson');
      if (args.screenshots && vp.width === 390) await cdp.shot(path.join(args.screenshots, 'ux-390px-lesson-detail.png'));

      // 55Q mock screen (with jump panel open to inspect button touch targets)
      await cdp.eval(`(() => { startBank(true); const d = document.querySelector('#app details'); if (d) d.open = true; })()`);
      const mockM = await measureScreen('mock_55q_jump_open');
      await cdp.eval(`clearInterval(bankTimer); bankRun = null;`);

      report.viewports.push({ viewport: vp, screens: [homeM, longestM, lessonM, mockM] });
    }
    await cdp.send('Emulation.clearDeviceMetricsOverride');

    // -----------------------------------------------------------------------
    // Keyboard & Semantic Accessibility Audit
    // -----------------------------------------------------------------------
    await cdp.eval(`(async () => { await academyHome(); })()`);
    const a11y = await cdp.eval(`(() => {
      const htmlLang = document.documentElement.getAttribute('lang');
      const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      const hasMain = Boolean(document.querySelector('main'));
      const hasNav = Boolean(document.querySelector('nav'));
      const hasHeader = Boolean(document.querySelector('header'));
      const hasSkipLink = Boolean(document.querySelector('a[href^="#"]'));
      const navAriaLabel = document.querySelector('nav')?.getAttribute('aria-label') || '';
      const navHasAriaLabel = Boolean(navAriaLabel);
      const navHasAriaCurrent = [...document.querySelectorAll('nav button')].some(b => b.getAttribute('aria-current') === 'page');
      const keepAllH2 = getComputedStyle(document.querySelector('h2') || document.body).wordBreak;
      // Test activeTab switching across all 5 bottom nav tabs
      const tabSwitches = {};
      for (const [fnName, tabKey] of [['home','home'], ['road','road'], ['bankMenu','bankMenu'], ['wrong','wrong'], ['report','report']]) {
        window[fnName]();
        const cur = [...document.querySelectorAll('nav button[aria-current="page"]')].map(b => b.dataset.tab);
        tabSwitches[tabKey] = cur;
      }
      home();
      const h1Count = document.querySelectorAll('h1').length;
      const focusVisibleRule = [...document.styleSheets].some(ss => {
        try { return [...ss.cssRules].some(r => r.cssText.includes('focus-visible')); } catch { return false; }
      });
      const focusableCount = document.querySelectorAll('button, a[href], input, summary, [tabindex]').length;
      // Check form labels in settings
      settings();
      const inputsWithoutLabel = [...document.querySelectorAll('input')].filter(inp => !inp.id || !document.querySelector('label[for="' + inp.id + '"]')).length;
      const errHasAlertRole = document.getElementById('err')?.getAttribute('role') === 'alert';
      // Check heading hierarchy on lesson
      libraryLesson(0);
      const headingLevels = [...document.querySelectorAll('h1,h2,h3,h4')].map(h => h.tagName);
      // Check SPA focus management after navigation
      const activeTagAfterNav = document.activeElement?.tagName;
      return {
        htmlLang, metaDesc, hasMain, hasNav, hasHeader, hasSkipLink, navAriaLabel, navHasAriaLabel, navHasAriaCurrent,
        keepAllH2, tabSwitches,
        h1Count, focusVisibleRule, focusableCount, inputsWithoutLabel, errHasAlertRole,
        headingLevels, activeTagAfterNav,
      };
    })()`);
    // Simulate real keyboard Tab navigation on Home
    await cdp.eval(`(async () => { await academyHome(); })()`);
    const tabbedElements = [];
    for (let i = 0; i < 6; i++) {
      await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      const active = await cdp.eval(`({ tag: document.activeElement?.tagName, text: document.activeElement?.textContent?.trim().slice(0, 30) })`);
      tabbedElements.push(active);
    }
    report.keyboardA11y = { ...a11y, tabbedElements };

    // -----------------------------------------------------------------------
    // SW v4 Warm Cache & Offline Recovery Timing
    // -----------------------------------------------------------------------
    await cdp.send('Page.reload');
    await sleep(500);
    const warmPerf = await cdp.eval(`(async () => {
      const reg = await navigator.serviceWorker.ready;
      const keys = await caches.keys();
      const cache = await caches.open('sss-academy-v4');
      const cachedCount = (await cache.keys()).length;
      const t0 = performance.now();
      library = null; await loadLibrary();
      const warmLibMs = Number((performance.now() - t0).toFixed(2));
      const t1 = performance.now();
      bank = null; await loadBank();
      const warmBankMs = Number((performance.now() - t1).toFixed(2));
      return { swActive: reg.active?.state, controlled: Boolean(navigator.serviceWorker.controller), keys, cachedCount, warmLibMs, warmBankMs };
    })()`);

    await cdp.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    const tOff0 = Date.now();
    await cdp.send('Page.reload');
    await sleep(600);
    const offlinePerf = await cdp.eval(`(async () => {
      const t0 = performance.now();
      library = null; await loadLibrary();
      const offLibMs = Number((performance.now() - t0).toFixed(2));
      const t1 = performance.now();
      bank = null; await loadBank();
      const offBankMs = Number((performance.now() - t1).toFixed(2));
      startBank(true);
      const offMockLen = bankRun?.qs?.length || 0;
      clearInterval(bankTimer); bankRun = null;
      return { onlineFlag: navigator.onLine, title: document.title, h1: document.querySelector('h1')?.textContent?.trim(), offLibMs, offBankMs, offMockLen };
    })()`);
    const offReloadWallMs = Date.now() - tOff0;
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

    report.performance = { cold: coldPerf, warm: warmPerf, offline: { ...offlinePerf, reloadWallMs: offReloadWallMs } };
    report.consoleErrors = cdp.consoleErrors;

    if (args.json) {
      fs.mkdirSync(path.dirname(args.json), { recursive: true });
      fs.writeFileSync(args.json, JSON.stringify(report, null, 2));
    }
    console.log(JSON.stringify(report, null, 2));
  } finally {
    cdp.close();
    chrome.cleanup();
    server.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
