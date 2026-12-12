import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');
const SHOT_DIR = path.join(REPO_ROOT, 'qa/pr41-evidence/screens');
fs.mkdirSync(SHOT_DIR, { recursive: true });

test.describe('PR #41 — 850문항 확장·모의고사 10회·제품 완성도 정밀 검증', () => {
  test('[PQ-01][Critical] 850문항(연습 300 + 모의 550) 전량 로드, 중복 0건 및 코드 문항 렌더링', async ({ page }) => {
    await page.goto('/');
    const stats = await page.evaluate(async () => {
      const t0 = performance.now();
      await loadBank();
      const loadBankMs = Math.round(performance.now() - t0);
      const pool = reviewPool();
      const uniqueIds = new Set(pool.map(q => q.id));
      const codeQs = pool.filter(q => q.code && q.code.source);
      const m10Code = pool.find(q => q.id.startsWith('QM-10-') && q.code?.source) || pool.find(q => q.id === 'QM-01-009');
      newBankSession({ qs: [m10Code], orders: [m10Code.options], answers: {}, pos: 0, timed: false, end: 0, started: Date.now(), source: 'bank' });
      bankScreen();
      const codeRendered = Boolean(document.querySelector('figure.question-code pre code, .question-code pre code'));
      return {
        loadBankMs,
        practiceCount: bank.length,
        totalPool: pool.length,
        uniqueCount: uniqueIds.size,
        codeQuestionsTotal: codeQs.length,
        codeRendered,
        memUsedMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(2) : null
      };
    });

    expect(stats.practiceCount).toBe(300);
    expect(stats.totalPool).toBe(850);
    expect(stats.uniqueCount).toBe(850);
    expect(stats.codeQuestionsTotal).toBeGreaterThanOrEqual(40);
    expect(stats.codeRendered).toBe(true);
    expect(stats.loadBankMs).toBeLessThan(3000);
  });

  test('[PQ-02][Critical] 모의고사 1~10회(M1~M10) 전체 출제, 55문항·영역 배분 및 채점 검증', async ({ page }) => {
    await page.goto('/');
    const results = await page.evaluate(async () => {
      await loadBank();
      const forms = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10'];
      const out = [];
      for (const f of forms) {
        startBank(true, null, f);
        const qs = bankRun?.qs || [];
        const quotas = {
          D1: qs.filter(q => q.domainId === 'D1').length,
          D2: qs.filter(q => q.domainId === 'D2').length,
          D3: qs.filter(q => q.domainId === 'D3').length,
          D4: qs.filter(q => q.domainId === 'D4').length
        };
        const uniqueQ = new Set(qs.map(q => q.id)).size;
        // 1번 문항 정답 선택 후 제출 → 채점 확인
        const correctIdx = bankRun.orders[0].findIndex(o => o.correct);
        chooseBank(correctIdx);
        finishBank();
        const last = state.bankHistory[state.bankHistory.length - 1];
        out.push({ form: f, total: qs.length, uniqueQ, quotas, scoredCorrect: last?.correct, scoredTotal: last?.total, recordedForm: last?.form });
      }
      return out;
    });

    expect(results.length).toBe(10);
    for (const r of results) {
      expect(r.total, `${r.form} total`).toBe(55);
      expect(r.uniqueQ, `${r.form} unique`).toBe(55);
      expect(r.quotas, `${r.form} quotas`).toEqual({ D1: 15, D2: 14, D3: 13, D4: 13 });
      expect(r.scoredCorrect, `${r.form} score`).toBe(1);
      expect(r.scoredTotal).toBe(55);
      expect(r.recordedForm).toBe(r.form);
    }
  });

  test('[PQ-03][High] 시간 만료 자동 제출, 미응답·검토 표시·제출 및 결과 화면 검증', async ({ page }) => {
    await page.goto('/');
    const res = await page.evaluate(async () => {
      await loadBank();
      startBank(true, null, 'M10');
      chooseBank(0);
      toggleBankFlag();
      // 마감 시간을 과거로 설정 후 bankClock() 호출 → 자동 제출 트리거 검증
      bankRun.end = Date.now() - 1000;
      bankClock();
      return {
        runCleared: bankRun === null,
        draftCleared: state.bankDraft === null,
        landedView: history.state?.view,
        lastForm: state.bankHistory?.[state.bankHistory.length - 1]?.form,
        hasResultHeading: document.querySelector('#app h1')?.textContent?.includes('학습 결과')
      };
    });

    expect(res.runCleared).toBe(true);
    expect(res.draftCleared).toBe(true);
    expect(res.landedView).toBe('bankResult');
    expect(res.lastForm).toBe('M10');
    expect(res.hasResultHeading).toBe(true);
  });

  test('[PQ-04][Critical] 기존 M1/M2 미제출 드래프트 호환성 + 신규 M10 저장·새로고침·완전 재실행 복원', async ({ page, context }) => {
    await page.goto('/');
    // 1. 기존 M1/M2 미제출 드래프트 생성 및 복원 호환 확인
    const m1Restored = await page.evaluate(async () => {
      await loadBank();
      startBank(true, null, 'M1');
      chooseBank(0);
      jumpBank(4);
      chooseBank(1);
      const savedDraft = JSON.parse(JSON.stringify(state.bankDraft));
      const pool = reviewPool();
      const restored = restoreBankDraft(savedDraft, pool);
      clearInterval(bankTimer); bankRun = null; state.bankDraft = null; save();
      return { form: restored?.form, pos: restored?.pos, answered: Object.keys(restored?.answers || {}).length };
    });
    expect(m1Restored).toEqual({ form: 'M1', pos: 4, answered: 2 });

    // 2. 신규 M10 시험 진행 중 새로고침 + 앱 완전 재실행(Cold Restart) 복원 검증
    await page.evaluate(async () => {
      startBank(true, null, 'M10');
      chooseBank(0);
      jumpBank(6);
      chooseBank(2);
      toggleBankFlag();
      persistBankDraft();
      captureRouteScroll();
    });

    await page.reload();
    await expect(page.locator('.quiz-position')).toContainText('7 / 55');
    const afterReload = await page.evaluate(() => ({
      form: bankRun?.form,
      pos: bankRun?.pos,
      answered: Object.keys(bankRun?.answers || {}).length,
      flags: bankRun?.flags || []
    }));
    expect(afterReload).toEqual({ form: 'M10', pos: 6, answered: 2, flags: [6] });

    // 앱 완전 종료 후 새 탭 재실행(Cold Restart)
    const freshTab = await context.newPage();
    await freshTab.goto('/');
    await expect(freshTab.locator('.quiz-position')).toContainText('7 / 55');
    const afterCold = await freshTab.evaluate(() => ({
      form: bankRun?.form,
      pos: bankRun?.pos,
      answered: Object.keys(bankRun?.answers || {}).length
    }));
    await freshTab.close();
    expect(afterCold).toEqual({ form: 'M10', pos: 6, answered: 2 });
  });

  test('[PQ-05][High] 시험 메뉴 1~10회 전체 UI 노출, 라벨 가독성 및 모바일·PC 증빙 캡처', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => { await bankMenu(); });
    await expect(page.locator('#app')).toContainText('10회');
    await page.screenshot({ path: path.join(SHOT_DIR, 'pq-exam-menu-10forms-390.png'), fullPage: false });

    const menuAudit = await page.evaluate(() => {
      const mBtns = [...document.querySelectorAll('#app button[onclick^="startFixedMock(\'M"]')];
      const overflow390 = document.documentElement.scrollWidth > window.innerWidth + 1;
      return { count: mBtns.length, overflow390, labels: mBtns.map(b => b.textContent.replace(/\s+/g, ' ').trim()) };
    });
    expect(menuAudit.count).toBe(10);
    expect(menuAudit.overflow390).toBe(false);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SHOT_DIR, 'pq-exam-menu-10forms-1280.png'), fullPage: false });

    // M10 실제 진입 화면 캡처
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => startBank(true, null, 'M10'));
    await expect(page.locator('.quiz-position')).toContainText('1 / 55');
    await page.screenshot({ path: path.join(SHOT_DIR, 'pq-m10-active-390.png'), fullPage: false });
  });

  test('[PQ-06][High] 신규 QM-10 문항 영어 단어장 저장·북마크·오답 등록/삭제·백업 복원', async ({ page }) => {
    page.on('dialog', async d => d.accept());
    await page.goto('/');
    const res = await page.evaluate(async () => {
      await loadBank();
      const q10 = reviewPool().find(q => q.id === 'QM-10-001');
      const cleanedExpr = cleanExpressions([
        { text: 'Composition Arc', question: q10.id, created: Date.now(), source: q10.stem, ko: q10.stemKo, translation: '컴포지션 아크' }
      ]);
      state.expressions = cleanedExpr;
      state.bookmarks = [q10.id];
      state.bankWrong = [q10.id];
      save();
      const roundTrip = cleanState(JSON.parse(JSON.stringify(state)));
      return {
        q10Exists: Boolean(q10),
        exprKept: roundTrip.expressions.length === 1 && roundTrip.expressions[0].question === 'QM-10-001',
        bookmarkKept: roundTrip.bookmarks.includes('QM-10-001'),
        wrongKept: roundTrip.bankWrong.includes('QM-10-001')
      };
    });
    expect(res).toEqual({ q10Exists: true, exprKept: true, bookmarkKept: true, wrongKept: true });
  });

  test('[PQ-07][Medium] 850문항 로드 후 100회 반복 화면 전환 메모리 안정성 측정', async ({ page }) => {
    await page.goto('/');
    const memStats = await page.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      const readMB = () => (performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(2) : null);
      const startMB = readMB();
      const t0 = performance.now();
      const views = [() => home(), () => detailedRoad(), () => bankMenu(), () => bankWrongPage(), () => bankReport()];
      for (let i = 0; i < 20; i++) for (const v of views) await v();
      const endMB = readMB();
      return {
        switches: 100,
        elapsedMs: Math.round(performance.now() - t0),
        startMB,
        endMB,
        deltaMB: startMB !== null && endMB !== null ? +(endMB - startMB).toFixed(2) : null
      };
    });
    expect(memStats.switches).toBe(100);
    if (memStats.deltaMB !== null) expect(memStats.deltaMB).toBeLessThan(40);
  });

  test('[PQ-08][Medium] UX 문구 정합성 감사: 850문항·10회 확장 후 구형 문구("전용 2회") 및 버전 갱신 점검', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    const audit = await page.evaluate(async () => {
      const homeText = document.getElementById('app')?.textContent || '';
      await bankMenu();
      const bankMenuText = document.getElementById('app')?.textContent || '';
      const rel = await (await fetch('release.json', { cache: 'no-store' })).json();
      return {
        homeHasStale2MocksCopy: homeText.includes('전용 2회'),
        bankMenuHas10Mocks: bankMenuText.includes('10회'),
        releaseBuild: rel.build,
        releaseVersion: rel.version,
        runtimeBuild: ACADEMY_BUILD,
        runtimeVersion: ACADEMY_VERSION,
        versionBumpedBeyondPrevMain: rel.build !== 'beta-2026.12.12.2'
      };
    });

    // 정직하게 실제 UX/배포 정합성 결함을 탐지하도록 엄격 검증
    expect(audit.bankMenuHas10Mocks).toBe(true);
    expect(audit.homeHasStale2MocksCopy, 'PQ-UX-001: 홈 화면 학습 도구에 구형 문구("전용 2회")가 남아 있습니다 (실제는 전용 10회).').toBe(false);
    expect(audit.versionBumpedBeyondPrevMain, `PQ-DEP-001: release.json build(${audit.releaseBuild})가 기존 main(beta-2026.12.12.2)과 동일하여 기존 PWA 사용자가 업데이트 배너를 받지 못합니다.`).toBe(true);
  });
});
