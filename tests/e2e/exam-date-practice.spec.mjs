import { test, expect } from '@playwright/test';

const KEY = 'sssAcademyGuest:v2';
async function open(page) {
  await page.addInitScript(() => localStorage.setItem('sss-academy-analytics-consent-v1', 'denied'));
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
}

test('new learner has no exam date until one is chosen, and the choice survives reload', async ({ page }) => {
  await open(page);
  await expect(page.locator('.focus-hero h1')).toHaveText('미설정');
  expect(await page.evaluate(() => state.target)).toBeUndefined();
  await page.locator('.focus-date').click();
  await page.evaluate(() => preset(30));
  await page.getByRole('button', { name: '학습 계획 저장' }).click();
  await expect(page.locator('.focus-hero h1')).toHaveText('D-30');
  await page.reload();
  await expect(page.locator('.focus-hero h1')).toHaveText('D-30');
});

test('auto-saved legacy default is treated as unset without rewriting the record; a chosen date is kept', async ({ page }) => {
  await open(page);
  const seed = async (value) => {
    await page.evaluate(([key, v]) => { state = cleanState({ ...state, ...v }); if (!save()) throw Error('seed'); }, [KEY, value]);
    await page.reload();
    await expect(page.locator('.focus-hero')).toBeVisible();
  };
  await seed({ target: '2027-01-05', onboarded: false, libraryDone: ['L-D1-01'] });
  await expect(page.locator('.focus-hero h1')).toHaveText('미설정');
  const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), KEY);
  expect(stored.target).toBe('2027-01-05');
  expect(stored.libraryDone).toEqual(['L-D1-01']);
  await seed({ target: '2027-01-05', onboarded: true });
  await expect(page.locator('.focus-hero h1')).toHaveText(/^D[-+]/);
  await seed({ target: '2026-01-05', onboarded: true });
  await expect(page.locator('.focus-date')).toContainText('새 날짜 설정');
  await page.locator('.focus-date').click();
  await page.getByRole('button', { name: '학습 계획 저장' }).click();
  await expect(page.locator('.focus-hero h1')).toHaveText('D-14');
});

test('domain practice does not repeat answered questions while unanswered ones remain', async ({ page }) => {
  await open(page);
  page.on('dialog', (d) => d.accept());
  const result = await page.evaluate(async () => {
    await loadBank();
    const size = bank.filter((q) => q.domainId === 'D1').length, seen = new Set();
    let repeats = 0;
    for (let i = 0; i < Math.floor(size / 10); i++) {
      startBank(false, 'D1');
      for (const [j, q] of bankRun.qs.entries()) { if (seen.has(q.id)) repeats++; seen.add(q.id); bankRun.answers[j] = q.answer; }
      finishBank();
    }
    return { repeats, seen: seen.size, expected: Math.floor(size / 10) * 10 };
  });
  expect(result.repeats).toBe(0);
  expect(result.seen).toBe(result.expected);
});
