import { test, expect } from '@playwright/test';

async function attachErrorCollectors(page) {
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('pageerror', err => errors.push(`pageerror: ${err.message}`));
  return errors;
}

test.describe('TASK 01 — E2E 사용자 시나리오 자동화 테스트', () => {
  test('[E2E-01][High] 레슨 학습, 하이라이트 저장·유지 및 완료 기록', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();

    // 학습 탭 진입 → 첫 레슨 열기
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('#app h1')).toContainText('학습 로드맵');
    await page.locator('#app .lesson-action').first().click();
    await expect(page.locator('[data-highlight-field="ko"]')).toBeVisible();

    // 레슨 본문 텍스트 선택 후 하이라이트 저장
    const hlResult = await page.evaluate(() => {
      const el = document.querySelector('[data-highlight-field="ko"]');
      const node = el?.firstChild;
      if (!node) return { ok: false };
      const range = document.createRange();
      range.setStart(node, 0);
      range.setEnd(node, Math.min(12, node.textContent.length));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.dispatchEvent(new Event('selectionchange'));
      return { ok: true };
    });
    expect(hlResult.ok).toBe(true);
    await page.locator('#highlightAdd').click();
    await expect(page.locator('[data-highlight-field="ko"] mark')).toBeVisible();

    // 레슨 읽기 완료 표시
    const completeBtn = page.locator('#app button', { hasText: /읽기 완료/ }).first();
    await completeBtn.click();
    const doneCount = await page.evaluate(() => (state.libraryDone || []).length);
    expect(doneCount).toBeGreaterThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test('[E2E-02][High] 영어 선택 1클릭 자동 번역, 동의 저장/철회 및 단어장 저장', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    let translateHits = 0;
    await page.route('**/translate', async route => {
      translateHits++;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, translation: '자동화된 서버 번역 테스트 결과' })
      });
    });

    let confirmCount = 0;
    page.on('dialog', async dialog => {
      confirmCount++;
      await dialog.accept();
    });

    await page.addInitScript(() => {
      try { delete globalThis.Translator; } catch {}
    });
    await page.goto('/');
    await page.evaluate(async () => {
      localStorage.removeItem('sss-academy-server-translation-consent');
      await loadBank();
      startBank(false, 'D1');
    });
    await expect(page.locator('#app .quiz-position')).toBeVisible();

    // 1차 번역: 동의 1회 확인 + 자동 서버 번역
    await page.evaluate(async () => {
      wordSelection = {
        text: 'unique playwright translation phrase one',
        question: 'Q-D1-001',
        source: 'unique playwright translation phrase one',
        ko: '',
        created: Date.now(),
        timed: false
      };
      await showSelectedWord(false);
    });
    await expect(page.locator('#wordMachineResult')).toContainText('자동화된 서버 번역 테스트 결과');
    expect(confirmCount).toBe(1);
    expect(translateHits).toBe(1);

    // 단어장 저장
    await page.locator('#wordPanel button', { hasText: '내 단어장에 저장' }).click();

    // 2차 번역: 저장된 동의 재사용 (confirm 재호출 없음)
    await page.evaluate(async () => {
      wordSelection = {
        text: 'unique playwright translation phrase two',
        question: 'Q-D1-001',
        source: 'unique playwright translation phrase two',
        ko: '',
        created: Date.now(),
        timed: false
      };
      await showSelectedWord(false);
    });
    await expect(page.locator('#wordMachineResult')).toContainText('자동화된 서버 번역 테스트 결과');
    expect(confirmCount).toBe(1);
    expect(translateHits).toBe(2);

    // 단어장 화면에서 저장된 표현 확인
    await page.evaluate(async () => {
      clearInterval(bankTimer); bankRun = null; state.bankDraft = null; save();
      await expressionsPage();
    });
    await expect(page.locator('#app')).toContainText('unique playwright translation phrase one');

    // 설정에서 동의 철회 확인
    await page.locator('button.settings-trigger').click();
    const consentSwitch = page.locator('input[role="switch"], input[onchange*="setServerTranslationConsent"]').first();
    await expect(consentSwitch).toBeChecked();
    await consentSwitch.uncheck();
    const consentState = await page.evaluate(() => serverTranslationConsent());
    expect(consentState).toBe(false);
    expect(errors).toEqual([]);
  });

  test('[E2E-03][High] 연습 문제 즉시 채점, 오답노트 개별·전체 삭제 및 성적/북마크 보존', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    page.on('dialog', async d => d.accept());
    await page.goto('/');

    await page.evaluate(async () => {
      await loadBank();
      const qs = bank.slice(0, 2);
      newBankSession({
        qs,
        orders: qs.map(q => q.options),
        answers: {},
        pos: 0,
        timed: false,
        end: Date.now() + 3600_000,
        started: Date.now(),
        source: 'bank'
      });
      bankScreen();
    });

    // 일부러 오답 선택 → 즉시 해설 확인 + 북마크 저장 + 제출
    const wrongBtnIdx = await page.evaluate(() => bankRun.orders[0].findIndex(o => !o.correct));
    await page.locator('.answer-pick').nth(wrongBtnIdx).click();
    await expect(page.locator('#app')).toContainText('오답입니다');
    await page.locator('.bookmarkcompact').first().click();
    await page.evaluate(() => finishBank());
    await expect(page.locator('#app h1')).toContainText('학습 결과');

    // 오답노트 진입 → 개별 삭제 → 새로고침 후 재출현 없음 & 성적/북마크 유지
    await page.locator('nav button[data-tab="wrong"]').click();
    await expect(page.locator('#app h1')).toContainText('오답노트');
    const deletedId = await page.evaluate(() => state.bankWrong[0]);
    await page.locator('button.review-delete', { hasText: '오답 삭제' }).first().click();
    await page.reload();
    await expect(page.locator('#app')).toBeVisible();

    const persisted = await page.evaluate(id => ({
      reappeared: (state.bankWrong || []).includes(id),
      historyKept: (state.bankHistory || []).length >= 1,
      bookmarkKept: (state.bookmarks || []).includes(id)
    }), deletedId);
    expect(persisted.reappeared).toBe(false);
    expect(persisted.historyKept).toBe(true);
    expect(persisted.bookmarkKept).toBe(true);
    expect(errors).toEqual([]);
  });

  test('[E2E-04][High] 실전 모의고사 55문항·60분 타이머, 번역 차단 및 성적 분석', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    let leakedTranslateCalls = 0;
    await page.route('**/translate', async route => {
      leakedTranslateCalls++;
      await route.abort();
    });
    page.on('dialog', async d => d.accept());

    await page.goto('/');
    await page.evaluate(async () => {
      await loadBank();
      startBank(true, null, 'M1');
    });

    await expect(page.locator('.quiz-position')).toContainText('1 / 55');
    await expect(page.locator('#bankClock')).toContainText(':');
    await expect(page.locator('#wordToolbar [onclick*="showSelectedWord"]')).toHaveCount(0);

    const timedGuard = await page.evaluate(async () => {
      try { await serverTranslate('Stage'); return 'allowed'; } catch (e) { return e.message; }
    });
    expect(timedGuard).toBe('timed');
    expect(leakedTranslateCalls).toBe(0);

    // 모의고사 제출 → 성적 분석 탭 확인
    await page.evaluate(() => finishBank());
    await expect(page.locator('#app h1')).toContainText('학습 결과');
    await page.locator('nav button[data-tab="report"]').click();
    await expect(page.locator('#app')).toContainText('영역별');
    expect(errors).toEqual([]);
  });

  test('[E2E-05][High] 새로고침 상태 유지, 브라우저 뒤로가기 및 완전 재실행 복원(REC-001)', async ({ page, context }) => {
    const errors = await attachErrorCollectors(page);
    await page.goto('/');
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('#app h1')).toContainText('학습 로드맵');
    await page.locator('#app .lesson-action').nth(2).click();
    await expect(page.locator('#app h1')).toBeVisible();

    // 스크롤 후 설정 열기 → 브라우저 뒤로가기 → 레슨 및 스크롤 복원
    await page.evaluate(() => window.scrollTo(0, 480));
    await page.locator('button.settings-trigger').click();
    await expect(page.locator('#app h1')).toContainText('설정');
    await page.goBack();
    await expect(page.locator('[data-highlight-field="ko"]')).toBeVisible();

    // 동일 탭 새로고침 후 레슨 화면 유지
    await page.evaluate(() => { window.scrollTo(0, 480); captureRouteScroll(); });
    await page.reload();
    await expect(page.locator('[data-highlight-field="ko"]')).toBeVisible();
    const reloadView = await page.evaluate(() => history.state?.view);
    expect(reloadView).toBe('lesson');

    // 완전 종료 후 새 탭 재실행(Cold Restart) 시 마지막 레슨 자동 복원 검증 (REC-001)
    const freshTab = await context.newPage();
    await freshTab.goto('/');
    await expect(freshTab.locator('#app')).toBeVisible();
    const coldView = await freshTab.evaluate(() => history.state?.view);
    await freshTab.close();
    expect(errors).toEqual([]);
    expect(coldView, 'REC-001: 앱 완전 종료 후 재실행 시 마지막 학습 화면이 복원되어야 합니다.').toBe('lesson');
  });

  test('[E2E-06][High] 학습 기록 백업·복원 및 중복 데이터 정제', async ({ page }) => {
    const errors = await attachErrorCollectors(page);
    await page.goto('/');
    const roundTrip = await page.evaluate(() => {
      const sample = cleanState({
        done: [0, 0, 1],
        libraryDone: ['L-D1-01', 'L-D1-01', 'L-D1-02'],
        bankWrong: ['Q-D1-001', 'Q-D1-001'],
        bookmarks: ['Q-D1-002', 'Q-D1-002'],
        notes: { 'L-D1-01': 'Playwright 복원 메모' },
        highlights: [{ lesson: 'L-D1-01', field: 'ko', start: 0, end: 4, quote: 'test' }],
        expressions: [{ text: 'LayerStack', question: 'L-D1-01', created: Date.now(), source: 'LayerStack', ko: '레이어스택' }],
        bankHistory: [{ sessionId: 'pw-1', date: '2026-12-12', time: '09:00', correct: 9, total: 10, scores: { D1: { correct: 9, total: 10 } } }]
      });
      const restored = cleanState(JSON.parse(JSON.stringify(sample)));
      return {
        doneLen: restored.done.length,
        libLen: restored.libraryDone.length,
        wrongLen: restored.bankWrong.length,
        bmLen: restored.bookmarks.length,
        note: restored.notes['L-D1-01'],
        histCorrect: restored.bankHistory[0].correct
      };
    });
    expect(roundTrip).toEqual({
      doneLen: 2,
      libLen: 2,
      wrongLen: 1,
      bmLen: 1,
      note: 'Playwright 복원 메모',
      histCorrect: 9
    });
    expect(errors).toEqual([]);
  });

  test('[E2E-07][Critical] 코드 스니펫 포함 문항(Q-D1-006) 코드 블록 렌더링 검증(STAB-001)', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(async () => {
      await loadBank();
      const q = bank.find(x => x.id === 'Q-D1-006');
      newBankSession({
        qs: [q],
        orders: [q.options],
        answers: {},
        pos: 0,
        timed: false,
        end: Date.now() + 3600_000,
        started: Date.now(),
        source: 'bank'
      });
      bankScreen();
    });
    await expect(
      page.locator('figure.question-code pre code, #app pre code').first(),
      'STAB-001: q.code.source가 존재하는 11개 문항의 코드 스니펫이 DOM에 렌더링되어야 합니다.'
    ).toBeVisible();
  });
});
