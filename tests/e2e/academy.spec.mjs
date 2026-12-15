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

  test('TC-03: 전체 30개 레슨 렌더링, 도식 확인, 학습 노트, 완료 처리 및 새로고침 보존', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('#lessonList button.lesson-action')).toHaveCount(30);

    // Verify all 30 lessons render title & concept diagram cleanly
    const all30Ok = await page.evaluate(() => {
      for (let i = 0; i < 30; i++) {
        window.libraryLesson(i);
        if (!document.querySelector('#app h1')?.innerText?.trim()) return `missing-h1-${i}`;
        if (!document.querySelector('.concept-figure')) return `missing-diagram-${i}`;
      }
      window.libraryLesson(0);
      return 'ok';
    });
    expect(all30Ok).toBe('ok');

    // Expand original SVG diagram on Lesson 1 and verify it loads cleanly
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

    // Check progress on Lessons list (1/30)
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('.learning-progress')).toContainText('읽기 완료 1개');
    expect(errors).toEqual([]);
  });

  test('TC-04: 연습문제 풀이, 즉시 해설, 언어 전환, 번역 패널 및 관련 레슨 복습', async ({ page }) => {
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

    // Verify serverTranslate() consent, single-chunk & multi-chunk (>500 chars) handling without hitting external network
    const transAudit = await page.evaluate(async () => {
      localStorage.setItem('sss-academy-server-translation-consent', 'yes');
      const origFetch = window.fetch.bind(window);
      const chunks = [];
      window.fetch = async (input, init) => {
        const u = String(input);
        if (u.includes('sss-academy-translate.acestark-zip.workers.dev/translate')) {
          const body = JSON.parse(init.body);
          chunks.push(body.text);
          return new Response(JSON.stringify({ ok: true, translation: `번역(${chunks.length}): ${body.text.slice(0, 12)}` }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        return origFetch(input, init);
      };
      try {
        const shortOut = await window.serverTranslate('Composed stage');
        const longText = 'OpenUSD composes opinions from layers into a stage. '.repeat(14).trim();
        const longOut = await window.serverTranslate(longText);
        return { shortOut, chunkCount: chunks.length, maxChunkLen: Math.max(...chunks.map((c) => c.length)), longOut };
      } finally {
        window.fetch = origFetch;
      }
    });
    expect(transAudit.shortOut).toContain('번역(1)');
    expect(transAudit.chunkCount).toBeGreaterThanOrEqual(3);
    expect(transAudit.maxChunkLen).toBeLessThanOrEqual(500);
    expect(transAudit.longOut.split('\n\n').length).toBeGreaterThanOrEqual(2);

    // Related lesson review -> Back returns to quiz
    await page.locator('button.related-lesson').first().click();
    await expect(page.locator('#app h1')).toHaveText('관련 레슨 복습');
    await page.locator('.backline button').first().click();
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');

    expect(errors).toEqual([]);
  });

  test('TC-05: 실전 모의고사, 통합 집중 푸터 검증, 조기 제출 및 결과 확인', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/');
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#app button.primary', { hasText: '무작위 실전 모의고사' }).click();

    // Switchable mock display, with English-only simulation still available.
    await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
    await expect(page.locator('.language-segment button')).toHaveCount(3);
    await page.locator('.language-segment button',{hasText:'English'}).click();
    await expect(page.locator('.translation')).toHaveCount(0);
    await expect(page.locator('.question-help,.focused-answer-review')).toHaveCount(0);
    await expect(page.locator('#wordToolbar button[onclick*="showSelectedWord"]')).toHaveCount(0);

    // Focused quiz footer: single bar flush at viewport bottom, global nav & scrollToTop hidden
    const footerAudit = await page.evaluate(() => {
      const bar = document.querySelector('.quiz-actionbar').getBoundingClientRect();
      const navDisplay = getComputedStyle(document.querySelector('nav')).display;
      const topDisplay = getComputedStyle(document.querySelector('#scrollToTop')).display;
      const footerDisplay = getComputedStyle(document.querySelector('.footer-note')).display;
      return {
        barCount: document.querySelectorAll('.quiz-actionbar').length,
        gapToBottom: Math.round(window.innerHeight - bar.bottom),
        navDisplay,
        topDisplay,
        footerDisplay,
      };
    });
    expect(footerAudit.barCount).toBe(1);
    expect(Math.abs(footerAudit.gapToBottom)).toBeLessThanOrEqual(2);
    expect(footerAudit.navDisplay).toBe('none');
    expect(footerAudit.topDisplay).toBe('none');
    expect(footerAudit.footerDisplay).toBe('none');

    // Answer Q1, flag it, open navigator, verify bottom controls clear .quiz-actionbar, then submit
    await page.locator('.answer-pick').first().click();
    await page.locator('button.bookmarkcompact', { hasText: /검토/ }).click();
    await page.locator('.question-navigator summary').click();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);

    const clearance = await page.evaluate(() => {
      const bar = document.querySelector('.quiz-actionbar').getBoundingClientRect();
      const help = document.querySelector('.quiz-instructions').getBoundingClientRect();
      return { helpBottom: Math.round(help.bottom), barTop: Math.round(bar.top) };
    });
    expect(clearance.helpBottom).toBeLessThanOrEqual(clearance.barTop + 2);

    page.once('dialog', (d) => d.accept());
    await page.locator('.question-navigator button', { hasText: /제출 \(/ }).click();

    await expect(page.locator('#app h1')).toHaveText('학습 결과');
    await expect(page.locator('.result-ring strong')).toContainText('%');
    await expect(page.locator('.phase3-result-heading h1')).toHaveText('학습 결과');
    await expect(page.locator('.phase3-domain-results')).toBeVisible();
    const savedOutcomes=await page.evaluate(()=>JSON.parse(localStorage.getItem('sss-academy-v1')).bankHistory.at(-1).outcomes);
    expect(savedOutcomes).toHaveLength(1);
    expect([0,1]).toContain(savedOutcomes[0][1]);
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

    // Leave quiz -> go Home -> Bookmarks page -> delete individually
    await page.locator('.backline button').first().click();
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

  test('TC-08: 설정 변경(테마·언어·글자크기·시험일정) 새로고침 유지 및 피드백 입력 검증', async ({ page }) => {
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

    // Reload directly on Settings and verify theme & reading size persist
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

    // Leave quiz -> verify existing/legacy user data preservation across reload
    await page.locator('.backline button').first().click();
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

  test('TC-10: 모바일(320·360·390·430)·태블릿(768)·데스크톱(1280) 반응형 및 PWA/오프라인 복구', async ({ browser }) => {
    for (const vp of [
      { width: 320, height: 568 },
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
    ]) {
      const ctx = await browser.newContext({ viewport: vp });
      const page = await ctx.newPage();
      await page.goto('/');
      await expect(page.locator('.focus-hero')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);

      await page.locator('nav button[data-tab="road"]').click();
      await expect(page.locator('#app h1')).toHaveText('전체 레슨');
      expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);

      await page.locator('.settings-trigger').click();
      await expect(page.locator('#app h1')).toHaveText('설정');
      expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
      await ctx.close();
    }

    // Service Worker, offline reload & online recovery verification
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
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await page.waitForTimeout(200);
    await ctx.close();
  });
});

test('Settings secondary information rows and blocked analytics controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.evaluate(() => window.toggleSettings());
  const group = page.locator('.settings-info-group');
  await expect(group).toHaveCount(2);
  await expect(group.first()).toBeVisible();
  await expect(group.last()).toBeVisible();
  const rows = group.locator(':scope > .settings-info-row');
  await expect(rows).toHaveCount(7);
  const privacy = group.locator('details').filter({ has: page.locator('#academyAnalyticsTitle') });
  await expect(privacy).not.toHaveAttribute('open', '');
  await expect(page.locator('#academyAnalyticsAllow')).not.toBeVisible();
  await privacy.locator('summary').click();
  await expect(page.locator('#academyAnalyticsAllow')).toBeVisible();
  // Local E2E origin must never collect analytics.
  await expect(page.locator('#academyAnalyticsAllow')).toBeDisabled();
  await expect(page.locator('#academyAnalyticsDeny')).toBeDisabled();
  await expect(page.locator('#academyAnalyticsAllow')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#academyAnalyticsDeny')).toHaveAttribute('aria-pressed', 'false');
  await privacy.locator('summary').click();
  await expect(page.locator('#academyAnalyticsAllow')).not.toBeVisible();
});

test('Consent preview opens even without analytics eligibility and never changes stored consent', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.evaluate(() => window.toggleSettings());
  const privacy = page.locator('.settings-info-group details').filter({ has: page.locator('#academyAnalyticsTitle') });
  await privacy.locator('summary').click();
  const before = await page.evaluate(() => localStorage.getItem('sss-academy-analytics-consent-v1'));
  const preview = page.locator('#academyAnalyticsNotice');
  await page.getByRole('button', { name: '동의 안내 미리보기' }).click();
  await expect(preview).toBeVisible();
  await expect(preview).toHaveAttribute('data-preview', 'true');
  await expect(preview.locator('h2')).toHaveText('Before you start');
  await expect(preview.locator('.academy-consent-copy > p').nth(1)).toContainText('improve our educational content');
  await expect(preview.locator('.academy-consent-copy details')).not.toHaveAttribute('open','');
  await preview.locator('.academy-consent-copy summary').click();
  await expect(preview.locator('.academy-consent-copy details p')).toContainText('app installation events');
  await preview.locator('.academy-consent-copy summary').click();
  await expect(preview.locator('[data-notice-lang="ko"]')).toHaveText('KR');
  await expect(preview.locator('.academy-consent-decline')).toHaveCSS('text-decoration-line','none');
  await expect(preview.locator('.academy-consent-copy summary')).toHaveCSS('text-decoration-line','none');
  await preview.locator('[data-notice-lang="ko"]').click();
  await expect(preview.locator('h2')).toHaveText('시작하기 전에');
  await expect(preview.locator('.academy-consent-copy > p').nth(1)).toContainText('더 나은 교육 콘텐츠');
  await preview.locator('.academy-consent-copy summary').click();
  await expect(preview.locator('.academy-consent-copy details p')).toContainText('앱 설치 이벤트');
  await preview.locator('.academy-consent-copy summary').click();
  await expect(preview.locator('.academy-consent-decline')).toHaveCSS('text-decoration-line','none');
  await expect(preview.locator('.academy-consent-copy summary')).toHaveCSS('text-decoration-line','none');
  await preview.locator('[data-analytics-choice="granted"]').click();
  await expect(preview).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('sss-academy-analytics-consent-v1'))).toBe(before);
  await page.getByRole('button', { name: '동의 안내 미리보기' }).click();
  await expect(preview.locator('h2')).toHaveText('Before you start');
  await preview.locator('[data-analytics-choice="denied"]').click();
  await expect(preview).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem('sss-academy-analytics-consent-v1'))).toBe(before);
});

