import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const KEY='sssAcademyGuest:v2';
const backup=(state)=>({name:'phone-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'sss-academy-backup',version:1,state}))});
const legacy={done:[0],wrong:[1],total:4,right:3};
const openBackup=async(page)=>{
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.evaluate(()=>backupPage());
  await expect(page.locator('#backupFile')).toBeVisible();
};
const stored=(page)=>page.evaluate(key=>localStorage.getItem(key),KEY);

test('mobile-sized separate browser context exports real JSON; desktop restores from English entry and reloads',async({page,browser})=>{
  await page.goto('/en/');
  await page.getByRole('link',{name:'Open the learning app'}).click();
  await expect(page.locator('.focus-home')).toBeVisible();
  await page.setViewportSize({width:1280,height:800});
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,acceptDownloads:true});
  try{
    const phone=await mobile.newPage();await phone.goto(page.url());await openBackup(phone);
    const source=await phone.evaluate(()=>{
      state=cleanState({...state,done:[0],wrong:[1],total:4,right:3,onboarded:true,questionLanguage:'en',libraryDone:['L-D1-01'],bankWrong:['Q-D1-001'],notes:{'L-D1-01':'휴대폰 백업 / mobile backup'},termStatus:{stage:'known'},termReview:{stage:{level:1,due:'2027-01-01'}},expressions:[{text:'Stage composition',question:'L-D1-01',created:Date.now(),translation:'스테이지 합성',note:'saved'}]});
      if(!save())throw Error('mobile seed failed');return JSON.parse(localStorage.getItem(GUEST_KEY));
    });
    const downloadPromise=phone.waitForEvent('download');
    await phone.getByRole('button',{name:'기록 백업 다운로드'}).click();
    const download=await downloadPromise,bytes=await readFile(await download.path());
    expect(JSON.parse(bytes.toString('utf8')).state).toEqual(source);
    await openBackup(page);page.on('dialog',d=>d.accept());
    await page.locator('#backupFile').setInputFiles({name:download.suggestedFilename(),mimeType:'application/json',buffer:bytes});
    await expect.poll(async()=>JSON.parse(await stored(page))).toEqual(source);
    await page.reload();await expect(page.locator('.focus-home')).toBeVisible();
    expect(await page.evaluate(()=>state)).toEqual(source);
  }finally{await mobile.close()}
});

test('contended restore fails closed, cancellation releases newly acquired lock, retry restores without reload',async({page,context})=>{
  await page.goto('/');await expect(page.locator('.focus-home')).toBeVisible();
  await page.evaluate(()=>{state.onboarded=true;state.notes={'L-D1-01':'owner record'};if(!save())throw Error('owner seed failed')});
  const other=await context.newPage();await other.goto(page.url());await openBackup(other);
  expect(await other.evaluate(()=>guestWriterHeld)).toBe(false);
  await other.evaluate(()=>{state.notes={'L-D1-01':'unsaved record'};if(save())throw Error('unexpected save')});
  const before=await stored(page),snapshot=await other.evaluate(()=>guestRejectedSnapshot);
  const incoming=backup({...legacy,onboarded:true,notes:{'L-D1-01':'phone record'},questionLanguage:'both'});
  await other.locator('#backupFile').setInputFiles(incoming);
  await expect(other.locator('#backupMsg')).toContainText('다른 학습 창');
  expect(await stored(page)).toBe(before);
  expect(await other.evaluate(()=>guestRejectedSnapshot)).toBe(snapshot);
  await page.close();
  other.once('dialog',d=>d.dismiss());
  await other.locator('#backupFile').setInputFiles(incoming);
  await expect(other.locator('#backupMsg')).toContainText('취소');
  expect(await stored(other)).toBe(before);
  expect(await other.evaluate(()=>({held:guestWriterHeld,snapshot:guestRejectedSnapshot}))).toEqual({held:false,snapshot});
  other.once('dialog',d=>d.accept());
  await other.locator('#backupFile').setInputFiles(incoming);
  await expect.poll(async()=>JSON.parse(await stored(other)).notes['L-D1-01']).toBe('phone record');
  expect(await other.evaluate(()=>({held:guestWriterHeld,conflict:guestConflict,ok:save()}))).toEqual({held:true,conflict:false,ok:true});
  await expect(other.locator('#guestStorageConflict')).toHaveCount(0);
  await other.reload();await expect(other.locator('.focus-home')).toBeVisible();
  expect(await other.evaluate(()=>state.notes['L-D1-01'])).toBe('phone record');
});

test('legacy version-1 minimal backup accepted, malformed input and forced quota failure preserve current state',async({page})=>{
  await page.goto('/');await openBackup(page);
  await page.evaluate(()=>{state.onboarded=true;state.notes={'L-D1-01':'keep this'};if(!save())throw Error('seed failed')});
  const before=await stored(page),memory=await page.evaluate(()=>JSON.stringify(state));
  await page.locator('#backupFile').setInputFiles(backup({done:[],wrong:[],total:1,right:2}));
  await expect(page.locator('#backupMsg')).toContainText('필수 항목');
  expect(await stored(page)).toBe(before);
  await page.evaluate(()=>{const original=Storage.prototype.setItem;window.restoreSetItem=()=>{Storage.prototype.setItem=original};Storage.prototype.setItem=function(k,v){if(k===GUEST_KEY)throw new DOMException('forced quota','QuotaExceededError');return original.call(this,k,v)}});
  page.once('dialog',d=>d.accept());
  await page.locator('#backupFile').setInputFiles(backup(legacy));
  await expect(page.locator('#backupMsg')).toContainText('저장 공간');
  expect(await stored(page)).toBe(before);
  expect(await page.evaluate(()=>JSON.stringify(state))).toBe(memory);
  await page.evaluate(()=>window.restoreSetItem());
  page.once('dialog',d=>d.accept());
  await page.locator('#backupFile').setInputFiles(backup(legacy));
  await expect.poll(async()=>JSON.parse(await stored(page)).total).toBe(4);
  expect(JSON.parse(await stored(page))).toMatchObject(legacy);
});

test('missing Web Locks never permits a restore write',async({page,context})=>{
  await context.addInitScript(()=>{Object.defineProperty(navigator,'locks',{configurable:true,value:undefined});localStorage.setItem('sssAcademyGuest:v2',JSON.stringify({done:[],wrong:[],total:0,right:0,onboarded:true}))});
  await page.goto('/');await openBackup(page);
  const before=await stored(page);
  await page.locator('#backupFile').setInputFiles(backup(legacy));
  await expect(page.locator('#backupMsg')).toContainText('저장 잠금을 지원하지 않습니다');
  expect(await stored(page)).toBe(before);
});

test('pending reset journal blocks restore even when this tab holds the writer',async({page})=>{
  await page.goto('/');await openBackup(page);
  const before=await stored(page);
  await page.evaluate(()=>localStorage.setItem(RESET_JOURNAL_KEY,'test-pending-reset'));
  await page.locator('#backupFile').setInputFiles(backup(legacy));
  await expect(page.locator('#backupMsg')).toContainText('초기화 복구 중');
  expect(await stored(page)).toBe(before);
  expect(await page.evaluate(()=>localStorage.getItem(RESET_JOURNAL_KEY))).toBe('test-pending-reset');
});
