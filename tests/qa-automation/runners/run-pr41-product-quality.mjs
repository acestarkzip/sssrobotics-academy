#!/usr/bin/env node
/**
 * Final Product Quality & Release Verification Runner for GPT PR #41 (850 Questions)
 * Executes ALL 11 repo Node CI scripts + ALL 85 existing automated tests (strict 300/850 counts!)
 * + 8 new PR #41 850Q/M1-M10/UX tests = 93 automated tests + Mobile/Desktop Lighthouse CI.
 */
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStaticServer } from './static-server.mjs';
import { runPerformanceSuite } from './run-performance-lhci.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QA_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(QA_DIR, '../..');
const RESULTS_DIR = path.join(QA_DIR, 'test-results');
const EVIDENCE_DIR = path.join(REPO_ROOT, 'qa/pr41-evidence');
const PW_BIN = path.join(QA_DIR, 'node_modules/.bin/playwright');

const HEAD_REF = process.argv.find(a => a.startsWith('--head='))?.slice(7) || 'origin/feature/content-850-app-integration-20261212';

fs.rmSync(EVIDENCE_DIR, { recursive: true, force: true });
fs.mkdirSync(path.join(EVIDENCE_DIR, 'screens'), { recursive: true });
fs.mkdirSync(RESULTS_DIR, { recursive: true });

function git(args, cwd = REPO_ROOT) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${r.stderr}`);
  return r.stdout.trim();
}

function flattenSuites(suites, wtPath, parent = [], out = []) {
  for (const s of suites || []) {
    const chain = s.title ? [...parent, s.title] : parent;
    for (const spec of s.specs || []) {
      for (const t of spec.tests || []) {
        const last = t.results?.[t.results.length - 1];
        const status = last?.status || 'unknown';
        const title = spec.title;
        const sevMatch = title.match(/\[(Critical|High|Medium|Low)\]/i);
        const idMatch = title.match(/\[([A-Z0-9]+-[A-Z0-9]+)\]/);
        const rawErr = last?.error?.message || last?.errors?.[0]?.message || '';
        const cleanErr = rawErr.replace(/\x1b\[[0-9;]*m/g, '').split(REPO_ROOT).join('<repo>').split(wtPath).join('<worktree>').trim();
        const screenshots = (last?.attachments || []).filter(a => a.contentType === 'image/png' && a.path);
        const copied = [];
        for (const sc of screenshots) {
          const abs = path.isAbsolute(sc.path) ? sc.path : path.resolve(QA_DIR, sc.path);
          if (!fs.existsSync(abs)) continue;
          const safe = `pr41-${(idMatch?.[1] || 'case').toLowerCase()}-${t.projectName}-${copied.length + 1}.png`.replace(/[^a-z0-9._-]/gi, '-');
          fs.copyFileSync(abs, path.join(EVIDENCE_DIR, safe));
          copied.push(`qa/pr41-evidence/${safe}`);
        }
        out.push({
          key: `${idMatch?.[1] || title}::${t.projectName}`,
          id: idMatch?.[1] || 'QA',
          severity: sevMatch?.[1] || 'Medium',
          suite: chain[chain.length - 1] || '',
          project: t.projectName,
          title,
          status,
          durationMs: last?.duration || 0,
          error: cleanErr,
          screenshots: copied
        });
      }
    }
    flattenSuites(s.suites, wtPath, chain, out);
  }
  return out;
}

async function runPW(args, outJsonName, baseUrl, wtPath) {
  const jsonFile = path.join(RESULTS_DIR, `pr41-${outJsonName}`);
  const env = {
    ...process.env,
    QA_BASE_URL: baseUrl,
    QA_TARGET_ROOT: wtPath,
    QA_EXPECTED_PRACTICE: '300',
    QA_EXPECTED_TOTAL: '850',
    PLAYWRIGHT_JSON_OUTPUT_NAME: jsonFile
  };
  await new Promise(resolve => {
    const child = spawn(PW_BIN, ['test', ...args, '--reporter=list,json'], { cwd: QA_DIR, env });
    child.stdout.on('data', d => process.stdout.write(d));
    child.stderr.on('data', d => process.stderr.write(d));
    child.on('close', () => resolve());
  });
  const parsed = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, 'utf8')) : { suites: [] };
  return flattenSuites(parsed.suites, wtPath);
}

const sha = git(['rev-parse', '--short', HEAD_REF]);
const fullSha = git(['rev-parse', HEAD_REF]);
const wtDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-pr41-'));
git(['worktree', 'add', '--detach', wtDir, fullSha]);
const server = createStaticServer(wtDir);
await new Promise(r => server.listen(0, '127.0.0.1', r));
const baseUrl = `http://127.0.0.1:${server.address().port}`;
const release = JSON.parse(fs.readFileSync(path.join(wtDir, 'release.json'), 'utf8'));

