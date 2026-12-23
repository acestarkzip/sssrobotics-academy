import { test, expect } from '@playwright/test';

async function open(page) {
  await page.addInitScript(() => localStorage.setItem('sss-academy-analytics-consent-v1', 'denied'));
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
}
const answer = (page, id, correct) => page.evaluate(async ([id, correct]) => {
  await loadBank();
  const q = bank.find((x) => x.id === id);
  newBankSession({ qs: [q], orders: [q.options.slice()], answers: { 0: correct ? q.answer : q.options.find((o) => o.id !== q.answer).id }, pos: 0, timed: false, end: 0, started: Date.now(), source: 'bank' });
  bankScreen();
  finishBank();
  return state.bankWrong.slice();
}, [id, correct]);

test('a wrong answer leaves the review list after correct answers on two different days', async ({ page }) => {
  await open(page);
  const id = 'Q-D1-001';
  expect(await answer(page, id, false)).toEqual([id]);
  expect(await page.evaluate(() => dueWrongIds())).toEqual([id]);
  expect(await answer(page, id, true)).toEqual([id]);
  expect(await page.evaluate(() => dueWrongIds())).toEqual([]);
  expect(await answer(page, id, true)).toEqual([id]);
  await page.evaluate(() => wrong());
  await expect(page.locator('.wrong-page')).toContainText('1/2회 정답');
  // Move the recorded sessions to the previous day.
  const age = () => page.evaluate(() => { state.bankHistory.forEach((h) => { h.date = new Date(Date.parse(h.date) - 86400000).toISOString().slice(0, 10); }); if (!save()) throw Error('seed'); });
  await age();
  expect(await page.evaluate(() => dueWrongIds())).toEqual([id]);
  expect(await answer(page, id, false)).toEqual([id]);
  expect(await answer(page, id, true)).toEqual([id]);
  await age();
  expect(await answer(page, id, true)).toEqual([]);
});

test('unanswered items from a submitted exam can be practised separately', async ({ page }) => {
  await open(page);
  await page.evaluate(async () => { await loadBank(); startBank(true, null, 'A'); bankRun.answers[0] = bankRun.qs[0].answer; finishBank(); });
  await page.getByRole('button', { name: '미응답 54문항만 풀기' }).click();
  expect(await page.evaluate(() => ({ n: bankRun.qs.length, timed: bankRun.timed }))).toEqual({ n: 54, timed: false });
});

test('backup reminder appears after a week, can be snoozed, and a backup clears it', async ({ page }) => {
  await open(page);
  await expect(page.locator('.home-backup')).toHaveCount(0);
  await answer(page, 'Q-D1-001', true);
  await page.evaluate(() => { state.bankHistory[0].date = dateAfter(-8); if (!save()) throw Error('seed'); });
  await page.reload();
  await expect(page.locator('#app h1').first()).toBeVisible();
  await page.locator('.brand-home').click();
  await page.getByRole('button', { name: '7일 뒤 다시 알림' }).click();
  await expect(page.locator('.home-backup')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.home-backup')).toHaveCount(0);
  await page.evaluate(() => { delete state.backupSnoozed; if (!save()) throw Error('seed'); home(); });
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: '지금 백업' }).click();
  await download;
  await expect(page.locator('.home-backup')).toHaveCount(0);
  expect(await page.evaluate(() => state.bankHistory.length)).toBe(1);
});

test('answering and moving keep keyboard focus in the question; titles follow the screen', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle(/NCA-OFW/);
  await page.evaluate(async () => { await loadBank(); startBank(false, 'D1'); });
  await expect(page).toHaveTitle(/문제 풀이/);
  await page.locator('.answer-pick').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.focused-answer-review h2')).toBeFocused();
  await page.evaluate(() => jumpBank(1));
  await expect(page.locator('.quiz-stem')).toBeFocused();
  await page.evaluate(() => libraryLesson(0));
  await expect(page).toHaveTitle(/스테이지·레이어·프림·프로퍼티/);
  await page.goBack();
  await expect(page).not.toHaveTitle(/스테이지·레이어/);
});