for (const [locale, title, lang] of [['ko-KR','시작하기 전에','ko'],['en-US','Before you start','en'],['ja-JP','Before you start','en']]) {
  test.describe('Consent locale '+locale, () => {
    test.use({ locale });
    test('defaults to browser language without changing consent', async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => window.toggleSettings());
      await page.locator('.settings-info-group details').filter({has:page.locator('#academyAnalyticsTitle')}).locator('summary').click();
      await page.getByRole('button', {name:'동의 안내 미리보기'}).click();
      const dialog=page.locator('#academyAnalyticsNotice');
      await expect(dialog.locator('h2')).toHaveText(title);
      await expect(dialog).toHaveAttribute('lang',lang);
      await expect(dialog.locator('[data-notice-lang="'+lang+'"]')).toHaveAttribute('aria-pressed','true');
    });
  });
}


test('Study tools: compact navigation, home-only footer and responsive resource cards', async ({ page }) => {
  const errors = trackErrors(page);
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await expect(page.locator('.footer-note')).toBeVisible();
  for (const [label, heading] of [
    ['북마크', '저장한 문제'],
    ['용어 암기', '핵심 용어 암기'],
    ['나의 학습 공간', '나의 학습 공간'],
    ['학습 자료실', '학습 자료실'],
  ]) {
    await page.locator('.focus-tools button').filter({ hasText: label }).click();
    await expect(page.locator('.study-tool-heading h1')).toHaveText(heading);
    await expect(page.locator('.footer-note')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
    if (label === '학습 자료실') {
      await expect(page.locator('.study-resource-grid .lessonlink')).toHaveCount(5);
    }
    await page.locator('.study-tool-heading button').click();
    await expect(page.locator('.focus-home')).toBeVisible();
    await expect(page.locator('.footer-note')).toBeVisible();
  }
  await page.locator('nav button[data-tab="wrong"]').click();
  await expect(page.locator('.wrong-heading h1')).toHaveText('오답노트');
  await expect(page.locator('.wrong-source-filter button')).toHaveCount(4);
  await expect(page.locator('.footer-note')).toBeHidden();
  await page.locator('.settings-trigger').click();
  await expect(page.locator('.academy-about')).toBeHidden();
  await page.locator('.settings-info-row > summary').filter({hasText:'서비스 정보'}).click();
  await expect(page.locator('.academy-about')).toBeVisible();
  await expect(page.locator('.academy-about')).toContainText('NVIDIA 공식 앱이 아닙니다.');
  await expect(page.locator('.footer-note')).toBeHidden();
  expect(errors).toEqual([]);
});


test('Phase 3: responsive lesson filters, reading header and exam section shortcuts', async ({ page }) => {
  const errors = trackErrors(page);
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/');
    await page.locator('nav button[data-tab="home"]').click();
    await expect(page.locator('.focus-home')).toBeVisible();
    await page.locator('nav button[data-tab="road"]').click();
    await expect(page.locator('.phase3-library-heading h1')).toHaveText('전체 레슨');
    await expect(page.locator('.phase3-filter #lessonSearch')).toBeVisible();
    await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
    await page.locator('#lessonSearch').fill('Stage');
    await expect.poll(async () => page.locator('#lessonList .lesson-action').count()).toBeGreaterThan(0);
    await page.locator('#lessonSearch').fill('');
    await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
    await page.locator('#lessonList .lesson-action').first().click();
    await expect(page.locator('.phase3-lesson-hero h1')).not.toBeEmpty();
    await expect(page.locator('.phase3-lesson-meta')).toContainText('분');
    await expect(page.locator('.reader-toc')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
    await page.locator('.phase3-lesson-back button').click();
    await expect(page.locator('.phase3-library-heading')).toBeVisible();
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await expect(page.locator('.phase3-exam-heading h1')).toHaveText('시험 대비');
    await expect(page.locator('.phase3-exam-nav button')).toHaveCount(4);
    await expect(page.locator('#repeatMenu .mock-form')).toHaveCount(5);
    await expect(page.locator('#fullMockMenu .mock-form')).toHaveCount(10);
    await page.locator('.phase3-exam-nav button').filter({ hasText: '03 실전 평가' }).click();
    await expect(page.locator('#fullMockMenu h2')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)).toBe(false);
  }
  expect(errors).toEqual([]);
});

