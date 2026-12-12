import { test, expect } from '@playwright/test';

test.describe('TASK 02 — 신규 GPT 기능 정밀 검증 (PR #39 e1d8692)', () => {
  test('[FEAT-01][High] 홈 대시보드 실제 학습 데이터 연동 (빈 상태 → 실데이터 반영)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();

    // 빈 학습 기록 상태에서도 대시보드·히트맵·학습공간 크래시 없이 렌더링
    const emptyCheck = await page.evaluate(() => ({
      hasActivity: Boolean(document.querySelector('.product-panel, .product-heatmap, .workspace-card')),
      doneLen: (state.libraryDone || []).length
    }));
    expect(emptyCheck.hasActivity).toBe(true);

    // 실제 학습 기록 주입 후 홈 대시보드 즉시 반영 확인
    const populated = await page.evaluate(async () => {
      await loadLibrary();
      const d = today();
      state.libraryDone = ['L-D1-01', 'L-D1-02', 'L-D1-03'];
      state.studyDays = { [d]: ['L-D1-01', 'L-D1-02', 'L-D1-03'] };
      state.bankHistory = [{ sessionId: 'rc-1', date: d, time: '09:00', correct: 8, total: 10, timed: false, scores: { D1: { correct: 8, total: 10 } } }];
      state.expressions = [{ text: 'Stage', question: 'L-D1-01', created: Date.now(), source: 'Stage', ko: '스테이지' }];
      state.notes = { 'L-D1-01': '테스트 노트' };
      save();
      await home();
      return {
        text: document.getElementById('app')?.textContent || '',
        hasHeatmap: Boolean(document.querySelector('.product-heatmap, [class*="heatmap"]'))
      };
    });
    expect(populated.text).toContain('80%');
    expect(populated.text).toContain('27'); // 남은 레슨 30 - 3 = 27
    expect(populated.hasHeatmap).toBe(true);
  });

  test('[FEAT-02][High] 최근 7일 가중 정답률 계산 정확성 및 리포트 차트 렌더링', async ({ page }) => {
    await page.goto('/');
    const calc = await page.evaluate(() => {
      const rows = productDailyAccuracy([
        { date: '2026-12-12', total: 10, correct: 8 },
        { date: '2026-12-12', total: 30, correct: 12 }, // 가중 평균 (8+12)/(10+30) = 50% (단순평균 60% 아님!)
        { date: '2026-12-11', total: 20, correct: 15 }, // 75%
        { date: '2026-12-12', total: 5, correct: 99 }   // 비정상(correct > total) 무시 확인
      ], '2026-12-12');
      state.bankHistory = [
        { sessionId: 'c1', date: today(), time: '09:00', correct: 8, total: 10, scores: { D1: { correct: 8, total: 10 } } },
        { sessionId: 'c2', date: today(), time: '09:10', correct: 12, total: 30, scores: { D1: { correct: 12, total: 30 } } }
      ];
      save();
      bankReport();
      return {
        len: rows.length,
        todayPct: rows[6].pct,
        todayTotal: rows[6].total,
        yesterdayPct: rows[5].pct,
        emptyDayPct: rows[0].pct,
        chartExists: Boolean(document.querySelector('.product-chart')),
        chartText: document.querySelector('.product-chart')?.textContent || ''
      };
    });

    expect(calc.len).toBe(7);
    expect(calc.todayPct).toBe(50);
    expect(calc.todayTotal).toBe(40);
    expect(calc.yesterdayPct).toBe(75);
    expect(calc.emptyDayPct).toBe(null);
    expect(calc.chartExists).toBe(true);
    expect(calc.chartText).toContain('50%');
  });

  test('[FEAT-03][High] 최근 28일 학습 활동 히트맵 계산 및 28셀 렌더링', async ({ page }) => {
    await page.goto('/');
    const hm = await page.evaluate(async () => {
      const d = today();
      const rows = productActivity({
        studyDays: { [d]: ['L-D1-01', 'L-D1-01', 'L-D1-02'] }, // 중복 제거 → 2레슨
        bankHistory: [{ date: d, total: 30 }]
      }, d);
      state.studyDays = { [d]: ['L-D1-01', 'L-D1-02'] };
      state.bankHistory = [{ sessionId: 'hm-1', date: d, time: '09:00', correct: 25, total: 30, scores: { D1: { correct: 25, total: 30 } } }];
      save();
      await home();
      const cells = document.querySelectorAll('.heatmap-cell, .activity-cell, [data-level]').length;
      return {
        rowLen: rows.length,
        todayLessons: rows[27].lessons,
        todayQuestions: rows[27].questions,
        todayLevel: rows[27].level,
        firstDayLevel: rows[0].level,
        domCells: cells
      };
    });

    expect(hm.rowLen).toBe(28);
    expect(hm.todayLessons).toBe(2);
    expect(hm.todayQuestions).toBe(30);
    expect(hm.todayLevel).toBeGreaterThanOrEqual(2);
    expect(hm.firstDayLevel).toBe(0);
    expect(hm.domCells).toBeGreaterThanOrEqual(28);
  });

  test('[FEAT-04][Medium] 개인 학습 공간 카드(.product-tiles) 및 저장 개수 정확성', async ({ page }) => {
    await page.goto('/');
    const ws = await page.evaluate(async () => {
      await loadLibrary();
      state.expressions = [
        { text: 'Stage', question: 'L-D1-01', created: Date.now(), source: 'Stage', ko: '스테이지' },
        { text: 'Prim', question: 'L-D1-01', created: Date.now(), source: 'Prim', ko: '프림' }
      ];
      state.notes = { 'L-D1-01': '노트1', 'L-D1-02': '노트2', 'L-D1-03': '노트3' };
      state.highlights = [{ lesson: 'L-D1-01', field: 'ko', start: 0, end: 3, quote: 'USD' }];
      state.bookmarks = ['Q-D1-001', 'Q-D1-002', 'Q-D1-003', 'Q-D1-004'];
      save();
      await workspacePage();
      const tiles = [...document.querySelectorAll('.product-tiles button')].map(b => b.textContent.replace(/\s+/g, ' ').trim());
      return { tileCount: tiles.length, tilesText: tiles.join(' | ') };
    });

    expect(ws.tileCount).toBeGreaterThanOrEqual(4);
    expect(ws.tilesText).toContain('2');
    expect(ws.tilesText).toContain('3');
    expect(ws.tilesText).toContain('1');
  });

  test('[FEAT-05][Medium] 학습 성취 시스템(productMilestones) 달성 상태 반영', async ({ page }) => {
    await page.goto('/');
    const milestones = await page.evaluate(async () => {
      await loadLibrary();
      await workspacePage();
      const emptyMarkup = productMilestones();
      state.libraryDone = library.slice(0, 5).map(l => l.id);
      state.bankHistory = [{ sessionId: 'm-1', date: today(), time: '09:00', correct: 44, total: 55, timed: true, scores: { D1: { correct: 12, total: 15 } } }];
      state.expressions = Array.from({ length: 10 }, (_, i) => ({ text: `term${i}`, question: 'L-D1-01', created: Date.now(), source: 's', ko: 'k' }));
      save();
      const achievedMarkup = productMilestones();
      return { emptyMarkup, achievedMarkup, changed: emptyMarkup !== achievedMarkup };
    });

    expect(milestones.emptyMarkup.length).toBeGreaterThan(50);
    expect(milestones.changed).toBe(true);
  });

  test('[FEAT-06][High] 핵심 요약집 체크박스 터치(≥44px), 상태 저장 및 새로고침·재실행 유지', async ({ page, context }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      await openResource(0);
    });
    async function revealChecklist(p) {
      const ch = p.locator('details.resource-chapter:has(input[data-check-key]) > summary').first();
      if (await ch.count()) await ch.click();
      const sub = p.locator('details.resource-subchapter:has(input[data-check-key]) > summary').first();
      if (await sub.count()) await sub.click();
    }
    await revealChecklist(page);
    await expect(page.locator('input[data-check-key]').first()).toBeVisible();

    const firstBox = page.locator('input[data-check-key]').first();
    const key = await firstBox.getAttribute('data-check-key');
    const labelHeight = await page.evaluate(() => {
      const cb = document.querySelector('input[data-check-key]');
      const wrap = cb?.closest('label') || cb;
      return Math.round(wrap.getBoundingClientRect().height);
    });
    expect(labelHeight).toBeGreaterThanOrEqual(44);

    // 체크박스 클릭 → state.resourceChecks 저장 확인
    await firstBox.click();
    await expect(firstBox).toBeChecked();
    const savedBeforeReload = await page.evaluate(k => (state.resourceChecks || []).includes(k), key);
    expect(savedBeforeReload).toBe(true);

    // 새로고침 후 체크 유지 확인
    await page.reload();
    await revealChecklist(page);
    await expect(page.locator(`input[data-check-key="${key}"]`)).toBeChecked();

    // 완전 재실행(새 탭 Cold Restart) 후에도 체크 상태 유지 확인
    const newTab = await context.newPage();
    await newTab.goto('/');
    await newTab.evaluate(async () => { await loadLibrary(); await openResource(0); });
    await revealChecklist(newTab);
    await expect(newTab.locator(`input[data-check-key="${key}"]`)).toBeChecked();
    await newTab.close();
  });

  test('[FEAT-07][Medium] 대량 학습 기록 + 체크리스트(700+ 항목)에서 신규 대시보드/히트맵/요약집 안정성', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');
    const res = await page.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      const d = today();
      state.libraryDone = library.map(l => l.id);
      state.studyDays = { [d]: library.map(l => l.id) };
      state.bankHistory = Array.from({ length: 120 }, (_, i) => ({
        sessionId: `rc-bulk-${i}`, date: d, time: '09:00', correct: 42, total: 55, timed: true,
        scores: { D1: { correct: 12, total: 15 }, D2: { correct: 11, total: 14 }, D3: { correct: 9, total: 13 }, D4: { correct: 10, total: 13 } }
      }));
      state.expressions = Array.from({ length: 250 }, (_, i) => ({ text: `term-${i}`, question: 'L-D1-01', created: Date.now() - i, source: 's', ko: 'k' }));
      state.resourceChecks = Array.from({ length: 200 }, (_, i) => `0:CheckItem-${i}`);
      save();
      const measure = async fn => { const t = performance.now(); await fn(); return Math.round(performance.now() - t); };
      return {
        homeMs: await measure(() => home()),
        workspaceMs: await measure(() => workspacePage()),
        reportMs: await measure(() => bankReport()),
        cramMs: await measure(() => openResource(0))
      };
    });
    expect(errors).toEqual([]);
    expect(res.homeMs).toBeLessThan(2000);
    expect(res.workspaceMs).toBeLessThan(2000);
    expect(res.reportMs).toBeLessThan(2000);
    expect(res.cramMs).toBeLessThan(2000);
  });

  test('[FEAT-08][Critical] 기간별 학습 전략(openResource(1)) 정상 렌더링 및 ReferenceError 없음(RC-BUG-001)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      await openResource(1);
    });
    await expect(page.locator('#studyPlanContent')).toBeVisible();
    await expect(page.locator('#app')).not.toContainText('자료를 불러오지 못했습니다');
  });
});
