import { test, expect } from '@playwright/test';

function trackErrors(page) {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });
  return errors;
}

test.describe('S급로봇연구소 아카데미 — 상용 품질 회귀 E2E', () => {
  test('TC-01: 앱 최초 접속, 이용 가이드 확인 및 라이트/다크 테마 일관성', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await expect(page.locator('.focus-hero')).toBeVisible();
    await expect(page.locator('.focus-hero .focus-head h1')).toContainText(/D-/);
    await expect(page.locator('.home-guide-entry')).toBeVisible();

    // Open Academy Guide & return
    await page.locator('.home-guide-entry').click();
    await expect(page.locator('#app h1')).toHaveText('아카데미 이용 가이드');
    await page.locator('.backline button').first().click();
    await expect(page.locator('.focus-hero')).toBeVisible();

    // Verify Light Mode hero & hero-next contrast (no white-on-mint regression)
    await page.evaluate(() => {
      document.documentElement.dataset.theme = 'light';
    });
    const lightStyles = await page.evaluate(() => {
      const heroNext = document.querySelector('.focus-hero .hero-next');
      const heroNextStrong = document.querySelector('.focus-hero .hero-next strong');
      return {
        bg: getComputedStyle(heroNext).backgroundColor,
        color: getComputedStyle(heroNextStrong).color,
      };
    });
    expect(lightStyles.bg).toBe('rgb(255, 255, 255)');
    expect(lightStyles.color).toBe('rgb(18, 51, 34)');
    expect(errors).toEqual([]);
  });

  test('TC-02: 화면 이동, 뒤로가기, 설정 복귀 및 스크롤 위치 복원', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');

    // Home -> Lessons -> Lesson 1
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('#app h1')).toHaveText('전체 레슨');
    await page.locator('#lessonList button.lesson-action').first().click();
    await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');

    // Scroll deep into lesson to the bottom practice CTA -> open Related Practice -> Back must restore lesson & scroll!
    await page.locator('.lesson-actions button.primary').scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    const yBeforePractice = await page.evaluate(() => window.scrollY);
    expect(yBeforePractice).toBeGreaterThan(1000);

    await page.locator('.lesson-actions button.primary').click();
    await expect(page.locator('.quiz-position')).toContainText('문항 1 /');

    await page.locator('.backline button').first().click();
    await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');
    await page.waitForTimeout(250);
    const yAfterPracticeBack = await page.evaluate(() => window.scrollY);
    expect(Math.abs(yAfterPracticeBack - yBeforePractice)).toBeLessThan(120);

    // Enter Settings from scrolled lesson -> Back must restore lesson & scroll!
    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForTimeout(150);
    await page.evaluate(() => window.toggleSettings());
    await expect(page.locator('#app h1')).toHaveText('설정');
    await page.locator('.backline button').first().click();
    await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');
    await page.waitForTimeout(250);
    const yAfterSettingsBack = await page.evaluate(() => window.scrollY);
    expect(Math.abs(yAfterSettingsBack - 800)).toBeLessThan(120);

    expect(errors).toEqual([]);
  });

  test('TC-03: 레슨 학습, 도식 확인, 학습 노트, 완료 처리 및 새로고침 보존', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('nav button[data-tab="road"]').click();
    await page.locator('#lessonList button.lesson-action').first().click();
    await expect(page.locator('.concept-figure')).toBeVisible();

    // Expand original SVG diagram and verify it loads cleanly
    await page.locator('.concept-original summary').first().click();
    await expect.poll(async () => {
      return await page.evaluate(() => {
        const img = document.querySelector('.concept-original img');
        return Boolean(img && img.complete && img.naturalWidth > 0);
      });
    }).toBe(true);

    // Write study note
    await page.locator('#lessonNote').fill('Stage는 여러 Layer를 합성한 결과다.');
    await expect(page.locator('#noteSaved')).toContainText('저장됨');

    // Mark lesson complete
    await page.locator('.lesson-actions button', { hasText: /읽기 완료/ }).click();
    await expect(page.locator('.lesson-state.complete').first()).toBeVisible();

    // Reload and verify view, completion, and note are restored
    await page.reload();
    await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');
    await expect(page.locator('.lesson-state.complete').first()).toBeVisible();
    await expect(page.locator('#lessonNote')).toHaveValue('Stage는 여러 Layer를 합성한 결과다.');

    // Check progress on Lessons list (1/30 -> 3%)
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('.learning-progress')).toContainText('읽기 완료 1개');
    expect(errors).toEqual([]);
  });

  test('TC-04: 연습문제 풀이, 즉시 해설, 언어 전환 및 관련 레슨 복습', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#practiceMenu button', { hasText: 'OpenUSD 기초' }).click();
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');

    // Answer Q1 and check immediate feedback + single fixed navigation bar
    await page.locator('.answer-pick').first().click();
    await expect(page.locator('#app h2', { hasText: /정답입니다|오답입니다/ })).toBeVisible();

    const navCounts = await page.evaluate(() => {
      const bars = document.querySelectorAll('.quiz-actionbar').length;
      const btns = [...document.querySelectorAll('button')].filter(
        (b) => getComputedStyle(b).display !== 'none' && getComputedStyle(b).visibility !== 'hidden' && b.getBoundingClientRect().height > 0
      );
      const prev = btns.filter((b) => b.innerText.trim() === '← 이전').length;
      const next = btns.filter((b) => b.innerText.trim() === '다음 →').length;
      return { bars, prev, next };
    });
    expect(navCounts).toEqual({ bars: 1, prev: 1, next: 1 });

    // Switch language to English and verify question index & scroll stay preserved
    await page.evaluate(() => window.scrollTo(0, 260));
    await page.waitForTimeout(150);
    await page.evaluate(() => window.setQuestionLanguage('en', 'quiz'));
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
    const yAfterLang = await page.evaluate(() => window.scrollY);
    expect(Math.abs(yAfterLang - 260)).toBeLessThan(100);

    // Related lesson review -> Back returns to quiz
    await page.locator('button.related-lesson').first().click();
    await expect(page.locator('#app h1')).toHaveText('관련 레슨 복습');
    await page.locator('.backline button').first().click();
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');

    expect(errors).toEqual([]);
  });

  test('TC-05: 실전 모의고사, 고정 바 간격/충돌 검증, 제출 및 결과 확인', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#app button.primary', { hasText: '무작위 실전 모의고사' }).click();

    // Strict English-only mode + active timer
    await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
    await expect(page.locator('.language-segment')).toHaveCount(0);
    await expect(page.locator('.translation')).toHaveCount(0);

    // Check mobile .quiz-actionbar sits flush above <nav> with ZERO gap bleed
    const barGap = await page.evaluate(() => {
      const nav = document.querySelector('nav').getBoundingClientRect();
      const bar = document.querySelector('.quiz-actionbar').getBoundingClientRect();
      return Math.round(nav.top - bar.bottom);
    });
    expect(Math.abs(barGap)).toBeLessThanOrEqual(2);

    // Open navigator, scroll down to trigger #scrollToTop, verify NO collision with .quiz-actionbar
    await page.locator('.question-navigator summary').click();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(250);
    const collisionCheck = await page.evaluate(() => {
      const bar = document.querySelector('.quiz-actionbar').getBoundingClientRect();
      const topBtn = document.querySelector('#scrollToTop');
      const topR = topBtn.getBoundingClientRect();
      const hidden = topBtn.hidden || getComputedStyle(topBtn).display === 'none';
      const overlap =
        !hidden &&
        Math.min(topR.bottom, bar.bottom) - Math.max(topR.top, bar.top) > 2 &&
        Math.min(topR.right, bar.right) - Math.max(topR.left, bar.left) > 2;
      const help = document.querySelector('.quiz-instructions').getBoundingClientRect();
      return { hidden, overlap, topBottom: Math.round(topR.bottom), barTop: Math.round(bar.top), helpBottom: Math.round(help.bottom) };
    });
    expect(collisionCheck.overlap).toBe(false);
    expect(collisionCheck.helpBottom).toBeLessThanOrEqual(collisionCheck.barTop + 2);

    // Answer Q1, flag it, submit mock exam
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('.answer-pick').first().click();
    await page.locator('button.bookmarkcompact', { hasText: /검토/ }).click();
    page.once('dialog', (d) => d.accept());
    await page.locator('#app button', { hasText: /제출 \(/ }).click();

    await expect(page.locator('#app h1')).toHaveText('학습 결과');
    await expect(page.locator('.result-ring strong')).toContainText('%');
    expect(errors).toEqual([]);
  });

  test('TC-06: 북마크 저장·개별 해제 및 오답노트 관리(성적 보존)', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');

    // Bookmark in practice quiz
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#practiceMenu button', { hasText: 'OpenUSD 기초' }).click();
    await page.locator('button.bookmarkcompact', { hasText: /저장/ }).click();
    await expect(page.locator('button.bookmarkcompact', { hasText: /저장됨/ })).toBeVisible();

    // Verify on Bookmarks page and delete individually
    await page.locator('nav button[data-tab="home"]').click();
    await page.locator('#app button', { hasText: /북마크/ }).first().click();
    await expect(page.locator('#app h1')).toHaveText('저장한 문제');
    await expect(page.locator('#app button.review-delete', { hasText: '북마크 해제' })).toHaveCount(1);
    await page.locator('#app button.review-delete', { hasText: '북마크 해제' }).click();
    await expect(page.locator('#app button.review-delete', { hasText: '북마크 해제' })).toHaveCount(0);

    // Seed wrong note + history -> delete one wrong note -> verify history preserved
    await page.evaluate(() => {
      const st = JSON.parse(localStorage.getItem('sss-academy-v1') || '{}');
      st.bankWrong = ['Q-D1-001', 'Q-D2-001'];
      st.bankHistory = [{ sessionId: 'h1', date: '2026-12-12', correct: 8, total: 10, timed: false, scores: { D1: { correct: 8, total: 10 } } }];
      localStorage.setItem('sss-academy-v1', JSON.stringify(st));
    });
    await page.reload();
    await page.locator('nav button[data-tab="wrong"]').click();
    await expect(page.locator('#app button.review-delete', { hasText: /^오답 삭제$/ })).toHaveCount(2);

    page.once('dialog', (d) => d.accept());
    await page.locator('#app button.review-delete', { hasText: /^오답 삭제$/ }).first().click();
    await expect(page.locator('#app button.review-delete', { hasText: /^오답 삭제$/ })).toHaveCount(1);

    const historyLen = await page.evaluate(() => JSON.parse(localStorage.getItem('sss-academy-v1') || '{}').bankHistory?.length);
    expect(historyLen).toBe(1);
    expect(errors).toEqual([]);
  });

  test('TC-07: 용어암기(플래시카드), 용어 목록 및 학습 자료실 5종', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('#app button', { hasText: /용어 암기/ }).first().click();
    await expect(page.locator('#app h1')).toHaveText('핵심 용어 암기');

    await page.locator('#flashTapCard').click();
    await expect(page.locator('#flashTapCard')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('.term-state button', { hasText: '암기 완료' }).click();

    await page.reload();
    const knownCount = await page.evaluate(
      () => Object.values(JSON.parse(localStorage.getItem('sss-academy-v1') || '{}').termStatus || {}).filter((v) => v === 'known').length
    );
    expect(knownCount).toBe(1);

    // Check all 5 resource docs render without horizontal overflow
    for (let i = 0; i < 5; i++) {
      await page.evaluate((idx) => window.openResource(idx), i);
      await expect(page.locator('#app h1')).not.toBeEmpty();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
    }
    expect(errors).toEqual([]);
  });

  test('TC-08: 설정 변경(테마·언어·글자크기·시험일정) 및 관리자 피드백 입력 검증', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('.settings-trigger').click();
    await expect(page.locator('#app h1')).toHaveText('설정');

    // Theme -> Light
    await page.locator('.theme-picker button', { hasText: '라이트' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // Reading size -> Large
    await page.locator('.reading-size-picker button', { hasText: /^크게$/ }).click();
    await expect(page.locator('html')).toHaveAttribute('data-reading-size', 'large');

    // Language -> English
    await page.locator('.language-segment button', { hasText: 'English' }).click();
    await expect(page.locator('#languageSaved')).toContainText('English');

    // Admin feedback validation
    await page.locator('#adminFeedback summary').click();
    await page.locator('#adminFeedbackForm button', { hasText: '내용 복사' }).click();
    await expect(page.locator('#feedbackStatus')).toContainText('먼저 내용을 입력');

    // Reload and verify all settings persisted
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('html')).toHaveAttribute('data-reading-size', 'large');
    expect(errors).toEqual([]);
  });

  test('TC-09: 새로고침, 앱 재접속(새 탭) 상태 복원 및 기존 사용자 데이터 보존', async ({ context, page }) => {
    const errors = trackErrors(page);
    await page.goto('/');

    // Start practice -> advance to Q2 -> reload
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#practiceMenu button', { hasText: 'OpenUSD 기초' }).click();
    await page.locator('.quiz-actionbar button', { hasText: '다음 →' }).click();
    await expect(page.locator('.quiz-position')).toHaveText('문항 2 / 10');

    await page.reload();
    await expect(page.locator('.quiz-position')).toHaveText('문항 2 / 10');

    // Simulate closing app & reopening in a fresh tab (empty history.state, same localStorage)
    const reopened = await context.newPage();
    await reopened.goto('/');
    await expect(reopened.locator('.quiz-position')).toHaveText('문항 2 / 10');
    await reopened.close();

    // Verify existing/legacy user data preservation across reload (on home, no active quiz overwriting on pagehide)
    await page.locator('nav button[data-tab="home"]').click();
    await expect(page.locator('.focus-hero')).toBeVisible();
    await page.evaluate(() => {
      localStorage.setItem(
        'sss-academy-v1',
        JSON.stringify({
          done: [0, 1],
          wrong: [2],
          total: 10,
          right: 8,
          libraryDone: ['L-D1-01', 'L-D1-02'],
          bookmarks: ['Q-D1-001'],
          bankWrong: ['Q-D1-002'],
          bankHistory: [{ sessionId: 'keep-1', date: '2026-12-10', correct: 44, total: 55, timed: true, scores: { D1: { correct: 12, total: 15 } } }],
          target: '2026-12-31',
          period: 19,
          onboarded: true,
          questionLanguage: 'both',
          theme: 'dark',
          readingSize: 'large',
          termStatus: { stage: 'known' },
        })
      );
      localStorage.removeItem('sss-academy-last-session-v1');
    });
    await page.reload();
    await expect(page.locator('.focus-hero')).toBeVisible();
    const preserved = await page.evaluate(() => JSON.parse(localStorage.getItem('sss-academy-v1') || '{}'));
    expect(preserved.libraryDone).toEqual(['L-D1-01', 'L-D1-02']);
    expect(preserved.bookmarks).toEqual(['Q-D1-001']);
    expect(preserved.bankWrong).toEqual(['Q-D1-002']);
    expect(preserved.bankHistory).toHaveLength(1);
    expect(preserved.target).toBe('2026-12-31');
    expect(preserved.termStatus.stage).toBe('known');
    expect(errors).toEqual([]);
  });

  test('TC-10: 반응형(모바일·태블릿·데스크톱) 오버플로우 없음 및 PWA/오프라인 복구', async ({ browser }) => {
    for (const vp of [
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
    ]) {
      const ctx = await browser.newContext({ viewport: vp });
      const page = await ctx.newPage();
      await page.goto('/');
      await expect(page.locator('.focus-hero')).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
      await ctx.close();
    }

    // Service Worker & Offline reload verification
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect.poll(async () => {
      return await page.evaluate(async () => {
        const reg = await navigator.serviceWorker.ready;
        const keys = await caches.keys();
        return Boolean(reg.active && keys.length > 0);
      });
    }).toBe(true);

    await ctx.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('.focus-hero')).toBeVisible();
    await ctx.setOffline(false);
    await ctx.close();
  });
});