test('Phase 4: filtered analytics, repeat history, legacy data and responsive controls', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.evaluate(()=>{
    const st=JSON.parse(localStorage.getItem('sss-academy-v1')||'{}');
    const date=new Date().toLocaleDateString('sv-SE');
    st.bankHistory=[
      {date,total:2,correct:1,timed:false,scores:{D1:{total:2,correct:1}},outcomes:[['Q-D1-001',0],['Q-D1-002',1]]},
      {date,total:1,correct:0,timed:false,scores:{D1:{total:1,correct:0}},outcomes:[['Q-D1-001',2]]},
      {date,total:2,correct:1,timed:true,form:'M1',scores:{D2:{total:2,correct:1}},outcomes:[['Q-D1-001',3]]},
      {date,total:10,correct:8,timed:true,form:'A',scores:{D2:{total:10,correct:8}}}
    ];
    st.bankWrong=['Q-D1-001'];
    localStorage.setItem('sss-academy-v1',JSON.stringify(st));
  });
  await page.reload();
  await page.locator('nav button[data-tab="report"]').click();
  await expect(page.locator('#app h1')).toHaveText('나의 학습 분석');
  const metric=(label)=>page.locator('.report-metric').filter({has:page.locator('small',{hasText:label})}).locator('strong');
  await expect(metric('반복 오답 문항')).toHaveText('1');
  await expect(metric('재도전 정답률')).toHaveText('50%');
  await page.locator('.report-segment button').filter({hasText:'일반 연습'}).click();
  await expect(metric('제출 문항')).toHaveText('3');
  await page.locator('.report-segment button').filter({hasText:'전용 실전'}).click();
  await expect(metric('제출 문항')).toHaveText('2');
  await page.locator('.report-segment button').filter({hasText:'30일'}).click();
  await expect(page.locator('.report-chart-col')).toHaveCount(30);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1)).toBe(false);
  await page.locator('.report-segment button').filter({hasText:'전체 유형'}).click();
  await expect(metric('제출 문항')).toHaveText('15');
  const preserved=await page.evaluate(()=>JSON.parse(localStorage.getItem('sss-academy-v1')).bankHistory.length);
  expect(preserved).toBe(4);
  expect(errors).toEqual([]);
});


