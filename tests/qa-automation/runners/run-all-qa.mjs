import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runPerformanceSuite } from './run-performance-lhci.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QA_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(QA_DIR, '../..');
const RESULTS_DIR = path.join(QA_DIR, 'test-results');
const EVIDENCE_DIR = path.join(REPO_ROOT, 'qa/automation-evidence');
const REPORT_PATH = path.join(REPO_ROOT, 'qa/AUTOMATED_QA_REPORT.md');

fs.rmSync(EVIDENCE_DIR, { recursive: true, force: true });
fs.mkdirSync(EVIDENCE_DIR, { recursive: true });
fs.mkdirSync(RESULTS_DIR, { recursive: true });

const PW_BIN = path.join(QA_DIR, 'node_modules/.bin/playwright');

function runPW(args, outJsonName) {
  const jsonFile = path.join(RESULTS_DIR, outJsonName);
  const env = { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: jsonFile };
  const res = spawnSync(PW_BIN, ['test', ...args, '--reporter=list,json'], {
    cwd: QA_DIR,
    env,
    encoding: 'utf8',
    maxBuffer: 25 * 1024 * 1024
  });
  process.stdout.write(res.stdout || '');
  process.stderr.write(res.stderr || '');
  const parsed = fs.existsSync(jsonFile) ? JSON.parse(fs.readFileSync(jsonFile, 'utf8')) : { suites: [] };
  return { exitCode: res.status ?? 1, parsed };
}

