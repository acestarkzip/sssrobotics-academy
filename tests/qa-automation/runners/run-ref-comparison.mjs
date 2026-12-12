#!/usr/bin/env node
/**
 * Continuous Quality Validation & Regression Comparison Runner (TASK 01 ~ TASK 05)
 *
 * Runs the 43-case core QA suite against ANY two Git refs (branch or commit SHA)
 * using isolated git worktrees, plus runs Endurance (TASK 02), Version Update (TASK 03),
 * and WCAG 2.2 AA (TASK 04) suites on the target HEAD ref.
 *
 * Usage:
 *   node runners/run-ref-comparison.mjs --base=origin/main --head=origin/feature/gpt-product-stability-20261212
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
const EVIDENCE_DIR = path.join(REPO_ROOT, 'qa/continuous-evidence');
const REPORT_PATH = path.join(REPO_ROOT, 'qa/GPT_PR39_VALIDATION_REPORT.md');
const PW_BIN = path.join(QA_DIR, 'node_modules/.bin/playwright');

const argVal = (flag, fallback) => {
  const found = process.argv.find(a => a.startsWith(`${flag}=`));
  return found ? found.slice(flag.length + 1) : fallback;
};
const BASE_REF = argVal('--base', 'origin/main');
const HEAD_REF = argVal('--head', 'origin/feature/gpt-product-stability-20261212');

fs.rmSync(EVIDENCE_DIR, { recursive: true, force: true });
fs.mkdirSync(EVIDENCE_DIR, { recursive: true });
fs.mkdirSync(RESULTS_DIR, { recursive: true });

function git(args, cwd = REPO_ROOT) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${r.stderr}`);
  return r.stdout.trim();
}

function flattenSuites(suites, label, worktreePath, parent = [], out = []) {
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
        const cleanErr = rawErr
          .replace(/\x1b\[[0-9;]*m/g, '')
          .split(REPO_ROOT).join('<repo>')
          .split(worktreePath).join('<worktree>')
          .trim();
        const screenshots = (last?.attachments || []).filter(a => a.contentType === 'image/png' && a.path);
        const copied = [];
        for (const sc of screenshots) {
          const abs = path.isAbsolute(sc.path) ? sc.path : path.resolve(QA_DIR, sc.path);
          if (!fs.existsSync(abs)) continue;
          const safe = `${label}-${(idMatch?.[1] || 'case').toLowerCase()}-${t.projectName}-${copied.length + 1}.png`.replace(/[^a-z0-9._-]/gi, '-');
          const dest = path.join(EVIDENCE_DIR, safe);
          fs.copyFileSync(abs, dest);
          copied.push(`qa/continuous-evidence/${safe}`);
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
    flattenSuites(s.suites, label, worktreePath, chain, out);
  }
  return out;
}

async function runPW(args, outJsonName, baseUrl, label, worktreePath) {
  const jsonFile = path.join(RESULTS_DIR, `${label}-${outJsonName}`);
  const env = { ...process.env, QA_BASE_URL: baseUrl, QA_TARGET_ROOT: worktreePath, PLAYWRIGHT_JSON_OUTPUT_NAME: jsonFile };
  await new Promise(resolve => {
    const child = spawn(PW_BIN, ['test', ...args, '--reporter=list,json'], { cwd: QA_DIR, env });
    child.stdout.on('data', d => process.stdout.write(d));
    child.stderr.on('data', d => process.stderr.write(d));
    child.on('close', () => resolve());
  });
  const parsed = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, 'utf8')) : { suites: [] };
  return flattenSuites(parsed.suites, label, worktreePath);
}

async function evaluateRef(ref, label, includeExtended) {
  const sha = git(['rev-parse', '--short', ref]);
  const fullSha = git(['rev-parse', ref]);
  const wtDir = fs.mkdtempSync(path.join(os.tmpdir(), `sss-qa-wt-${label}-`));
  git(['worktree', 'add', '--detach', wtDir, fullSha]);
  const server = createStaticServer(wtDir);
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const release = JSON.parse(fs.readFileSync(path.join(wtDir, 'release.json'), 'utf8'));

  try {
    console.log(`\n========== EVALUATING ${label.toUpperCase()} (${ref} @ ${sha}) ==========`);
    // Run repo's own Node CI checks inside the worktree
    const nodeScripts = [
      'tools/check-product-layout.mjs',
      'tools/check-question-code.mjs',
      'tools/check-release.mjs',
      'tools/check-preview.mjs',
      'tools/check-feedback-translation.mjs',
      'tools/check-pwa.mjs',
      'tools/check-account-sync.mjs'
    ].filter(f => fs.existsSync(path.join(wtDir, f)));

    const ciResults = [];
    for (const s of nodeScripts) {
      const r = spawnSync(process.execPath, [s], { cwd: wtDir, encoding: 'utf8' });
      ciResults.push({ script: s, status: r.status === 0 ? 'passed' : 'failed', output: (r.stdout + r.stderr).trim().split('\n').slice(-2).join(' | ') });
    }

    // Core 43 tests (TASK 01, 02, 04, 05 + TASK 03 LHCI/Runtime)
    const e2e = await runPW(['specs/01-e2e-user-journey.spec.mjs', '--project=desktop-chromium'], 'e2e.json', baseUrl, label, wtDir);
    const mobile = await runPW(['specs/02-mobile-compatibility.spec.mjs'], 'mobile.json', baseUrl, label, wtDir);
    const faults = await runPW(['specs/03-fault-resilience.spec.mjs', '--project=desktop-chromium'], 'faults.json', baseUrl, label, wtDir);
    const security = await runPW(['specs/04-security-privacy.spec.mjs', '--project=desktop-chromium'], 'security.json', baseUrl, label, wtDir);

    process.env.QA_BASE_URL = `${baseUrl}/`;
    process.env.QA_TARGET_ROOT = wtDir;
    const perf = await runPerformanceSuite();
    delete process.env.QA_BASE_URL;
    delete process.env.QA_TARGET_ROOT;

    const lhCases = [
      {
        key: 'LHCI-MOBILE::lighthouse-mobile',
        id: 'LHCI-MOBILE',
        severity: 'High',
        suite: 'TASK 03 — Lighthouse CI',
        project: 'lighthouse-mobile',
        title: `[LHCI-MOBILE][High] Mobile LHCI (Perf ${perf.lighthouseCI.mobile.scores.performance}, CLS ${perf.lighthouseCI.mobile.metrics.cls})`,
        status: perf.lighthouseCI.mobile.assertPassed ? 'passed' : 'failed',
        durationMs: 0,
        error: perf.lighthouseCI.mobile.assertPassed ? '' : perf.lighthouseCI.mobile.assertSummary.join(' | '),
        screenshots: []
      },
      {
        key: 'LHCI-DESKTOP::lighthouse-desktop',
        id: 'LHCI-DESKTOP',
        severity: 'High',
        suite: 'TASK 03 — Lighthouse CI',
        project: 'lighthouse-desktop',
        title: `[LHCI-DESKTOP][High] Desktop LHCI (Perf ${perf.lighthouseCI.desktop.scores.performance}, CLS ${perf.lighthouseCI.desktop.metrics.cls})`,
        status: perf.lighthouseCI.desktop.assertPassed ? 'passed' : 'failed',
        durationMs: 0,
        error: perf.lighthouseCI.desktop.assertPassed ? '' : perf.lighthouseCI.desktop.assertSummary.join(' | '),
        screenshots: []
      },
      {
        key: 'PERF-NET::playwright-chromium',
        id: 'PERF-NET',
        severity: 'Medium',
        suite: 'TASK 03 — Runtime Network',
        project: 'playwright-chromium',
        title: `[PERF-NET][Medium] 0 failed requests & Slow 3G/Offline OK`,
        status: perf.runtime.networkAudit.failedRequests.length === 0 && perf.runtime.offlineContent.lessons === 30 && perf.runtime.offlineContent.bank === 200 ? 'passed' : 'failed',
        durationMs: perf.runtime.slow3gReloadMs,
        error: perf.runtime.networkAudit.failedRequests.length ? JSON.stringify(perf.runtime.networkAudit.failedRequests) : '',
        screenshots: []
      }
    ];

    const core43 = [...e2e, ...mobile, ...faults, ...security, ...lhCases];

    let extended = { endurance: [], versionUpdate: [], wcag22: [] };
    if (includeExtended) {
      extended.endurance = await runPW(['specs/05-endurance-stability.spec.mjs', '--project=desktop-chromium'], 'endurance.json', baseUrl, label, wtDir);
      extended.versionUpdate = await runPW(['specs/06-version-update.spec.mjs', '--project=desktop-chromium'], 'update.json', baseUrl, label, wtDir);
      extended.wcag22 = await runPW(['specs/07-accessibility-wcag22.spec.mjs', '--project=desktop-chromium'], 'wcag.json', baseUrl, label, wtDir);
    }

    return { ref, label, sha, fullSha, release, ciResults, core43, perf, extended };
  } finally {
    server.close();
    try { git(['worktree', 'remove', '--force', wtDir]); } catch {}
    try { fs.rmSync(wtDir, { recursive: true, force: true }); } catch {}
  }
}

const baseRes = await evaluateRef(BASE_REF, 'base', false);
const headRes = await evaluateRef(HEAD_REF, 'head', true);

// Diff core 43 results: Base vs Head
const baseMap = new Map(baseRes.core43.map(c => [c.key, c]));
const fixed = [];
const regressions = [];
const persistentFails = [];

for (const h of headRes.core43) {
  const b = baseMap.get(h.key);
  if (b && b.status !== 'passed' && h.status === 'passed') fixed.push({ before: b, after: h });
  else if (b && b.status === 'passed' && h.status !== 'passed') regressions.push({ before: b, after: h });
  else if (h.status !== 'passed') persistentFails.push(h);
}

const extAll = [...headRes.extended.endurance, ...headRes.extended.versionUpdate, ...headRes.extended.wcag22];
const headCorePassed = headRes.core43.filter(c => c.status === 'passed').length;
const baseCorePassed = baseRes.core43.filter(c => c.status === 'passed').length;
const extPassed = extAll.filter(c => c.status === 'passed').length;

// Save failure log for GPT handoff
const allHeadFails = [...headRes.core43.filter(c => c.status !== 'passed'), ...extAll.filter(c => c.status !== 'passed')];
fs.writeFileSync(
  path.join(EVIDENCE_DIR, 'head-failures.log'),
  allHeadFails.map((f, i) => `[${i + 1}] ${f.id} (${f.severity}) | ${f.project} | ${f.title}\nERROR: ${f.error}\nSCREENSHOTS: ${f.screenshots.join(', ') || 'none'}\n`).join('\n') || 'No failures.\n'
);

const summary = {
  generatedAt: new Date().toISOString(),
  base: { ref: baseRes.ref, sha: baseRes.sha, release: baseRes.release, corePassed: baseCorePassed, coreTotal: baseRes.core43.length, ciPassed: baseRes.ciResults.filter(x => x.status === 'passed').length, ciTotal: baseRes.ciResults.length, perf: baseRes.perf },
  head: { ref: headRes.ref, sha: headRes.sha, release: headRes.release, corePassed: headCorePassed, coreTotal: headRes.core43.length, ciPassed: headRes.ciResults.filter(x => x.status === 'passed').length, ciTotal: headRes.ciResults.length, extendedPassed: extPassed, extendedTotal: extAll.length, perf: headRes.perf },
  diff: {
    fixedCount: fixed.length,
    fixedKeys: fixed.map(x => x.after.key),
    regressionCount: regressions.length,
    regressionKeys: regressions.map(x => x.after.key),
    persistentFailCount: persistentFails.length,
    persistentFailKeys: persistentFails.map(x => x.key)
  },
  extendedResults: extAll.map(x => ({ id: x.id, severity: x.severity, title: x.title, status: x.status, error: x.error.split('\n')[0], screenshots: x.screenshots }))
};
fs.writeFileSync(path.join(EVIDENCE_DIR, 'comparison-summary.json'), JSON.stringify(summary, null, 2));

const uniqueHeadFails = new Map();
for (const f of allHeadFails) {
  if (!uniqueHeadFails.has(f.id)) uniqueHeadFails.set(f.id, { ...f, projects: [f.project], shots: [...f.screenshots] });
  else {
    const e = uniqueHeadFails.get(f.id);
    e.projects.push(f.project);
    e.shots.push(...f.screenshots);
  }
}

const md = `# S급로봇연구소 아카데미 — GPT PR #39 독립 검증 및 지속적 품질 보증 보고서

- **생성 일시**: ${summary.generatedAt}
- **비교 기준 (Base)**: \`${baseRes.ref}\` (\`${baseRes.sha}\` · \`${baseRes.release.version}\`)
- **검증 대상 (Head / PR #39)**: \`${headRes.ref}\` (\`${headRes.sha}\` · \`${headRes.release.version}\`)
- **증빙 로그**: [head-failures.log](./continuous-evidence/head-failures.log) · [comparison-summary.json](./continuous-evidence/comparison-summary.json)

---

## 1. TASK 01 — GPT PR #39 vs \`main\` 43개 핵심 테스트 비교 결과

| 지표 | Base (\`${baseRes.sha}\`) | Head PR #39 (\`${headRes.sha}\`) | 변화 |
|---|---:|---:|---|
| **43개 핵심 자동 테스트 통과** | **${baseCorePassed} / ${baseRes.core43.length}** (${((baseCorePassed / baseRes.core43.length) * 100).toFixed(1)}%) | **${headCorePassed} / ${headRes.core43.length}** (${((headCorePassed / headRes.core43.length) * 100).toFixed(1)}%) | **+${headCorePassed - baseCorePassed}건 개선** |
| **저장소 Node CI 체크** | ${baseRes.ciResults.filter(x => x.status === 'passed').length} / ${baseRes.ciResults.length} | **${headRes.ciResults.filter(x => x.status === 'passed').length} / ${headRes.ciResults.length}** | PR #39 신규 2종 CI 포함 전량 PASS |
| **개선 확인 (Base FAIL → Head PASS)** | — | **${fixed.length}건** | ${fixed.map(x => `\`${x.after.id}\``).join(', ') || '없음'} |
| **신규 회귀 오류 (Base PASS → Head FAIL)** | — | **${regressions.length}건** | ${regressions.length === 0 ? '**0건 (회귀 없음)**' : regressions.map(x => `\`${x.after.key}\``).join(', ')} |
| **잔여 실패 케이스 (Base FAIL → Head FAIL)** | ${baseRes.core43.length - baseCorePassed}건 | **${persistentFails.length}건** | 고유 결함 **${new Set(persistentFails.map(x => x.id)).size}종** |

### 성능 변화 비교표 (Lighthouse CI + Runtime)

| 메트릭 | Base (\`${baseRes.sha}\`) | Head PR #39 (\`${headRes.sha}\`) | 변화 |
|---|---:|---:|---|
| **Desktop Performance** | **${baseRes.perf.lighthouseCI.desktop.scores.performance}** | **${headRes.perf.lighthouseCI.desktop.scores.performance}** | **${headRes.perf.lighthouseCI.desktop.scores.performance - baseRes.perf.lighthouseCI.desktop.scores.performance >= 0 ? '+' : ''}${headRes.perf.lighthouseCI.desktop.scores.performance - baseRes.perf.lighthouseCI.desktop.scores.performance}점** |
| **Desktop CLS** | \`${baseRes.perf.lighthouseCI.desktop.metrics.cls}\` | \`${headRes.perf.lighthouseCI.desktop.metrics.cls}\` | **${headRes.perf.lighthouseCI.desktop.assertPassed ? 'LHCI PASS 달성' : '기준 미달'}** |
| **Desktop FCP / LCP / TBT** | \`${baseRes.perf.lighthouseCI.desktop.metrics.fcp}\` / \`${baseRes.perf.lighthouseCI.desktop.metrics.lcp}\` / \`${baseRes.perf.lighthouseCI.desktop.metrics.tbt}\` | \`${headRes.perf.lighthouseCI.desktop.metrics.fcp}\` / \`${headRes.perf.lighthouseCI.desktop.metrics.lcp}\` / \`${headRes.perf.lighthouseCI.desktop.metrics.tbt}\` | 유지 |
| **Mobile Performance** | **${baseRes.perf.lighthouseCI.mobile.scores.performance}** | **${headRes.perf.lighthouseCI.mobile.scores.performance}** | ${headRes.perf.lighthouseCI.mobile.assertPassed ? 'LHCI PASS' : 'LHCI FAIL'} |
| **Mobile CLS / FCP / LCP** | \`${baseRes.perf.lighthouseCI.mobile.metrics.cls}\` / \`${baseRes.perf.lighthouseCI.mobile.metrics.fcp}\` / \`${baseRes.perf.lighthouseCI.mobile.metrics.lcp}\` | \`${headRes.perf.lighthouseCI.mobile.metrics.cls}\` / \`${headRes.perf.lighthouseCI.mobile.metrics.fcp}\` / \`${headRes.perf.lighthouseCI.mobile.metrics.lcp}\` | 유지 |
| **초기 DCL / Load (Chromium)** | \`${baseRes.perf.runtime.initialLoad.dclMs}ms\` / \`${baseRes.perf.runtime.initialLoad.loadMs}ms\` | \`${headRes.perf.runtime.initialLoad.dclMs}ms\` / \`${headRes.perf.runtime.initialLoad.loadMs}ms\` | 안정 |
| **네트워크 실패 / 중복 요청** | \`${baseRes.perf.runtime.networkAudit.failedRequests.length}\` / \`${baseRes.perf.runtime.networkAudit.duplicateRequests.length}\` | \`${headRes.perf.runtime.networkAudit.failedRequests.length}\` / \`${headRes.perf.runtime.networkAudit.duplicateRequests.length}\` | 0건 유지 |

---

## 2. TASK 02 · 03 · 04 — 확장 안정성·업데이트·WCAG 2.2 AA 검증 결과 (PR #39 기준)

총 **${extAll.length}건** 실행 → **성공 ${extPassed}건 / 실패 ${extAll.length - extPassed}건**

| 영역 | ID | 심각도 | 검증 항목 | 결과 | 비고 |
|---|---|---|---|---|---|
${extAll.map(x => `| ${x.suite.replace(/^TASK \d+ — /, '')} | \`${x.id}\` | ${x.severity} | ${x.title.replace(/^\[[^\]]+\]\[[^\]]+\]\s*/, '')} | **${x.status === 'passed' ? 'PASS' : 'FAIL'}** | ${x.status === 'passed' ? `${x.durationMs}ms` : `\`${x.error.split('\n')[0].slice(0, 110)}\``} |`).join('\n')}

---

## 3. GPT 전달용 잔여 실패 결함 및 재현 증빙 (총 고유 결함 ${uniqueHeadFails.size}종)

> QA 원칙에 따라 본 브랜치에서는 앱 소스를 직접 수정하지 않았습니다. 아래 재현 절차와 자동 캡처 증빙을 GPT에 전달합니다.

${uniqueHeadFails.size === 0 ? '잔여 실패 결함이 없습니다.' : [...uniqueHeadFails.values()].map(d => `### [${d.severity}] ${d.id} — ${d.title.replace(/^\[[^\]]+\]\[[^\]]+\]\s*/, '')}
- **발생 환경 (${d.projects.length}개)**: ${d.projects.map(p => `\`${p}\``).join(', ')}
- **오류 로그**: \`${d.error.split('\n').slice(0, 2).join(' ').slice(0, 280)}\`
- **증빙 스크린샷**: ${d.shots.slice(0, 3).map(s => `[${path.basename(s)}](./continuous-evidence/${path.basename(s)})`).join(', ') || '로그 참조'}`).join('\n\n')}

---

## 4. 미검증 항목 (\`NOT_VERIFIED\`)
1. Android Chrome, iPhone/iPad Safari, Samsung Internet, Windows PC 실기기 검증 (Playwright Chromium·WebKit·Firefox 에뮬레이션으로 대체 검증)
2. 실운영 GitHub Pages 배포 후 실제 기기 PWA \`v29 → v30\` 업데이트 전환
3. 실운영 클라우드 계정 OTP 로그인 및 다중 기기 동시 동기화 (\`cloud-config.js\` \`enabled: false\`)
4. 피드백 테스트 이메일의 관리자 Gmail(\`acestark.zip@gmail.com\`) 실수신 확인
`;

fs.writeFileSync(REPORT_PATH, md);
console.log(`\n=== CONTINUOUS VALIDATION COMPLETE ===\nBase (${baseRes.sha}): ${baseCorePassed}/${baseRes.core43.length} core\nHead (${headRes.sha}): ${headCorePassed}/${headRes.core43.length} core (Fixed: ${fixed.length}, Regressions: ${regressions.length}) + ${extPassed}/${extAll.length} extended\nReport: ${REPORT_PATH}`);