test('Phase 5: saved English review, search, source navigation and highlight filters', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.evaluate(()=>{
    const st=JSON.parse(localStorage.getItem('sss-academy-v1')||'{}');
    st.expressions=[{text:'Stage',question:'L-D1-01',created:Date.now(),source:'Stage and layers',ko:'스테이지',note:'개념'},{text:'Layer',question:'L-D1-01',created:Date.now(),source:'Layer',ko:'레이어',note:''}];
    st.highlights=[{lesson:'L-D1-01',start:0,end:5,quote:'Stage',field:'summaryEn'},{lesson:'L-D1-01',start:0,end:3,quote:'레이어',field:'ko'}];
    localStorage.setItem('sss-academy-v1',JSON.stringify(st));
  });
  await page.reload();
  await page.evaluate(()=>window.expressionsPage());
  await expect(page.locator('#app h1')).toHaveText('내 영어 단어장');
  await expect(page.locator('.expression-card')).toHaveCount(2);
  await page.locator('#wordSearch').fill('stage 개념');
  await expect(page.locator('.expression-card')).toHaveCount(1);
  await page.locator('#wordSearch').fill('');
  await page.locator('#expressionReviewPanel button').click();
  await expect(page.locator('.vocab-flash h3')).toHaveText('Stage');
  await page.locator('.vocab-flash summary').click();
  await page.locator('#expressionReviewPanel button').filter({hasText:'암기 완료'}).click();
  await expect(page.locator('.vocab-flash h3')).toHaveText('Layer');
  await page.locator('#wordFilter').selectOption('known');
  await expect(page.locator('.expression-card')).toHaveCount(1);
  await expect(page.locator('.expression-card h2')).toHaveText('Stage');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1)).toBe(false);
  await page.locator('.expression-card button').filter({hasText:'원문 레슨 열기'}).click();
  await expect(page.locator('.phase3-lesson-hero')).toBeVisible();
  await page.evaluate(()=>window.highlightsPage());
  await expect(page.locator('#app h1')).toHaveText('나의 하이라이트');
  await expect(page.locator('.vocab-highlight')).toHaveCount(2);
  await page.locator('#highlightLanguage').selectOption('en');
  await expect(page.locator('.vocab-highlight')).toHaveCount(1);
  await page.locator('#highlightSearch').fill('Stage');
  await expect(page.locator('.vocab-highlight')).toHaveCount(1);
  await page.locator('#highlightSearch').fill('unmatched');
  await expect(page.locator('.vocab-highlight')).toHaveCount(0);
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('sss-academy-v1')));
  expect(stored.expressions[0].review.status).toBe('known');
  expect(stored.highlights.length).toBe(2);
  expect(errors).toEqual([]);
});


test('Phase 6: optional start guide, simplified settings and safe data management', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.locator('.home-guide-entry').click();
  await expect(page.locator('#app h1')).toHaveText('아카데미 이용 가이드');
  await expect(page.locator('.phase6-start-steps button')).toHaveCount(3);
  await expect(page.locator('.phase6-guide-feature')).toHaveCount(9);
  await page.locator('.phase6-guide-feature summary').first().click();
  await expect(page.locator('.phase6-guide-feature').first().locator('.guide-preview')).toBeVisible();
  await page.locator('.phase6-start-steps button').first().click();
  await expect(page.locator('#app h1')).toHaveText('설정');
  await expect(page.locator('.settings-overview,.settings-quick-nav')).toHaveCount(0);
  const order=await page.locator('#app').evaluate(el=>[...el.querySelectorAll('#settingsVersion,.feedback-card,.translation-settings')].map(n=>n.querySelector('h2').textContent));
  expect(order).toEqual(['앱 업데이트','관리자에게 피드백','영한 AI 번역기']);
  await page.locator('#settingsDailyGoal').selectOption('4');
  await expect(page.locator('#settingsGoalStatus')).toContainText('하루 4개');
  await page.locator('#settingsData').scrollIntoViewIfNeeded();
  await expect(page.locator('.settings-reset-details')).not.toHaveAttribute('open','');
  await expect(page.locator('.settings-reset-details #deviceResetTitle')).toBeHidden();
  await page.locator('.settings-reset-details summary').click();
  await expect(page.locator('#deviceResetTitle')).toBeVisible();
  await page.locator('.settings-info-link').filter({hasText:'학습 기록 백업·복원'}).click();
  await expect(page.locator('#app h1')).toHaveText('학습 기록 관리');
  await expect(page.locator('#backupFile')).toBeVisible();
  await page.locator('.study-tool-heading button').click();
  await expect(page.locator('#app h1')).toHaveText('설정');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1)).toBe(false);
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('sss-academy-v1')));
  expect(stored.dailyGoal).toBe(4);
  expect(errors).toEqual([]);
});

test('Design system: home icons, saved session priority and grouped settings', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await expect(page.locator('.focus-tools button')).toHaveCount(7);
  await expect(page.locator('.focus-tools .ds-tool-icon svg')).toHaveCount(7);
  await expect(page.locator('.ds-saved')).toHaveCount(0);
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'}).click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
  await page.locator('.backline button').first().click();
  await page.locator('nav button[data-tab="home"]').click();
  await expect(page.locator('.ds-saved')).toBeVisible();
  const above=await page.locator('.focus-home').evaluate(el=>[...el.children].indexOf(el.querySelector('.ds-saved'))<[...el.children].indexOf(el.querySelector('.focus-tools').closest('section')));
  expect(above).toBe(true);
  await expect(page.locator('.ds-saved progress')).toHaveAttribute('max','10');
  await expect(page.locator('.ds-saved-menu button')).toBeHidden();
  await page.locator('.ds-saved-menu summary').click();
  await expect(page.locator('.ds-saved-menu button')).toBeVisible();
  await page.locator('.ds-saved-menu summary').click();
  await page.locator('.ds-saved .primary').click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
  await page.locator('.backline button').first().click();
  await page.locator('.settings-trigger').click();
  await expect(page.locator('.settings-info-group h2')).toHaveText(['계정 및 데이터','앱 및 이용 안내']);
  await expect(page.locator('.settings-overview,.settings-quick-nav')).toHaveCount(0);
  await expect(page.locator('.academy-about')).toBeHidden();
  await page.locator('.settings-info-row > summary').filter({hasText:'서비스 정보'}).click();
  await expect(page.locator('.academy-about')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1)).toBe(false);
  expect(errors).toEqual([]);
});

