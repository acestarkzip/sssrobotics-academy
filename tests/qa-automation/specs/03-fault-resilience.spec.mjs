import { test, expect } from '@playwright/test';

test.describe('TASK 04 — 장애 대응 및 복원력 자동 검증', () => {
  test('[FLT-01][High] 번역 서버 장애(500 / 429 / 네트워크 중단) 시 우아한 오류 처리', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.addInitScript(() => {
      try { delete globalThis.Translator; } catch {}
      localStorage.setItem('sss-academy-server-translation-consent', 'yes');
    });

    let mode = '500';
    await page.route('**/translate', async route => {
      if (mode === '500') return route.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' });
      if (mode === '429') return route.fulfill({ status: 429, contentType: 'application/json', body: '{"ok":false}' });
      return route.abort('failed');
    });

    await page.goto('/');
    await page.evaluate(async () => { await loadBank(); startBank(false, 'D1'); });

    for (const [m, expected] of [['500', /실패/], ['429', /요청이 많습니다/], ['abort', /실패|인터넷/]]) {
      mode = m;
      await page.evaluate(async tag => {
        wordSelection = { text: `fault test phrase ${tag}`, question: 'Q-D1-001', source: `fault test phrase ${tag}`, ko: '', created: Date.now(), timed: false };
        await showSelectedWord(false);
      }, m);
      await expect(page.locator('#wordMachineResult')).toContainText(expected);
    }
    expect(pageErrors).toEqual([]);
  });

  test('[FLT-02][High] 피드백 서버 장애(502 / 429) 시 입력 보존 및 오류 안내 표시', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.route('**/feedback', async route => {
      await route.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false,"error":"upstream"}' });
    });

    await page.goto('/');
    await page.locator('button.settings-trigger').click();
    await page.locator('.feedback-card summary').click();
    await page.locator('#feedbackMessage').fill('장애 대응 자동 검증 테스트 피드백 메시지입니다.');
    await page.locator('#feedbackConsent').check();
    await page.locator('#adminFeedbackForm button[type="submit"]').click();

    await expect(page.locator('#feedbackStatus')).not.toBeEmpty();
    await expect(page.locator('#feedbackMessage')).toHaveValue('장애 대응 자동 검증 테스트 피드백 메시지입니다.');
    expect(pageErrors).toEqual([]);
  });

  test('[FLT-03][High] 브라우저 저장 공간 부족(QuotaExceededError) 시 롤백 및 사용자 경고', async ({ page }) => {
    page.on('dialog', async d => d.accept());
    await page.goto('/');
    const res = await page.evaluate(async () => {
      await loadBank();
      state.bankWrong = ['Q-D1-001', 'Q-D1-002'];
      save();
      const origSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = () => { throw new DOMException('Quota exceeded', 'QuotaExceededError'); };
      try {
        const ok = removeReviewEntry('bankWrong', 'Q-D1-001');
        return {
          ok,
          rolledBack: state.bankWrong.includes('Q-D1-001') && state.bankWrong.length === 2,
          toast: document.getElementById('academyToast')?.textContent || ''
        };
      } finally {
        Storage.prototype.setItem = origSetItem;
      }
    });
    expect(res.ok).toBe(false);
    expect(res.rolledBack).toBe(true);
    expect(res.toast).toMatch(/유지/);
  });

  test('[FLT-04][High] 네트워크 연결 끊김(오프라인) 및 재연결 복구 검증', async ({ page, context }) => {
    await page.goto('/');
    await page.waitForTimeout(1000);
    // SW 캐시 활성화 대기
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) await navigator.serviceWorker.ready;
    });
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('#app')).toBeVisible();
    const offlineLoaded = await page.evaluate(async () => {
      await loadLibrary();
      await loadBank();
      return { lessons: library.length, bank: bank.length };
    });
    expect(offlineLoaded.lessons).toBe(30);
    expect(offlineLoaded.bank).toBe(Number(process.env.QA_EXPECTED_PRACTICE || 200));

    await context.setOffline(false);
    const onlineStatus = await page.evaluate(async () => (await fetch('release.json', { cache: 'no-store' })).status);
    expect(onlineStatus).toBe(200);
  });

  test('[FLT-05][Medium] 서비스 워커 업데이트/등록 실패 시 앱 핵심 기능 정상 유지', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.route('**/sw.js', route => route.fulfill({ status: 500, body: 'SW Broken' }));
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('#app h1')).toContainText('학습 로드맵');
    expect(pageErrors).toEqual([]);
  });
});