function flattenSuites(suites, parent = [], out = []) {
  for (const s of suites || []) {
    const chain = s.title ? [...parent, s.title] : parent;
    for (const spec of s.specs || []) {
      for (const t of spec.tests || []) {
        const last = t.results?.[t.results.length - 1];
        const status = last?.status || 'unknown';
        const title = spec.title;
        const sevMatch = title.match(/\[(Critical|High|Medium|Low)\]/i);
        const idMatch = title.match(/\[([A-Z0-9]+-\d+)\]/);
        const rawErr = last?.error?.message || last?.errors?.[0]?.message || '';
        const cleanErr = rawErr.replace(/\x1b\[[0-9;]*m/g, '').split(REPO_ROOT).join('<repo>').trim();
        const screenshots = (last?.attachments || []).filter(a => a.contentType === 'image/png' && a.path);
        const copiedScreenshots = [];
        for (const sc of screenshots) {
          const absPath = path.isAbsolute(sc.path) ? sc.path : path.resolve(QA_DIR, sc.path);
          if (!fs.existsSync(absPath)) continue;
          const safeName = `${(idMatch?.[1] || 'case').toLowerCase()}-${t.projectName}-${copiedScreenshots.length + 1}.png`.replace(/[^a-z0-9._-]/gi, '-');
          const dest = path.join(EVIDENCE_DIR, safeName);
          fs.copyFileSync(absPath, dest);
          copiedScreenshots.push(`qa/automation-evidence/${safeName}`);
        }
        out.push({
          id: idMatch?.[1] || 'QA',
          severity: sevMatch?.[1] || 'Medium',
          suite: chain[chain.length - 1] || '',
          project: t.projectName,
          title,
          status,
          durationMs: last?.duration || 0,
          error: cleanErr,
          screenshots: copiedScreenshots
        });
      }
    }
    flattenSuites(s.suites, chain, out);
  }
  return out;
}

const REMEDIATION_GUIDE = {
  'E2E-07': {
    repro: '연습 문제 또는 실전 모의고사에서 코드 스니펫 포함 문항(예: Q-D1-006, QM-01-009)을 엽니다.',
    fix: 'index.html에 questionCodeBlock(q) 헬퍼를 추가하여 bankScreen, 즉시 해설, renderBankResult, renderBankWrong 4곳에 q.code.source를 안전 이스케이프 렌더링합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)'
  },
  'E2E-05': {
    repro: '레슨 화면에서 스크롤한 뒤 브라우저 탭/앱을 완전히 닫고 새 탭으로 https://academy.sssrobotics.com/에 재접속합니다.',
    fix: 'localStorage(sss-academy-last-session-v1)에 최근 학습 화면과 스크롤 좌표를 7일 TTL로 저장하고, cold start 시 restoreInitialView()가 복원하도록 개선합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)'
  },
  'MOB-03': {
    repro: '홈 화면을 모바일(390px/412px) 또는 데스크톱에서 열고 하단 .footer-note a("공식 학습 가이드") 등의 높이를 측정합니다.',
    fix: '.footer-note a, .pwa-qr a, #installDeviceGuide a 및 details>summary에 min-height: 44px; display: inline-flex; align-items: center를 적용합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)'
  },
  'MOB-04': {
    repro: '홈 화면의 .brand-home 및 지표 카드 3개(.exam-date-card, .metric-link)의 가시 텍스트와 aria-label을 비교합니다.',
    fix: '가시 텍스트가 이미 충분한 버튼의 덮어쓰기 aria-label을 title로 전환하고 장식 기호(›)에 aria-hidden="true"를 부여합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)'
  },
  'LHCI-DESKTOP': {
    repro: 'Lighthouse CI를 --preset=desktop으로 실행하여 CLS와 Performance 점수를 측정합니다.',
    fix: 'html{overflow-y:scroll;scrollbar-gutter:stable} 및 main{min-height:100vh}을 추가하여 데스크톱 스크롤바 생성 시 <main> 가로 시프트(CLS 0.73)를 제거합니다.'
  }
};

console.log('=== [1/5] TASK 01: Playwright E2E User Journey ===');
const e2e = runPW(['specs/01-e2e-user-journey.spec.mjs', '--project=desktop-chromium'], 'pw-e2e.json');
const e2eCases = flattenSuites(e2e.parsed.suites);

console.log('=== [2/5] TASK 02: Mobile & Multi-Engine Compatibility (Chromium / WebKit / Firefox) ===');
const mobile = runPW(['specs/02-mobile-compatibility.spec.mjs'], 'pw-mobile.json');
const mobileCases = flattenSuites(mobile.parsed.suites);

console.log('=== [3/5] TASK 04: Fault Resilience ===');
const faults = runPW(['specs/03-fault-resilience.spec.mjs', '--project=desktop-chromium'], 'pw-faults.json');
const faultCases = flattenSuites(faults.parsed.suites);

console.log('=== [4/5] TASK 05: Security & Privacy ===');
const security = runPW(['specs/04-security-privacy.spec.mjs', '--project=desktop-chromium'], 'pw-security.json');
const securityCases = flattenSuites(security.parsed.suites);

console.log('=== [5/5] TASK 03: Lighthouse CI & Runtime Performance ===');
const perf = await runPerformanceSuite();

const allCases = [...e2eCases, ...mobileCases, ...faultCases, ...securityCases];

// Add Lighthouse CI assertions as first-class test items
const lhCases = [
  {
    id: 'LHCI-MOBILE',
    severity: 'High',
    suite: 'TASK 03 — 성능 검증 (Lighthouse CI)',
    project: 'lighthouse-mobile',
    title: `[LHCI-MOBILE][High] Lighthouse CI 모바일 기준 충족 (Perf ${perf.lighthouseCI.mobile.scores.performance}, CLS ${perf.lighthouseCI.mobile.metrics.cls})`,
    status: perf.lighthouseCI.mobile.assertPassed ? 'passed' : 'failed',
    durationMs: 0,
    error: perf.lighthouseCI.mobile.assertPassed ? '' : perf.lighthouseCI.mobile.assertSummary.join(' | '),
    screenshots: []
  },
  {
    id: 'LHCI-DESKTOP',
    severity: 'High',
    suite: 'TASK 03 — 성능 검증 (Lighthouse CI)',
    project: 'lighthouse-desktop',
    title: `[LHCI-DESKTOP][High] Lighthouse CI 데스크톱 기준 충족 (Perf ${perf.lighthouseCI.desktop.scores.performance}, CLS ${perf.lighthouseCI.desktop.metrics.cls})`,
    status: perf.lighthouseCI.desktop.assertPassed ? 'passed' : 'failed',
    durationMs: 0,
    error: perf.lighthouseCI.desktop.assertPassed ? '' : perf.lighthouseCI.desktop.assertSummary.join(' | '),
    screenshots: []
  },
  {
    id: 'PERF-NET',
    severity: 'Medium',
    suite: 'TASK 03 — 성능 검증 (런타임·네트워크)',
    project: 'playwright-chromium',
    title: `[PERF-NET][Medium] 불필요/실패 네트워크 요청 0건 및 Slow 3G(${perf.runtime.slow3gReloadMs}ms)·오프라인(${perf.runtime.offlineContent.lessons}L/${perf.runtime.offlineContent.bank}Q) 정상`,
    status: perf.runtime.networkAudit.failedRequests.length === 0 && perf.runtime.offlineContent.lessons === 30 && perf.runtime.offlineContent.bank === 200 ? 'passed' : 'failed',
    durationMs: perf.runtime.slow3gReloadMs,
    error: perf.runtime.networkAudit.failedRequests.length ? JSON.stringify(perf.runtime.networkAudit.failedRequests) : '',
    screenshots: []
  }
];

const combined = [...allCases, ...lhCases];
const passed = combined.filter(c => c.status === 'passed');
const failed = combined.filter(c => c.status !== 'passed');

const notVerified = [
  { id: 'NV-01', item: '실제 Android 스마트폰(Chrome) PWA 설치, 터치 드래그 및 OS 선택 팝업', reason: '실단말 미보유 (Playwright Pixel 7 Chromium 에뮬레이션으로 대체 검증)' },
  { id: 'NV-02', item: '실제 iPhone/iPad(Safari) 홈 화면 추가 및 Standalone 모드', reason: '실단말 미보유 (Playwright iPhone 14 Pro WebKit 엔진으로 대체 검증)' },
  { id: 'NV-03', item: 'Samsung Internet 브라우저 실기기 호환성', reason: 'Playwright 미지원 브라우저 및 실기기 미보유' },
  { id: 'NV-04', item: 'Windows PC(Chrome/Edge) 실기기 렌더링 및 설치 흐름', reason: 'macOS 실행 환경' },
  { id: 'NV-05', item: '실운영 클라우드 계정 OTP 로그인 및 멀티 기기 동기화', reason: 'cloud-config.js enabled: false (백엔드 미활성)' },
  { id: 'NV-06', item: '실운영 피드백 메일의 관리자 Gmail 수신함 도착 확인', reason: '관리자 수신함 직접 확인 필요 (Worker 200 응답·장애 대응은 검증 완료)' }
];

// Write failure log artifact
const failLogLines = failed.map((f, idx) =>
  `[${idx + 1}] ${f.id} (${f.severity}) | project=${f.project} | ${f.title}\nERROR: ${f.error}\nSCREENSHOTS: ${f.screenshots.join(', ') || 'none'}\n`
);
fs.writeFileSync(path.join(EVIDENCE_DIR, 'failures.log'), failLogLines.join('\n') || 'No failures.\n');

const sevCounts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
for (const f of failed) sevCounts[f.severity] = (sevCounts[f.severity] || 0) + 1;

// Deduplicate unique defects by test ID for crisp remediation table
const uniqueFailedById = new Map();
for (const f of failed) {
  if (!uniqueFailedById.has(f.id)) uniqueFailedById.set(f.id, { ...f, projects: [f.project], allScreenshots: [...f.screenshots] });
  else {
    const entry = uniqueFailedById.get(f.id);
    entry.projects.push(f.project);
    entry.allScreenshots.push(...f.screenshots);
  }
}

const gitSha = spawnSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: REPO_ROOT, encoding: 'utf8' }).stdout.trim();
const relJson = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'release.json'), 'utf8'));

