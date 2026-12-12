import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createStaticServer } from './static-server.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QA_DIR = path.resolve(__dirname, '..');
const RESULTS_DIR = path.join(QA_DIR, 'test-results');
fs.mkdirSync(RESULTS_DIR, { recursive: true });

const CHROME_PATH = process.env.CHROME_PATH || chromium.executablePath();
const LHCI_BIN = path.join(QA_DIR, 'node_modules/.bin/lhci');

async function runLHCI(url, preset) {
  const workDir = path.join(RESULTS_DIR, `lhci-${preset}`);
  fs.rmSync(workDir, { recursive: true, force: true });
  fs.mkdirSync(workDir, { recursive: true });

  const cfg = JSON.parse(fs.readFileSync(path.join(QA_DIR, 'lighthouserc.json'), 'utf8'));
  cfg.ci.collect.url = [url];
  if (preset === 'desktop') cfg.ci.collect.settings.preset = 'desktop';
  const cfgPath = path.join(workDir, 'lighthouserc.json');
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2));

  const env = { ...process.env, CHROME_PATH };
  await execFileAsync(LHCI_BIN, ['collect', `--config=${cfgPath}`], { cwd: workDir, env, maxBuffer: 20 * 1024 * 1024 });

  let assertPassed = true;
  let assertOutput = '';
  try {
    const { stdout, stderr } = await execFileAsync(LHCI_BIN, ['assert', `--config=${cfgPath}`], { cwd: workDir, env, maxBuffer: 20 * 1024 * 1024 });
    assertOutput = (stdout + '\n' + stderr).trim();
  } catch (err) {
    assertPassed = false;
    assertOutput = ((err.stdout || '') + '\n' + (err.stderr || '')).trim();
  }

  const lhDir = path.join(workDir, '.lighthouseci');
  const lhrFile = fs.readdirSync(lhDir).find(f => f.startsWith('lhr-') && f.endsWith('.json'));
  const lhr = JSON.parse(fs.readFileSync(path.join(lhDir, lhrFile), 'utf8'));

  return {
    preset,
    assertPassed,
    assertSummary: assertOutput.replace(/\x1b\[[0-9;]*m/g, '').split('\n').filter(l => /❌|⚠️|Assertion failed|expected/i.test(l)).map(l => l.trim()).slice(0, 8),
    scores: {
      performance: Math.round((lhr.categories.performance?.score || 0) * 100),
      accessibility: Math.round((lhr.categories.accessibility?.score || 0) * 100),
      bestPractices: Math.round((lhr.categories['best-practices']?.score || 0) * 100),
      seo: Math.round((lhr.categories.seo?.score || 0) * 100)
    },
    metrics: {
      fcp: lhr.audits['first-contentful-paint']?.displayValue,
      lcp: lhr.audits['largest-contentful-paint']?.displayValue,
      tbt: lhr.audits['total-blocking-time']?.displayValue,
      cls: lhr.audits['cumulative-layout-shift']?.displayValue,
      speedIndex: lhr.audits['speed-index']?.displayValue,
      totalBytes: lhr.audits['total-byte-weight']?.displayValue
    }
  };
}

async function runRuntimePerf(url) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  const requests = [];
  const failedRequests = [];
  page.on('response', res => {
    const u = res.url();
    requests.push({ url: u, status: res.status() });
    if (res.status() >= 400) failedRequests.push({ url: u, status: res.status() });
  });

  await page.goto(url, { waitUntil: 'networkidle' });
  const initialLoad = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const fcp = performance.getEntriesByName('first-contentful-paint')[0];
    return {
      dclMs: Math.round(nav?.domContentLoadedEventEnd || 0),
      loadMs: Math.round(nav?.loadEventEnd || 0),
      fcpMs: Math.round(fcp?.startTime || 0)
    };
  });

  // 화면 전환 속도 측정
  const transitions = {};
  const steps = [
    ['home_to_road', () => page.locator('nav button[data-tab="road"]').click(), '#app h1'],
    ['road_to_lesson', () => page.locator('#app .lesson-action').first().click(), '[data-highlight-field="ko"]'],
    ['lesson_to_bank', () => page.locator('nav button[data-tab="bankMenu"]').click(), '#app h1'],
    ['bank_to_wrong', () => page.locator('nav button[data-tab="wrong"]').click(), '#app h1'],
    ['wrong_to_report', () => page.locator('nav button[data-tab="report"]').click(), '#app h1'],
    ['report_to_settings', () => page.locator('button.settings-trigger').click(), '#app h1']
  ];
  for (const [name, action, selector] of steps) {
    const t0 = Date.now();
    await action();
    await page.locator(selector).first().waitFor({ state: 'visible' });
    transitions[name] = Date.now() - t0;
  }

  // 불필요/중복 요청 분석
  const urlCounts = new Map();
  for (const r of requests) urlCounts.set(r.url, (urlCounts.get(r.url) || 0) + 1);
  const duplicateRequests = [...urlCounts.entries()].filter(([, c]) => c > 2).map(([u, count]) => ({ url: u.replace(url, '/'), count }));

  // 느린 네트워크 (Slow 3G) 로드 측정
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 400,
    downloadThroughput: 50 * 1024,
    uploadThroughput: 20 * 1024
  });
  const tSlow0 = Date.now();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('#app').waitFor({ state: 'visible' });
  const slow3gReloadMs = Date.now() - tSlow0;

  // 오프라인 동작 검증
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await page.evaluate(async () => { if ('serviceWorker' in navigator) await navigator.serviceWorker.ready; });
  await context.setOffline(true);
  const tOff0 = Date.now();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('#app').waitFor({ state: 'visible' });
  const offlineReloadMs = Date.now() - tOff0;
  const offlineContent = await page.evaluate(async () => {
    await loadLibrary();
    await loadBank();
    return { lessons: library.length, bank: bank.length };
  });
  await context.setOffline(false);

  await browser.close();
  return {
    initialLoad,
    transitionsMs: transitions,
    networkAudit: {
      totalRequests: requests.length,
      failedRequests,
      duplicateRequests
    },
    slow3gReloadMs,
    offlineReloadMs,
    offlineContent
  };
}

export async function runPerformanceSuite() {
  const externalUrl = process.env.QA_BASE_URL;
  let server = null;
  let targetUrl = externalUrl;
  if (!targetUrl) {
    const targetRoot = process.env.QA_TARGET_ROOT ? path.resolve(process.env.QA_TARGET_ROOT) : undefined;
    server = createStaticServer(targetRoot);
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    targetUrl = `http://127.0.0.1:${server.address().port}/`;
  }

  try {
    const mobile = await runLHCI(targetUrl, 'mobile');
    const desktop = await runLHCI(targetUrl, 'desktop');
    const runtime = await runRuntimePerf(targetUrl);
    const result = { targetUrl, measuredAt: new Date().toISOString(), lighthouseCI: { mobile, desktop }, runtime };
    fs.writeFileSync(path.join(RESULTS_DIR, 'performance-results.json'), JSON.stringify(result, null, 2));
    console.log(JSON.stringify(result, null, 2));
    return result;
  } finally {
    server?.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await runPerformanceSuite();
}