test('Compact footer: home-only centered links and no floating-button overlap on mobile and desktop', async ({page})=>{
  const errors=trackErrors(page);
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  for(const width of [320,360,390,411,480,768,1280]){
    await page.setViewportSize({width,height:720});
    const footer=page.locator('.footer-note');
    await expect(footer).toBeVisible();
    await expect(footer.locator('.footer-brand')).toHaveCount(0);
    await expect(footer.locator('.footer-disclaimer')).toContainText('NVIDIA 공식 앱이 아닙니다.');
    await expect(footer.locator('a')).toHaveCount(3);
    await expect(page.locator('.focus-tools button').first()).toHaveCSS('display','flex');
    await expect(footer).toHaveCSS('display','grid');
    await expect(page.locator('.focus-tools .ds-tool-copy strong').first()).toHaveCSS('word-break','keep-all');
    if(width<=600){
      const fits=await page.locator('.focus-tools').evaluateAll(groups=>groups.length===2&&groups.every(el=>[...el.querySelectorAll('.ds-tool-copy strong,.ds-tool-copy small')].every(n=>n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().height<=parseFloat(getComputedStyle(n).lineHeight)+1)));
      expect(fits, 'study tool text fits on one line at '+width).toBe(true);
      await expect(page.locator('.focus-tools button').first().locator(':scope > svg')).toBeHidden();
    }
    await expect(footer.locator('a').nth(0)).toHaveAttribute('href','https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html');
    await expect(footer.locator('a').nth(1)).toHaveAttribute('href','/en/');
    await expect(footer.locator('a').nth(2)).toHaveAttribute('href','https://www.sssrobotics.com/');
    await page.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
    if(width<=600)await expect.poll(()=>page.evaluate(()=>{const f=document.querySelector('.footer-note').getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect();return Math.round(n.top-f.bottom)})).toBeLessThanOrEqual(12);
    await expect.poll(()=>page.evaluate(()=>{
      const f=document.querySelector('.footer-note'),r=f.getBoundingClientRect(),button=document.querySelector('#scrollToTop'),b=button.getBoundingClientRect();
      return {
        centered:getComputedStyle(f).textAlign==='center',
        noOverflow:document.documentElement.scrollWidth<=innerWidth+1,
        linksFit:[...f.querySelectorAll('a')].every(a=>{const x=a.getBoundingClientRect();return x.left>=r.left-1&&x.right<=r.right+1&&x.height>=44&&getComputedStyle(a).textDecorationLine==='none'}),
        noOverlap:!b.height||b.bottom<=r.top||b.top>=r.bottom||b.right<=r.left||b.left>=r.right
      };
    })).toEqual({centered:true,noOverflow:true,linksFit:true,noOverlap:true});
  }
  await page.locator('.settings-trigger').click();
  await expect(page.locator('.footer-note')).toBeHidden();
  expect(errors).toEqual([]);
});

test('Page back controls: identical box, centered chevron and return navigation across screens', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:390,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  const check=async()=>{
    const back=page.locator('#app .page-back').first();
    await expect(back).toBeVisible();
    await expect(back).toHaveAttribute('aria-label',/.+/);
    for(const width of [320,390,768,1280]){
      await page.setViewportSize({width,height:800});
      await expect.poll(()=>back.evaluate(b=>{
        const r=b.getBoundingClientRect(),s=b.querySelector('svg').getBoundingClientRect();
        return {bw:Math.round(r.width),bh:Math.round(r.height),sw:Math.round(s.width),sh:Math.round(s.height),centerX:Math.abs(r.left+r.width/2-s.left-s.width/2)<0.6,centerY:Math.abs(r.top+r.height/2-s.top-s.height/2)<0.6};
      })).toEqual({bw:44,bh:44,sw:22,sh:22,centerX:true,centerY:true});
    }
    await page.setViewportSize({width:390,height:800});
  };
  for(const label of ['나의 학습 공간','용어 암기','북마크','오답노트','모의고사','학습 자료실','통합 학습 검색']){
    await page.locator('.focus-tools button').filter({hasText:label}).click();
    await check();
    await page.locator('#app .page-back').first().click();
    await expect(page.locator('.focus-home')).toBeVisible();
  }
  await page.locator('.home-guide-entry').click();
  await check();
  await page.locator('#app .page-back').first().click();
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await check();
  await page.locator('#lessonList .lesson-action').first().click();
  await check();
  await page.locator('#app .page-back').first().click();
  await expect(page.locator('.phase3-library-heading')).toBeVisible();
  await page.locator('nav button[data-tab="report"]').click();
  await check();
  await page.locator('.settings-trigger').click();
  await check();
  await page.locator('#app .page-back').first().click();
  await expect(page.locator('#app h1')).toHaveText('나의 학습 분석');
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'}).click();
  await check();
  await page.locator('#app .page-back').first().click();
  await expect(page.locator('.phase3-exam-heading')).toBeVisible();
  expect(errors).toEqual([]);
});


test('Information hierarchy v2: all 30 readers, resource purposes and workspace groups', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  await expect(page.locator('.phase3-lesson-hero')).toBeVisible();
  const readers = await page.evaluate(() => {
    const result=[];
    for(let i=0;i<30;i++){
      window.libraryLesson(i);
      const root=document.getElementById('app');
      result.push({
        stages: root.querySelectorAll('.beginner-stage').length,
        duplicateNumbers: root.querySelectorAll('.guided-step h3 > span').length,
        toc: !!root.querySelector('#readerJump'),
        focus: !!root.querySelector('#readerFocus'),
        guide: !!root.querySelector('.reader-tool-guide'),
        practice: !!root.querySelector('[data-reader-section="practice"]')
      });
    }
    return result;
  });
  expect(readers).toHaveLength(30);
  for(const reader of readers) expect(reader).toEqual({stages:5,duplicateNumbers:0,toc:true,focus:true,guide:true,practice:true});
  await page.locator('nav button[data-tab="home"]').click();
  await page.locator('.focus-tools button').filter({hasText:'학습 자료실'}).click();
  await expect(page.locator('.resource-purpose')).toHaveCount(3);
  await expect(page.locator('.resource-purpose .lessonlink')).toHaveCount(5);
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1)).toBe(false);
  }
  await page.setViewportSize({width:390,height:800});
  await page.locator('.resource-purpose .lessonlink').filter({hasText:'시험 영어 가이드'}).click();
  const toc=page.locator('details.resource-toc');
  await expect(toc.locator('summary')).toBeVisible();
  await expect(toc.locator('a').first()).toBeHidden();
  await toc.locator('summary').click();
  await expect(toc.locator('a').first()).toBeVisible();
  const anchor=await toc.locator('a').first().getAttribute('data-anchor');
  await toc.locator('a').first().click();
  expect(await page.evaluate(id=>!!document.getElementById(id)?.closest('details.resource-chapter')?.open,anchor)).toBe(true);
  await page.locator('nav button[data-tab="home"]').click();
  await page.locator('.focus-tools button').filter({hasText:'나의 학습 공간'}).click();
  await expect(page.locator('.focus-region-heading')).toHaveText(['학습 활동 및 분석','계정 및 기록 관리']);
  await expect(page.locator('.weekly-panel')).toBeVisible();
  await page.locator('.settings-trigger').click();
  await expect(page.locator('.focus-region-heading')).toHaveText(['앱 업데이트 · 지원','계정 · 기록 · 앱 관리']);
  const supportOrder=await page.locator('#app').evaluate(el=>[...el.querySelectorAll('#settingsVersion,.feedback-card,.translation-settings')].map(n=>n.id||n.classList[1]));
  expect(supportOrder).toEqual(['settingsVersion','feedback-card','translation-settings']);
});


