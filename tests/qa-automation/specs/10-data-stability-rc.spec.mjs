import { test, expect } from '@playwright/test';

test.describe('TASK 04 — 데이터 안정성 및 무결성 정밀 검증', () => {
  test('[DATA-01][High] 기존 사용자 학습 기록 보존 + 신규 체크리스트 공존 무결성', async ({ page }) => {
    const legacy = {
      done: [0, 2],
      total: 10,
      right: 8,
      target: '2027-01-20',
      libraryDone: ['L-D1-01', 'L-D1-02'],
      bankWrong: ['Q-D1-001'],
      bookmarks: ['Q-D1-002'],
      bankHistory: [{ sessionId: 'old-1', date: '2026-12-10', time: '10:00', correct: 40, total: 55, timed: true, scores: { D1: { correct: 11, total: 15 } } }],
      notes: { 'L-D1-01': '기존 노트' }
    };
    await page.addInitScript(d => localStorage.setItem('sss-academy-v1', JSON.stringify(d)), legacy);
    await page.goto('/');
    await page.evaluate(async () => {
      await loadLibrary();
      await openResource(0);
    });
    const chapter = page.locator('details.resource-chapter:has(input[data-check-key]) > summary').first();
    if (await chapter.count()) await chapter.click();
    const sub = page.locator('details.resource-subchapter:has(input[data-check-key]) > summary').first();
    if (await sub.count()) await sub.click();
    await page.locator('input[data-check-key]').first().click();

    const after = await page.evaluate(() => ({
      done: state.done,
      libraryDone: state.libraryDone,
      bankWrong: state.bankWrong,
      bookmarks: state.bookmarks,
      historyLen: (state.bankHistory || []).length,
      note: state.notes?.['L-D1-01'],
      checksLen: (state.resourceChecks || []).length
    }));
    expect(after).toEqual({
      done: [0, 2],
      libraryDone: ['L-D1-01', 'L-D1-02'],
      bankWrong: ['Q-D1-001'],
      bookmarks: ['Q-D1-002'],
      historyLen: 1,
      note: '기존 노트',
      checksLen: 1
    });
  });

  test('[DATA-02][High] 신규 resourceChecks 입력 정제(중복·잘못된 키·500개 상한) 및 백업 라운드트립', async ({ page }) => {
    await page.goto('/');
    const res = await page.evaluate(() => {
      const dirty = [
        '0:Stage',
        '0:Stage',
        '9:invalid-doc-index',
        '<script>alert(1)</script>',
        12345,
        '0:' + 'x'.repeat(2500),
        ...Array.from({ length: 520 }, (_, i) => `1:Item-${i}`)
      ];
      const cleaned = cleanResourceChecks(dirty);
      const stateCleaned = cleanState({ resourceChecks: ['0:Stage', '0:Stage', 'bad'] });
      const roundTrip = cleanState(JSON.parse(JSON.stringify(stateCleaned)));
      return {
        cleanedLen: cleaned.length,
        hasInvalidDoc: cleaned.includes('9:invalid-doc-index'),
        hasScript: cleaned.some(x => x.includes('<script>')),
        roundTripChecks: roundTrip.resourceChecks
      };
    });
    expect(res.cleanedLen).toBe(500);
    expect(res.hasInvalidDoc).toBe(false);
    expect(res.hasScript).toBe(false);
    expect(res.roundTripChecks).toEqual(['0:Stage']);
  });

  test('[DATA-03][High] 저장 공간 부족(QuotaExceededError) 시 체크리스트 UI·상태 롤백 및 경고', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(async () => { await loadLibrary(); await openResource(0); });
    const res = await page.evaluate(() => {
      const input = document.querySelector('input[data-check-key]');
      const key = input.dataset.checkKey;
      const orig = Storage.prototype.setItem;
      Storage.prototype.setItem = () => { throw new DOMException('Quota exceeded', 'QuotaExceededError'); };
      try {
        input.checked = true;
        toggleResourceCheck(input);
        return {
          uiCheckedAfterFail: input.checked,
          stateHasKeyAfterFail: (state.resourceChecks || []).includes(key),
          toast: document.getElementById('academyToast')?.textContent || ''
        };
      } finally {
        Storage.prototype.setItem = orig;
      }
    });
    expect(res.uiCheckedAfterFail).toBe(false);
    expect(res.stateHasKeyAfterFail).toBe(false);
    expect(res.toast.length).toBeGreaterThan(0);
  });

  test('[DATA-04][High] 계정별 학습 기록 저장 키 분리 및 게스트 키 격리 검증', async ({ page }) => {
    await page.goto('/');
    const iso = await page.evaluate(() => {
      const k1 = AcademyCloud.accountKey('11111111-1111-1111-1111-111111111111');
      const k2 = AcademyCloud.accountKey('22222222-2222-2222-2222-222222222222');
      let traversalRejected = false;
      try { AcademyCloud.accountKey('../sss-academy-v1'); } catch { traversalRejected = true; }
      return {
        distinct: k1 !== k2,
        notGuest: k1 !== 'sss-academy-v1' && k2 !== 'sss-academy-v1',
        traversalRejected
      };
    });
    expect(iso).toEqual({ distinct: true, notGuest: true, traversalRejected: true });
  });

  test('[DATA-05][High] 오프라인 상태에서 요약집 체크리스트·레슨·문제은행 동작 및 재접속 복구', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(async () => { if ('serviceWorker' in navigator) await navigator.serviceWorker.ready; });
    await context.setOffline(true);
    await page.reload();
    await page.evaluate(async () => { await loadLibrary(); await loadBank(); await openResource(0); });
    const offChapter = page.locator('details.resource-chapter:has(input[data-check-key]) > summary').first();
    if (await offChapter.count()) await offChapter.click();
    const offSub = page.locator('details.resource-subchapter:has(input[data-check-key]) > summary').first();
    if (await offSub.count()) await offSub.click();
    const first = page.locator('input[data-check-key]').first();
    await first.click();
    await expect(first).toBeChecked();
    const offlineState = await page.evaluate(() => ({ lessons: library.length, bank: bank.length, checks: (state.resourceChecks || []).length }));
    expect(offlineState.lessons).toBe(30);
    expect(offlineState.bank).toBe(Number(process.env.QA_EXPECTED_PRACTICE || 200));
    expect(offlineState.checks).toBeGreaterThanOrEqual(1);

    await context.setOffline(false);
    const status = await page.evaluate(async () => (await fetch('release.json', { cache: 'no-store' })).status);
    expect(status).toBe(200);
  });
});
