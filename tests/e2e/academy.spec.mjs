import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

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
    await expect(page.locator('.focus-hero .focus-head h1')).toHaveText('미설정');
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
    const all30Ok = await page.evaluate(async() => {
    await loadLibrary();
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

    // All three exam menu controls share the existing display preference.
    await expect(page.locator('.quiz-session .language-segment button')).toHaveCount(3);
    await page.locator('.quiz-session .language-segment button').last().click();
    await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
    await expect(page.locator('.translation')).toHaveCount(0);
    await page.locator('.answer-pick').first().click();
    const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
    await page.locator('.quiz-session .language-segment button').first().click();
    await expect(page.locator('.quiz-session .language-segment button').first()).toHaveAttribute('aria-pressed','true');
    await expect(page.locator('.quiz-stem .selectable-english')).toHaveCount(0);
    await page.locator('.quiz-session .language-segment button').nth(1).click();
    await expect(page.locator('.quiz-stem .translation')).toBeVisible();
    const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
    expect(after).toEqual(before);
    await expect(page.locator('.focused-answer-review')).toHaveCount(0);
    await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
    await page.locator('.quiz-session .language-segment button').last().click();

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
    const savedOutcomes=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankHistory.at(-1).outcomes);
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
      const st = JSON.parse(localStorage.getItem('sssAcademyGuest:v2') || '{}');
      st.bankWrong = ['Q-D1-001', 'Q-D2-001'];
      st.bankHistory = [{ sessionId: 'h1', date: '2026-12-12', correct: 8, total: 10, timed: false, scores: { D1: { correct: 8, total: 10 } } }];
      localStorage.setItem('sssAcademyGuest:v2', JSON.stringify(st));
    });
    await page.reload();
    await page.locator('nav button[data-tab="wrong"]').click();
    await expect(page.locator('#app button.review-delete', { hasText: /^오답 삭제$/ })).toHaveCount(2);

    page.once('dialog', (d) => d.accept());
    await page.locator('#app button.review-delete', { hasText: /^오답 삭제$/ }).first().click();
    await expect(page.locator('#app button.review-delete', { hasText: /^오답 삭제$/ })).toHaveCount(1);

    const historyLen = await page.evaluate(() => JSON.parse(localStorage.getItem('sssAcademyGuest:v2') || '{}').bankHistory?.length);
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
    await expect(page.locator('.term-state button', { hasText: '암기 완료' })).toHaveAttribute('aria-pressed','true');
    expect(await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}').termStatus||{}).filter(v=>v==='known').length)).toBe(1);

    await page.reload();
    const knownCount = await page.evaluate(
      () => Object.values(JSON.parse(localStorage.getItem('sssAcademyGuest:v2') || '{}').termStatus || {}).filter((v) => v === 'known').length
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
        'sssAcademyGuest:v2',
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
    const preserved = await page.evaluate(() => JSON.parse(localStorage.getItem('sssAcademyGuest:v2') || '{}'));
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
    const st=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');
    const date=new Date().toLocaleDateString('sv-SE');
    st.bankHistory=[
      {date,total:2,correct:1,timed:false,scores:{D1:{total:2,correct:1}},outcomes:[['Q-D1-001',0],['Q-D1-002',1]]},
      {date,total:1,correct:0,timed:false,scores:{D1:{total:1,correct:0}},outcomes:[['Q-D1-001',2]]},
      {date,total:2,correct:1,timed:true,form:'M1',scores:{D2:{total:2,correct:1}},outcomes:[['Q-D1-001',3]]},
      {date,total:10,correct:8,timed:true,form:'A',scores:{D2:{total:10,correct:8}}}
    ];
    st.bankWrong=['Q-D1-001'];
    localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(st));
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
  const preserved=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankHistory.length);
  expect(preserved).toBe(4);
  expect(errors).toEqual([]);
});


test('Phase 5: saved English review, search, source navigation and highlight filters', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.evaluate(()=>{
    const st=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');
    st.expressions=[{text:'Stage',question:'L-D1-01',created:Date.now(),source:'Stage and layers',ko:'스테이지',note:'개념'},{text:'Layer',question:'L-D1-01',created:Date.now(),source:'Layer',ko:'레이어',note:''}];
    st.highlights=[{lesson:'L-D1-01',start:0,end:5,quote:'Stage',field:'summaryEn'},{lesson:'L-D1-01',start:0,end:3,quote:'레이어',field:'ko'}];
    localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(st));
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
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')));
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
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')));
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
        const extra=beginnerExtraTerms[l.id];if(!extra||root.querySelectorAll('dt').length!==beginnerPrimerData[l.id].terms.length+1||![...root.querySelectorAll('dt')].some(el=>el.textContent===extra[0]))return {error:l.id+'/'+lang+'/extra-term',checked:details.length};
        if((lang==='ko'&&root.querySelector('[lang="en"]:not([data-highlight-field^="primer-name-"])'))||(lang==='en'&&root.querySelector('[lang="ko"]'))||(lang==='both'&&(!root.querySelector('[lang="ko"]')||!root.querySelector('[lang="en"]'))))return {error:l.id+'/language',checked:details.length};
        if(root.querySelectorAll('dt [data-highlight-field^="primer-name-"][lang="en"]').length!==root.querySelectorAll('dt').length)return {error:l.id+'/selectable terminology',checked:details.length};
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
  await expect(page.locator('.reader-section').first()).toBeVisible();
  const coverage=await page.evaluate(async()=>{
    await loadLibrary();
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

test('Samsung Internet installation: manual fallback and native prompt when available (simulated UA/event)',async({page})=>{
 await page.addInitScript(()=>{window.addEventListener('beforeinstallprompt',e=>{if(e.isTrusted){e.preventDefault();e.stopImmediatePropagation()}},true);Object.defineProperty(navigator,'userAgent',{configurable:true,get:()=> 'Mozilla/5.0 (Linux; Android 14; SAMSUNG SM-S921N) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36'});});
 await page.goto('/');
 await expect(page.locator('#pwaHomeInstall')).toBeVisible();
 await page.locator('#pwaHomeInstall').click();
 await expect(page.locator('#pwaQuickGuide')).toBeVisible();
 await expect(page.locator('#pwaQuickGuideText')).toContainText('주소창');
 await page.evaluate(()=>{
   window.__testSamsungPromptCalls=0;
   const event=new Event('beforeinstallprompt',{cancelable:true});
   event.prompt=()=>{window.__testSamsungPromptCalls++;return Promise.resolve({outcome:'accepted'})};
   window.dispatchEvent(event);
 });
 await expect(page.locator('#pwaQuickGuide')).toBeHidden();
 await page.locator('#pwaHomeInstall').click();
 await expect(page.locator('#pwaHomeStatus')).toContainText('승인');
 expect(await page.evaluate(()=>window.__testSamsungPromptCalls)).toBe(1);
 await page.evaluate(()=>window.dispatchEvent(new Event('appinstalled')));
 await expect(page.locator('#pwaTopInstall')).toBeHidden();
});

test('Beginner v3.1: detailed explanation navigation preserves all source text and highlight offsets',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  await expect(page.locator('.reader-section').first()).toBeVisible();
  const counts=await page.evaluate(async()=>{
    await loadLibrary();
    let ko=0,en=0;
    for(const l of library)for(const field of ['ko','summaryEn']){
      const source=highlightSource(l,field),rows=readerDetailTopics(source,field);
      if(rows.length<2||rows.some((r,i)=>r.offset<0||r.offset>=source.length||(i>0&&r.offset<=rows[i-1].offset)))return {error:l.id+'/'+field};
      if(field==='ko')ko+=rows.length;else en+=rows.length;
    }
    return {error:null,ko,en};
  });
  expect(counts.error).toBeNull();
  expect(counts.ko).toBeGreaterThanOrEqual(60);
  expect(counts.en).toBeGreaterThanOrEqual(60);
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

// Stage 18: synthetic archived M6 timed draft through actual app recovery.
test('Archived M6 timed draft restores exact previous revision after reload', async ({page})=>{
 await page.goto('/');
 const saved=await page.evaluate(async()=>{
  const data=await (await fetch('content/associate-v2/mock-rounds/20261214-v1/M6.json')).json();const current=Array.isArray(data)?data:data.questions;
  const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const prior=archive.find(q=>q.id==='QM-06-051');const qs=current.map(q=>q.id===prior.id?prior:q);const pos=qs.findIndex(q=>q.id===prior.id);
  const now=Date.now();const draft=serializeBank({id:'stage18-archive-m6',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:'A'},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:'M6'});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 });
 expect(saved.ids).toHaveLength(55);
 await page.reload();
 await page.evaluate(()=>resumeBank());
 await expect(page.locator('.quiz-position')).toBeVisible();
 const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));
 expect(actual.prior).toBe(true);
 expect(actual.draft).toEqual(saved);
});

test('Selection recovery: all 30 guided lessons retain exact bilingual source fields', async ({page})=>{
  test.setTimeout(120000);
  const errors=trackErrors(page);
  await page.goto('/');
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList button.lesson-action')).toHaveCount(30);
  const result=await page.evaluate(async()=>{
    await loadLibrary();
    state.questionLanguage='both';
    let count=0;
    for(let i=0;i<library.length;i++){
      libraryLesson(i);
      const lesson=library[i],fields=[...app.querySelectorAll('[data-highlight-field]')];
      for(const key of ['guide-intro-en','guide-intro-ko','guide-core-en','guide-application-en','guide-question-en','guide-answer-en','primer-intro-en','primer-tip-en','diagram-guide-en']){
        if(!fields.some(el=>el.dataset.highlightField===key))return {lesson:lesson.id,missing:key};
      }
      const seen=new Set();
      for(const el of fields){
        const field=el.dataset.highlightField;
        if(seen.has(field)||el.textContent!==highlightSource(lesson,field)||!el.textContent.trim())return {lesson:lesson.id,invalid:field};
        seen.add(field);count++;
      }
    }
    libraryLesson(0);
    return {count};
  });
  expect(result.count).toBeGreaterThan(300);
  expect(errors).toEqual([]);
});

test('Selection recovery: guided text can translate, save, highlight and survive language changes',async({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.locator('nav button[data-tab="road"]').click();
  await page.locator('#lessonList button.lesson-action').first().click();
  await page.evaluate(()=>setQuestionLanguage('both','lesson'));
  const field=page.locator('[data-highlight-field="guide-intro-en"]');
  const quote=await field.textContent();
  const select=async(locator)=>{
    await locator.scrollIntoViewIfNeeded();
    await locator.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);const s=window.getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'))});
  };
  await select(field);
  await expect(page.locator('#selectionToolbar')).toBeVisible();
  await expect(page.locator('#selectionToolbar button').filter({hasText:'번역'})).toBeVisible();
  await page.locator('#selectionToolbar button').filter({hasText:'번역'}).click();
  await expect(page.locator('#wordPanel .word-translation')).toBeVisible();
  await page.locator('#wordPanel button').filter({hasText:'내 단어장에 저장'}).click();
  await page.locator('#wordPanel button').filter({hasText:'닫기'}).click();
  await select(field);
  await page.locator('#selectionToolbar [data-highlight-action]').click();
  await expect(field.locator('mark')).toHaveText(quote);
  await page.evaluate(()=>setQuestionLanguage('en','lesson'));
  await expect(field.locator('mark')).toHaveText(quote);
  await page.evaluate(()=>setQuestionLanguage('both','lesson'));
  const ko=page.locator('[data-highlight-field="guide-intro-ko"]');
  await select(ko);
  await expect(page.locator('#selectionToolbar button').filter({hasText:'번역'})).toBeHidden();
  await page.locator('#selectionToolbar [data-highlight-action]').click();
  await expect(ko.locator('mark')).toBeVisible();
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')));
  expect(stored.highlights.some(x=>x.field==='guide-intro-en'&&x.quote===quote)).toBe(true);
  expect(stored.highlights.some(x=>x.field==='guide-intro-ko')).toBe(true);
  expect(stored.expressions.some(x=>x.text===quote.trim()&&x.translation)).toBe(true);
  await page.reload();
  await expect(field.locator('mark')).toHaveText(quote);
  expect(errors).toEqual([]);
});

test('Selection recovery: practice hints are selectable; timed tools still suppress translation',async({page})=>{
  await page.goto('/');
  await page.locator('nav button[data-tab="road"]').click();
  await page.locator('#lessonList button.lesson-action').first().click();
  await page.locator('.lesson-actions button.primary').click();
  await expect(page.locator('.quiz-position')).toBeVisible();
  await page.evaluate(()=>setQuestionLanguage('both','quiz'));
  await page.locator('.focused-hint > summary').click();
  const hint=page.locator('.focused-hint .hint-stage p .selectable-english').first();
  await expect(hint).toBeVisible();
  await hint.scrollIntoViewIfNeeded();
  await hint.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);const s=window.getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'))});
  await expect(page.locator('#wordToolbar')).toBeVisible();
  await expect(page.locator('#wordToolbar button').filter({hasText:'번역'})).toBeVisible();
  expect(await page.evaluate(()=>{const q=bankRun.qs[bankRun.pos];return questionHelpMarkup(q,true)===''&&!wordTools(true).includes('showSelectedWord')})).toBe(true);
});

test('Archived M1 timed draft restores exact previous revision after reload', async ({page})=>{
 await page.goto('/');
 const saved=await page.evaluate(async()=>{
  const data=await (await fetch('content/associate-v2/mock-rounds/20261214-v1/M1.json')).json();const current=Array.isArray(data)?data:data.questions;
  const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const prior=archive.find(q=>q.id==='QM-01-026');const older=archive.find(q=>q.id==='QM-01-042');const qs=current.map(q=>q.id===prior.id?prior:q.id===older.id?older:q);const pos=qs.findIndex(q=>q.id===prior.id);
  const now=Date.now();const draft=serializeBank({id:'p0-archive-m1',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:'A'},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:'M1'});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 });
 expect(saved.ids).toHaveLength(55);
 await page.reload();
 await page.evaluate(()=>resumeBank());
 await expect(page.locator('.quiz-position')).toBeVisible();
 const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));
 expect(actual.prior).toBe(true);
 expect(actual.draft).toEqual(saved);
});