test('Beginner v3: 30 distinct bilingual primers, prerequisites and compact responsive layout', async ({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();
    const seen=new Set(),details=[];
    for(const l of library){
      for(const lang of ['ko','en','both']){
        const d=document.createElement('div');d.innerHTML=beginnerPrimerMarkup(l,lang,library);
        const root=d.querySelector('.beginner-primer');
        if(!root||root.dataset.primerId!==l.id||root.querySelectorAll('dt').length<2||!root.querySelector('.beginner-takeaway'))return {error:l.id+'/'+lang,checked:details.length};
        if((lang==='ko'&&root.querySelector('[lang="en"]'))||(lang==='en'&&root.querySelector('[lang="ko"]'))||(lang==='both'&&(!root.querySelector('[lang="ko"]')||!root.querySelector('[lang="en"]'))))return {error:l.id+'/language',checked:details.length};
        if(root.querySelectorAll('.beginner-prereqs button').length!==(l.prerequisiteLessonIds||[]).length)return {error:l.id+'/prereqs',checked:details.length};
        if(lang==='ko'){if(seen.has(root.querySelector('p').textContent))return {error:'duplicate scenario',checked:details.length};seen.add(root.querySelector('p').textContent)}
        details.push(l.id+'/'+lang);
      }
    }
    return {error:null,checked:details.length,unique:seen.size};
  });
  expect(result).toEqual({error:null,checked:90,unique:30});
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').nth(1).click();
  await expect(page.locator('.beginner-primer')).toBeVisible();
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
  }
  await page.locator('.beginner-prereqs summary').click();
  await page.locator('.beginner-prereqs button').first().click();
  await expect(page.locator('.beginner-primer')).toHaveAttribute('data-primer-id','L-D1-01');
  await expect(page.locator('#readerJump')).toBeVisible();
});


test('Beginner v3 stage 2: all figures and example reading cues in three languages',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();let figures=0,examples=0;const ids=new Set();
    for(const l of library)for(const mode of ['ko','en','both']){
      const d=document.createElement('div');d.innerHTML=conceptFigureMarkup(l,mode);
      const guide=d.querySelector('.beginner-diagram-guide');
      if(!guide||!guide.querySelector('span[lang]'))return {error:l.id+'/diagram'};
      if((mode==='ko'&&guide.querySelector('[lang="en"]'))||(mode==='en'&&guide.querySelector('[lang="ko"]'))||(mode==='both'&&(!guide.querySelector('[lang="en"]')||!guide.querySelector('[lang="ko"]'))))return {error:l.id+'/language'};
      figures++;
      for(const t of l.codeExamples){
        d.innerHTML=beginnerCodeMarkup(t,mode);const c=d.querySelector('[data-code-guide]');
        if(!c||c.dataset.codeGuide!==t.id||!t.code.includes(c.querySelector('code').textContent))return {error:t.id+'/token'};
        if((mode==='ko'&&c.querySelector('[lang="en"]'))||(mode==='en'&&c.querySelector('[lang="ko"]'))||(mode==='both'&&(!c.querySelector('[lang="en"]')||!c.querySelector('[lang="ko"]'))))return {error:t.id+'/language'};
        if(beginnerCodeMarkup({...t,code:'unrelated'},mode)!=='')return {error:t.id+'/stale'};
        examples++;ids.add(t.id);
      }
    }
    return {error:null,figures,examples,unique:ids.size,expected:library.reduce((n,l)=>n+l.codeExamples.length,0)};
  });
  expect(result).toEqual({error:null,figures:90,examples:159,unique:53,expected:53});
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  await expect(page.locator('.beginner-diagram-guide')).toBeVisible();
  await page.locator('[data-concept-lesson] .presets button').filter({hasText:'English'}).click();
  await expect(page.locator('.beginner-diagram-guide [lang="en"]')).toBeVisible();
  await expect(page.locator('.beginner-diagram-guide [lang="ko"]')).toHaveCount(0);
  await page.locator('#readerJump').selectOption('examples');
  const sample=page.locator('[data-reader-section="examples"] details').first();
  await sample.locator('summary').click();
  await expect(sample.locator('.beginner-code-guide')).toBeVisible();
  const original=await page.evaluate(()=>library[0].codeExamples[0].code);
  expect(await sample.locator('pre code').textContent()).toBe(original);
});