try {
  console.log(`\n========== PR #41 FINAL PRODUCT QUALITY VALIDATION (${HEAD_REF} @ ${sha}) ==========`);
  const nodeScripts = fs.readdirSync(path.join(wtDir, 'tools')).filter(f => f.startsWith('check-') && f.endsWith('.mjs')).sort();
  const ciResults = [];
  for (const s of nodeScripts) {
    const r = spawnSync(process.execPath, [path.join('tools', s)], { cwd: wtDir, encoding: 'utf8' });
    ciResults.push({ script: `tools/${s}`, status: r.status === 0 ? 'passed' : 'failed', output: (r.stdout + r.stderr).trim().split('\n').slice(-1)[0] });
  }

  const e2e = await runPW(['specs/01-e2e-user-journey.spec.mjs', '--project=desktop-chromium'], 'e2e.json', baseUrl, wtDir);
  const mobile = await runPW(['specs/02-mobile-compatibility.spec.mjs'], 'mobile.json', baseUrl, wtDir);
  const faults = await runPW(['specs/03-fault-resilience.spec.mjs', '--project=desktop-chromium'], 'faults.json', baseUrl, wtDir);
  const security = await runPW(['specs/04-security-privacy.spec.mjs', '--project=desktop-chromium'], 'security.json', baseUrl, wtDir);
  const endurance = await runPW(['specs/05-endurance-stability.spec.mjs', '--project=desktop-chromium'], 'endurance.json', baseUrl, wtDir);
  const update = await runPW(['specs/06-version-update.spec.mjs', '--project=desktop-chromium'], 'update.json', baseUrl, wtDir);
  const wcag = await runPW(['specs/07-accessibility-wcag22.spec.mjs', '--project=desktop-chromium'], 'wcag.json', baseUrl, wtDir);
  const features = await runPW(['specs/08-gpt-new-features.spec.mjs', '--project=desktop-chromium'], 'features.json', baseUrl, wtDir);
  const mobileUx = await runPW(['specs/09-mobile-ux-precision.spec.mjs', '--project=desktop-chromium'], 'mobileux.json', baseUrl, wtDir);
  const dataStab = await runPW(['specs/10-data-stability-rc.spec.mjs', '--project=desktop-chromium'], 'data.json', baseUrl, wtDir);
  const final6 = await runPW(['specs/11-final-release-checks.spec.mjs', '--project=desktop-chromium'], 'final6.json', baseUrl, wtDir);
  const v1New8 = await runPW(['specs/12-v1-release-features.spec.mjs', '--project=desktop-chromium'], 'v1new8.json', baseUrl, wtDir);
  const pr41New8 = await runPW(['specs/13-850q-product-quality.spec.mjs', '--project=desktop-chromium'], 'pr41new8.json', baseUrl, wtDir);

  process.env.QA_BASE_URL = `${baseUrl}/`;
  process.env.QA_TARGET_ROOT = wtDir;
  const perf = await runPerformanceSuite();
  delete process.env.QA_BASE_URL;
  delete process.env.QA_TARGET_ROOT;

  // Measure SW v31 precache payload size on PR #41
  const swText = fs.readFileSync(path.join(wtDir, 'sw.js'), 'utf8');
  const swPaths = [...swText.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]);
  const swTotalKB = +(swPaths.reduce((sum, p) => {
    const fp = path.join(wtDir, p);
    return sum + (fs.existsSync(fp) ? fs.statSync(fp).size : 0);
  }, 0) / 1024).toFixed(1);

  const lhCases = [
    { key: 'LHCI-MOBILE::lighthouse-mobile', id: 'LHCI-MOBILE', severity: 'High', suite: 'Lighthouse CI', project: 'lighthouse-mobile', title: `[LHCI-MOBILE][High] Mobile LHCI (Perf ${perf.lighthouseCI.mobile.scores.performance}, CLS ${perf.lighthouseCI.mobile.metrics.cls})`, status: perf.lighthouseCI.mobile.assertPassed ? 'passed' : 'failed', durationMs: 0, error: perf.lighthouseCI.mobile.assertPassed ? '' : perf.lighthouseCI.mobile.assertSummary.join(' | '), screenshots: [] },
    { key: 'LHCI-DESKTOP::lighthouse-desktop', id: 'LHCI-DESKTOP', severity: 'High', suite: 'Lighthouse CI', project: 'lighthouse-desktop', title: `[LHCI-DESKTOP][High] Desktop LHCI (Perf ${perf.lighthouseCI.desktop.scores.performance}, CLS ${perf.lighthouseCI.desktop.metrics.cls})`, status: perf.lighthouseCI.desktop.assertPassed ? 'passed' : 'failed', durationMs: 0, error: perf.lighthouseCI.desktop.assertPassed ? '' : perf.lighthouseCI.desktop.assertSummary.join(' | '), screenshots: [] },
    { key: 'PERF-NET::playwright-chromium', id: 'PERF-NET', severity: 'Medium', suite: 'Runtime Network', project: 'playwright-chromium', title: '[PERF-NET][Medium] 0 failed requests & Slow 3G/Offline OK (300 practice Qs)', status: perf.runtime.networkAudit.failedRequests.length === 0 && perf.runtime.offlineContent.lessons === 30 && perf.runtime.offlineContent.bank === 300 ? 'passed' : 'failed', durationMs: perf.runtime.slow3gReloadMs, error: perf.runtime.networkAudit.failedRequests.length ? JSON.stringify(perf.runtime.networkAudit.failedRequests) : '', screenshots: [] }
  ];

  const existing85 = [...e2e, ...mobile, ...faults, ...security, ...lhCases, ...endurance, ...update, ...wcag, ...features, ...mobileUx, ...dataStab, ...final6, ...v1New8];
  const all93 = [...existing85, ...pr41New8];
  const failedAll = all93.filter(x => x.status !== 'passed');

  fs.writeFileSync(
    path.join(EVIDENCE_DIR, 'pr41-failures.log'),
    failedAll.map((f, i) => `[${i + 1}] ${f.id} (${f.severity}) | ${f.project} | ${f.title}\nERROR: ${f.error}\nSCREENSHOTS: ${f.screenshots.join(', ') || 'none'}\n`).join('\n') || 'No failures.\n'
  );

  const screens = fs.readdirSync(path.join(EVIDENCE_DIR, 'screens')).sort();
  const summary = {
    generatedAt: new Date().toISOString(),
    head: { ref: HEAD_REF, sha, fullSha, release, swCache: swText.match(/CACHE='([^']+)'/)?.[1] || 'unknown', swPrecacheKB: swTotalKB },
    ci: { passed: ciResults.filter(x => x.status === 'passed').length, total: ciResults.length, results: ciResults },
    counts: {
      existing85Passed: existing85.filter(x => x.status === 'passed').length,
      existing85Total: existing85.length,
      pr41New8Passed: pr41New8.filter(x => x.status === 'passed').length,
      pr41New8Total: pr41New8.length,
      grandPassed: all93.length - failedAll.length,
      grandTotal: all93.length,
      failedTotal: failedAll.length,
      uniqueFailedIds: [...new Set(failedAll.map(x => x.id))]
    },
    perf,
    pr41NewResults: pr41New8.map(x => ({ id: x.id, severity: x.severity, title: x.title, status: x.status, durationMs: x.durationMs, error: x.error.split('\n')[0] })),
    failedCases: failedAll.map(x => ({ id: x.id, severity: x.severity, project: x.project, title: x.title, error: x.error.split('\n')[0], screenshots: x.screenshots })),
    screenshots: screens.map(f => `qa/pr41-evidence/screens/${f}`)
  };
  fs.writeFileSync(path.join(EVIDENCE_DIR, 'pr41-summary.json'), JSON.stringify(summary, null, 2));

  console.log(`\n=== PR #41 VALIDATION COMPLETE (${sha}) ===`);
  console.log(`Node CI: ${summary.ci.passed}/${summary.ci.total}`);
  console.log(`Existing 85: ${summary.counts.existing85Passed}/${summary.counts.existing85Total}`);
  console.log(`PR #41 New 8: ${summary.counts.pr41New8Passed}/${summary.counts.pr41New8Total}`);
  console.log(`GRAND TOTAL: ${summary.counts.grandPassed}/${summary.counts.grandTotal} (${((summary.counts.grandPassed / summary.counts.grandTotal) * 100).toFixed(1)}%)`);
  console.log(`SW ${summary.head.swCache} precache size: ${swTotalKB} KB`);
  console.log(`Unique failed IDs: ${summary.counts.uniqueFailedIds.join(', ') || 'NONE'}`);
} finally {
  server.close();
  try { git(['worktree', 'remove', '--force', wtDir]); } catch {}
  try { fs.rmSync(wtDir, { recursive: true, force: true }); } catch {}
}
