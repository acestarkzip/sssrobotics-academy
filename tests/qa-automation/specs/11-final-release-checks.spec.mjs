import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');
const SHOT_DIR = path.join(REPO_ROOT, 'qa/final-evidence/screens');
fs.mkdirSync(SHOT_DIR, { recursive: true });

test.describe('5차 업무 — 출시 차단 오류 재검증 및 최신 GPT 기능 검증 (2689438)', () => {
  test('[FIN-01][Critical] RC-BUG-001 재검증: 7일·14일·30일 기간별 학습 전략 정상 진입 및 전환', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      await openResource(1);
    });
    await expect(page.locator('#studyPlanContent')).toBeVisible();
    await expect(page.locator('#app')).not.toContainText('자료를 불러오지 못했습니다');

    for (const days of [7, 14, 30]) {
      await page.locator('.plan-tabs button', { hasText: `${days}일` }).click();
      await expect(page.locator('#studyPlanContent')).toContainText(`${days}일`);
    }
    await page.screenshot({ path: path.join(SHOT_DIR, 'study-plan-390-dark.png'), fullPage: false });
    expect(pageErrors).toEqual([]);
  });

  test('[FIN-02][Critical] RC-BUG-002 재검증: 핵심 요약집 체크박스 24개 표시, 체크·해제, 저장 및 재실행 복원', async ({ page, context }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      await openResource(0);
    });

    async function openChecklistGroup(p) {
      const ch = p.locator('details.resource-chapter:has(input[data-check-key]) > summary').first();
      if (await ch.count()) await ch.click();
      const sub = p.locator('details.resource-subchapter:has(input[data-check-key]) > summary').first();
      if (await sub.count()) await sub.click();
    }
    await openChecklistGroup(page);

    const boxes = page.locator('input[data-check-key]');
    const count = await boxes.count();
    expect(count, '핵심 요약집 체크박스는 원문 27개(최소 24개 이상)가 모두 표시되어야 합니다.').toBe(27);

    // 1번 체크, 2번 체크 후 2번 해제 → 1번만 저장 확인
    const k0 = await boxes.nth(0).getAttribute('data-check-key');
    const k1 = await boxes.nth(1).getAttribute('data-check-key');
    await boxes.nth(0).check();
    await boxes.nth(1).check();
    await expect(boxes.nth(0)).toBeChecked();
    await expect(boxes.nth(1)).toBeChecked();
    await boxes.nth(1).uncheck();
    await expect(boxes.nth(1)).not.toBeChecked();

    await page.screenshot({ path: path.join(SHOT_DIR, 'cram-27-checkboxes-390-dark.png'), fullPage: false });

    // 새로고침 후 복원 확인
    await page.reload();
    await openChecklistGroup(page);
    await expect(page.locator(`input[data-check-key="${k0}"]`)).toBeChecked();
    await expect(page.locator(`input[data-check-key="${k1}"]`)).not.toBeChecked();

    // 앱 완전 재실행(새 탭 Cold Restart) 후 복원 확인
    const freshTab = await context.newPage();
    await freshTab.goto('/');
    await freshTab.evaluate(async () => { await loadLibrary(); await openResource(0); });
    await openChecklistGroup(freshTab);
    await expect(freshTab.locator(`input[data-check-key="${k0}"]`)).toBeChecked();
    await expect(freshTab.locator(`input[data-check-key="${k1}"]`)).not.toBeChecked();
    await freshTab.close();
  });

  test('[FIN-03][Low] RC-BUG-003 재검증: 브랜드 홈(.brand-home) 접근성 레이블 검증', async ({ page }) => {
    await page.goto('/');
    const brand = await page.evaluate(() => {
      const btn = document.querySelector('button.brand-home');
      const visible = (btn?.textContent || '').replace(/\s+/g, ' ').trim();
      const ariaLabel = btn?.getAttribute('aria-label');
      const title = btn?.getAttribute('title');
      const ok = !ariaLabel || ariaLabel.includes(visible.split(' ')[0]);
      return { visible, ariaLabel, title, ok };
    });
    expect(brand.ok, `RC-BUG-003: .brand-home aria-label("${brand.ariaLabel}")이 가시 텍스트("${brand.visible}")와 불일치`).toBe(true);
  });

  test('[FIN-04][High] 홈 대시보드 추천 학습(productNextStudy) 및 바로가기 동작', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      const d = today();
      state.libraryDone = ['L-D1-01'];
      state.studyDays = { [d]: ['L-D1-01'] };
      state.bankHistory = [{ sessionId: 'fin-1', date: d, time: '09:00', correct: 7, total: 10, scores: { D1: { correct: 7, total: 10 } } }];
      save();
      await home();
    });
    const nextHtml = await page.evaluate(() => productNextStudy());
    expect(nextHtml.length).toBeGreaterThan(40);
    await page.screenshot({ path: path.join(SHOT_DIR, 'home-dashboard-390-dark.png'), fullPage: false });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SHOT_DIR, 'home-dashboard-1280-dark.png'), fullPage: false });

    // 추천 학습 버튼 클릭 시 대상 화면 정상 이동
    const recBtn = page.locator('.product-panel button').first();
    await expect(recBtn).toBeVisible();
    await recBtn.click();
    await expect(page.locator('#app h1')).toBeVisible();
  });

  test('[FIN-05][High] 개인 학습 공간 중복 버튼 제거 확인 및 카드별 이동 검증', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      state.expressions = [{ text: 'Stage', question: 'L-D1-01', created: Date.now(), source: 'Stage', ko: '스테이지' }];
      state.notes = { 'L-D1-01': '메모' };
      state.highlights = [{ lesson: 'L-D1-01', field: 'ko', start: 0, end: 3, quote: 'USD' }];
      state.bookmarks = ['Q-D1-001'];
      save();
      await workspacePage();
    });

    await page.screenshot({ path: path.join(SHOT_DIR, 'workspace-deduped-390-dark.png'), fullPage: false });

    // 중복 wide 버튼 제거 확인 (expressionsPage / notesPage / highlightsPage는 .product-tiles 내 각 1회만 존재)
    const dupCheck = await page.evaluate(() => ({
      exprBtns: document.querySelectorAll('#app button[onclick="expressionsPage()"]').length,
      noteBtns: document.querySelectorAll('#app button[onclick="notesPage()"]').length,
      hlBtns: document.querySelectorAll('#app button[onclick="highlightsPage()"]').length
    }));
    expect(dupCheck).toEqual({ exprBtns: 1, noteBtns: 1, hlBtns: 1 });

    // 카드별 클릭 이동 확인
    for (const [onclick, expectedView] of [
      ['expressionsPage()', 'expressions'],
      ['notesPage()', 'notes'],
      ['highlightsPage()', 'highlights']
    ]) {
      await page.evaluate(() => workspacePage());
      await page.locator(`#app .product-tiles button[onclick="${onclick}"]`).click();
      await page.waitForTimeout(150);
      const view = await page.evaluate(() => history.state?.view);
      expect(view).toBe(expectedView);
    }
  });

  test('[FIN-06][High] 최근 7일·30일 정답률과 제출 횟수 계산 (미응시 및 대량 기록 포함)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const stats = await page.evaluate(() => {
      const sample = [
        { date: '2026-12-12', total: 10, correct: 8 },
        { date: '2026-12-06', total: 30, correct: 12 }, // 7일 경계 포함 (합 20/40 = 50%, 2회)
        { date: '2026-12-05', total: 20, correct: 20 }, // 7일 제외, 30일 포함 (합 40/60 = 67%, 3회)
        { date: '2026-12-13', total: 10, correct: 10 }, // 미래 날짜 제외
        { date: '2026-12-12', total: 1, correct: 2 }    // 비정상(correct > total) 제외
      ];
      const p7 = productPeriodStats(sample, '2026-12-12', 7);
      const p30 = productPeriodStats(sample, '2026-12-12', 30);
      const empty30 = productPeriodStats([], '2026-12-12', 30);

      // 대량 학습 기록 (120회)
      const bulk = Array.from({ length: 120 }, (_, i) => ({ date: '2026-12-12', total: 55, correct: 44 }));
      const bulk30 = productPeriodStats(bulk, '2026-12-12', 30);

      // 리포트 UI 렌더링 확인
      state.bankHistory = sample.slice(0, 3).map((x, idx) => ({ ...x, sessionId: `p-${idx}`, time: '09:00', scores: { D1: { correct: x.correct, total: x.total } } }));
      save();
      bankReport();
      const reportHasPeriod = Boolean(document.getElementById('app')?.textContent?.includes('최근 7일') && document.getElementById('app')?.textContent?.includes('최근 30일'));
      return { p7, p30, empty30, bulk30, reportHasPeriod };
    });

    await page.screenshot({ path: path.join(SHOT_DIR, 'report-period-390-dark.png'), fullPage: false });

    expect(stats.p7.total).toBe(40);
    expect(stats.p7.correct).toBe(20);
    expect(stats.p7.sessions).toBe(2);
    expect(stats.p30.total).toBe(60);
    expect(stats.p30.correct).toBe(40);
    expect(stats.p30.sessions).toBe(3);
    expect(stats.empty30.sessions).toBe(0);
    expect(stats.empty30.total).toBe(0);
    expect(stats.bulk30.sessions).toBe(120);
    expect(stats.bulk30.total).toBe(6600);
    expect(stats.reportHasPeriod).toBe(true);
  });
});