const summaryJson = {
  generatedAt: new Date().toISOString(),
  targetCommit: gitSha,
  release: relJson,
  totals: {
    executed: combined.length,
    passed: passed.length,
    failed: failed.length,
    notVerified: notVerified.length,
    uniqueDefects: uniqueFailedById.size
  },
  severityCounts: sevCounts,
  performance: perf,
  failedCases: failed.map(f => ({ id: f.id, severity: f.severity, project: f.project, title: f.title, screenshots: f.screenshots })),
  notVerified
};
fs.writeFileSync(path.join(EVIDENCE_DIR, 'summary.json'), JSON.stringify(summaryJson, null, 2));

const md = `# S급로봇연구소 아카데미 — 자동화 품질 검증 보고서

- **자동 생성 일시**: ${summaryJson.generatedAt}
- **검증 대상 커밋**: \`${gitSha}\` (\`${relJson.version}\` / \`${relJson.build}\`)
- **검증 엔진**: Playwright (\`Chromium\`, \`WebKit\`, \`Firefox\`) + Google Lighthouse CI (\`Mobile\`, \`Desktop\`)
- **실패 로그 원본**: [failures.log](./automation-evidence/failures.log) · [summary.json](./automation-evidence/summary.json)

---

## 1. 실행 결과 요약

| 구분 | 건수 | 비율 / 비고 |
|---|---:|---|
| **총 자동 실행 테스트 케이스** | **${combined.length}** | Playwright 6개 프로젝트(3대 엔진) + Lighthouse CI 2종 + 런타임 성능 |
| **성공 (PASS)** | **${passed.length}** | **${((passed.length / Math.max(1, combined.length)) * 100).toFixed(1)}%** |
| **실패 (FAIL)** | **${failed.length}** | 고유 결함 **${uniqueFailedById.size}종** (실패 스크린샷·로그 자동 저장 완료) |
| **미검증 (\`NOT_VERIFIED\`)** | **${notVerified.length}** | 실기기·미활성 백엔드·관리자 메일 수신 확인 |

### 심각도별 실패 케이스 집계
- **Critical**: ${sevCounts.Critical}건 · **High**: ${sevCounts.High}건 · **Medium**: ${sevCounts.Medium}건 · **Low**: ${sevCounts.Low}건

---

## 2. 영역별 자동 검증 결과

| 영역 | 실행 케이스 | 성공 | 실패 | 비고 |
|---|---:|---:|---:|---|
| **TASK 01. E2E 사용자 시나리오** | ${e2eCases.length} | ${e2eCases.filter(x => x.status === 'passed').length} | ${e2eCases.filter(x => x.status !== 'passed').length} | 레슨·번역·단어장·오답·모의고사·새로고침/뒤로가기·백업/복원 |
| **TASK 02. 모바일·멀티엔진 호환성** | ${mobileCases.length} | ${mobileCases.filter(x => x.status === 'passed').length} | ${mobileCases.filter(x => x.status !== 'passed').length} | Chromium·WebKit·Firefox × Desktop/Android(Pixel 7)/iOS(iPhone 14 Pro) |
| **TASK 03. 성능 및 Lighthouse CI** | ${lhCases.length} | ${lhCases.filter(x => x.status === 'passed').length} | ${lhCases.filter(x => x.status !== 'passed').length} | Mobile Perf \`${perf.lighthouseCI.mobile.scores.performance}\`, Desktop Perf \`${perf.lighthouseCI.desktop.scores.performance}\` (CLS \`${perf.lighthouseCI.desktop.metrics.cls}\`) |
| **TASK 04. 장애 대응 및 복원력** | ${faultCases.length} | ${faultCases.filter(x => x.status === 'passed').length} | ${faultCases.filter(x => x.status !== 'passed').length} | 번역 500/429/중단, 피드백 502, 저장공간 부족 롤백, 오프라인, SW 500 |
| **TASK 05. 보안 및 개인정보 보호** | ${securityCases.length} | ${securityCases.filter(x => x.status === 'passed').length} | ${securityCases.filter(x => x.status !== 'passed').length} | XSS DOM 실행 0건, 비밀키 노출 0건, 동의 거부 시 요청 0건, Worker 403/429/400 |

---

## 3. 성능 검증 실측 결과 (TASK 03 — Lighthouse CI & Runtime)

| 측정 항목 | Mobile (LHCI) | Desktop (LHCI) |
|---|---:|---:|
| **Performance** | **${perf.lighthouseCI.mobile.scores.performance}** | **${perf.lighthouseCI.desktop.scores.performance}** |
| **Accessibility** | **${perf.lighthouseCI.mobile.scores.accessibility}** | **${perf.lighthouseCI.desktop.scores.accessibility}** |
| **Best Practices** | **${perf.lighthouseCI.mobile.scores.bestPractices}** | **${perf.lighthouseCI.desktop.scores.bestPractices}** |
| **SEO** | **${perf.lighthouseCI.mobile.scores.seo}** | **${perf.lighthouseCI.desktop.scores.seo}** |
| **FCP / LCP** | \`${perf.lighthouseCI.mobile.metrics.fcp}\` / \`${perf.lighthouseCI.mobile.metrics.lcp}\` | \`${perf.lighthouseCI.desktop.metrics.fcp}\` / \`${perf.lighthouseCI.desktop.metrics.lcp}\` |
| **TBT / CLS** | \`${perf.lighthouseCI.mobile.metrics.tbt}\` / \`${perf.lighthouseCI.mobile.metrics.cls}\` | \`${perf.lighthouseCI.desktop.metrics.tbt}\` / \`${perf.lighthouseCI.desktop.metrics.cls}\` |
| **LHCI Assertion** | ${perf.lighthouseCI.mobile.assertPassed ? '**PASS**' : '**FAIL**'} | ${perf.lighthouseCI.desktop.assertPassed ? '**PASS**' : '**FAIL**'} |

- **초기 로딩 속도 (Chromium)**: DCL \`${perf.runtime.initialLoad.dclMs}ms\`, Load \`${perf.runtime.initialLoad.loadMs}ms\`, FCP \`${perf.runtime.initialLoad.fcpMs}ms\`
- **화면 전환 속도 (ms)**: ${Object.entries(perf.runtime.transitionsMs).map(([k, v]) => `\`${k}: ${v}ms\``).join(' · ')}
- **네트워크 감사**: 총 요청 \`${perf.runtime.networkAudit.totalRequests}\`건, 4xx/5xx 실패 \`${perf.runtime.networkAudit.failedRequests.length}\`건, 중복 요청(>2회) \`${perf.runtime.networkAudit.duplicateRequests.length}\`건
- **느린 네트워크 (Slow 3G) / 오프라인**: Slow 3G 재로드 \`${perf.runtime.slow3gReloadMs}ms\`, 오프라인 재로드 \`${perf.runtime.offlineReloadMs}ms\` (\`${perf.runtime.offlineContent.lessons}레슨 / ${perf.runtime.offlineContent.bank}문항\` 정상)

---

## 4. 자동 탐지된 실패 결함, 증빙 스크린샷 및 수정 제안

${uniqueFailedById.size === 0 ? '탐지된 자동화 실패 결함이 없습니다.' : [...uniqueFailedById.values()].map(d => {
  const guide = REMEDIATION_GUIDE[d.id] || { repro: '자동화 테스트 재실행(`npm run test:all`)으로 재현', fix: '실패 로그 및 스크린샷을 바탕으로 UI/로직 결함 수정' };
  const shotList = d.allScreenshots.slice(0, 3).map(p => `[${path.basename(p)}](./automation-evidence/${path.basename(p)})`).join(', ') || '해당 없음(LHCI 메트릭 실패)';
  return `### [${d.severity}] ${d.id} — ${d.title.replace(/^\[[^\]]+\]\[[^\]]+\]\s*/, '')}
- **영향 환경 (${d.projects.length}개)**: ${d.projects.map(p => `\`${p}\``).join(', ')}
- **재현 방법**: ${guide.repro}
- **실패 로그 요약**: \`${d.error.split('\n').slice(0, 2).join(' ').slice(0, 260)}\`
- **증빙 스크린샷**: ${shotList}
- **권장 수정 제안**: ${guide.fix}`;
}).join('\n\n')}

---

## 5. 미검증 항목 (\`NOT_VERIFIED\` ${notVerified.length}건)

| ID | 미검증 항목 | 사유 |
|---|---|---|
${notVerified.map(n => `| ${n.id} | ${n.item} | ${n.reason} |`).join('\n')}
`;

fs.writeFileSync(REPORT_PATH, md);
console.log(`\n=== AUTOMATED QA REPORT GENERATED ===\nReport: ${REPORT_PATH}\nPassed: ${passed.length}/${combined.length}, Failed: ${failed.length} (Unique defects: ${uniqueFailedById.size}), Not Verified: ${notVerified.length}`);
