#!/usr/bin/env node
/**
 * Release Candidate Validation Runner (4차 업무)
 * Compares previous PR #39 baseline (c454556) vs latest PR #39 HEAD (e1d8692)
 * across:
 *   - 43 core tests + 12 extended tests (55 existing)
 *   - 15 new RC tests (TASK 02 GPT new features, TASK 03 Mobile UX + screenshots, TASK 04 Data stability)
 *   - All repo Node CI checks + Lighthouse CI Mobile & Desktop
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
const EVIDENCE_DIR = path.join(REPO_ROOT, 'qa/rc-evidence');
const PW_BIN = path.join(QA_DIR, 'node_modules/.bin/playwright');

const argVal = (flag, fallback) => {
  const found = process.argv.find(a => a.startsWith(`${flag}=`));
  return found ? found.slice(flag.length + 1) : fallback;
};
const BASE_REF = argVal('--base', 'c454556');
const HEAD_REF = argVal('--head', 'origin/feature/gpt-product-stability-20261212');

fs.rmSync(EVIDENCE_DIR, { recursive: true, force: true });
fs.mkdirSync(path.join(EVIDENCE_DIR, 'screens'), { recursive: true });
fs.mkdirSync(RESULTS_DIR, { recursive: true });

function git(args, cwd = REPO_ROOT) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${r.stderr}`);
  return r.stdout.trim();
}

function flattenSuites(suites, label, wtPath, parent = [], out = []) {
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
          const safe = `${label}-${(idMatch?.[1] || 'case').toLowerCase()}-${t.projectName}-${copied.length + 1}.png`.replace(/[^a-z0-9._-]/gi, '-');
          fs.copyFileSync(abs, path.join(EVIDENCE_DIR, safe));
          copied.push(`qa/rc-evidence/${safe}`);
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
    flattenSuites(s.suites, label, wtPath, chain, out);
  }
  return out;
}

async function runPW(args, outJsonName, baseUrl, label, wtPath) {
  const jsonFile = path.join(RESULTS_DIR, `${label}-${outJsonName}`);
  const env = { ...process.env, QA_BASE_URL: baseUrl, QA_TARGET_ROOT: wtPath, PLAYWRIGHT_JSON_OUTPUT_NAME: jsonFile };
  await new Promise(resolve => {
    const child = spawn(PW_BIN, ['test', ...args, '--reporter=list,json'], { cwd: QA_DIR, env });
    child.stdout.on('data', d => process.stdout.write(d));
    child.stderr.on('data', d => process.stderr.write(d));
    child.on('close', () => resolve());
  });
  const parsed = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, 'utf8')) : { suites: [] };
  return flattenSuites(parsed.suites, label, wtPath);
}

async function runOnHead(ref) {
  const sha = git(['rev-parse', '--short', ref]);
  const fullSha = git(['rev-parse', ref]);
  const wtDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sss-rc-head-'));
  git(['worktree', 'add', '--detach', wtDir, fullSha]);
  const server = createStaticServer(wtDir);
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const release = JSON.parse(fs.readFileSync(path.join(wtDir, 'release.json'), 'utf8'));

  try {
    console.log(`\n========== VALIDATING RC HEAD (${ref} @ ${sha}) ==========`);
    // Run ALL repo Node CI scripts present in PR #39
    const toolDir = path.join(wtDir, 'tools');
    const nodeScripts = fs.readdirSync(toolDir).filter(f => f.startsWith('check-') && f.endsWith('.mjs')).sort();
    const ciResults = [];
    for (const s of nodeScripts) {
      const r = spawnSync(process.execPath, [path.join('tools', s)], { cwd: wtDir, encoding: 'utf8' });
      ciResults.push({ script: `tools/${s}`, status: r.status === 0 ? 'passed' : 'failed', output: (r.stdout + r.stderr).trim().split('\n').slice(-1)[0] });
    }

    // Core 43 (Playwright 40 + LHCI/Net 3)
    const e2e = await runPW(['specs/01-e2e-user-journey.spec.mjs', '--project=desktop-chromium'], 'e2e.json', baseUrl, 'rc', wtDir);
    const mobile = await runPW(['specs/02-mobile-compatibility.spec.mjs'], 'mobile.json', baseUrl, 'rc', wtDir);
    const faults = await runPW(['specs/03-fault-resilience.spec.mjs', '--project=desktop-chromium'], 'faults.json', baseUrl, 'rc', wtDir);
    const security = await runPW(['specs/04-security-privacy.spec.mjs', '--project=desktop-chromium'], 'security.json', baseUrl, 'rc', wtDir);

    // Extended 12 (Endurance 4 + Update 4 + WCAG 4)
    const endurance = await runPW(['specs/05-endurance-stability.spec.mjs', '--project=desktop-chromium'], 'endurance.json', baseUrl, 'rc', wtDir);
    const update = await runPW(['specs/06-version-update.spec.mjs', '--project=desktop-chromium'], 'update.json', baseUrl, 'rc', wtDir);
    const wcag = await runPW(['specs/07-accessibility-wcag22.spec.mjs', '--project=desktop-chromium'], 'wcag.json', baseUrl, 'rc', wtDir);

    // New RC 15 (TASK 02 GPT Features 7 + TASK 03 Mobile UX 3 + TASK 04 Data Stability 5)
    const newFeatures = await runPW(['specs/08-gpt-new-features.spec.mjs', '--project=desktop-chromium'], 'features.json', baseUrl, 'rc', wtDir);
    const mobileUx = await runPW(['specs/09-mobile-ux-precision.spec.mjs', '--project=desktop-chromium'], 'mobileux.json', baseUrl, 'rc', wtDir);
    const dataStability = await runPW(['specs/10-data-stability-rc.spec.mjs', '--project=desktop-chromium'], 'data.json', baseUrl, 'rc', wtDir);

    // Lighthouse CI + Runtime Perf
    process.env.QA_BASE_URL = `${baseUrl}/`;
    process.env.QA_TARGET_ROOT = wtDir;
    const perf = await runPerformanceSuite();
    delete process.env.QA_BASE_URL;
    delete process.env.QA_TARGET_ROOT;

    const lhCases = [
      {
        key: 'LHCI-MOBILE::lighthouse-mobile', id: 'LHCI-MOBILE', severity: 'High', suite: 'TASK 03 — Lighthouse CI', project: 'lighthouse-mobile',
        title: `[LHCI-MOBILE][High] Mobile LHCI (Perf ${perf.lighthouseCI.mobile.scores.performance}, CLS ${perf.lighthouseCI.mobile.metrics.cls})`,
        status: perf.lighthouseCI.mobile.assertPassed ? 'passed' : 'failed', durationMs: 0,
        error: perf.lighthouseCI.mobile.assertPassed ? '' : perf.lighthouseCI.mobile.assertSummary.join(' | '), screenshots: []
      },
      {
        key: 'LHCI-DESKTOP::lighthouse-desktop', id: 'LHCI-DESKTOP', severity: 'High', suite: 'TASK 03 — Lighthouse CI', project: 'lighthouse-desktop',
        title: `[LHCI-DESKTOP][High] Desktop LHCI (Perf ${perf.lighthouseCI.desktop.scores.performance}, CLS ${perf.lighthouseCI.desktop.metrics.cls})`,
        status: perf.lighthouseCI.desktop.assertPassed ? 'passed' : 'failed', durationMs: 0,
        error: perf.lighthouseCI.desktop.assertPassed ? '' : perf.lighthouseCI.desktop.assertSummary.join(' | '), screenshots: []
      },
      {
        key: 'PERF-NET::playwright-chromium', id: 'PERF-NET', severity: 'Medium', suite: 'TASK 03 — Runtime Network', project: 'playwright-chromium',
        title: `[PERF-NET][Medium] 0 failed requests & Slow 3G/Offline OK`,
        status: perf.runtime.networkAudit.failedRequests.length === 0 && perf.runtime.offlineContent.lessons === 30 && perf.runtime.offlineContent.bank === 200 ? 'passed' : 'failed',
        durationMs: perf.runtime.slow3gReloadMs,
        error: perf.runtime.networkAudit.failedRequests.length ? JSON.stringify(perf.runtime.networkAudit.failedRequests) : '', screenshots: []
      }
    ];

    return {
      ref, sha, fullSha, release, ciResults, perf,
      core43: [...e2e, ...mobile, ...faults, ...security, ...lhCases],
      extended12: [...endurance, ...update, ...wcag],
      rcNew15: [...newFeatures, ...mobileUx, ...dataStability]
    };
  } finally {
    server.close();
    try { git(['worktree', 'remove', '--force', wtDir]); } catch {}
    try { fs.rmSync(wtDir, { recursive: true, force: true }); } catch {}
  }
}

// Load saved c454556 baseline from qa/continuous-evidence/comparison-summary.json
const prevSummaryPath = path.join(REPO_ROOT, 'qa/continuous-evidence/comparison-summary.json');
const prevBaseline = fs.existsSync(prevSummaryPath) ? JSON.parse(fs.readFileSync(prevSummaryPath, 'utf8')).head : null;

const rc = await runOnHead(HEAD_REF);
const all70 = [...rc.core43, ...rc.extended12, ...rc.rcNew15];
const passed70 = all70.filter(x => x.status === 'passed');
const failed70 = all70.filter(x => x.status !== 'passed');
const corePass = rc.core43.filter(x => x.status === 'passed').length;
const extPass = rc.extended12.filter(x => x.status === 'passed').length;
const newPass = rc.rcNew15.filter(x => x.status === 'passed').length;
const ciPass = rc.ciResults.filter(x => x.status === 'passed').length;

fs.writeFileSync(
  path.join(EVIDENCE_DIR, 'rc-failures.log'),
  failed70.map((f, i) => `[${i + 1}] ${f.id} (${f.severity}) | ${f.project} | ${f.title}\nERROR: ${f.error}\nSCREENSHOTS: ${f.screenshots.join(', ') || 'none'}\n`).join('\n') || 'No failures.\n'
);

const screens = fs.readdirSync(path.join(EVIDENCE_DIR, 'screens')).sort();
const summary = {
  generatedAt: new Date().toISOString(),
  head: { ref: rc.ref, sha: rc.sha, fullSha: rc.fullSha, release: rc.release },
  previousBaseline: prevBaseline ? { sha: prevBaseline.sha, corePassed: prevBaseline.corePassed, coreTotal: prevBaseline.coreTotal, extendedPassed: prevBaseline.extendedPassed, extendedTotal: prevBaseline.extendedTotal, ciPassed: prevBaseline.ciPassed, ciTotal: prevBaseline.ciTotal, perf: prevBaseline.perf } : null,
  counts: {
    ciPassed: ciPass, ciTotal: rc.ciResults.length,
    corePassed: corePass, coreTotal: rc.core43.length,
    extendedPassed: extPass, extendedTotal: rc.extended12.length,
    rcNewPassed: newPass, rcNewTotal: rc.rcNew15.length,
    grandPassed: passed70.length, grandTotal: all70.length
  },
  perf: rc.perf,
  ciResults: rc.ciResults,
  rcNewResults: rc.rcNew15.map(x => ({ id: x.id, severity: x.severity, title: x.title, status: x.status, durationMs: x.durationMs, error: x.error.split('\n')[0] })),
  failedCases: failed70.map(x => ({ id: x.id, severity: x.severity, project: x.project, title: x.title, error: x.error.split('\n')[0], screenshots: x.screenshots })),
  viewportScreenshots: screens.map(f => `qa/rc-evidence/screens/${f}`)
};
fs.writeFileSync(path.join(EVIDENCE_DIR, 'rc-summary.json'), JSON.stringify(summary, null, 2));

console.log(`\n=== RC VALIDATION COMPLETE (${rc.sha}) ===`);
console.log(`Node CI: ${ciPass}/${rc.ciResults.length}`);
console.log(`Core 43: ${corePass}/${rc.core43.length} (vs c454556: ${prevBaseline?.corePassed ?? '?'}/43)`);
console.log(`Extended 12: ${extPass}/${rc.extended12.length} (vs c454556: ${prevBaseline?.extendedPassed ?? '?'}/12)`);
console.log(`New RC 15: ${newPass}/${rc.rcNew15.length}`);
console.log(`TOTAL Automated: ${passed70.length}/${all70.length} (${((passed70.length / all70.length) * 100).toFixed(1)}%)`);
console.log(`Viewport screenshots captured: ${screens.length}`);