test('Beginner v3 stage 3: selected-answer reasoning, all question explanations and timed exam guard',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadBank();let checked=0,choices=0;const d=document.createElement('div');
    const normalize=html=>{const tmp=document.createElement('div');tmp.innerHTML=html;return tmp.innerHTML};
    for(const q of reviewPool())for(const mode of ['ko','en','both']){
      if(beginnerSelectedReason(q,undefined,mode)||beginnerSelectedReason(q,q.answer,mode))return {error:q.id+'/false attribution'};
      const wrong=q.options.filter(o=>o.id!==q.answer&&o.correct===false);
      for(const o of wrong){
        d.innerHTML=beginnerSelectedReason(q,o.id,mode);const row=d.querySelector('.beginner-selected-reason');
        if(!row||row.dataset.selectedOption!==o.id||row.querySelector('.beginner-review-explanation').innerHTML!==normalize(optionExplanationMarkup(o,mode,q.id)))return {error:q.id+'/wrong rationale'};
        choices++;
      }
      d.innerHTML=beginnerResultExplanation(q,mode,undefined);
      if(d.querySelector('.beginner-selected-reason')||d.querySelector('.beginner-review-options').open||d.querySelectorAll('[data-review-option]').length!==q.options.length||d.querySelector('.beginner-result-explanation > .beginner-review-explanation').innerHTML!==normalize(questionExplanationMarkup(q,mode)))return {error:q.id+'/review'};
      if(q.lessonIds.some(id=>Object.hasOwn(beginnerPrimerData,id))&&!d.querySelector('.beginner-review-concept'))return {error:q.id+'/concept'};
      if(questionHelpMarkup(q,true,false,mode)!=='')return {error:q.id+'/timed'};
      checked++;
    }
    return {error:null,checked,choices,total:reviewPool().length};
  });
  expect(result.error).toBeNull();expect(result.total).toBe(850);expect(result.checked).toBe(2550);expect(result.choices).toBe(7650);
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'}).click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
  await expect(page.locator('.beginner-selected-reason,.beginner-review-concept')).toHaveCount(0);
  const choice=await page.evaluate(()=>bankRun.orders[0].findIndex(o=>o.correct===false));
  await page.locator('.answer-pick').nth(choice).click();
  await expect(page.locator('.beginner-selected-reason')).toBeVisible();
  await expect(page.locator('.beginner-review-options')).not.toHaveAttribute('open','');
  await expect(page.locator('.beginner-review-concept')).toBeVisible();
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
  }
});


test('Beginner v3 stage 4: paired language blocks, direct language switching and preserved reading state',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  const coverage=await page.evaluate(()=>{
    let count=0;const d=document.createElement('div');
    for(const l of library){
      d.innerHTML=guidedLessonMarkup(l,'both');
      const pairs=[...d.querySelectorAll('.reader-language-pair')];
      if(pairs.length!==6||pairs.some(p=>p.children.length!==2||p.children[0].lang!=='en'||p.children[1].lang!=='ko'))return {error:l.id, count};
      for(const [p,v] of pairs.map((p,i)=>[p,[l.learningPath.goal,l.learningPath.intro,l.learningPath.core,l.learningPath.application,l.learningPath.check.question,l.learningPath.check.answer][i]])){
        if(p.children[0].textContent!==v.en||p.children[1].textContent!==v.ko)return {error:l.id+'/source',count};
      }
      count+=pairs.length;
    }
    return {error:null,count};
  });
  expect(coverage).toEqual({error:null,count:180});
  await page.locator('.reader-language-controls button').filter({hasText:'한영 병행'}).click();
  await expect(page.locator('.guided-lesson .reader-language-pair').first()).toBeVisible();
  await page.locator('.reader-reading-settings > summary').click();
  await page.locator('.reader-reading-settings [data-reading-size="large"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-reading-size','large');
  await page.locator('#readerJump').selectOption('explanation');
  await expect(page.locator('#highlightText')).toBeVisible();
  await page.locator('#lessonNote').fill('Beginner v3 language switch note');
  await page.locator('#readerJump').selectOption('explanation');
  const before=await page.evaluate(()=>({depth:history.state.depth,top:document.querySelector('[data-reader-section="explanation"]').getBoundingClientRect().top,content:document.querySelector('#highlightText').textContent}));
  await page.evaluate(()=>setQuestionLanguage('en','lesson'));
  await expect(page.locator('.reader-language-controls button').filter({hasText:'English'})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.guided-lesson p[lang="ko"]')).toHaveCount(0);
  await expect(page.locator('[data-reader-section="explanation"] .reader-source-note')).toBeVisible();
  await expect(page.locator('#lessonNote')).toHaveValue('Beginner v3 language switch note');
  await expect(page.locator('#readerJump')).toHaveValue('explanation');
  const after=await page.evaluate(()=>({depth:history.state.depth,top:document.querySelector('[data-reader-section="explanation"]').getBoundingClientRect().top,content:document.querySelector('#highlightText').textContent}));
  expect(after.depth).toBe(before.depth);expect(after.content).toBe(before.content);expect(Math.abs(after.top-before.top)).toBeLessThan(100);
  await page.locator('.reader-language-controls button').filter({hasText:'한국어'}).click();
  await expect(page.locator('.guided-lesson p[lang="en"]')).toHaveCount(0);
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
  }
  await expect(page.locator('.reader-reading-settings [data-reading-size="large"]')).toHaveAttribute('aria-pressed','true');
});


test('Beginner v3.1: detailed explanation navigation preserves all source text and highlight offsets',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  const counts=await page.evaluate(()=>{
    let ko=0,en=0;
    for(const l of library)for(const field of ['ko','summaryEn']){
      const source=highlightSource(l,field),rows=readerDetailTopics(source,field);
      if(rows.length<2||rows.some((r,i)=>r.offset<0||r.offset>=source.length||(i>0&&r.offset<=rows[i-1].offset)))return {error:l.id+'/'+field};
      if(field==='ko')ko+=rows.length;else en+=rows.length;
    }
    return {error:null,ko,en};
  });
  expect(counts).toEqual({error:null,ko:251,en:76});
  await page.locator('#readerJump').selectOption('explanation');
  const original=await page.locator('#highlightText').textContent();
  const offset=await page.evaluate(()=>readerDetailTopics(library[0].explanationKo,'ko').at(-1).offset);
  await page.locator('#readerDetail-ko').selectOption(String(offset));
  expect(await page.locator('#highlightText').textContent()).toBe(original);
  expect(await page.evaluate(()=>state.readerPosition[library[0].id].section)).toBe('explanation');
  const reached=await page.evaluate(off=>{const p=document.querySelector('#highlightText'),walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(off<n.length){const r=document.createRange();r.setStart(n,off);r.setEnd(n,off+1);const rect=r.getBoundingClientRect();return rect.top>=0&&rect.top<innerHeight}off-=n.length}return false},offset);
  expect(reached).toBe(true);
  await page.locator('#readerJump').selectOption('english');
  const english=await page.locator('[data-highlight-field="summaryEn"]').textContent();
  const enOffset=await page.evaluate(()=>readerDetailTopics(library[0].summaryEn,'summaryEn').at(-1).offset);
  await page.locator('#readerDetail-summaryEn').selectOption(String(enOffset));
  expect(await page.locator('[data-highlight-field="summaryEn"]').textContent()).toBe(english);
  expect(await page.evaluate(()=>state.readerPosition[library[0].id].section)).toBe('english');
  for(const width of [320,390,768,1280]){
    await page.setViewportSize({width,height:800});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
  }
});


