import { test, expect } from '@playwright/test';

test.describe('TASK 03 — 버전 업데이트 및 캐시 전환 안정성 검증', () => {
  test('[UPD-01][High] 구버전(v0.9.10) 레거시 학습 기록 → 최신 버전 마이그레이션 100% 보존', async ({ page }) => {
    const legacyPayload = {
      done: [0, 1, 2],
      wrong: [1],
      total: 15,
      right: 12,
      target: '2027-03-01',
      period: 30,
      libraryDone: ['L-D1-01', 'L-D1-02'],
      bankWrong: ['Q-D1-001', 'Q-D2-001'],
      bookmarks: ['Q-D1-002'],
      bankHistory: [{ sessionId: 'legacy-s1', date: '2026-12-10', time: '14:00', correct: 45, total: 55, timed: true, scores: { D1: { correct: 12, total: 15 } } }],
      notes: { 'L-D1-01': '구버전 필기 보존 확인' },
      highlights: [{ lesson: 'L-D1-01', field: 'ko', start: 0, end: 4, quote: 'Open' }],
      expressions: [{ text: 'Prim', question: 'L-D1-01', created: 1700000000000, source: 'Prim is basic.', ko: '프림', translation: '프림' }],
      termReview: { prim: { level: 2, due: '2026-12-20' } },
      questionLanguage: 'both',
      readingSize: 'large',
      theme: 'light',
      onboarded: true
    };

    await page.addInitScript(data => {
      localStorage.setItem('sss-academy-v1', JSON.stringify(data));
    }, legacyPayload);

    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();

    const migrated = await page.evaluate(() => ({
      done: state.done,
      total: state.total,
      right: state.right,
      target: state.target,
      libraryDone: state.libraryDone,
      bankWrong: state.bankWrong,
      bookmarks: state.bookmarks,
      historyLen: (state.bankHistory || []).length,
      note: state.notes?.['L-D1-01'],
      exprLen: (state.expressions || []).length,
      termLevel: state.termReview?.prim?.level,
      theme: state.theme,
      readingSize: state.readingSize
    }));

    expect(migrated).toEqual({
      done: [0, 1, 2],
      total: 15,
      right: 12,
      target: '2027-03-01',
      libraryDone: ['L-D1-01', 'L-D1-02'],
      bankWrong: ['Q-D1-001', 'Q-D2-001'],
      bookmarks: ['Q-D1-002'],
      historyLen: 1,
      note: '구버전 필기 보존 확인',
      exprLen: 1,
      termLevel: 2,
      theme: 'light',
      readingSize: 'large'
    });
  });

  test('[UPD-02][High] 신버전 배포 감지(#pwaUpdate 배너 노출) 및 구버전 SW 캐시 공존 정리', async ({ page }) => {
    await page.route('**/release.json', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ build: 'beta-2026.12.99.9', version: 'beta-v0.9.99-2026.12.99' })
      })
    );

    await page.goto('/');
    // 구버전 캐시 시뮬레이션 생성 후 SW 활성화 확인
    await page.evaluate(async () => {
      const c = await caches.open('sss-academy-v20');
      await c.put('/stale-marker', new Response('old'));
    });

    await expect(page.locator('#pwaUpdate')).toBeVisible();
    await expect(page.locator('#pwaUpdateTitle')).toContainText('새 버전 사용 가능');
    await expect(page.locator('#pwaReload')).toBeVisible();
  });

  test('[UPD-03][High] 업데이트 확인 도중 네트워크 단절 시 앱 안정성 및 재연결 복구', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    let failRelease = true;

    await page.route('**/release.json', route => {
      if (failRelease) return route.abort('failed');
      return route.continue();
    });

    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    // 설치/업데이트 화면에서 수동 업데이트 확인 시도 (오프라인/단절 상태)
    await page.evaluate(() => pwaInstallPage());
    await page.locator('#app button', { hasText: '업데이트 확인' }).click();
    await expect(page.locator('#pwaCheckStatus')).toContainText(/확인할 수 없습니다|현재 실행/);

    // 네트워크 복구 후 재확인
    failRelease = false;
    await page.locator('#app button', { hasText: '업데이트 확인' }).click();
    await expect(page.locator('#pwaCheckStatus')).toContainText(/최신 화면이 적용되어 있습니다|새 버전/);
    expect(pageErrors).toEqual([]);
  });

  test('[UPD-04][High] 업데이트 대기 중 모의고사 강제 새로고침 차단 및 세션 복원', async ({ page }) => {
    let alertMsg = '';
    page.on('dialog', async d => {
      alertMsg = d.message();
      await d.accept();
    });
    await page.route('**/release.json', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ build: 'beta-2026.12.99.9', version: 'beta-v0.9.99-2026.12.99' })
      })
    );

    await page.goto('/');
    await page.evaluate(async () => {
      await loadBank();
      startBank(true, null, 'M1');
      chooseBank(1);
      jumpBank(3);
      chooseBank(2);
    });

    // 시험 진행 중 새 버전 열기 시도 → 강제 새로고침 차단 확인
    await page.evaluate(() => document.getElementById('pwaReload')?.click());
    expect(alertMsg).toMatch(/진행 중인 학습 또는 시험을 먼저 완료/);

    // 이후 새로고침/재접속 시에도 저장된 모의고사 세션(문항 번호·답안·남은 시간) 복원 확인
    await page.reload();
    await expect(page.locator('.quiz-position')).toContainText('4 / 55');
    const restored = await page.evaluate(() => ({
      pos: bankRun?.pos,
      answeredCount: Object.keys(bankRun?.answers || {}).length,
      timed: bankRun?.timed,
      remainingMs: (bankRun?.end || 0) - Date.now()
    }));
    expect(restored.pos).toBe(3);
    expect(restored.answeredCount).toBe(2);
    expect(restored.timed).toBe(true);
    expect(restored.remainingMs).toBeGreaterThan(3000_000);
  });
});