test('Archived M2 timed draft restores exact previous revisions after reload', async ({page})=>{
 await page.goto('/');
 const saved=await page.evaluate(async()=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/M2.json')).json()).questions;
  const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-02-017","QM-02-023","QM-02-029","QM-02-039","QM-02-045","QM-02-054"];const qs=current.map(q=>ids.includes(q.id)?archive.find(x=>x.id===q.id):q);const pos=qs.findIndex(q=>q.id==='QM-02-029');
  const now=Date.now();const draft=serializeBank({id:'p0-archive-m2-stage20',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:'A',[pos]:'B'},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:'M2'});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 });
 expect(saved.ids).toHaveLength(55);
 await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();
 const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M4','M5']) test('Stage22 archived '+form+' timed draft restores exact prior revision',async ({page})=>{
 await page.goto('/');const saved=await page.evaluate(async(form)=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json')).json()).questions;const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-04-021","QM-04-045","QM-04-051","QM-04-053","QM-05-003"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));const qs=current.map(q=>ids.includes(q.id)?archive.filter(x=>x.id===q.id).slice(-1)[0]:q);const pos=qs.findIndex(q=>ids.includes(q.id));const now=Date.now();
  const draft=serializeBank({id:'stage22-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 },form);expect(saved.ids).toHaveLength(55);await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M5','M6']) test('Stage23 archived '+form+' timed draft restores exact prior revision',async ({page})=>{
 await page.goto('/');const saved=await page.evaluate(async(form)=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json')).json()).questions;const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-05-018","QM-05-020","QM-05-053","QM-06-014"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));const qs=current.map(q=>ids.includes(q.id)?archive.filter(x=>x.id===q.id).slice(-1)[0]:q);const pos=qs.findIndex(q=>ids.includes(q.id));const now=Date.now();
  const draft=serializeBank({id:'stage23-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 },form);expect(saved.ids).toHaveLength(55);await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M6','M7']) test('Stage24 archived '+form+' timed draft restores exact prior revision',async ({page})=>{
 await page.goto('/');const saved=await page.evaluate(async(form)=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json')).json()).questions;const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-06-027","QM-06-037","QM-06-045","QM-06-055","QM-07-001","QM-07-009"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));const qs=current.map(q=>ids.includes(q.id)?archive.filter(x=>x.id===q.id).slice(-1)[0]:q);const pos=qs.findIndex(q=>ids.includes(q.id));const now=Date.now();
  const draft=serializeBank({id:'stage24-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 },form);expect(saved.ids).toHaveLength(55);await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M7','M8']) test('Stage25 archived '+form+' timed draft restores exact prior revision',async ({page})=>{
 await page.goto('/');const saved=await page.evaluate(async(form)=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json')).json()).questions;const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-07-010","QM-07-012","QM-07-013","QM-07-016","QM-07-018","QM-07-019","QM-07-020","QM-07-023","QM-07-024","QM-07-027","QM-07-031","QM-07-035","QM-07-038","QM-07-041","QM-07-043","QM-07-045","QM-07-046","QM-07-052","QM-07-053","QM-08-010"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));const qs=current.map(q=>ids.includes(q.id)?archive.filter(x=>x.id===q.id).slice(-1)[0]:q);const pos=qs.findIndex(q=>ids.includes(q.id));const now=Date.now();
  const draft=serializeBank({id:'stage25-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 },form);expect(saved.ids).toHaveLength(55);await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M8','M9','M10']) test('Stage26 archived '+form+' timed draft restores exact prior revision',async ({page})=>{
 await page.goto('/');const saved=await page.evaluate(async(form)=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json')).json()).questions;const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-08-012","QM-08-014","QM-08-018","QM-08-019","QM-08-021","QM-08-026","QM-08-034","QM-08-038","QM-08-053","QM-09-013","QM-09-017","QM-10-013"].filter(id=>id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-'));const qs=current.map(q=>ids.includes(q.id)?archive.filter(x=>x.id===q.id).slice(-1)[0]:q);const pos=qs.findIndex(q=>ids.includes(q.id));const now=Date.now();
  const draft=serializeBank({id:'stage26-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 },form);expect(saved.ids).toHaveLength(55);await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M9','M10']) test('Stage27 archived '+form+' timed draft restores exact prior revision',async ({page})=>{
 await page.goto('/');const saved=await page.evaluate(async(form)=>{
  const current=(await (await fetch('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json')).json()).questions;const archive=(await (await fetch('content/associate-v2/questions.previous-bilingual-v4-20261215.json')).json()).questions;
  const ids=["QM-09-018","QM-09-020","QM-09-024","QM-09-032","QM-09-035","QM-09-041","QM-09-045","QM-09-052","QM-10-023","QM-10-027","QM-10-037","QM-10-046","QM-10-048","QM-10-053","QM-10-055"].filter(id=>id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-'));const qs=current.map(q=>ids.includes(q.id)?archive.filter(x=>x.id===q.id).slice(-1)[0]:q);const pos=qs.findIndex(q=>ids.includes(q.id));const now=Date.now();
  const draft=serializeBank({id:'stage27-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return draft;
 },form);expect(saved.ids).toHaveLength(55);await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(()=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(saved);
});

for (const form of ['M1','M2','M6']) test('Mock wording 20261223 '+form+' in-progress exam keeps its original options and full score',async ({page})=>{
 await page.goto('/');const fixture=await page.evaluate(async(form)=>{
  const load=async path=>(await (await fetch('content/associate-v2/'+path)).json()).questions;
  const current=await load('mock-rounds/20261214-v1/'+form+'.json'),archive=new Map((await load('questions.previous-mock-wording-20261223.json')).map(q=>[q.id,q]));
  const qs=current.map(q=>archive.get(q.id)||q),pos=qs.findIndex(q=>archive.has(q.id)),now=Date.now();
  const draft=serializeBank({id:'mock-wording-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:Object.fromEntries(qs.map((q,i)=>[i,q.answer])),flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=draft;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));
  return {draft,pos,options:qs[pos].options.map(o=>o.text),currentOptions:current[pos].options.map(o=>o.text)};
 },form);
 expect(fixture.draft.ids).toHaveLength(55);expect(fixture.options).not.toEqual(fixture.currentOptions);
 await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();
 const actual=await page.evaluate(pos=>({draft:serializeBank(bankRun),prior:bankRun.priorRevision,options:bankRun.qs[pos].options.map(o=>o.text)}),fixture.pos);
 expect(actual.prior).toBe(true);expect(actual.draft).toEqual(fixture.draft);expect(actual.options).toEqual(fixture.options);
 page.on('dialog',d=>d.accept());await page.evaluate(()=>finishBank());
 const result=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankHistory.at(-1));
 expect(result).toMatchObject({form,timed:true,correct:55,total:55});
});


 // Stage 29: port PR #143's repeat/full timed language preservation checks.
 for (const form of ['A','M1']) test('Stage29 '+form+' timed language switching preserves exact saved state',async({page})=>{
   await page.goto('/');
   await expect(page.locator('.focus-hero')).toBeVisible();
   await page.locator('nav button[data-tab="bankMenu"]').click();
   const menu=page.locator(form==='A'?'#repeatMenu':'#fullMockMenu');
   await menu.locator('button.mock-form').first().click();
   await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
   await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
   await page.locator('.answer-pick').nth(1).click();
   await page.locator('button.bookmarkcompact',{hasText:/검토/}).click();
   await page.locator('.question-navigator > summary').click();
   const snapshot=await page.evaluate(()=>serializeBank(bankRun));
   expect(snapshot.form).toBe(form);
   for(const [mode,index] of [['ko',0],['both',1],['en',2],['both',1]]){
     await page.locator('.quiz-session .language-segment button').nth(index).click();
     await expect(page.locator('.quiz-session .language-segment button').nth(index)).toHaveAttribute('aria-pressed','true');
     await expect(page.locator('.question-navigator')).toHaveAttribute('open','');
     await expect(page.locator('.focused-answer-review,.question-help,.question-topic-objective')).toHaveCount(0);
     await expect(page.locator('#wordToolbar button[onclick*="showSelectedWord"]')).toHaveCount(0);
     expect(await page.evaluate(()=>serializeBank(bankRun))).toEqual(snapshot);
     const audit=await page.evaluate(()=>{const q=bankRun.qs[bankRun.pos];return {mode:languageMode(),text:document.querySelector('.quiz-stem').textContent,en:q.stem,ko:q.stemKo,options:[...document.querySelectorAll('.answer-copy')].map(n=>n.textContent),order:bankRun.orders[bankRun.pos].map(o=>({en:o.text,ko:o.textKo})),leak:[...document.querySelectorAll('.selectable-english')].some(n=>n.dataset.ko)}});
     expect(audit.mode).toBe(mode);
     expect(audit.text).toBe(mode==='en'?audit.en:mode==='ko'?audit.ko:(audit.en.trim()===audit.ko.trim()?audit.en:audit.en+audit.ko));
     expect(audit.leak).toBe(false);
     const display=(en,ko)=>mode==='en'?en:mode==='ko'?(ko.trim()?ko:en):(en.trim()===ko.trim()?en:en+ko);
     expect(audit.options).toEqual(audit.order.map(o=>display(o.en,o.ko)));
     await expect(page.locator('.answer-pick').nth(1)).toHaveAttribute('aria-pressed','true');
   }
   await page.reload();
   await page.evaluate(()=>resumeBank());
   await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
   expect(await page.evaluate(()=>serializeBank(bankRun))).toEqual(snapshot);
   await expect(page.locator('.quiz-session .language-segment button').nth(1)).toHaveAttribute('aria-pressed','true');
   for(const width of [320,390,768,1280]){
     await page.setViewportSize({width,height:800});
     expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
   }
   const navigator=page.locator('.question-navigator');if(!await navigator.evaluate(n=>n.open))await navigator.locator('summary').click();
   page.once('dialog',d=>d.accept());await navigator.locator('button',{hasText:/제출 \(/}).click();
   await expect(page.locator('#app h1')).toHaveText('학습 결과');
   expect(await page.evaluate(id=>({draft:state.bankDraft,records:state.bankHistory.filter(x=>x.sessionId===id).length}),snapshot.id)).toEqual({draft:null,records:1});
   await page.locator('.phase3-result-hero button',{hasText:'학습 목록으로'}).click();
   await expect(page.locator('#repeatMenu')).toBeVisible();await expect(page.locator('#fullMockMenu')).toBeVisible();
 });

test('Stage30 current dense passage previews and related lesson bridge preserve lesson source',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
  await page.locator('#lessonList .lesson-action').first().click();
  await expect(page.locator('.reader-section').first()).toBeVisible();
  const audit=await page.evaluate(async()=>{
    await loadLibrary();
    let count=0,covered=0,added=0;const d=document.createElement('div');
    for(const l of library){
      const extra=beginnerExtraTerms[l.id];if(!extra||extra.some(x=>!x.trim()))return {error:l.id+'/terms'};added++;
      const dense=l.explanationKo.split(/\n\s*\n/).filter(p=>p.length>300),items=beginnerLongBlockCues[l.id]||[];
      if(JSON.stringify(items.map(x=>x.source))!==JSON.stringify(dense))return {error:l.id};
      if(items.length)covered++;
      for(const mode of ['ko','en','both']){
        d.innerHTML=beginnerPrimerMarkup(l,mode,library);
        if(![...d.querySelectorAll('dt')].some(n=>n.textContent===extra[0]))return {error:l.id+'/primer'};
        d.innerHTML=beginnerLongBlockMarkup(l,mode);
        if(d.querySelectorAll('.beginner-long-block-item').length!==dense.length)return {error:l.id+'/count'};
        if(mode==='ko'&&d.querySelector('[lang="en"]')||mode==='en'&&d.querySelector('[lang="ko"]'))return {error:l.id+'/language'};
        d.innerHTML=beginnerReviewBridge(l,mode);
        if(!d.querySelector('.beginner-review-bridge'))return {error:l.id+'/bridge'};
      }
      if(beginnerLongBlockMarkup({...l,explanationKo:'changed source'},'both')!=='')return {error:l.id+'/stale'};
      count+=items.length;
    }
    return {error:null,count,covered,added};
  });
  expect(audit).toEqual({error:null,count:20,covered:15,added:30});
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


// Stage 33: exercise the real reload/resume path for every archived revision,
// grouped by practice or original timed form; no live learner data is used.
for (const [form, expectedCount] of Object.entries({practice:49,M1:8,M2:10,M3:2,M4:5,M5:7,M6:11,M7:22,M8:13,M9:14,M10:8})) {
  test('Stage33 all archived revisions restore in '+form, async ({page})=>{
    await page.goto('/');
    const fixture=await page.evaluate(async ({form,expectedCount})=>{
      const archive=await readQuestionPack('content/associate-v2/questions.previous-bilingual-v4-20261215.json',149);
      const timed=form!=='practice';
      const olds=archive.filter(q=>timed?q.id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-'):q.id.startsWith('Q-'));
      if(olds.length!==expectedCount)throw Error('archive group count: '+form);
      const oldById=new Map(olds.map(q=>[q.id,q]));
      const qs=timed?(await loadDedicatedRound(form)).map(q=>oldById.get(q.id)||q):olds;
      const positions=qs.map((q,i)=>oldById.has(q.id)?i:-1).filter(i=>i>=0);
      if(positions.length!==expectedCount)throw Error('archive group coverage: '+form);
      const now=Date.now(),pos=positions[0];
      const saved=serializeBank({id:'stage33-all-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),
        answers:Object.fromEntries(positions.map(i=>[i,qs[i].answer])),flags:positions,pos,timed,started:now,
        end:timed?now+3600000:0,source:'bank',form:timed?form:null});
      if(!saved)throw Error('invalid synthetic draft: '+form);
      const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');
      stored.bankDraft=saved;stored.onboarded=true;stored.questionLanguage='en';
      localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));
      return {saved,positions,prior:positions.map(i=>({id:qs[i].id,revision:questionRevision(qs[i]),stem:qs[i].stem,stemKo:qs[i].stemKo,answer:qs[i].answer}))};
    },{form,expectedCount});
    expect(fixture.positions).toHaveLength(expectedCount);
    expect(fixture.saved.ids).toHaveLength(form==='practice'?expectedCount:55);
    await page.reload();
    await page.evaluate(()=>resumeBank());
    await expect(page.locator('.quiz-position')).toBeVisible();
    const actual=await page.evaluate(positions=>({
      draft:serializeBank(bankRun),priorRevision:bankRun.priorRevision,
      prior:positions.map(i=>{const q=bankRun.qs[i];return {id:q.id,revision:questionRevision(q),stem:q.stem,stemKo:q.stemKo,answer:q.answer}}),
      persisted:JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft
    }),fixture.positions);
    expect(actual.priorRevision).toBe(true);
    expect(actual.draft).toEqual(fixture.saved);
    expect(actual.persisted).toEqual(fixture.saved);
    expect(actual.prior).toEqual(fixture.prior);
    await expect(page.locator('.quiz-stem')).toHaveText(fixture.prior[0].stem);
  });
}


test('v7.1 cold library uses first bootstrap, second split and defers full pack until search',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 await page.evaluate(()=>{const original=window.fetch.bind(window);let full=0,split=0;window.__v55Counts=()=>({full,split});window.fetch=async(input,init)=>{if(typeof input==='string'&&input.endsWith('/lessons.json'))full++;if(typeof input==='string'&&input.includes('/lesson-splits/v1/'))split++;return original(input,init)}});
 await page.locator('nav button[data-tab="road"]').click();await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
 expect(await page.evaluate(()=>window.__v55Counts())).toEqual({full:0,split:0});
 await page.locator('#lessonList .lesson-action').first().click();await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');
 expect(await page.evaluate(()=>({counts:window.__v55Counts(),fullLoaded:!!library}))).toEqual({counts:{full:0,split:0},fullLoaded:false});
 await page.locator('#lessonNote').fill('split reader note');expect(await page.evaluate(()=>state.notes['L-D1-01'])).toBe('split reader note');
 await page.evaluate(()=>setQuestionLanguage('ko','lesson'));await expect(page.locator('#app h1')).toContainText('스테이지');
 await page.evaluate(()=>road());await page.locator('#lessonList .lesson-action').nth(1).click();await expect(page.locator('#app')).toHaveAttribute('data-reader-lesson','L-D1-02');
 expect(await page.evaluate(()=>({counts:window.__v55Counts(),fullLoaded:!!library}))).toEqual({counts:{full:0,split:1},fullLoaded:false});
 await page.evaluate(()=>road());await page.locator('#lessonSearch').fill('Stage');await expect.poll(async()=>page.evaluate(()=>Array.isArray(library)&&library.length===30)).toBe(true);
 await expect(page.locator('#lessonList .lesson-action').first()).toBeVisible();expect(await page.evaluate(()=>window.__v55Counts())).toEqual({full:1,split:1});
 await page.locator('#lessonSearch').fill('');await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
});
test('v7.1 missing second split falls back to full canonical pack',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 await page.evaluate(()=>{const original=window.fetch.bind(window);let split=0,full=0;window.__fallbackCounts=()=>({split,full});window.fetch=(input,init)=>{if(typeof input==='string'&&input.endsWith('/lesson-splits/v1/L-D1-02.json')){split++;return Promise.resolve(new Response('missing',{status:404}))}if(typeof input==='string'&&input.endsWith('/lessons.json'))full++;return original(input,init)}});
 await page.locator('nav button[data-tab="road"]').click();await page.locator('#lessonList .lesson-action').nth(1).click();
 await expect(page.locator('#app')).toHaveAttribute('data-reader-lesson','L-D1-02');expect(await page.evaluate(()=>library.length)).toBe(30);expect(await page.evaluate(()=>window.__fallbackCounts())).toEqual({split:1,full:1});
});
test('v7.1 invalid first bootstrap falls back to the exact canonical split',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 await page.evaluate(()=>{const parse=JSON.parse,fetchOriginal=window.fetch.bind(window);let full=0,split=0,rejected=0;window.__bootstrapFallback=()=>({full,split,rejected});JSON.parse=function(text,...args){if(text===FIRST_LESSON_BOOTSTRAP_JSON){rejected++;return {sourceBlob:'invalid',lesson:null}}return parse.call(this,text,...args)};window.fetch=(input,init)=>{if(typeof input==='string'&&input.endsWith('/lessons.json'))full++;if(typeof input==='string'&&input.endsWith('/lesson-splits/v1/L-D1-01.json'))split++;return fetchOriginal(input,init)}});
 await page.locator('nav button[data-tab="road"]').click();await page.locator('#lessonList .lesson-action').first().click();await expect(page.locator('#app')).toHaveAttribute('data-reader-lesson','L-D1-01');
 expect(await page.evaluate(()=>window.__bootstrapFallback())).toEqual({full:0,split:1,rejected:1});expect(await page.evaluate(()=>!!library)).toBe(false);
});

// v5.7: restore the immediately previous wording without overwriting the earlier archive.
for(const [form,id] of [['M2','QM-02-027'],['M8','QM-08-026']]){
 test('v5.7 restores separate prior revision '+id,async({page})=>{
 await page.goto('/');const fixture=await page.evaluate(async ({form,id})=>{const old=(await readQuestionPack('content/associate-v2/questions.previous-v57-20261216.json',2)).find(q=>q.id===id);const qs=(await loadDedicatedRound(form)).map(q=>q.id===id?old:q),pos=qs.findIndex(q=>q.id===id),now=Date.now();const saved=serializeBank({id:'v57-archive-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:old.answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});const stored=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');stored.bankDraft=saved;stored.onboarded=true;stored.questionLanguage='en';localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(stored));return {saved,old,pos}},{form,id});
 await page.reload();await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toBeVisible();const actual=await page.evaluate(pos=>({draft:serializeBank(bankRun),old:bankRun.qs[pos],prior:bankRun.priorRevision}),fixture.pos);expect(actual.prior).toBe(true);expect(actual.draft).toEqual(fixture.saved);expect(actual.old).toEqual(fixture.old);
 });
}
test('v5.7 reload restores reader through selected payload without full pack',async({page})=>{
 await page.addInitScript(()=>{const original=window.fetch.bind(window);window.__v57LessonCalls=[];window.fetch=(input,init)=>{if(typeof input==='string'&&(input.endsWith('/lessons.json')||input.includes('/lesson-splits/v1/')))window.__v57LessonCalls.push(input);return original(input,init)}});
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();await page.locator('nav button[data-tab="road"]').click();await page.locator('#lessonList .lesson-action').nth(1).click();await expect(page.locator('.reader-section').first()).toBeVisible();await page.locator('#lessonNote').fill('v57 restore note');await page.reload();await expect(page.locator('.reader-section').first()).toBeVisible();await expect(page.locator('#lessonNote')).toHaveValue('v57 restore note');expect(await page.evaluate(()=>({calls:window.__v57LessonCalls,full:!!library}))).toEqual({calls:['content/associate-v2/lesson-splits/v1/L-D1-02.json'],full:false});
});


test('v6.5 practice help is lazy, domain-specific and restores archived stem',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 const result=await page.evaluate(async()=>{const original=window.fetch.bind(window),calls=[];window.fetch=(input,init)=>{if(typeof input==='string'&&input.includes('/study-help/v1/'))calls.push(input);return original(input,init)};const before=questionHelpCache.size;const [a,b]=await Promise.all([loadQuestionHelp('D2'),loadQuestionHelp('D2')]);const old=(await readQuestionPack('content/associate-v2/questions.previous-v65-20261216.json',1))[0];const q=(await loadPracticePacks()).pool.find(x=>x.id===old.id);const saved=serializeBank({id:'v65-archived-e2e',qs:[old],orders:[[...old.options].reverse()],answers:{0:old.answer},flags:[0],pos:0,timed:false,started:Date.now(),end:0,source:'bank'});state.bankDraft=saved;if(!save())throw Error('save failed');return {before,count:calls.length,same:a===b,rows:Object.keys(a.focusedHintsByQuestion).length,old:old.stem,current:q.stem}});
 expect(result.before).toBe(0);expect(result.count).toBe(1);expect(result.same).toBe(true);expect(result.rows).toBe(78);expect(result.old).not.toBe(result.current);await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-stem')).toContainText(result.old);
});


test('v6.6 help failure retry, active selection protection and language/draft parity',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 const fixture=await page.evaluate(async()=>{const q=(await loadPracticePacks()).pool.find(x=>x.id==='Q-D2-049');state.questionLanguage='both';const original=window.fetch.bind(window);let calls=0;window.__helpCalls=()=>calls;window.fetch=(input,init)=>{if(typeof input==='string'&&input.includes('/study-help/v1/D2.json')){calls++;if(calls===1)return Promise.resolve(new Response('unavailable',{status:503}));return new Promise(resolve=>window.__releaseHelp=()=>resolve(original(input,init)))}return original(input,init)};if(!newBankSession({qs:[q],orders:[q.options],answers:{},pos:0,timed:false,source:'bank'}))throw Error('start failed');bankScreen();return serializeBank(bankRun)});
 await expect(page.locator('.help-retry')).toBeVisible();await page.locator('.focused-hint > summary').click();await page.locator('.help-retry').click();
 const hint=page.locator('.focused-hint .hint-stage p .selectable-english').first();await expect(hint).toBeVisible();const text=await hint.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);const s=window.getSelection();s.removeAllRanges();s.addRange(r);document.dispatchEvent(new Event('selectionchange'));return s.toString()});
 await page.evaluate(()=>window.__releaseHelp());await expect(page.locator('.help-apply')).toBeVisible();expect(await page.evaluate(()=>window.getSelection().toString())).toBe(text);
 await page.locator('.help-apply').click();await expect(page.locator('.focused-hint')).toHaveAttribute('open','');await expect(page.locator('.focused-hint .hint-stage p').first()).toContainText('Separate authoring destination');
 expect(await page.evaluate(()=>window.__helpCalls())).toBe(2);expect(await page.evaluate(()=>serializeBank(bankRun))).toEqual(fixture);
 for(const mode of ['ko','en','both']){await page.evaluate(mode=>setQuestionLanguage(mode,'quiz'),mode);expect(await page.evaluate(()=>serializeBank(bankRun))).toEqual(fixture);expect(await page.evaluate(()=>languageMode())).toBe(mode)}
 await page.reload();await expect(page.locator('.quiz-position')).toBeVisible();expect(await page.evaluate(()=>serializeBank(bankRun))).toEqual(fixture);
});

test('v6.6 offline cached domain help restores current practice draft',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','service worker offline context is covered in Chromium');
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 await expect.poll(()=>page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;return !!(reg.active&&navigator.serviceWorker.controller&&await caches.match('content/associate-v2/study-help/v1/D2.json'))})).toBe(true);
 const fixture=await page.evaluate(async()=>{const q=(await loadPracticePacks()).pool.find(x=>x.id==='Q-D2-049');state.questionLanguage='en';if(!newBankSession({qs:[q],orders:[q.options],answers:{},pos:0,timed:false,source:'bank'}))throw Error('start failed');bankScreen();return serializeBank(bankRun)});
 await expect.poll(()=>page.evaluate(()=>questionHelpCache.has('D2'))).toBe(true);await context.setOffline(true);
 try{await page.reload({waitUntil:'domcontentloaded'});await expect(page.locator('.quiz-position')).toBeVisible();await expect.poll(()=>page.evaluate(()=>questionHelpCache.has('D2'))).toBe(true);await page.locator('.focused-hint > summary').click();await expect(page.locator('.focused-hint .hint-stage p').first()).toContainText('Separate authoring destination');expect(await page.evaluate(()=>serializeBank(bankRun))).toEqual(fixture)}finally{await context.setOffline(false)}
});

test('v7.0 revised practice questions restore exact archived stems/options and draft',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 const fixture=await page.evaluate(async()=>{const old=await readQuestionPack('content/associate-v2/questions.previous-v70-20261216.json',2),current=(await loadPracticePacks()).pool.filter(q=>old.some(o=>o.id===q.id));const saved=serializeBank({id:'v70-archived-e2e',qs:old,orders:old.map(q=>[...q.options].reverse()),answers:{0:old[0].answer,1:old[1].answer},flags:[1],pos:1,timed:false,started:Date.now(),end:0,source:'bank'});state.bankDraft=saved;if(!save())throw Error('save failed');return {saved,old:old.map(q=>({stem:q.stem,options:q.options})),current:current.map(questionRevision)}});
 await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toContainText('2 / 2');
 const actual=await page.evaluate(()=>({prior:bankRun.priorRevision,draft:serializeBank(bankRun),old:bankRun.qs.map(q=>({stem:q.stem,options:q.options}))}));
 expect(actual.prior).toBe(true);expect(actual.draft).toEqual(fixture.saved);expect(actual.old).toEqual(fixture.old);expect(fixture.current).not.toEqual(fixture.saved.revisions);
});

test('v7.1 Chromium offline restores both newly archived practice revisions',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','service worker offline context is covered in Chromium');
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
 await expect.poll(()=>page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;return !!(reg.active&&navigator.serviceWorker.controller)})).toBe(true);
 const fixture=await page.evaluate(async()=>{await loadBank();const old=await readQuestionPack('content/associate-v2/questions.previous-v70-20261216.json',2);const saved=serializeBank({id:'v71-offline-archive',qs:old,orders:old.map(q=>[...q.options].reverse()),answers:{0:old[0].answer,1:old[1].answer},flags:[1],pos:1,timed:false,started:Date.now(),end:0,source:'bank'});state.bankDraft=saved;state.questionLanguage='en';if(!save())throw Error('save failed');return {saved,old}});
 await expect.poll(()=>page.evaluate(async()=>{const paths=['questions.json','questions.extra.json','questions.mock.json','questions.mock.expansion.json','mock-sets.expansion.json','questions.previous-v70-20261216.json'];return (await Promise.all(paths.map(p=>caches.match('content/associate-v2/'+p)))).every(Boolean)}),{timeout:15000}).toBe(true);
 await context.setOffline(true);
 try{await page.reload({waitUntil:'domcontentloaded'});await page.evaluate(()=>resumeBank());await expect(page.locator('.quiz-position')).toContainText('2 / 2');const actual=await page.evaluate(()=>({prior:bankRun.priorRevision,draft:serializeBank(bankRun),old:bankRun.qs}));expect(actual.prior).toBe(true);expect(actual.draft).toEqual(fixture.saved);expect(actual.old).toEqual(fixture.old)}finally{await context.setOffline(false)}
});


test('v7.5 readiness evidence integrity and actual smart review session at 320px', async ({page})=>{
  const errors=trackErrors(page);
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.evaluate(()=>{
    const st=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')||'{}');
    const date=today(),older=new Date(Date.parse(date+'T00:00:00Z')-8*86400000).toISOString().slice(0,10);
    const scores=Object.fromEntries(['D1','D2','D3','D4'].map(d=>[d,{total:10,correct:8}]));
    st.bankHistory=[
      {date:older,total:1,correct:0,scores:{D2:{total:1,correct:0}},outcomes:[['Q-D2-001',0]]},
      {date:older,total:1,correct:0,scores:{D2:{total:1,correct:0}},outcomes:[['Q-D2-001',2]]},
      {date:older,total:1,correct:0,scores:{D1:{total:1,correct:0}},outcomes:[['Q-D1-001',0]]},
      {date,total:40,correct:32,scores},
      {date,total:1,correct:1,scores},
      {date,total:55,correct:40,timed:true,form:'M1'}
    ];
    st.bankWrong=['Q-D1-001','Q-D2-001'];st.bankDraft=null;st.onboarded=true;
    localStorage.setItem('sssAcademyGuest:v2',JSON.stringify(st));
  });
  await page.reload();
  const readiness=page.locator('.focus-panel').filter({has:page.getByRole('heading',{name:'시험 준비도 점검',exact:true})});
  await expect(readiness.locator('.focus-score').first().locator('strong')).toHaveText(['80%','73%']);
  await expect(readiness).toContainText('최근 2회는 영역 분석에서 제외');
  await expect(readiness).toContainText('분석 가능 영역 4/4');
  const before=await page.evaluate(()=>JSON.stringify(state.bankHistory));
  expect(JSON.parse(before)).toHaveLength(6);
  await page.locator('nav button[data-tab="report"]').click();
  await expect(page.locator('#app h1')).toHaveText('나의 학습 분석');
  await expect(readiness.locator('.focus-score').first().locator('strong')).toHaveText(['80%','73%']);
  const smart=page.locator('.focus-smart');
  await expect(smart).toContainText('새 문제가 부족하면 남은 오답도 활용');
  await expect(smart.locator('.focus-smart-row').last().locator('button')).toHaveText(/\d+개/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1)).toBe(false);
  await smart.getByRole('button',{name:'맞춤 문제 풀기'}).click();
  await expect(page.locator('.quiz-position')).toContainText('1 / 10');
  const result=await page.evaluate(()=>{
    const qs=bankRun.qs,draft=JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft;
    const concepts=new Set(qs.slice(0,2).map(q=>q.domainId+'|'+q.objectiveId));
    return {ids:qs.map(q=>q.id),draftIds:draft.ids,related:qs.slice(2).some(q=>concepts.has(q.domainId+'|'+q.objectiveId)),history:JSON.stringify(state.bankHistory)};
  });
  expect(result.ids).toHaveLength(10);expect(new Set(result.ids).size).toBe(10);
  expect(result.ids.slice(0,2)).toEqual(['Q-D2-001','Q-D1-001']);
  expect(result.related).toBe(true);expect(result.draftIds).toEqual(result.ids);
  expect(result.history).toBe(before);
  expect(errors).toEqual([]);
});

test('v8.5 stale guest tab cannot overwrite saved progress, draft or intentional deletion', async ({page,context})=>{
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 await page.evaluate(()=>{state.onboarded=true;state.bankWrong=['Q-D1-001'];if(!save())throw Error('seed failed')});
 const other=await context.newPage();await other.goto('/');await expect(other.locator('.focus-home')).toBeVisible();
 const winner=await page.evaluate(async()=>{const qs=(await loadPracticePacks()).pool.slice(0,2);state.libraryDone=['L-D1-01'];state.bankWrong=[];state.bankDraft=serializeBank({id:'v85-data-01',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer},flags:[1],pos:1,timed:false,started:Date.now(),end:0,source:'bank'});if(!save())throw Error('winner failed');return JSON.parse(localStorage.getItem('sssAcademyGuest:v2'))});
 const rejected=await other.evaluate(()=>{state.bankHistory=[{date:today(),total:1,correct:1}];return {saved:save(),stored:JSON.parse(localStorage.getItem('sssAcademyGuest:v2')),rejected:JSON.parse(guestRejectedSnapshot)}});
 expect(rejected.saved).toBe(false);expect(rejected.stored).toEqual(winner);expect(rejected.rejected.bankHistory).toHaveLength(1);expect(rejected.stored.bankWrong).toEqual([]);expect(rejected.stored.bankDraft).toEqual(winner.bankDraft);
 await expect(other.locator('#guestStorageConflict')).toBeVisible();
 const downloadPromise=other.waitForEvent('download');await other.getByRole('button',{name:'이 창의 저장되지 않은 기록 백업'}).click();const download=await downloadPromise;expect(download.suggestedFilename()).toMatch(/\.json$/);
 other.on('dialog',d=>d.accept());await other.reload();await expect(other.locator('.focus-home')).toBeVisible();
 expect(await other.evaluate(()=>({draft:state.bankDraft,done:state.libraryDone,wrong:state.bankWrong}))).toEqual({draft:winner.bankDraft,done:winner.libraryDone,wrong:[]});
 await other.close();
});
test('v8.5 incomplete backup rejected, legacy empty backup preview and cancel preserved', async ({page})=>{
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 await page.evaluate(()=>{state.libraryDone=['L-D1-01'];state.onboarded=true;if(!save())throw Error('seed failed');backupPage()});
 const before=await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'));
 await page.evaluate(()=>importProgress(new File([JSON.stringify({format:'sss-academy-backup',version:1,state:{}})],'bad.json')));
 await expect(page.locator('#backupMsg')).toContainText('필수 항목');
 expect(await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'))).toBe(before);
 const messages=[];page.on('dialog',async d=>{messages.push(d.message());await d.dismiss()});
 await page.evaluate(()=>importProgress(new File([JSON.stringify({format:'sss-academy-backup',version:1,state:{done:[],wrong:[],total:0,right:0}})],'legacy.json')));
 await expect(page.locator('#backupMsg')).toContainText('취소');
 expect(messages[0]).toContain('현재: 완료 레슨 1개');expect(messages[0]).toContain('복원: 완료 레슨 0개');
 expect(await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'))).toBe(before);
 await page.evaluate(()=>importProgress({size:16000001,text:()=>{throw Error('must not read')}}));
 await expect(page.locator('#backupMsg')).toContainText('16MB');
 expect(await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'))).toBe(before);
});

test('v8.7 exclusive guest writer protects a timed draft, simultaneous writes and downloaded recovery',async({page,context,browser})=>{
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 expect(await page.evaluate(()=>guestWriterHeld)).toBe(true);
 const initial=await page.evaluate(async()=>{const qs=await loadDedicatedRound('M1'),now=Date.now();state.onboarded=true;state.bankWrong=['Q-D1-001'];state.bankDraft=serializeBank({id:'v87-timed-draft',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer},flags:[4],pos:4,timed:true,started:now,end:now+3600000,source:'bank',form:'M1'});if(!save())throw Error('initial save failed');return state.bankDraft});
 const other=await context.newPage();await other.goto('/');await expect(other.locator('.focus-home')).toBeVisible();
 expect(await other.evaluate(()=>guestWriterHeld)).toBe(false);
 await expect(other.locator('#guestStorageConflict')).toBeVisible();
 const fire=async(p,owner,n)=>p.evaluate(({owner,n})=>{if(owner){state.libraryDone=['L-D1-01'];state.bankWrong=[];state.bankDraft.answers[1]=state.bankDraft.orders[1][0];state.bankDraft.pos=5}else{state.bankDraft.answers[2]=state.bankDraft.orders[2][0];state.bankDraft.pos=n;state.notes={'L-D1-01':'unsaved '+n}}return save()},{owner,n});
 for(let i=0;i<8;i++){expect(await Promise.all([fire(page,true,i),fire(other,false,i)])).toEqual([true,false])}
 const final=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')));
 expect(final.libraryDone).toEqual(['L-D1-01']);expect(final.bankWrong).toEqual([]);expect(final.bankDraft.ids).toEqual(initial.ids);expect(final.bankDraft.orders).toEqual(initial.orders);expect(final.bankDraft.revisions).toEqual(initial.revisions);expect(final.bankDraft.end).toBe(initial.end);expect(final.bankDraft.flags).toEqual([4]);expect(final.bankDraft.answers[1]).toBeDefined();expect(final.bankDraft.answers[2]).toBeUndefined();
 const latest=await other.evaluate(()=>JSON.parse(guestLatestRejectedSnapshot));expect(latest.notes['L-D1-01']).toBe('unsaved 7');expect(latest.bankDraft.answers[2]).toBeDefined();
 const promise=other.waitForEvent('download');await other.getByRole('button',{name:'이 창의 최신 미저장 기록 백업'}).click();const download=await promise;const bytes=await readFile(await download.path());expect(JSON.parse(bytes.toString('utf8')).state).toEqual(latest);
 const isolated=await browser.newContext();try{const restore=await isolated.newPage();await restore.goto(page.url());await expect(restore.locator('.focus-home')).toBeVisible();restore.on('dialog',d=>d.accept());await restore.evaluate(()=>backupPage());await restore.locator('#backupFile').setInputFiles({name:'v87-recovery.json',mimeType:'application/json',buffer:bytes});await expect.poll(()=>restore.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft?.id)).toBe('v87-timed-draft');const restored=await restore.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')));expect(restored.bankDraft).toEqual(latest.bankDraft);expect(restored.notes).toEqual(latest.notes);expect(restored.bankWrong).toEqual(latest.bankWrong)}finally{await isolated.close()}
 await page.close();other.on('dialog',d=>d.accept());await other.reload();await expect(other.locator('.focus-home')).toBeVisible();expect(await other.evaluate(()=>guestWriterHeld)).toBe(true);expect(await other.evaluate(()=>state.bankDraft)).toEqual(final.bankDraft);
});
test('v8.7 unavailable Web Locks fails closed without changing stored data',async({page,context})=>{
 await context.addInitScript(()=>Object.defineProperty(navigator,'locks',{configurable:true,value:undefined}));
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();await expect(page.locator('#guestStorageConflict')).toBeVisible();
 const result=await page.evaluate(()=>{const before=localStorage.getItem('sssAcademyGuest:v2');state.libraryDone=['L-D1-01'];return {held:guestWriterHeld,saved:save(),same:before===localStorage.getItem('sssAcademyGuest:v2'),snapshot:JSON.parse(guestRejectedSnapshot)}});
 expect(result.held).toBe(false);expect(result.saved).toBe(false);expect(result.same).toBe(true);expect(result.snapshot.libraryDone).toEqual(['L-D1-01']);
});

// Exact save() extracted from PR base 08332a24692605232ece5ef6f941659b9d4bdf8d.
const legacyV130Save="function save(){if(typeof resettingDevice!=='undefined'&&resettingDevice)return false;let accountSaved=saveAccountState();if(accountSaved!==null)return accountSaved;try{localStorage.setItem('sss-academy-v1',JSON.stringify(state));return true}catch{return false}}";
test('v9.0 real legacy save function in separate page cannot overwrite migrated timed draft',async({page,context,browser})=>{
 const old=await context.newPage();
 await old.route('**/legacy-v130-fixture',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><script>let state={done:[],wrong:[],total:0,right:0,libraryDone:["L-D1-01"],bankWrong:["Q-D1-001"],onboarded:true};function saveAccountState(){return null}'+legacyV130Save+';save();</script>'}));
 await old.goto('/legacy-v130-fixture');
 const initial=await old.evaluate(()=>localStorage.getItem('sss-academy-v1'));
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 expect(await page.evaluate(()=>state.libraryDone)).toEqual(['L-D1-01']);
 expect(await old.evaluate(()=>localStorage.getItem('sss-academy-v1'))).toBe(initial);
 const draft=await page.evaluate(async()=>{const qs=await loadDedicatedRound('M1'),now=Date.now();state.libraryDone.push('L-D1-02');state.bankWrong=[];state.bankDraft=serializeBank({id:'v90-migration',qs,orders:qs.map(q=>[...q.options].reverse()),answers:Object.fromEntries(qs.map((q,i)=>[i,q.answer])),flags:[4,54],pos:54,timed:true,started:now,end:now+3600000,source:'bank',form:'M1'});if(!save())throw Error('new save failed');return state.bankDraft});
 const preserved=await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'));
 expect(await old.evaluate(()=>{state.bankHistory=[{date:'2026-12-16',total:1,correct:1}];return save()})).toBe(true);
 await expect(page.locator('#legacyRecoveryNotice')).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'))).toBe(preserved);
 const late=await old.evaluate(()=>JSON.parse(localStorage.getItem('sss-academy-v1')));
 const wait=page.waitForEvent('download');await page.getByRole('button',{name:'이전 버전 변경 기록 백업'}).click();const download=await wait;const bytes=await readFile(await download.path());expect(JSON.parse(bytes.toString('utf8')).state).toEqual(late);
 // Simulate the old reset implementation: it deletes the old prefix but cannot remove the new namespace.
 await old.evaluate(()=>{for(const k of Object.keys(localStorage))if(k.startsWith('sss-academy-'))localStorage.removeItem(k);localStorage.setItem('sss-academy-reset-epoch','old-reset')});
 await expect(page.locator('#legacyRecoveryNotice')).toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem('sssAcademyGuest:v2'))).toBe(preserved);
 await old.close();await page.reload();await expect(page.locator('.focus-home')).toBeVisible();
 expect(await page.evaluate(()=>state.bankDraft)).toEqual(draft);expect(Object.keys(draft.answers)).toHaveLength(55);expect(await page.evaluate(()=>state.bankWrong)).toEqual([]);
 await expect(page.getByRole('button',{name:'이전 버전 변경 기록 백업'})).toBeVisible();
});

test('v9.0 Chromium old service worker waits for old clients, then activates new cache without losing migrated draft',async({page,context,browserName})=>{
 test.skip(browserName!=='chromium','actual service worker activation and offline coverage is Chromium');
 await page.route('**/legacy-v130-pwa-fixture',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><script>let state={done:[],wrong:[],total:0,right:0,libraryDone:["L-D1-01"],bankWrong:["Q-D1-001"],onboarded:true};function saveAccountState(){return null}'+legacyV130Save+';save();navigator.serviceWorker.register("/__legacy-v130-sw.js");</script>'}));
 await page.goto('/legacy-v130-pwa-fixture');
 await expect.poll(()=>page.evaluate(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/__legacy-v130-sw.js')||false),{timeout:20000}).toBe(true);
 const candidate=await context.newPage();await candidate.goto('/');await expect(candidate.locator('.focus-home')).toBeVisible();
 const draft=await candidate.evaluate(async()=>{const qs=await loadDedicatedRound('M1'),now=Date.now();state.bankDraft=serializeBank({id:'v90-pwa-update',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,54:qs[54].answer},flags:[54],pos:54,timed:true,started:now,end:now+3600000,source:'bank',form:'M1'});state.bankWrong=[];if(!save())throw Error('candidate save failed');return state.bankDraft});
 await expect.poll(()=>candidate.evaluate(async()=>Boolean((await navigator.serviceWorker.getRegistration())?.waiting?.scriptURL.endsWith('/sw.js'))),{timeout:20000}).toBe(true);
 expect(await page.evaluate(()=>navigator.serviceWorker.controller.scriptURL.endsWith('/__legacy-v130-sw.js'))).toBe(true);
 await page.evaluate(()=>{state.bankHistory=[{date:'2026-12-16',total:1,correct:1}];if(!save())throw Error('legacy save failed')});
 await expect(candidate.locator('#legacyRecoveryNotice')).toBeVisible();
 await page.close();await candidate.close();
 // No controlled documents remain; the platform can activate the waiting worker.
 let reopened=null;try{for(let i=0;i<5;i++){reopened=await context.newPage();await reopened.goto('/');await expect(reopened.locator('.focus-home')).toBeVisible();if(await reopened.evaluate(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/sw.js')||false))break;await reopened.close();reopened=null}
 if(!reopened)throw Error('new worker did not take control');
 const expectedCache=(await readFile(new URL('../../sw.js',import.meta.url),'utf8')).match(/const CACHE='([^']+)'/)?.[1];expect(expectedCache).toBeTruthy();
 await expect.poll(()=>reopened.evaluate(async expected=>{const keys=await caches.keys();return keys.includes(expected)&&!keys.includes('sss-academy-v130-learning-selection')},expectedCache)).toBe(true);
 expect(await reopened.evaluate(()=>state.bankDraft)).toEqual(draft);expect(await reopened.evaluate(()=>state.bankWrong)).toEqual([]);
 await expect(reopened.getByRole('button',{name:'이전 버전 변경 기록 백업'})).toBeVisible();
 await context.setOffline(true);try{await reopened.reload({waitUntil:'domcontentloaded'});await expect(reopened.locator('.focus-home')).toBeVisible();expect(await reopened.evaluate(()=>state.bankDraft)).toEqual(draft)}finally{await context.setOffline(false)}
 }finally{if(reopened)await reopened.close()}
});

 
// Isolated browser contexts only. Never run destructive fixtures against production.
test('v9.4 native localStorage quota rejects reset before deleting any existing record',async({page,browserName})=>{
 test.skip(browserName!=='chromium','bounded native localStorage quota fixture on Chromium');
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 const result=await page.evaluate(()=>{
  const raw=JSON.stringify({done:[1],wrong:[],total:1,right:1});
  localStorage.setItem(GUEST_KEY,raw);guestBaseline=raw;
  localStorage.setItem('sss-academy-v1',raw);localStorage.setItem('sss-academy-test-setting','keep');
  const before=localStorage.getItem(LEGACY_BASELINE_KEY),key='quota-test-padding';
  let value='',quota=false;
  try{
   for(let size=1048576;size>=1;size=Math.floor(size/2)){
    let count=0;while(count++<40){try{localStorage.setItem(key,value+'x'.repeat(size));value+='x'.repeat(size)}catch(e){if(e.name!=='QuotaExceededError')throw e;quota=true;break}}
   }
   let rejected=false;try{localStorage.setItem(key,value+'x')}catch(e){rejected=e.name==='QuotaExceededError'}
   const original=window.prompt;window.prompt=()=> '초기화';
   try{resetDeviceData()}finally{window.prompt=original}
   return {quota,rejected,guest:localStorage.getItem(GUEST_KEY),legacy:localStorage.getItem('sss-academy-v1'),setting:localStorage.getItem('sss-academy-test-setting'),marker:localStorage.getItem(LEGACY_BASELINE_KEY),before,raw,resettingDevice}
  }finally{localStorage.removeItem(key)}
 });
 expect(result.quota).toBe(true);expect(result.rejected).toBe(true);expect(result.guest).toBe(result.raw);expect(result.legacy).toBe(result.raw);expect(result.setting).toBe('keep');expect(result.marker).toBe(result.before);expect(result.resettingDevice).toBe(false);
});

test('v9.4 initial reset write failure preserves every record',async({page})=>{
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 const result=await page.evaluate(()=>{
  state.libraryDone=['L-D1-01'];if(!save())throw Error('seed save failed');
  localStorage.setItem('sss-academy-test-setting','keep');localStorage.setItem('sss-academy-v1',JSON.stringify(state));sessionStorage.setItem('sss-academy-test-session','keep');
  const snap=s=>Object.fromEntries(Object.keys(s).map(k=>[k,s.getItem(k)])),before=snap(localStorage),session=snap(sessionStorage);
  const orig=Storage.prototype.setItem,prompt=window.prompt;window.prompt=()=> '초기화';Storage.prototype.setItem=function(k,v){if(this===localStorage&&k===GUEST_KEY)throw new DOMException('forced','QuotaExceededError');return orig.call(this,k,v)};
  try{resetDeviceData()}finally{Storage.prototype.setItem=orig;window.prompt=prompt}
  return {before,after:snap(localStorage),session,afterSession:snap(sessionStorage),resettingDevice};
 });
 expect(result.after).toEqual(result.before);expect(result.afterSession).toEqual(result.session);expect(result.resettingDevice).toBe(false);
});

test('v9.4 pending cleanup resumes after reload, blocks writes and never reimports late legacy state',async({page,context})=>{
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 const outcome=await page.evaluate(()=>{
  state.libraryDone=['L-D1-01'];if(!save())throw Error('seed save failed');
  localStorage.setItem('sss-academy-v1',JSON.stringify(state));localStorage.setItem('sss-academy-test-setting','keep');
  const orig=Storage.prototype.setItem,prompt=window.prompt;window.prompt=()=> '초기화';Storage.prototype.setItem=function(k,v){if(this===localStorage&&k===LEGACY_BASELINE_KEY)throw new DOMException('forced','QuotaExceededError');return orig.call(this,k,v)};
  try{resetDeviceData();return {pending:pendingDeviceReset(localStorage.getItem(GUEST_KEY)),legacy:!!localStorage.getItem('sss-academy-v1'),setting:localStorage.getItem('sss-academy-test-setting'),save:save()}}finally{Storage.prototype.setItem=orig;window.prompt=prompt}
 });
 expect(outcome.pending).toBeTruthy();expect(outcome.legacy).toBe(true);expect(outcome.setting).toBe('keep');expect(outcome.save).toBe(false);await expect(page.locator('#deviceResetPending')).toBeVisible();
 await page.reload();await expect(page.locator('.focus-home')).toBeVisible();
 const after=await page.evaluate(()=>({pending:pendingDeviceReset(localStorage.getItem(GUEST_KEY)),legacy:localStorage.getItem('sss-academy-v1'),setting:localStorage.getItem('sss-academy-test-setting'),done:state.libraryDone}));
 expect(after).toEqual({pending:null,legacy:null,setting:null,done:[]});
 const old=await context.newPage();await old.route('**/v94-legacy',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><script>localStorage.setItem("sss-academy-v1",JSON.stringify({done:[],wrong:[],total:0,right:0,libraryDone:["L-D1-01"]}));</script>'}));await old.goto('/v94-legacy');
 await expect(page.locator('#legacyRecoveryNotice')).toBeVisible();await old.close();await page.reload();await expect(page.locator('.focus-home')).toBeVisible();expect(await page.evaluate(()=>state.libraryDone)).toEqual([]);
});

test('v9.4 reset signal failure cannot undo committed reset or let another tab overwrite it',async({page,context})=>{
 await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
 await page.evaluate(()=>{state.libraryDone=['L-D1-01'];if(!save())throw Error('seed failed')});
 const other=await context.newPage();await other.goto('/');await expect(other.locator('.focus-home')).toBeVisible();
 expect(await other.evaluate(()=>state.libraryDone)).toEqual(['L-D1-01']);
 const otherReload=other.waitForEvent('framenavigated',{predicate:frame=>frame===other.mainFrame()});
 await page.evaluate(()=>{
  const orig=Storage.prototype.setItem,prompt=window.prompt;window.prompt=()=> '초기화';Storage.prototype.setItem=function(k,v){if(this===localStorage&&k===DEVICE_RESET_SIGNAL)throw new DOMException('forced','QuotaExceededError');return orig.call(this,k,v)};
  try{resetDeviceData()}finally{Storage.prototype.setItem=orig;window.prompt=prompt}
 }).catch(e=>{if(!/Execution context was destroyed/.test(String(e)))throw e});
 await otherReload;
 await expect(other.locator('.focus-home')).toBeVisible();
 await other.waitForFunction(()=>typeof state!=='undefined'&&Array.isArray(state.libraryDone)&&state.libraryDone.length===0);
 await expect.poll(()=>other.evaluate(()=>state.libraryDone)).toEqual([]);
 await expect.poll(()=>other.evaluate(()=>JSON.parse(localStorage.getItem(GUEST_KEY)).libraryDone)).toEqual([]);
 await other.close();
});

// v147 exact startup and save functions from 72e0fb0; shared readGuest/cleanState are byte-identical.
const v147Save="function save(){if(typeof resettingDevice!=='undefined'&&resettingDevice)return false;let accountSaved=saveAccountState();if(accountSaved!==null)return accountSaved;try{const key=GUEST_KEY,next=JSON.stringify(state),current=localStorage.getItem(key);if(!guestWriterHeld||guestConflict||!guestBaselineReadable||current!==guestBaseline){showGuestConflict(next);return false}if(current!==next)localStorage.setItem(key,next);guestBaseline=next;return true}catch{return false}}";
const v147Startup="function startAcademyAfterWriter(held){if(held)state=readGuest();if(held&&!guestBaselineReadable){guestConflict=true;guestStorageNotice();checkLegacyRecovery(null,true)}else checkLegacyRecovery();applyReadingSize();if(!state.target||!state.onboarded){state.target=DEFAULT_EXAM_DATE;state.period=Math.max(1,Math.min(90,rawDaysLeft()));if(held)save()}if(!held)guestStorageNotice();initBackNavigation();restoreInitialView();initScrollToTop();";
test('v9.6 interrupted reset survives v147 writer handoff and preserves late learner data until explicit retry',async({page,browser})=>{
 await page.goto('/');const origin=new URL(page.url()).origin;
 const isolated=await browser.newContext({baseURL:origin,serviceWorkers:'block'});
 try{
  const fresh=await isolated.newPage();await fresh.goto('/');await expect(fresh.locator('.focus-home')).toBeVisible();
  const observer=await isolated.newPage();await observer.goto('/');await expect(observer.locator('.focus-home')).toBeVisible();
  await observer.evaluate(()=>{window.resetObserverToken='same-document';window.resetObservedEvents=0;sessionStorage.setItem('sss-academy-test-session','keep');window.addEventListener('storage',e=>{if(e.key===GUEST_KEY&&pendingDeviceReset(e.oldValue)&&!pendingDeviceReset(e.newValue))window.resetObservedEvents++})});
  const pending=await fresh.evaluate(()=>{state.libraryDone=['L-D1-01'];if(!save())throw Error('seed failed');localStorage.setItem('sss-academy-v1',JSON.stringify(state));localStorage.setItem('sss-academy-test-setting','keep');const orig=Storage.prototype.setItem,prompt=window.prompt;window.prompt=()=> '초기화';Storage.prototype.setItem=function(k,v){if(this===localStorage&&k===LEGACY_BASELINE_KEY)throw new DOMException('forced','QuotaExceededError');return orig.call(this,k,v)};try{resetDeviceData();return {journal:localStorage.getItem(RESET_JOURNAL_KEY),pending:pendingDeviceReset(localStorage.getItem(GUEST_KEY))}}finally{Storage.prototype.setItem=orig;window.prompt=prompt}});
  expect(pending.journal).toBeTruthy();expect(pending.pending).toBe(pending.journal);await fresh.close();
  const oldPage=await isolated.newPage();const source=await readFile(new URL('../../index.html',import.meta.url),'utf8');const oldSource=source.replace(/function save\(\)\{.*?(?=function legacyHome)/s,()=>v147Save).replace(/function startAcademyAfterWriter\(held\)\{.*?(?=\n\/\/ Full library)/s,()=>v147Startup);
  expect(oldSource).not.toBe(source);await oldPage.route('**/__v147-fixture',route=>route.fulfill({contentType:'text/html',body:oldSource}));await oldPage.goto('/__v147-fixture');await expect(oldPage.locator('.focus-home')).toBeVisible();expect(await oldPage.evaluate(()=>guestWriterHeld)).toBe(true);
  expect(await oldPage.evaluate(()=>pendingDeviceReset(localStorage.getItem(GUEST_KEY)))).toBeNull();expect(await oldPage.evaluate(()=>localStorage.getItem(RESET_JOURNAL_KEY))).toBe(pending.journal);
  await expect(observer.locator('#deviceResetPending')).toBeVisible();
  await expect.poll(()=>observer.evaluate(()=>window.resetObservedEvents)).toBe(1);
  expect(await observer.evaluate(()=>({token:window.resetObserverToken,session:sessionStorage.getItem('sss-academy-test-session'),journal:localStorage.getItem(RESET_JOURNAL_KEY),held:guestWriterHeld}))).toEqual({token:'same-document',session:'keep',journal:pending.journal,held:false});
  // A legacy completion signal must not bypass the surviving journal either.
  await observer.evaluate(()=>{window.oldSignalSeen=false;window.addEventListener('storage',e=>{if(e.key===DEVICE_RESET_SIGNAL&&e.newValue==='v147-stale-signal')window.oldSignalSeen=true})});
  await oldPage.evaluate(()=>localStorage.setItem(DEVICE_RESET_SIGNAL,'v147-stale-signal'));
  await expect.poll(()=>observer.evaluate(()=>window.oldSignalSeen)).toBe(true);
  expect(await observer.evaluate(()=>({token:window.resetObserverToken,session:sessionStorage.getItem('sss-academy-test-session')}))).toEqual({token:'same-document',session:'keep'});
  const late=await oldPage.evaluate(()=>{state.libraryDone=['L-D1-02'];if(!save())throw Error('old save failed');return localStorage.getItem(GUEST_KEY)});await oldPage.close();
  const reopened=await isolated.newPage();await reopened.goto('/');await expect(reopened.locator('#deviceResetPending')).toBeVisible();
  const result=await reopened.evaluate(()=>({raw:localStorage.getItem(GUEST_KEY),journal:localStorage.getItem(RESET_JOURNAL_KEY),legacy:!!localStorage.getItem('sss-academy-v1'),setting:localStorage.getItem('sss-academy-test-setting'),done:state.libraryDone,saved:save()}));
  expect(result).toEqual({raw:late,journal:pending.journal,legacy:true,setting:'keep',done:['L-D1-02'],saved:false});
  const wait=reopened.waitForEvent('download');await reopened.getByRole('button',{name:'현재 기록 백업',exact:true}).click();const dl=await wait;expect(JSON.parse(await readFile(await dl.path(),'utf8')).state.libraryDone).toEqual(['L-D1-02']);
  const observerReload=observer.waitForEvent('framenavigated',{predicate:f=>f===observer.mainFrame()});
  reopened.on('dialog',d=>d.accept('초기화'));const reload=reopened.waitForEvent('framenavigated',{predicate:f=>f===reopened.mainFrame()});await reopened.getByRole('button',{name:'백업 후 초기화 다시 확인'}).click();await reload;await expect(reopened.locator('.focus-home')).toBeVisible();
  await observerReload;await expect(observer.locator('.focus-home')).toBeVisible();expect(await observer.evaluate(()=>sessionStorage.getItem('sss-academy-test-session'))).toBeNull();
  expect(await reopened.evaluate(()=>({journal:localStorage.getItem(RESET_JOURNAL_KEY),legacy:localStorage.getItem('sss-academy-v1'),setting:localStorage.getItem('sss-academy-test-setting'),done:state.libraryDone}))).toEqual({journal:null,legacy:null,setting:null,done:[]});
 }finally{await isolated.close()}
});
