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

test('correct answer details are deferred only until show-all and are not duplicated',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(async()=>{
    await loadBank();
    const qs=reviewPool().slice(0,3);
    renderBankResult({qs,answers:{0:qs[0].answer,1:qs[1].answer},timed:false,started:Date.now()});
  });
  const correct=page.locator('.result-detail[data-correct=true]'),wrong=page.locator('.result-detail[data-correct=false]');
  await expect(correct).toHaveCount(2);
  await expect(correct.locator('> :not(summary)')).toHaveCount(0);
  await expect(wrong.first().locator('> p.preserve').first()).toBeVisible();
  await page.locator('.result-filters button').last().click();
  await expect(correct.first()).toBeVisible();
  await correct.first().locator('summary').click();
  await expect(correct.first().locator('> p.preserve').first()).toBeVisible();
  const count=await correct.locator('> :not(summary)').count();
  expect(count).toBeGreaterThan(0);
  await page.locator('.result-filters button').first().click();
  await expect(correct.first()).toBeHidden();
  await page.locator('.result-filters button').last().click();
  await expect(correct.locator('> :not(summary)')).toHaveCount(count);
});

test('cold home displays canonical progress and opens a lesson on demand',async({page})=>{
  const lessonRequests=[];
  page.on('request',r=>{if(new URL(r.url()).pathname.endsWith('/associate-v2/lessons.json'))lessonRequests.push(r.url())});
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await expect(page.locator('.focus-metrics')).toContainText('0/30');
  await expect(page.locator('.focus-bars')).toContainText('레슨 0/');
  expect(lessonRequests).toHaveLength(0);
  await page.locator('.focus-hero button.primary').click();
  await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');
  expect(lessonRequests).toHaveLength(1);
  await page.locator('nav button[data-tab="home"]').click();
  await expect(page.locator('.focus-hero')).toBeVisible();
  expect(lessonRequests).toHaveLength(1);
});
test('cold home preserves a saved reading checkpoint and avoids stale navigation',async({page})=>{
  await page.addInitScript(()=>{
    if(!localStorage.getItem('sss-academy-v1'))localStorage.setItem('sss-academy-v1',JSON.stringify({done:[],wrong:[],total:0,right:0,readerPosition:{'L-D1-01':{section:'english',updated:Date.now()}}}));
  });
  let release;
  const gate=new Promise(r=>release=r);
  await page.route('**/content/associate-v2/lessons.json',async r=>{await gate;await r.continue()});
  await page.goto('/');
  await expect(page.locator('.focus-hero button.primary')).toContainText('읽던 레슨 이어보기');
  await page.locator('.focus-hero button.primary').click();
  await page.locator('.settings-trigger').click();
  release();
  await expect(page.locator('#app h1')).toHaveText('설정');
  await page.locator('.backline button').first().click();
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('.focus-hero button.primary').click();
  await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');
  await expect.poll(()=>page.evaluate(()=>document.querySelector('[data-reader-section="english"]').getBoundingClientRect().top)).toBeLessThan(200);
});
