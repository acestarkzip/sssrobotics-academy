import { test, expect } from '@playwright/test';

// Mock exam attempt status, score cards and section summaries.
// The cards only read existing bankHistory / bankDraft records; these tests also
// prove that opening the exam menu never rewrites stored learning data.
const KEY = 'sssAcademyGuest:v2';
const rec = (form, correct, date, sessionId, extra = {}) => ({ sessionId, contentVersion: 'v2', form, date, time: '10:00', correct, total: 55, timed: true, scores: {}, ...extra });
const SEEDED = [
  rec('A', 41, '2026-12-10', 's-a1'),
  rec('A', 47, '2026-12-15', 's-a2'),
  rec('A', 47, '2026-12-15', 's-a2'), // duplicated session (e.g. merged backup) must not count twice
  rec('B', 38, '2026-12-16', 's-b1'),
  rec('M1', 44, '2026-12-12', 's-m1a'),
  rec('M1', 50, '2026-12-14', 's-m1b'),
  rec('M1', 46, '2026-12-17', 's-m1c'),
  rec('M2', 39, '2026-12-16', 's-m2'),
  rec('M3', 45, '2026-12-17', null), // legacy record without session id still counts
  rec(null, 40, '2026-12-11', 's-r1'),
  rec(null, 43, '2026-12-17', 's-r2'),
  { date: '2026-12-09', time: '09:00', correct: 7, total: 10, timed: false, scores: {}, form: null, contentVersion: 'v2', sessionId: 's-p1' }, // practice: never a mock
  { date: '2026-12-09', time: '09:00', correct: 60, total: 55, timed: true, form: 'C', contentVersion: 'v2', sessionId: 's-bad' }, // corrupt: never shown
];

async function seed(page, history, language = 'both') {
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(({ key, history, language }) => {
    const s = JSON.parse(localStorage.getItem(key) || '{}');
    Object.assign(s, { onboarded: true, bankHistory: history, questionLanguage: language });
    localStorage.setItem(key, JSON.stringify(s));
  }, { key: KEY, history, language });
  await page.reload();
  await expect(page.locator('.focus-hero')).toBeVisible();
}
const openMenu = async (page) => {
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await expect(page.locator('#mockGridRepeat .mock-form')).toHaveCount(5);
};
const leaveExam = async (page) => {
  await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
  await page.evaluate(() => leaveBank()); // the exam screen's own back action keeps the saved draft
  await expect(page.locator('nav button[data-tab="bankMenu"]')).toBeVisible();
};
const card = (page, form) => page.locator(`.mock-card[data-form="${form}"]`);
const summary = (page, section, key) => page.locator(`#${section} [data-mock-summary="${key}"]`);
const raw = (page) => page.evaluate((key) => localStorage.getItem(key), KEY);
const historyOf = (page) => page.evaluate(() => JSON.parse(JSON.stringify(state.bankHistory || [])));

