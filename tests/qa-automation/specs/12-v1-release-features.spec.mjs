import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');
const SHOT_DIR = path.join(REPO_ROOT, 'qa/v1-signoff-evidence/screens');
fs.mkdirSync(SHOT_DIR, { recursive: true });

test.describe('6차 업무 — v1.0.0 추가 개발 기능 정밀 검증 (22a252d)', () => {
  test('[V1-01][High] 시험 준비도 분석: 미응시, 취약 영역, 잘못된 데이터, 대량 기록', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const res = await page.evaluate(() => {
      const empty = productReadiness([], domainNames);
      const mixed = productReadiness([
        { scores: { D1: { correct: 2, total: 5 }, D2: { correct: 8, total: 10 }, D3: { correct: 9, total: 3 }, D4: { correct: 0, total: 0 } } }
      ], domainNames);
      const bulkHist = Array.from({ length: 120 }, () => ({
        scores: { D1: { correct: 14, total: 15 }, D2: { correct: 10, total: 14 }, D3: { correct: 6, total: 13 }, D4: { correct: 12, total: 13 } }
      }));
      const bulk = productReadiness(bulkHist, domainNames);

      state.bankHistory = [{ sessionId: 'r-1', date: today(), time: '09:00', correct: 10, total: 15, scores: { D1: { correct: 2, total: 5 }, D2: { correct: 8, total: 10 } } }];
      save();
      bankReport();
      const hasPanel = document.getElementById('app')?.textContent?.includes('준비도') || Boolean(document.querySelector('.product-panel'));
      return { empty, mixed, bulk, hasPanel };
    });

    await page.screenshot({ path: path.join(SHOT_DIR, 'v1-readiness-390-dark.png'), fullPage: false });
    expect(res.empty.covered).toBe(0);
    expect(res.empty.weak).toBe(null);
    expect(res.mixed.covered).toBe(2);
    expect(res.mixed.weak.d).toBe('D1');
    expect(res.mixed.rows.find(r => r.d === 'D3')?.pct).toBe(null);
    expect(res.bulk.covered).toBe(4);
    expect(res.bulk.weak.d).toBe('D3');
    expect(res.hasPanel).toBe(true);
  });

  test('[V1-02][High] 한영 통합 검색: 한글·영어·복합·전각·특수문자·빈 검색·결과 이동 및 뒤로가기', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      state.expressions = [{ text: 'LayerStack', question: 'L-D1-01', created: Date.now(), source: 'LayerStack holds layers.', ko: '레이어스택' }];
      state.notes = { 'L-D1-01': 'USD 컴포지션 핵심 메모' };
      save();
      await productSearchPage();
    });
    await expect(page.locator('#app input[type="search"], #app input').first()).toBeVisible();

    // 한글 / 영어 / 전각 / 복합 / 특수문자 / 빈 검색 테스트
    const matchChecks = await page.evaluate(() => ({
      ko: productSearchMatches('레이어', ['스테이지와 레이어']),
      en: productSearchMatches('stage', ['Stage Composition']),
      fullwidth: productSearchMatches('ＳＴＡＧＥ', ['Stage']),
      compound: productSearchMatches('stage 레이어', ['Stage', '레이어 구성']),
      special: productSearchMatches('<script>(.*)[?]', ['일반 텍스트']),
      empty: productSearchMatches('   ', ['Stage'])
    }));
    expect(matchChecks.ko).toBe(true);
    expect(matchChecks.en).toBe(true);
    expect(matchChecks.fullwidth).toBe(true);
    expect(matchChecks.compound).toBe(true);
    expect(matchChecks.special).toBe(false);

    // 실제 입력창에 검색어 입력 → 결과 클릭 이동 → 브라우저 뒤로가기
    const searchInput = page.locator('#app input[type="search"], #app input').first();
    await searchInput.fill('Stage 레이어');
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SHOT_DIR, 'v1-search-390-dark.png'), fullPage: false });

    const firstResultBtn = page.locator('#app button[onclick*="libraryLesson("], #app button[onclick*="expressionsPage"]').first();
    await expect(firstResultBtn).toBeVisible();
    await firstResultBtn.click();
    await page.waitForTimeout(150);
    const landedView = await page.evaluate(() => history.state?.view);
    expect(['lesson', 'expressions']).toContain(landedView);

    await page.goBack();
    await page.waitForTimeout(150);
    // 특수문자 & 빈 검색 입력 시 크래시 없음
    const inputAfterBack = page.locator('#app input[type="search"], #app input').first();
    if (await inputAfterBack.count()) {
      await inputAfterBack.fill('<script>alert(1)</script> [.*]?');
      await page.waitForTimeout(80);
      await inputAfterBack.fill('');
      await page.waitForTimeout(80);
    }
    expect(pageErrors).toEqual([]);
  });

  test('[V1-03][High] 스마트 맞춤 복습: 오답 우선, 취약 영역 추천, 신규 사용자 분기', async ({ page }) => {
    await page.goto('/');
    const branches = await page.evaluate(() => ({
      newUser: productReviewPriority({}, domainNames),
      wrongFirst: productReviewPriority({ bankWrong: ['Q-D1-001'], bankHistory: [{ scores: { D2: { correct: 1, total: 5 } } }] }, domainNames),
      weakDomain: productReviewPriority({ bankWrong: [], bankHistory: [{ scores: { D1: { correct: 9, total: 10 }, D2: { correct: 2, total: 5 } } }] }, domainNames)
    }));

    expect(branches.newUser.kind).toBe('lesson');
    expect(branches.wrongFirst.kind).toBe('wrong');
    expect(branches.weakDomain.kind).toBe('domain');
    expect(branches.weakDomain.domain).toBe('D2');
  });

  test('[V1-04][High] 실전 시험 UX: 미응답·검토 바로가기, 타이머, 자동 저장, 시험 종료', async ({ page }) => {
    page.on('dialog', async d => d.accept());
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadBank();
      startBank(true, null, 'M1');
    });

    await expect(page.locator('#bankClock')).toContainText(':');
    await expect(page.locator('#app button', { hasText: /미응답 \d+개 이동/ })).toBeVisible();
    const flagBtn = page.locator('#app button', { hasText: /검토/ }).first();
    await flagBtn.click();
    // 1번 응답 후 미응답 바로가기 클릭 → 2번 문항으로 이동
    await page.locator('.answer-pick').first().click();
    await page.locator('#app button', { hasText: /미응답 \d+개 이동/ }).click();
    await expect(page.locator('.quiz-position')).toContainText('2 / 55');

    // 검토 문항 바로가기 → 1번 문항 복귀
    await page.locator('#app button', { hasText: /검토 1개 이동/ }).click();
    await expect(page.locator('.quiz-position')).toContainText('1 / 55');
    await page.screenshot({ path: path.join(SHOT_DIR, 'v1-exam-ux-390-dark.png'), fullPage: false });

    // 자동 저장(bankDraft) 확인 + 시험 종료 → bankResult
    const hasDraft = await page.evaluate(() => Boolean(state.bankDraft && Object.keys(state.bankDraft.answers || {}).length >= 1));
    expect(hasDraft).toBe(true);

    await page.evaluate(() => finishBank());
    await expect(page.locator('#app h1')).toContainText('학습 결과');
  });

  test('[V1-05][High] 신규 사용자 온보딩 버튼 이동 및 기존 사용자 미표시 여부', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    // 신규 사용자(onboarded 미설정)에게 온보딩 진입점 표시
    const newOnboardingVisible = await page.evaluate(() => Boolean(document.getElementById('app')?.textContent?.includes('02 · 첫 레슨 학습') || document.getElementById('app')?.textContent?.includes('나만의 학습 계획')));
    expect(newOnboardingVisible).toBe(true);
    await page.screenshot({ path: path.join(SHOT_DIR, 'v1-onboarding-390-dark.png'), fullPage: false });

    // 온보딩 3개 버튼 각각 이동 확인 (01 설정, 02 로드맵, 03 자료실)
    for (const [label, expectedView] of [
      ['01 · 시험 일정 설정', 'settings'],
      ['02 · 첫 레슨 학습', 'road'],
      ['03 · 학습 가이드 확인', 'resources']
    ]) {
      await page.evaluate(() => home());
      await page.locator('#app button', { hasText: label }).click();
      await page.waitForTimeout(150);
      expect(await page.evaluate(() => history.state?.view)).toBe(expectedView);
    }

    // 기존 사용자(onboarded: true + 완료 기록 존재)에서는 온보딩 가이드 미표시
    await page.evaluate(async () => {
      state.onboarded = true;
      state.libraryDone = ['L-D1-01'];
      save();
      await home();
    });
    const stillShowsOnboarding = await page.evaluate(() => document.getElementById('app')?.textContent?.includes('처음 시작하시나요?'));
    expect(stillShowsOnboarding).toBe(false);
  });

  test('[V1-06][High] 교육 과정 관리 구조(academyCourses): 레슨·문제은행·모의고사·이미지 로딩 검증', async ({ page }) => {
    await page.goto('/');
    const courseAudit = await page.evaluate(async () => {
      const active = academyCourse();
      const invalid = academyCourse('unknown');
      const proto = academyCourse('__proto__');
      await loadLibrary();
      await loadBank();
      const diagrams = ['L-D1-01', 'L-D2-02', 'L-D4-02'];
      const diagramChecks = [];
      for (const id of diagrams) {
        const idx = library.findIndex(l => l.id === id);
        libraryLesson(idx);
        await new Promise(r => setTimeout(r, 120));
        const img = document.querySelector('#app img');
        diagramChecks.push({ id, loaded: Boolean(img && img.complete && img.naturalWidth > 0) });
      }
      await home();
      const homeImgsOk = [...document.querySelectorAll('img')].every(img => img.complete && img.naturalWidth > 0);
      return {
        courseId: active?.id,
        lessonsPath: active?.lessons,
        invalid,
        proto,
        lessonsCount: library.length,
        practiceCount: bank.length,
        mockPoolCount: reviewPool().length,
        diagramChecks,
        homeImgsOk
      };
    });

    expect(courseAudit.lessonsPath).toBe('content/associate-v2/lessons.json');
    expect(courseAudit.invalid).toBe(null);
    expect(courseAudit.proto).toBe(null);
    expect(courseAudit.lessonsCount).toBe(30);
    expect(courseAudit.practiceCount).toBe(Number(process.env.QA_EXPECTED_PRACTICE || 200));
    expect(courseAudit.mockPoolCount).toBe(Number(process.env.QA_EXPECTED_TOTAL || 310));
    expect(courseAudit.diagramChecks.every(d => d.loaded)).toBe(true);
    expect(courseAudit.homeImgsOk).toBe(true);
  });

  test('[V1-07][Medium] 디자인 시스템: 모바일(320/390/430)·PC(1280) × 다크/라이트 가로 넘침 및 증빙 캡처', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      const d = today();
      state.libraryDone = ['L-D1-01', 'L-D1-02'];
      state.studyDays = { [d]: ['L-D1-01', 'L-D1-02'] };
      state.bankHistory = [{ sessionId: 'ds-1', date: d, time: '09:00', correct: 8, total: 10, scores: { D1: { correct: 8, total: 10 } } }];
      save();
      await home();
    });

    const overflows = [];
    for (const theme of ['dark', 'light']) {
      await page.evaluate(t => { setTheme(t); home(); }, theme);
      for (const [label, w, h] of [['320', 320, 568], ['390', 390, 844], ['430', 430, 932], ['1280', 1280, 800]]) {
        await page.setViewportSize({ width: w, height: h });
        await page.waitForTimeout(120);
        const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        if (ov) overflows.push(`${theme}/${label}`);
        if ((label === '390' && (theme === 'dark' || theme === 'light')) || (label === '1280' && theme === 'dark')) {
          await page.screenshot({ path: path.join(SHOT_DIR, `v1-home-${label}-${theme}.png`), fullPage: false });
        }
      }
    }
    expect(overflows).toEqual([]);
  });

  test('[V1-08][Medium] TASK 03 — 클라우드 계정 비활성(enabled:false) 시 사용자 혼동·오류 없는 안내 확인', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(() => accountPage());
    await page.waitForTimeout(150);
    const ui = await page.evaluate(() => ({
      cloudEnabled: Boolean(window.ACADEMY_CLOUD_CONFIG?.enabled),
      heading: document.querySelector('#app h1')?.textContent || '',
      body: document.getElementById('app')?.textContent || '',
      hasBrokenLoginSubmit: Boolean(document.querySelector('#accountEmail:not([disabled])'))
    }));
    await page.screenshot({ path: path.join(SHOT_DIR, 'v1-cloud-disabled-390-dark.png'), fullPage: false });

    expect(pageErrors).toEqual([]);
    expect(ui.cloudEnabled).toBe(false);
    expect(ui.body).toMatch(/준비|연결되지|이 기기|비회원|백업/);
    expect(ui.hasBrokenLoginSubmit).toBe(false);
  });
});
