// TASK 05 Performance, Asset, SW Precache & Mobile 4x CPU Rendering Benchmark
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const REPO = process.cwd();
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TARGET = process.env.ACADEMY_BENCH_URL || 'https://academy.sssrobotics.com/';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// 1. Static SW Precache Before vs After comparison (without mutating sw.js)
const swSrc = fs.readFileSync(path.join(REPO, 'sw.js'), 'utf8');
const precachePaths = [...swSrc.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]);
let currentSwBytes = 0, legacyV1Bytes = 0;
for (const p of precachePaths) {
  const full = path.join(REPO, p);
  if (!fs.existsSync(full)) continue;
  const sz = fs.statSync(full).size;
  currentSwBytes += sz;
  if (p === 'content/lessons.json' || p === 'content/questions.json') legacyV1Bytes += sz;
}
const optimizedSwBytes = currentSwBytes - legacyV1Bytes;

// 2. index.html CSS duplication & asset metrics
const html = fs.readFileSync(path.join(REPO, 'index.html'), 'utf8');
const css = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] || '';
const selectors = [...css.matchAll(/(?:^|[}])([^{@}]+)\{/g)].map(m => m[1].trim()).filter(Boolean);
const counts = {};
for (const s of selectors) counts[s] = (counts[s] || 0) + 1;
const duplicateSelectorCount = Object.values(counts).filter(c => c > 1).length;

// 3. Real Chrome 159 Mobile (4x CPU throttle) & Desktop Navigation Timing + JS errors + network audit
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ag-perf-'));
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
const jsErrors = [];
const requests = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id); pending.delete(m.id);
    m.error ? rej(m.error) : res(m.result);
  } else if (m.method === 'Runtime.exceptionThrown') {
    jsErrors.push(m.params.exceptionDetails?.text || 'exception');
  } else if (m.method === 'Network.responseReceived') {
    requests.push({ url: m.params.response.url, status: m.params.response.status, type: m.params.type });
  }
};
const send = (method, params = {}) => new Promise((res, rej) => { const k = ++id; pending.set(k, { res, rej }); ws.send(JSON.stringify({ id: k, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.value;

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await send('Page.navigate', { url: TARGET });
  await sleep(2200);

  const mobile4x = await ev(`(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paints = Object.fromEntries(performance.getEntriesByType('paint').map(p => [p.name, Math.round(p.startTime)]));
    const res = performance.getEntriesByType('resource');
    return {
      dclMs: Math.round(nav.domContentLoadedEventEnd),
      loadMs: Math.round(nav.loadEventEnd),
      fcpMs: paints['first-contentful-paint'] || null,
      transferBytes: Math.round((nav.transferSize || 0) + res.reduce((s, r) => s + (r.transferSize || 0), 0)),
      resourceCount: res.length + 1,
    };
  })()`);

  // Measure interactive view switch latency under 4x CPU throttle (Home -> Road -> Lesson -> BankMenu)
  const navLatency = await ev(`(async () => {
    const t0 = performance.now();
    await detailedRoad();
    const roadMs = Math.round(performance.now() - t0);
    const t1 = performance.now();
    libraryLesson(0);
    const lessonMs = Math.round(performance.now() - t1);
    const t2 = performance.now();
    await bankMenu();
    const bankMs = Math.round(performance.now() - t2);
    return { roadMs, lessonMs, bankMs };
  })()`);

  const badRequests = requests.filter(r => r.status >= 400);
  console.log(JSON.stringify({
    target: TARGET,
    swPrecacheComparison: {
      currentItems: precachePaths.length,
      currentKB: Number((currentSwBytes / 1024).toFixed(1)),
      legacyV1KB: Number((legacyV1Bytes / 1024).toFixed(1)),
      proposedOptimizedKB: Number((optimizedSwBytes / 1024).toFixed(1)),
      savingsPercent: Number(((legacyV1Bytes / currentSwBytes) * 100).toFixed(1)),
    },
    codeMetrics: {
      indexHtmlKB: Number((html.length / 1024).toFixed(1)),
      inlineCssKB: Number((css.length / 1024).toFixed(1)),
      cssRuleBlocks: selectors.length,
      duplicateSelectors: duplicateSelectorCount,
    },
    mobile4xCpuThrottle: mobile4x,
    interactiveRenderMs4xCpu: navLatency,
    httpErrorRequests: badRequests,
    jsErrors,
  }, null, 2));
} finally {
  ws.close();
  proc.kill('SIGKILL');
  await sleep(300);
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
