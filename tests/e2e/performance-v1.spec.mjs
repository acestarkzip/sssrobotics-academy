import { test, expect } from '@playwright/test';

test.use({serviceWorkers:'block'});

// Scope counts to foreground requests, not the optional offline pre-cache.
const isPack=url=>/\/content\/associate-v2\/(?:questions(?:\.[^/]+)?|mock-sets\.expansion)\.json$/.test(new URL(url).pathname);

for (const size of [{width:390,height:844},{width:1280,height:900},{width:1080,height:1920}]) {
  test('cold exam menu defers packs and retains 10 forms '+size.width+'x'+size.height, async ({page})=>{
    await page.setViewportSize(size);
    const requests=[];
    page.on('request',r=>{if(isPack(r.url()))requests.push(r.url())});
    await page.goto('/');
    await expect(page.locator('.focus-hero')).toBeVisible();
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await expect(page.locator('#fullMockMenu .mock-form')).toHaveCount(10);
    expect(requests).toHaveLength(0);
    // Language choices remain available before downloading the bank.
    await page.locator('#practiceMenu .language-segment button').last().click();
    await expect(page.locator('#practiceMenu .language-segment button').last()).toHaveAttribute('aria-pressed','true');
    await page.locator('#fullMockMenu .mock-form').last().click();
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
    await expect(page.locator('#bankClock')).toBeVisible();
    expect(requests).toHaveLength(5);
    await page.locator('.answer-pick').first().click();
    await expect.poll(()=>page.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sss-academy-v1')).bankDraft.answers).length)).toBe(1);
    await page.reload();
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
    await expect.poll(()=>page.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sss-academy-v1')).bankDraft.answers).length)).toBe(1);
  });
}
test('failed cold load can be retried without starting a timer or overwriting a draft',async({page})=>{
  let fail=true;
  await page.route('**/content/associate-v2/questions.json',route=>fail?route.abort():route.continue());
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  const start=page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'});
  await start.click();
  await expect(page.locator('#academyToast')).toContainText('문제은행');
  await expect(page.locator('#bankClock')).toHaveCount(0);
  await expect.poll(()=>page.evaluate(()=>Boolean(JSON.parse(localStorage.getItem('sss-academy-v1')).bankDraft))).toBe(false);
  await expect.poll(()=>page.evaluate(()=>loadBankForStart.pending==null)).toBe(true);
  fail=false;
  await start.click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
});
test('navigation while loading and duplicate clicks cannot create stale quiz',async({page})=>{
  let release;const gate=new Promise(r=>release=r);
  await page.route('**/content/associate-v2/questions.json',async route=>{await gate;await route.continue()});
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.evaluate(()=>{startFixedMock('M10');startFixedMock('M10')});
  await expect.poll(()=>page.evaluate(()=>loadBankForStart.pending!=null)).toBe(true);
  await page.locator('nav button[data-tab="home"]').click();
  release();
  await expect(page.locator('.focus-hero')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>loadBankForStart.pending==null)).toBe(true);
  await expect(page.locator('#bankClock')).toHaveCount(0);
  expect(await page.evaluate(()=>Boolean(JSON.parse(localStorage.getItem('sss-academy-v1')).bankDraft))).toBe(false);
});
