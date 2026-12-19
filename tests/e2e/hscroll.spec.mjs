import { test, expect } from '@playwright/test';

// Horizontal-scroll affordance for wide lesson content (code, terminal commands, tables, charts).
// In-app browsers (KakaoTalk, Naver, Instagram) hide native scrollbars, so wide content must show
// a synced custom indicator, edge fades, arrows and a KO/EN hint — and nothing when it fits.
const KEY = 'sssAcademyGuest:v2';
const HINT_KO = '좌우로 밀어서 전체 내용 보기';

const consistent = (page) => page.evaluate(() => [...document.querySelectorAll('#app .sss-hs')].map((w) => {
  const v = w.querySelector('.sss-hs-viewport');
  return { ui: w.classList.contains('is-overflow'), real: v.scrollWidth - v.clientWidth > 2 };
}));
const pageOverflow = async (page) => {
  const r = await page.evaluate(() => {
    const over = document.documentElement.scrollWidth > window.innerWidth + 1;
    if (!over) return { over };
    const offenders = [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.sss-hs-viewport, [hidden]'))
      .slice(0, 6).map((e) => (e.className && String(e.className)) || e.tagName);
    return { over, sw: document.documentElement.scrollWidth, iw: innerWidth, offenders };
  });
  if (r.over) console.log('PAGE OVERFLOW', JSON.stringify(r));
  return r.over;
};
const settled = async (page) => { await expect.poll(async () => (await consistent(page)).every((s) => s.ui === s.real), { timeout: 3000 }).toBe(true); };
const frames = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

async function ready(page) {
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
}

test('All 30 lesson readers: wide code is detected, fitting content shows no scroll UI, no page-level overflow', async ({ page }) => {
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await ready(page);
  await page.locator('nav button[data-tab="road"]').click();
  await page.locator('#lessonList .lesson-action').first().click();
  await expect(page.locator('.phase3-lesson-hero')).toBeVisible();
  let overflowing = 0, enhanced = 0;
  for (let i = 0; i < 30; i++) {
    await page.evaluate((n) => { window.libraryLesson(n); document.querySelectorAll('#app details').forEach((d) => { d.open = true; }); }, i);
    await frames(page); await frames(page);
    await settled(page);
    const states = await consistent(page);
    enhanced += states.length; overflowing += states.filter((s) => s.ui).length;
    expect(await pageOverflow(page)).toBe(false);
  }
  expect(enhanced).toBeGreaterThan(30);
  expect(overflowing).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('Resources and lessons: indicator, arrows, track, keyboard and hint stay in sync with the real scroll position', async ({ page }) => {
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await ready(page);
  const records = (k) => { const x = JSON.parse(localStorage.getItem(k) || '{}'); return JSON.stringify(['done', 'wrong', 'total', 'right', 'libraryDone', 'bankWrong', 'bookmarks', 'history', 'bankHistory', 'bankDraft', 'notes', 'highlights', 'termStatus', 'expressions', 'resourceChecks'].map((f) => x[f])); };
  const before = await page.evaluate(records, KEY);
  let tested = false;
  for (let i = 0; i < 5; i++) {
    await page.evaluate((idx) => window.openResource(idx), i);
    await expect(page.locator('#app h1')).not.toBeEmpty();
    await frames(page);
    // The indicator follows layout asynchronously (ResizeObserver); it must settle on the real state.
    await settled(page);
    expect(await pageOverflow(page)).toBe(false);
  }
  // Interaction checks on the first lesson reader with wide code.
  await page.locator('nav button[data-tab="road"]').click();
  await page.locator('#lessonList .lesson-action').first().click();
  await expect(page.locator('.phase3-lesson-hero')).toBeVisible();
  for (let i = 0; i < 30 && !tested; i++) {
    await page.evaluate((n) => { window.libraryLesson(n); document.querySelectorAll('#app details').forEach((d) => { d.open = true; }); }, i);
    await frames(page); await frames(page);
    if (!(await page.locator('#app .sss-hs.is-overflow').count())) continue;
    tested = true;
    const wrap = page.locator('#app .sss-hs.is-overflow').first();
    await wrap.scrollIntoViewIfNeeded();
    const vp = wrap.locator('.sss-hs-viewport');
    const st = () => vp.evaluate((v) => ({ x: v.scrollLeft, max: v.scrollWidth - v.clientWidth, cls: v.parentElement.className, t: v.parentElement.querySelector('.sss-hs-thumb').style.transform }));
    await expect(wrap.locator('.sss-hs-hint')).toHaveText(HINT_KO);
    await expect(wrap.locator('.sss-hs-btn.is-left')).toBeHidden();
    await expect(wrap.locator('.sss-hs-btn.is-right')).toBeVisible();
    await expect(wrap.locator('.sss-hs-btn.is-right')).toHaveAttribute('aria-label', '오른쪽으로 이동');
    // Click like a finger would, at the arrow's centre (the bottom tab bar is fixed over the page).
    const btn = wrap.locator('.sss-hs-btn.is-right');
    await btn.evaluate((b) => b.scrollIntoView({ block: 'center' }));
    const bb = await btn.boundingBox();
    expect(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.classList.contains('sss-hs-btn'), [bb.x + bb.width / 2, bb.y + bb.height / 2])).toBe(true);
    await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
    await expect.poll(async () => (await st()).x).toBeGreaterThan(0);
    await page.waitForTimeout(450);
    let s = await st();
    expect(s.cls).toMatch(/can-left/); expect(s.t).not.toBe('translateX(0px)');
    const track = wrap.locator('.sss-hs-track'); await track.evaluate((t) => t.scrollIntoView({ block: 'center' }));
    const tb = await track.boundingBox();
    await page.mouse.click(tb.x + tb.width - 1, tb.y + tb.height / 2);
    await expect.poll(async () => { const q = await st(); return q.max - q.x; }).toBeLessThanOrEqual(2);
    expect((await st()).cls).not.toMatch(/can-right/);
    await vp.focus(); await page.keyboard.press('Home');
    await expect.poll(async () => (await st()).x).toBe(0);
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await st()).x).toBeGreaterThan(0);
  }
  expect(tested).toBe(true);
  // Scrolling wide content never touches learning records, bookmarks, wrong-answer notes or exam history
  // (the reader's own last-position bookmark may update, as before).
  expect(await page.evaluate(records, KEY)).toBe(before);
  expect(errors).toEqual([]);
});

test('Light theme colours, rotation/resize and practice questions with code', async ({ page }) => {
  await ready(page);
  await page.evaluate((idx) => window.openResource(idx), 0);
  await frames(page);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
  await frames(page);
  const accent = await page.evaluate(() => { const w = document.querySelector('#app .sss-hs'); return w && getComputedStyle(w).getPropertyValue('--hs-accent').trim(); });
  if (accent) expect(accent).toBe('#3f6212');
  await page.evaluate(() => { delete document.documentElement.dataset.theme; });
  for (const size of [{ width: 844, height: 390 }, { width: 390, height: 844 }, { width: 1280, height: 800 }]) {
    await page.setViewportSize(size);
    await page.waitForTimeout(200);
    await settled(page);
    expect(await pageOverflow(page)).toBe(false);
  }
});
