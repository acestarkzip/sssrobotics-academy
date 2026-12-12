import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');
const TARGET_ROOT = process.env.QA_TARGET_ROOT || REPO_ROOT;
const GUIDE_SHOT_DIR = path.join(REPO_ROOT, 'qa/pr42-evidence/guide-screens');
fs.mkdirSync(GUIDE_SHOT_DIR, { recursive: true });

test.describe('PR #42 — 최종 출시 품질 수정·버전 업데이트·이용 가이드 정밀 검증', () => {
  test('[PR42-01][Critical] PQ-DEP-001 해결 및 beta → rc → release 버전 업데이트 감지 검증', async ({ page }) => {
    // 1. 실제 PR #42 release.json ↔ ACADEMY_BUILD/VERSION 정합성 및 기존 beta 대비 상승 확인
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    const meta = await page.evaluate(async () => {
      const rel = await (await fetch('release.json', { cache: 'no-store' })).json();
      return {
        relBuild: rel.build,
        relVersion: rel.version,
        appBuild: ACADEMY_BUILD,
        appVersion: ACADEMY_VERSION
      };
    });
    expect(meta.relBuild).toBe(meta.appBuild);
    expect(meta.relVersion).toBe(meta.appVersion);
    expect(meta.relBuild).toMatch(/^rc-\d{4}\.\d{2}\.\d{2}\.\d+$/);
    expect(meta.relBuild).not.toBe('beta-2026.12.12.2');

    // 2. rc-2026.12.12.3(실행 중) → release-2026.12.14.1(서버 배포) 전환 감지 (홈 배너 + 설정 버튼)
    await page.route('**/release.json', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ build: 'release-2026.12.14.1', version: 'release-v1.0.0-2026.12.14' })
      })
    );
    await page.reload();
    await expect(page.locator('#pwaUpdate')).toBeVisible();
    await expect(page.locator('#pwaUpdateTitle')).toContainText('새 버전 사용 가능');
    await expect(page.locator('#pwaUpdateText')).toContainText('release-v1.0.0-2026.12.14');
    await expect(page.locator('#pwaReload')).toBeVisible();

    await page.evaluate(() => settings());
    await expect(page.locator('#settingsUpdate')).toHaveAttribute('data-update', 'yes');
    await expect(page.locator('#settingsUpdate')).toContainText('업데이트 ↑');

    // 3. 구버전 beta-2026.12.12.2 → rc-2026.12.12.3 및 beta → release 전환 로직 검증 (pwa.js 직접 검증)
    const matrix = await page.evaluate(async () => {
      const pwaSrc = await (await fetch('pwa.js', { cache: 'no-store' })).text();
      const start = pwaSrc.indexOf('function compareBuild(a,b){');
      const end = pwaSrc.indexOf('function updateNotice(', start);
      const fnSrc = pwaSrc.slice(start, end).trim();
      const regexMatch = pwaSrc.match(/\/\^\(\?:beta\|rc\|release\)-[^/]+\//);
      const compareBuild = new Function(`"use strict"; ${fnSrc}; return compareBuild;`)();
      return {
        hasPrefixRegex: Boolean(regexMatch),
        betaToRc: compareBuild('rc-2026.12.12.3', 'beta-2026.12.12.2') > 0,
        rcToRelease: compareBuild('release-2026.12.14.1', 'rc-2026.12.12.3') > 0,
        betaToRelease: compareBuild('release-2026.12.14.1', 'beta-2026.12.12.2') > 0,
        sameBuild: compareBuild('rc-2026.12.12.3', 'rc-2026.12.12.3') === 0,
        sameNumChannelPromotion: compareBuild('release-2026.12.12.3', 'rc-2026.12.12.3')
      };
    });
    expect(matrix.hasPrefixRegex).toBe(true);
    expect(matrix.betaToRc).toBe(true);
    expect(matrix.rcToRelease).toBe(true);
    expect(matrix.betaToRelease).toBe(true);
    expect(matrix.sameBuild).toBe(true);
  });

  test('[PR42-02][High] PQ-UX-001(홈 모의고사 문구) 및 PQ-PERF-001(SW v32 캐시 경량화) 수정 확인', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    const homeText = await page.locator('#app').textContent();
    expect(homeText).not.toContain('전용 2회');
    expect(homeText).toContain('전용 10회 · 550문항');

    const swSrc = fs.readFileSync(path.join(TARGET_ROOT, 'sw.js'), 'utf8');
    expect(swSrc).toContain("const CACHE='sss-academy-v32'");
    expect(swSrc).not.toContain("'./content/lessons.json'");
    expect(swSrc).not.toContain("'./content/questions.json'");

    const swPaths = [...swSrc.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]);
    const totalKB = +(swPaths.reduce((sum, p) => {
      const fp = path.join(TARGET_ROOT, p);
      return sum + (fs.existsSync(fp) ? fs.statSync(fp).size : 0);
    }, 0) / 1024).toFixed(1);
    // PR #41 v31(4,719.3 KB) 대비 레거시 v1(646.3 KB) 제거로 4,200 KB 미만 유지 확인
    expect(totalKB).toBeLessThan(4200);
  });

  test('[PR42-03][Critical] PWA v30 → v32 실전 캐시 교체, 구버전 캐시 정리 및 학습 기록 100% 보존', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL });
    const seedState = {
      done: [0, 1, 2, 3],
      wrong: [1],
      total: 42,
      right: 36,
      target: '2027-01-05',
      period: 30,
      libraryDone: ['L-D1-01', 'L-D1-02', 'L-D2-01'],
      bankWrong: ['Q-D1-001', 'QM-10-001'],
      bookmarks: ['Q-D2-003', 'QM-01-009'],
      bankHistory: [
        { sessionId: 'v30-s1', date: '2026-12-11', time: '09:30', form: 'M1', correct: 44, total: 55, timed: true, scores: { D1: { correct: 12, total: 15 }, D2: { correct: 11, total: 14 }, D3: { correct: 10, total: 13 }, D4: { correct: 11, total: 13 } } }
      ],
      notes: { 'L-D1-01': 'v30에서 작성한 Stage/Layer 메모' },
      highlights: [{ lesson: 'L-D1-01', field: 'ko', start: 0, end: 7, quote: 'OpenUSD' }],
      expressions: [{ text: 'Composition Arc', question: 'QM-10-001', created: 1733900000000, source: 'Composition Arcs define opinion strength.', ko: '합성 아크', translation: '합성 아크' }],
      resourceChecks: ['0:stage-layer-check', '0:livrps-order-check'],
      questionLanguage: 'both',
      readingSize: 'large',
      theme: 'light',
      onboarded: true
    };

    // Step 1: v30 서비스 워커가 활성화된 상태 시뮬레이션 + 기존 학습 기록 저장
    const page1 = await context.newPage();
    let serveLegacyV30 = true;
    await context.route('**/sw.js', route => {
      if (!serveLegacyV30) return route.continue();
      return route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: `const CACHE='sss-academy-v30';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.put('./v30-sentinel',new Response('legacy-v30'))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));`
      });
    });

    await page1.addInitScript(data => {
      if (!localStorage.getItem('sss-academy-v1')) {
        localStorage.setItem('sss-academy-v1', JSON.stringify(data));
        localStorage.setItem('sss-academy-server-translation-consent', 'granted');
      }
    }, seedState);

    await page1.goto('/');
    await page1.evaluate(async () => {
      await navigator.serviceWorker.ready;
      const deadline = Date.now() + 8000;
      while (Date.now() < deadline) {
        const keys = await caches.keys();
        if (keys.includes('sss-academy-v30')) break;
        await new Promise(r => setTimeout(r, 100));
      }
    });
    const keysBefore = await page1.evaluate(() => caches.keys());
    expect(keysBefore).toContain('sss-academy-v30');

    // Step 2: 실제 PR #42 sw.js(v32)로 교체 후 업데이트 설치 트리거
    serveLegacyV30 = false;
    await page1.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      await reg.update();
      const deadline = Date.now() + 15000;
      while (Date.now() < deadline) {
        const keys = await caches.keys();
        if (keys.includes('sss-academy-v32') && (reg.waiting || reg.active?.state === 'activated')) break;
        await new Promise(r => setTimeout(r, 150));
      }
    });

    // Step 3: 기존 창을 닫고 새 창을 열어 대기 중이던 v32 SW가 활성화(activate)되며 v30 캐시 정리
    await page1.close();
    const page2 = await context.newPage();
    await page2.goto('/');
    await page2.evaluate(async () => {
      await navigator.serviceWorker.ready;
      const deadline = Date.now() + 12000;
      while (Date.now() < deadline) {
        const keys = await caches.keys();
        if (keys.includes('sss-academy-v32') && !keys.includes('sss-academy-v30')) break;
        await new Promise(r => setTimeout(r, 150));
      }
    });

    const afterUpgrade = await page2.evaluate(async () => ({
      cacheKeys: await caches.keys(),
      consent: localStorage.getItem('sss-academy-server-translation-consent'),
      done: state.done,
      libraryDone: state.libraryDone,
      bankWrong: state.bankWrong,
      bookmarks: state.bookmarks,
      historyLen: (state.bankHistory || []).length,
      note: state.notes?.['L-D1-01'],
      highlightsLen: (state.highlights || []).length,
      expressionsLen: (state.expressions || []).length,
      cramChecked: Array.isArray(state.resourceChecks) && state.resourceChecks.includes('0:stage-layer-check') && state.resourceChecks.includes('0:livrps-order-check'),
      theme: state.theme,
      readingSize: state.readingSize
    }));

    expect(afterUpgrade.cacheKeys).toContain('sss-academy-v32');
    expect(afterUpgrade.cacheKeys).not.toContain('sss-academy-v30');
    expect(afterUpgrade.consent).toBe('granted');
    expect(afterUpgrade.done).toEqual([0, 1, 2, 3]);
    expect(afterUpgrade.libraryDone).toEqual(['L-D1-01', 'L-D1-02', 'L-D2-01']);
    expect(afterUpgrade.bankWrong).toEqual(['Q-D1-001', 'QM-10-001']);
    expect(afterUpgrade.bookmarks).toEqual(['Q-D2-003', 'QM-01-009']);
    expect(afterUpgrade.historyLen).toBe(1);
    expect(afterUpgrade.note).toBe('v30에서 작성한 Stage/Layer 메모');
    expect(afterUpgrade.highlightsLen).toBe(1);
    expect(afterUpgrade.expressionsLen).toBe(1);
    expect(afterUpgrade.cramChecked).toBe(true);
    expect(afterUpgrade.theme).toBe('light');
    expect(afterUpgrade.readingSize).toBe('large');

    // Step 4: v32 캐시만으로 오프라인 30레슨·850문항 로드 검증
    await context.setOffline(true);
    await page2.reload();
    const offlineCheck = await page2.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      return { lessons: library.length, practice: bank.length, totalPool: reviewPool().length };
    });
    await context.setOffline(false);
    await context.close();

    expect(offlineCheck).toEqual({ lessons: 30, practice: 300, totalPool: 850 });
  });

  test('[PR42-04][High] 신규 사용자 이용 가이드 7개 기능 카드 및 7개 바로가기 전수 검증', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));

    // 1. 신규 사용자 홈 → "사진형 이용 가이드 보기" 진입 확인
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const guideBtn = page.locator('#app button', { hasText: '사진형 이용 가이드 보기' });
    await expect(guideBtn).toBeVisible();
    await guideBtn.click();

    await expect(page.locator('#app h1')).toContainText('아카데미 이용 가이드');
    const sections = page.locator('#app section.guide-feature');
    await expect(sections).toHaveCount(7);

    // 모바일 390px 및 320px 가로 오버플로우 0 검증
    const overflow390 = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow390).toBe(false);
    await page.setViewportSize({ width: 320, height: 640 });
    const overflow320 = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow320).toBe(false);
    await page.setViewportSize({ width: 390, height: 844 });

    // 각 7개 기능 카드의 제목, 3개 예시 행, 바로가기 버튼 이동 및 뒤로가기 복귀 검증
    const expectedTargets = [
      { title: '01 · 학습 로드맵', expectText: /학습 로드맵|OpenUSD/ },
      { title: '02 · 문제 풀이와 실전 시험', expectText: /실전 평가 모의고사|10회/ },
      { title: '03 · 학습 분석과 오답 복습', expectText: /학습 분석|시험 준비도/ },
      { title: '04 · 개인 학습 공간', expectText: /내 학습 공간|학습 노트/ },
      { title: '05 · 한영 통합 검색', expectText: /통합 학습 검색/ },
      { title: '06 · 시험 준비와 학습 자료', expectText: /학습 자료실|핵심 요약집/ },
      { title: '07 · 설정 및 앱 설치', expectText: /설정|시험 일정/ }
    ];

    for (let i = 0; i < expectedTargets.length; i++) {
      await expect(page.locator('#app h1')).toContainText('아카데미 이용 가이드');
      const card = page.locator('#app section.guide-feature').nth(i);
      await expect(card.locator('h2')).toContainText(expectedTargets[i].title);
      await expect(card.locator('.guide-preview-row')).toHaveCount(3);
      await card.locator('button', { hasText: '기능 열기 →' }).click();
      await expect(page.locator('#app')).toContainText(expectedTargets[i].expectText);
      await page.goBack();
      await expect(page.locator('#app h1')).toContainText('아카데미 이용 가이드');
    }

    // 기존 사용자(학습 이력 보유) 홈에서도 "아카데미 이용 가이드" 접근 가능 확인
    await page.evaluate(() => {
      state.onboarded = true;
      save();
      home();
    });
    await expect(page.locator('#app button', { hasText: '아카데미 이용 가이드' })).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('[PR42-05][High] 통합 검색 뒤로가기(routeSub/popstate) 및 시험 결과 분석(응답 문항 정답률·미응답) 검증', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));

    await page.goto('/');
    // 1. 통합 검색 → 레슨 클릭 → 브라우저 뒤로가기 → 검색 화면 정상 복귀
    await page.evaluate(() => productSearchPage());
    await expect(page.locator('#productSearchInput')).toBeVisible();
    await page.fill('#productSearchInput', 'Stage');
    const firstResultBtn = page.locator('#productSearchResults button').first();
    await expect(firstResultBtn).toBeVisible();
    await firstResultBtn.click();
    await expect(page.locator('#productSearchInput')).toHaveCount(0);

    await page.goBack();
    await expect(page.locator('#productSearchInput')).toBeVisible();
    const searchView = await page.evaluate(() => history.state?.view);
    expect(searchView).toBe('search');

    // 2. 시험 결과 분석: 부분 응답(정답 1, 오답 1, 미응답 53) → 응답 문항 정답률 50%, 미응답 구분 검증
    await page.evaluate(async () => {
      await loadBank();
      startBank(true, null, 'M1');
      const c0 = bankRun.orders[0].findIndex(o => o.correct);
      chooseBank(c0); // 1번 정답
      jumpBank(1);
      const w1 = bankRun.orders[1].findIndex(o => !o.correct);
      chooseBank(w1); // 2번 오답
      finishBank();
    });
    await expect(page.locator('#app h1')).toContainText('학습 결과');
    await expect(page.locator('#app')).toContainText('1/55');
    await expect(page.locator('#app')).toContainText('1 · 53');
    await expect(page.locator('#app')).toContainText('응답 문항 정답률: 50%');
    await expect(page.locator('#app')).toContainText('영역별 학습 성과');

    // 3. 시험 결과 분석: 전원 미응답(0/55) → NaN 없이 '미응답' 표시 검증
    await page.evaluate(async () => {
      startBank(true, null, 'M2');
      finishBank();
    });
    await expect(page.locator('#app')).toContainText('응답 문항 정답률: 미응답');
    await expect(page.locator('#app')).not.toContainText('NaN');

    // 4. 학습 분석(report) 화면 정상 렌더링 검증
    await page.evaluate(() => report());
    await expect(page.locator('#app')).toContainText('시험 준비도 점검');
    await expect(page.locator('#app')).toContainText('최근 7일');
    expect(pageErrors).toEqual([]);
  });

  test('[PR42-06][Medium] 신규 이용 가이드용 실제 앱 화면 캡처 18종 확보 (모바일 390px + 데스크톱 1280px)', async ({ page }) => {
    // 깔끔하고 현실적인 학습자 샘플 데이터로 각 화면 캡처
    const todayIso = new Date().toISOString().slice(0, 10);
    const d1 = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const d2 = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
    const realisticState = {
      done: [0, 1, 2, 3, 4],
      wrong: [],
      total: 80,
      right: 68,
      target: '2027-01-05',
      period: 30,
      libraryDone: ['L-D1-01', 'L-D1-02', 'L-D1-03', 'L-D2-01', 'L-D2-02', 'L-D3-01'],
      bankWrong: ['Q-D2-004', 'Q-D3-007', 'QM-01-009'],
      bookmarks: ['Q-D1-002', 'Q-D2-004', 'QM-01-009'],
      bankHistory: [
        { sessionId: 'g-1', date: d2, time: '20:10', form: 'M1', correct: 41, total: 55, timed: true, scores: { D1: { correct: 12, total: 15 }, D2: { correct: 10, total: 14 }, D3: { correct: 9, total: 13 }, D4: { correct: 10, total: 13 } } },
        { sessionId: 'g-2', date: d1, time: '19:45', form: 'M2', correct: 45, total: 55, timed: true, scores: { D1: { correct: 13, total: 15 }, D2: { correct: 11, total: 14 }, D3: { correct: 10, total: 13 }, D4: { correct: 11, total: 13 } } },
        { sessionId: 'g-3', date: todayIso, time: '10:00', form: 'M3', correct: 48, total: 55, timed: true, scores: { D1: { correct: 14, total: 15 }, D2: { correct: 12, total: 14 }, D3: { correct: 11, total: 13 }, D4: { correct: 11, total: 13 } } }
      ],
      notes: {
        'L-D1-01': 'Stage는 여러 Layer를 LIVRPS 규칙으로 합성한 최종 씬 그래프.',
        'L-D2-02': 'LIVRPS 순서: Local > Inherits > VariantSets > References > Payloads > Specializes.'
      },
      highlights: [
        { lesson: 'L-D1-01', field: 'ko', start: 0, end: 19, quote: 'USD Stage와 Layer 구조' }
      ],
      expressions: [
        { text: 'LIVRPS', question: 'L-D2-02', created: Date.now() - 3600000, source: 'LIVRPS determines opinion strength order.', ko: '합성 우선순위 규칙', translation: '의견 우선순위 규칙 (Local > Inherits > VariantSets > References > Payloads > Specializes)' },
        { text: 'Payload', question: 'L-D2-03', created: Date.now() - 1800000, source: 'Payloads enable deferred loading of heavy geometry.', ko: '지연 로딩 아크', translation: '대용량 에셋을 필요할 때만 불러오는 지연 로딩 합성 아크' }
      ],
      resourceChecks: ['0:stage-layer-check', '0:livrps-order-check', '0:hydra-flow-check'],
      questionLanguage: 'both',
      readingSize: 'normal',
      theme: 'light',
      onboarded: true
    };

    await page.addInitScript(data => {
      localStorage.setItem('sss-academy-v1', JSON.stringify(data));
      localStorage.setItem('sss-academy-update-seen:applied:rc-2026.12.12.3', '1');
    }, realisticState);

    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();

    const capturePair = async (name, setupFn) => {
      for (const [label, vp] of [['390', { width: 390, height: 844 }], ['1280', { width: 1280, height: 800 }]]) {
        await page.setViewportSize(vp);
        await setupFn();
        await page.waitForTimeout(200);
        await page.screenshot({ path: path.join(GUIDE_SHOT_DIR, `${name}-${label}.png`), fullPage: false });
      }
    };

    // 00. 이용 가이드 페이지
    await capturePair('00-user-guide', async () => {
      await page.evaluate(() => productGuidePage());
      await expect(page.locator('#app h1')).toContainText('아카데미 이용 가이드');
    });

    // 01. 학습 로드맵
    await capturePair('01-roadmap', async () => {
      await page.evaluate(() => road());
      await expect(page.locator('#app')).toContainText('OpenUSD');
    });

    // 02a. 문제 풀이와 실전 시험 (시험 메뉴)
    await capturePair('02a-exam-menu', async () => {
      await page.evaluate(async () => { await bankMenu(); });
      await expect(page.locator('#app')).toContainText('실전 평가 10회');
    });

    // 02b. 문제 풀이와 실전 시험 (실전 모의고사 진행 화면)
    await capturePair('02b-exam-active', async () => {
      await page.evaluate(async () => {
        await loadBank();
        startBank(true, null, 'M1');
      });
      await expect(page.locator('.quiz-position')).toContainText('1 / 55');
    });

    // 03. 학습 분석과 오답 복습
    await capturePair('03-analytics-report', async () => {
      await page.evaluate(() => {
        clearInterval(bankTimer); bankRun = null; state.bankDraft = null; save();
        report();
      });
      await expect(page.locator('#app')).toContainText('시험 준비도 점검');
    });

    // 04. 개인 학습 공간
    await capturePair('04-workspace', async () => {
      await page.evaluate(() => workspacePage());
      await expect(page.locator('#app')).toContainText('나의 학습 공간');
    });

    // 05. 한영 통합 검색
    await capturePair('05-unified-search', async () => {
      await page.evaluate(async () => { await productSearchPage(); });
      await page.fill('#productSearchInput', 'Stage');
      await expect(page.locator('#productSearchResults button').first()).toBeVisible();
    });

    // 06. 시험 준비와 학습 자료
    await capturePair('06-resources', async () => {
      await page.evaluate(() => resourceLibrary());
      await expect(page.locator('#app')).toContainText('핵심 요약집');
    });

    // 07. 설정 및 앱 설치
    await capturePair('07-settings-install', async () => {
      await page.evaluate(() => settings());
      await expect(page.locator('#app')).toContainText('시험 일정');
    });

    // 08. 홈 대시보드 (전용 10회 · 550문항 반영 확인)
    await capturePair('08-home-dashboard', async () => {
      await page.evaluate(() => home());
      await expect(page.locator('#app')).toContainText('전용 10회 · 550문항');
    });

    const files = fs.readdirSync(GUIDE_SHOT_DIR).filter(f => f.endsWith('.png'));
    expect(files.length).toBeGreaterThanOrEqual(18);
  });
});
