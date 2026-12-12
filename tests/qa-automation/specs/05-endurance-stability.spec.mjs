import { test, expect } from '@playwright/test';

test.describe('TASK 02 — 장기간 사용 안정성 및 스트레스 검증', () => {
  test('[END-01][High] 120회 연속 화면 전환 및 JS 힙 메모리 안정성', async ({ page }) => {
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(e.message));

    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    await page.evaluate(async () => { await loadLibrary(); await loadBank(); });

    const stats = await page.evaluate(async () => {
      const mem = () => (performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(2) : null);
      const startHeapMB = mem();
      const t0 = performance.now();
      let switches = 0;
      const views = [
        () => home(),
        () => detailedRoad(),
        () => libraryLesson(switches % 10),
        () => bankMenu(),
        () => bankWrongPage(),
        () => bankReport(),
        () => settings(),
        () => home()
      ];
      for (let cycle = 0; cycle < 15; cycle++) {
        for (const fn of views) {
          await fn();
          switches++;
        }
      }
      const elapsedMs = Math.round(performance.now() - t0);
      const endHeapMB = mem();
      return {
        switches,
        elapsedMs,
        avgMsPerSwitch: +(elapsedMs / switches).toFixed(2),
        startHeapMB,
        endHeapMB,
        heapDeltaMB: startHeapMB !== null && endHeapMB !== null ? +(endHeapMB - startHeapMB).toFixed(2) : null
      };
    });

    expect(errors).toEqual([]);
    expect(stats.switches).toBe(120);
    expect(stats.avgMsPerSwitch).toBeLessThan(150);
    if (stats.heapDeltaMB !== null) {
      expect(stats.heapDeltaMB, `120회 전환 후 메모리 누수 의심: +${stats.heapDeltaMB}MB`).toBeLessThan(35);
    }
  });

  test('[END-02][High] 반복 학습 및 모의고사 5연속 세션 무결성·타이머 정리', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');

    const res = await page.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      for (let i = 0; i < 10; i++) markLibrary(i);

      // 연습 3회 + 실전 모의고사 2회 연속 진행 및 제출
      for (const dom of ['D1', 'D2', 'D3']) {
        startBank(false, dom);
        chooseBank(0);
        finishBank();
      }
      for (const form of ['M1', 'M2']) {
        startBank(true, null, form);
        chooseBank(0);
        finishBank();
      }
      return {
        libraryDoneCount: (state.libraryDone || []).length,
        historyCount: (state.bankHistory || []).length,
        uniqueSessionIds: new Set((state.bankHistory || []).map(h => h.sessionId)).size,
        activeTimerAfterFinish: Boolean(bankTimer),
        activeRunAfterFinish: Boolean(bankRun)
      };
    });

    expect(errors).toEqual([]);
    expect(res.libraryDoneCount).toBe(10);
    expect(res.historyCount).toBe(5);
    expect(res.uniqueSessionIds).toBe(5);
    expect(res.activeTimerAfterFinish).toBe(false);
    expect(res.activeRunAfterFinish).toBe(false);
  });

  test('[END-03][Medium] 대량 학습 기록·단어장·하이라이트(700+ 레코드) 렌더링 성능', async ({ page }) => {
    await page.goto('/');
    const perf = await page.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      const now = Date.now();
      state.libraryDone = library.map(l => l.id);
      state.bankWrong = bank.slice(0, 150).map(q => q.id);
      state.bookmarks = bank.slice(0, 100).map(q => q.id);
      state.bankHistory = Array.from({ length: 120 }, (_, i) => ({
        sessionId: `bulk-${i}`,
        date: '2026-12-12',
        time: '09:00',
        correct: 40 + (i % 15),
        total: 55,
        timed: i % 2 === 0,
        scores: { D1: { correct: 12, total: 15 }, D2: { correct: 11, total: 14 }, D3: { correct: 9, total: 13 }, D4: { correct: 10, total: 13 } }
      }));
      state.expressions = Array.from({ length: 250 }, (_, i) => ({
        text: `OpenUSD term expression ${i}`,
        question: 'L-D1-01',
        created: now - i * 1000,
        source: `Sample OpenUSD sentence number ${i}.`,
        ko: `예제 한국어 문장 ${i}`,
        translation: `번역 결과 ${i}`
      }));
      state.notes = Object.fromEntries(library.map((l, i) => [l.id, `학습 메모 #${i} `.repeat(10)]));
      const savedOk = save();
      const payloadKB = +(localStorage.getItem('sss-academy-v1').length / 1024).toFixed(1);

      const measure = async fn => {
        const t = performance.now();
        await fn();
        return Math.round(performance.now() - t);
      };
      return {
        savedOk,
        payloadKB,
        homeMs: await measure(() => home()),
        wrongMs: await measure(() => bankWrongPage()),
        expressionsMs: await measure(() => expressionsPage()),
        reportMs: await measure(() => bankReport())
      };
    });

    expect(perf.savedOk).toBe(true);
    expect(perf.homeMs).toBeLessThan(2000);
    expect(perf.wrongMs).toBeLessThan(2000);
    expect(perf.expressionsMs).toBeLessThan(2000);
    expect(perf.reportMs).toBeLessThan(2000);
  });

  test('[END-04][High] 저장 데이터 손상(Corrupt JSON / 스키마 오염) 복구 및 백업 복원', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));

    await page.goto('/');
    // 1. 손상된 JSON 주입 후 새로고침
    await page.evaluate(() => localStorage.setItem('sss-academy-v1', '{corrupted-json!!!'));
    await page.reload();
    await expect(page.locator('#app')).toBeVisible();

    // 2. 오염된 스키마 주입 후 cleanState 안전 정제
    const sanitized = await page.evaluate(() => {
      const cleaned = cleanState({
        done: [-5, 0, 0, 9999, 'bad'],
        libraryDone: ['L-D1-01', 'L-D1-01', '<script>x</script>'],
        bankWrong: ['Q-D1-001', 'Q-D1-001', '../bad'],
        total: -10,
        right: 500,
        target: 'invalid-date',
        notes: { 'L-D1-01': '정상 메모', __proto__: 'bad', constructor: 'bad' }
      });
      return {
        done: cleaned.done,
        libraryDone: cleaned.libraryDone,
        bankWrong: cleaned.bankWrong,
        total: cleaned.total,
        right: cleaned.right,
        target: cleaned.target ?? null,
        hasProtoPollution: Object.hasOwn(cleaned.notes, 'constructor')
      };
    });

    expect(pageErrors).toEqual([]);
    expect(sanitized).toEqual({
      done: [0],
      libraryDone: ['L-D1-01'],
      bankWrong: ['Q-D1-001'],
      total: 0,
      right: 0,
      target: null,
      hasProtoPollution: false
    });
  });
});