test('Beginner v3.1: pre-intro terminology, dense passage cues and related lesson bridge',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  const audit=await page.evaluate(()=>{
    let added=0,cues=0;const d=document.createElement('div');
    for(const l of library){
      const extra=beginnerExtraTerms[l.id];
      if(!extra||extra.some(x=>!x.trim()))return {error:l.id+'/terms'};
      added++;
      const dense=l.explanationKo.split(/\n\s*\n/).filter(p=>p.length>300);
      const configured=beginnerLongBlockCues[l.id]||[];
      if(configured.length!==dense.length||dense.some(p=>!configured.some(x=>x.source===p)))return {error:l.id+'/dense'};
      for(const mode of ['ko','en','both']){
        d.innerHTML=beginnerPrimerMarkup(l,mode,library);
        if(![...d.querySelectorAll('dt')].some(t=>t.textContent===extra[0]))return {error:l.id+'/primer'};
        d.innerHTML=beginnerLongBlockMarkup(l,mode);
        if(d.querySelectorAll('.beginner-long-block-item').length!==dense.length)return {error:l.id+'/cues'};
        if((mode==='ko'&&d.querySelector('[lang="en"]'))||(mode==='en'&&d.querySelector('[lang="ko"]')))return {error:l.id+'/language'};
        d.innerHTML=beginnerReviewBridge(l,mode);
        if(!d.querySelector('.beginner-review-bridge'))return {error:l.id+'/bridge'};
      }
      if(beginnerLongBlockMarkup({...l,explanationKo:'Revised source'},'both')!=='')return {error:l.id+'/stale'};
      cues+=dense.length;
    }
    return {error:null,added,cues};
  });
  expect(audit).toEqual({error:null,added:30,cues:18});
  expect(await page.evaluate(()=>!!(document.querySelector('.beginner-primer').compareDocumentPosition(document.querySelector('.guided-lesson'))&Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await page.locator('#readerJump').selectOption('explanation');
  const source=await page.locator('#highlightText').textContent();
  await page.locator('.beginner-long-block-guide > summary').click();
  await expect(page.locator('.beginner-long-block-item')).toHaveCount(2);
  expect(await page.locator('#highlightText').textContent()).toBe(source);
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'}).click();
  await page.locator('.answer-pick').first().click();
  await page.locator('button.related-lesson').first().click();
  await expect(page.locator('.beginner-review-bridge').first()).toBeVisible();
  await page.locator('.backline button').first().click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
});

test('Timed mock language switches preserve answers, deadline, shuffle, flags and resume in repeat A and full M1',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  for(const form of ['A','M1']){
    const menu=page.locator(form==='A'?'#repeatMenu':'#fullMockMenu');
    await menu.locator('button.mock-form').first().click();
    await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
    await page.locator('.answer-pick').nth(1).click();
    await page.locator('button.bookmarkcompact',{hasText:/검토/}).click();
    await page.locator('.question-navigator > summary').click();
    const snapshot=await page.evaluate(()=>JSON.stringify(serializeBank(bankRun)));
    for(const [mode,label] of [['ko','한국어'],['both','한영 병행'],['en','English'],['both','한영 병행']]){
      await page.locator('.language-segment button',{hasText:label}).click();
      await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
      await expect(page.locator('.answer-pick').nth(1)).toHaveAttribute('aria-pressed','true');
      await expect(page.locator('.question-navigator')).toHaveAttribute('open','');
      await expect(page.locator('.question-help,.focused-answer-review,.question-topic-objective')).toHaveCount(0);
      await expect(page.locator('#wordToolbar button[onclick*="showSelectedWord"]')).toHaveCount(0);
      expect(await page.evaluate(()=>JSON.stringify(serializeBank(bankRun)))).toBe(snapshot);
      const audit=await page.evaluate(()=>{const q=bankRun.qs[bankRun.pos],stem=document.querySelector('.quiz-stem');return {mode:languageMode(),text:stem.textContent,en:q.stem,ko:q.stemKo,options:[...document.querySelectorAll('.answer-copy')].map(n=>n.textContent),order:bankRun.orders[bankRun.pos].map(o=>({en:o.text,ko:o.textKo})),leaked:[...document.querySelectorAll('.selectable-english')].some(n=>n.dataset.ko)}});
      expect(audit.mode).toBe(mode);expect(audit.leaked).toBe(false);
      const display=(en,ko)=>mode==='en'?en:mode==='ko'?ko:(en.trim()===ko.trim()?en:en+ko);
      expect(audit.text).toBe(display(audit.en,audit.ko));expect(audit.options).toEqual(audit.order.map(o=>display(o.en,o.ko)));
    }
    await page.reload();
    if(await page.locator('.saved-session button',{hasText:'이어서 풀기'}).isVisible())await page.locator('.saved-session button',{hasText:'이어서 풀기'}).click();
    await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
    expect(await page.evaluate(()=>JSON.stringify(serializeBank(bankRun)))).toBe(snapshot);
    await expect(page.locator('.language-segment button',{hasText:'한영 병행'})).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('.answer-pick').nth(1)).toHaveAttribute('aria-pressed','true');
    for(const width of [320,390,768,1280]){
      await page.setViewportSize({width,height:800});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
    }
    await page.locator('.question-navigator > summary').click();
    page.once('dialog',d=>d.accept());
    await page.locator('.question-navigator button',{hasText:/제출 \(/}).click();
    await expect(page.locator('#app h1')).toHaveText('학습 결과');
    await page.locator('.phase3-result-hero button',{hasText:'학습 목록으로'}).click();
    await expect(page.locator('#repeatMenu')).toBeVisible();
  }
});