async function submitWithCorrect(page, correctCount) {
  await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
  await page.evaluate((n) => { for (let i = 0; i < n; i++) bankRun.answers[i] = bankRun.qs[i].answer; bankRun.answers[n] = bankRun.orders[n].find((o) => o.id !== bankRun.qs[n].answer).id; if (!persistBankDraft()) throw Error('draft save failed'); bankScreen(); }, correctCount);
  const navigator = page.locator('.question-navigator');
  if (!await navigator.evaluate((n) => n.open)) await navigator.locator('summary').click();
  page.once('dialog', (d) => d.accept());
  await navigator.locator('button', { hasText: /제출 \(/ }).click();
  await expect(page.locator('#app h1')).toHaveText('학습 결과');
  await page.locator('.phase3-result-hero button', { hasText: '학습 목록으로' }).click();
  await expect(page.locator('#repeatMenu')).toBeVisible();
}

test('not-started state: every fixed round shows 미응시 and an empty score, summaries start at zero', async ({ page }) => {
  await seed(page, []);
  await openMenu(page);
  await expect(page.locator('#fullMockMenu .mock-form')).toHaveCount(10);
  for (const f of ['A', 'B', 'C', 'D', 'E', 'M1', 'M10']) {
    await expect(card(page, f)).toHaveAttribute('data-status', 'new');
    await expect(card(page, f)).toContainText('미응시');
    await expect(card(page, f)).toContainText('점수 —');
  }
  await expect(page.locator('#app button.primary', { hasText: '무작위 실전 모의고사' })).toContainText('미응시');
  await expect(summary(page, 'mockSummaryRepeat', 'done')).toHaveText('0/5회');
  await expect(summary(page, 'mockSummaryRepeat', 'avg')).toHaveText('—');
  await expect(summary(page, 'mockSummaryRepeat', 'best')).toHaveText('—');
  await expect(summary(page, 'mockSummaryRepeat', 'pct')).toHaveText('0%');
  await expect(summary(page, 'mockSummaryFull', 'done')).toHaveText('0/10회');
});

test('existing records are read without rewriting storage: latest, best, attempts, date and independent summaries', async ({ page }) => {
  await seed(page, SEEDED);
  const before = await raw(page);
  await openMenu(page);

  const a = card(page, 'A');
  await expect(a).toHaveAttribute('data-status', 'done');
  await expect(a).toHaveAttribute('aria-label', /완료/);
  await expect(a.locator('[data-mock-latest]')).toHaveText('85점'); // 47/55, existing Math.round(correct/total*100)
  await expect(a).toContainText('정답 47/55문항');
  await expect(a.locator('[data-mock-best]')).toHaveText('최고 점수 85점');
  await expect(a).toContainText('응시 2회'); // duplicate session id counted once
  await expect(a).toContainText('최근 2026-12-15');

  const m1 = card(page, 'M1');
  await expect(m1.locator('[data-mock-latest]')).toHaveText('84점'); // latest 46/55, not the best
  await expect(m1.locator('[data-mock-best]')).toHaveText('최고 점수 91점'); // 50/55
  await expect(m1).toContainText('응시 3회');
  await expect(card(page, 'M3')).toHaveAttribute('data-status', 'done');
  await expect(card(page, 'C')).toHaveAttribute('data-status', 'new'); // corrupt record ignored

  const random = page.locator('#mockRandom .mock-card');
  await expect(random).toHaveAttribute('data-status', 'done');
  await expect(random.locator('[data-mock-latest]')).toHaveText('78점');
  await expect(random.locator('[data-mock-best]')).toHaveText('최고 점수 78점');
  await expect(random).toContainText('응시 2회'); // the untimed practice record is not a random mock

  // Repeat summary: A latest 85 + B latest 69, random excluded.
  await expect(summary(page, 'mockSummaryRepeat', 'done')).toHaveText('2/5회');
  await expect(summary(page, 'mockSummaryRepeat', 'avg')).toHaveText('77점');
  await expect(summary(page, 'mockSummaryRepeat', 'best')).toHaveText('85점');
  await expect(summary(page, 'mockSummaryRepeat', 'pct')).toHaveText('40%');
  // Full summary: M1 84 + M2 71 + M3 82 -> 79; best 91 comes from an earlier M1 attempt.
  await expect(summary(page, 'mockSummaryFull', 'done')).toHaveText('3/10회');
  await expect(summary(page, 'mockSummaryFull', 'avg')).toHaveText('79점');
  await expect(summary(page, 'mockSummaryFull', 'best')).toHaveText('91점');
  await expect(summary(page, 'mockSummaryFull', 'pct')).toHaveText('30%');

  expect(await raw(page)).toBe(before);
  await page.reload();
  await openMenu(page);
  await expect(card(page, 'M1').locator('[data-mock-latest]')).toHaveText('84점');
  expect(await raw(page)).toBe(before);
});

test('language switch keeps the same records and translates labels (한국어 / 한영 병행 / English)', async ({ page }) => {
  await seed(page, SEEDED);
  await openMenu(page);
  const history = await historyOf(page);
  const picker = page.locator('#fullMockMenu .language-segment button');
  await picker.last().click();
  await expect(card(page, 'M1')).toContainText('Completed');
  await expect(card(page, 'M1').locator('[data-mock-latest]')).toHaveText('84/100');
  await expect(card(page, 'M1').locator('[data-mock-best]')).toHaveText('Best score 91');
  await expect(card(page, 'M4')).toContainText('Not started');
  await expect(summary(page, 'mockSummaryFull', 'done')).toHaveText('3/10');
  await picker.first().click();
  await expect(card(page, 'M1').locator('[data-mock-latest]')).toHaveText('84점');
  await picker.nth(1).click();
  await expect(card(page, 'M1')).toContainText('완료');
  expect(await historyOf(page)).toEqual(history);
});

test('real exam flow: submit, in-progress retake keeps previous score, latest updates, best kept, attempts counted', async ({ page, context }) => {
  await seed(page, []);
  await openMenu(page);
  await card(page, 'A').click();
  await submitWithCorrect(page, 30); // 30/55 -> 55
  await expect(card(page, 'A')).toHaveAttribute('data-status', 'done');
  await expect(card(page, 'A').locator('[data-mock-latest]')).toHaveText('55점');
  await expect(card(page, 'A')).toContainText('응시 1회');
  await expect(summary(page, 'mockSummaryRepeat', 'done')).toHaveText('1/5회');

  // Retake: answer some questions, leave via reload. Previous score must remain.
  await card(page, 'A').getByRole('button', { name: '다시 응시' }).click();
  await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
  await page.locator('.answer-pick').first().click();
  await expect.poll(() => page.evaluate((key) => Object.keys(JSON.parse(localStorage.getItem(key)).bankDraft?.answers || {}).length, KEY)).toBe(1);
  await page.reload();
  await leaveExam(page);
  await openMenu(page);
  const a = card(page, 'A');
  await expect(a).toHaveAttribute('data-status', 'progress');
  await expect(a).toContainText('진행 중');
  await expect(a).toContainText('1/55문항');
  await expect(a).toContainText('이전 최근 55점 · 최고 55점');
  await expect(summary(page, 'mockSummaryRepeat', 'done')).toHaveText('1/5회'); // in-progress retake keeps completion
  expect((await historyOf(page)).length).toBe(1);

  await a.click(); // existing resume flow
  await submitWithCorrect(page, 50); // 50/55 -> 91
  await expect(card(page, 'A').locator('[data-mock-latest]')).toHaveText('91점');
  await expect(card(page, 'A').locator('[data-mock-best]')).toHaveText('최고 점수 91점');
  await expect(card(page, 'A')).toContainText('응시 2회');

  await card(page, 'A').getByRole('button', { name: '다시 응시' }).click();
  await submitWithCorrect(page, 10); // 10/55 -> 18
  await expect(card(page, 'A').locator('[data-mock-latest]')).toHaveText('18점');
  await expect(card(page, 'A').locator('[data-mock-best]')).toHaveText('최고 점수 91점');
  await expect(card(page, 'A')).toContainText('응시 3회');
  await expect(summary(page, 'mockSummaryRepeat', 'done')).toHaveText('1/5회'); // same round never double counts
  await expect(summary(page, 'mockSummaryRepeat', 'avg')).toHaveText('18점'); // latest, not best
  await expect(summary(page, 'mockSummaryRepeat', 'best')).toHaveText('91점');

  // 결과 보기 opens the just-submitted result; wrong-answer notes were written by the existing scorer.
  await card(page, 'A').getByRole('button', { name: '결과 보기' }).click();
  await expect(page.locator('#app h1')).toHaveText('학습 결과');
  await expect(page.locator('.result-ring strong')).toHaveText('18%');
  expect(await page.evaluate(() => (state.bankWrong || []).length)).toBeGreaterThan(0);

  // Reload keeps everything; a second tab opened afterwards reads the same records.
  await page.reload();
  await openMenu(page);
  await expect(card(page, 'A').locator('[data-mock-latest]')).toHaveText('18점');
  const second = await context.newPage();
  await second.goto('/');
  await expect(second.locator('nav button[data-tab="bankMenu"]')).toBeVisible();
  await second.evaluate(() => bankMenu());
  await expect(second.locator('.mock-card[data-form="A"] [data-mock-latest]')).toHaveText('18점');
  await expect(second.locator('.mock-card[data-form="A"]')).toContainText('응시 3회');
  await second.close();
});

test('expired in-progress draft is labelled, and older results open the analysis page', async ({ page }) => {
  await seed(page, [rec('M2', 33, '2026-12-01', 's-old')]);
  await openMenu(page);
  await card(page, 'M2').getByRole('button', { name: '다시 응시' }).click();
  await expect(page.locator('#bankClock')).toHaveText(/\d+:\d+/);
  await page.locator('.answer-pick').first().click();
  await leaveExam(page);
  await page.evaluate((key) => {
    const s = JSON.parse(localStorage.getItem(key));
    s.bankDraft.started = Date.now() - 3700000; s.bankDraft.end = s.bankDraft.started + 3600000;
    localStorage.setItem(key, JSON.stringify(s));
  }, KEY);
  await page.reload();
  await openMenu(page);
  await expect(card(page, 'M2')).toHaveAttribute('data-status', 'progress');
  await expect(card(page, 'M2')).toContainText('시간 만료');
  await expect(card(page, 'M2')).toContainText('이전 최근 60점');
  await page.evaluate((key) => { const s = JSON.parse(localStorage.getItem(key)); delete s.bankDraft; localStorage.setItem(key, JSON.stringify(s)); }, KEY);
  await page.reload();
  await openMenu(page);
  await card(page, 'M2').getByRole('button', { name: '결과 보기' }).click();
  await expect(page.locator('#app h1')).toHaveText('나의 학습 분석');
  await expect(page.locator('.report-segment').nth(1).locator('[aria-pressed="true"]')).toHaveText('전용 실전');
});

test('backup restore brings back the same card statuses and scores', async ({ page, browser }) => {
  await seed(page, SEEDED);
  const source = JSON.parse(await raw(page));
  const other = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  try {
    const desk = await other.newPage();
    await desk.goto('/');
    await expect(desk.locator('.focus-home, .focus-hero').first()).toBeVisible();
    await desk.evaluate(() => backupPage());
    await expect(desk.locator('#backupFile')).toBeVisible();
    desk.on('dialog', (d) => d.accept());
    await desk.locator('#backupFile').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ format: 'sss-academy-backup', version: 1, state: source })) });
    await expect.poll(async () => JSON.parse(await raw(desk)).bankHistory).toEqual(source.bankHistory.filter((x) => x.sessionId !== 's-bad'));
    await desk.reload();
    await expect(desk.locator('.focus-hero')).toBeVisible();
    await desk.locator('nav button[data-tab="bankMenu"]').click();
    await expect(desk.locator('.mock-card[data-form="M1"] [data-mock-latest]')).toHaveText('84점');
    await expect(desk.locator('#mockSummaryFull [data-mock-summary="done"]')).toHaveText('3/10회');
  } finally { await other.close(); }
});

test('offline PWA reload still shows card statuses from local records', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'service worker offline reload is verified in Chromium like the existing offline suite');
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await ctx.newPage();
    await seed(page, SEEDED);
    await expect.poll(() => page.evaluate(async () => { const reg = await navigator.serviceWorker.ready; return Boolean(reg.active && (await caches.keys()).length); })).toBe(true);
    await ctx.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('.focus-hero')).toBeVisible();
    await openMenu(page);
    await expect(card(page, 'A').locator('[data-mock-latest]')).toHaveText('85점');
    await ctx.setOffline(false);
  } finally { await ctx.close(); }
});

test('layout: no horizontal overflow, equal card heights per row, readable status contrast in both themes', async ({ page }) => {
  await seed(page, SEEDED);
  await openMenu(page);
  for (const theme of ['dark', 'light']) {
    await page.evaluate((t) => { if (t === 'light') document.documentElement.dataset.theme = 'light'; else delete document.documentElement.dataset.theme; }, theme);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
      const rows = await page.locator('#mockGridFull .mock-card').evaluateAll((els) => {
        const by = new Map(); for (const el of els) { const r = el.getBoundingClientRect(); const k = Math.round(r.top); by.set(k, [...(by.get(k) || []), Math.round(r.height)]); }
        return [...by.values()];
      });
      for (const heights of rows) expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
    }
    const ratios = await page.evaluate(() => {
      const lum = (c) => { const n = c.match(/[\d.]+/g).map(Number), [r, g, b] = (c.startsWith('color(') ? n.slice(0, 3).map((v) => v * 255) : n.slice(0, 3)).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
      const bg = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
      return [...document.querySelectorAll('.mock-card .mock-status, .mock-card small, .mock-card [data-mock-latest], .mock-summary small, .mock-summary strong')].map((el) => ({ text: el.textContent.trim().slice(0, 20), cls: el.className, ratio: +ratio(getComputedStyle(el).color, bg(el)).toFixed(2) }));
    });
    expect(ratios.filter((r) => r.ratio < 4.5), theme).toEqual([]);
  }
});
