import { test, expect } from '@playwright/test';

test.use({serviceWorkers:'block'});

// Scope counts to foreground requests, not the optional offline pre-cache.
const isPack=url=>/\/content\/associate-v2\/(?:questions(?:\.[^/]+)?|mock-sets\.expansion|mock-rounds\/20261214-v1\/M(?:[1-9]|10))\.json$/.test(new URL(url).pathname);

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
    expect(requests).toHaveLength(1);
    expect(requests[0]).toContain('/mock-rounds/20261214-v1/M10.json');
    await page.locator('.answer-pick').first().click();
    await expect.poll(()=>page.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft.answers).length)).toBe(1);
    requests.length=0;
    await page.reload();
    await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
    expect(requests).toHaveLength(1);
    expect(requests[0]).toContain('/mock-rounds/20261214-v1/M10.json');
    await expect.poll(()=>page.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft.answers).length)).toBe(1);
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
  await expect.poll(()=>page.evaluate(()=>Boolean(JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft))).toBe(false);
  await expect.poll(()=>page.evaluate(()=>loadBankForStart.pending==null)).toBe(true);
  fail=false;
  await start.click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
});
test('navigation while loading and duplicate clicks cannot create stale quiz',async({page})=>{
  let release;const gate=new Promise(r=>release=r);
  await page.route('**/mock-rounds/20261214-v1/M10.json',async route=>{await gate;await route.continue()});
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
  expect(await page.evaluate(()=>Boolean(JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft))).toBe(false);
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
  await correct.first().locator('> summary').click();
  await expect(correct.first().locator('> p.preserve').first()).toBeVisible();
  const count=await correct.locator('> :not(summary)').count();
  expect(count).toBeGreaterThan(0);
  await page.locator('.result-filters button').first().click();
  await expect(correct.first()).toBeHidden();
  await page.locator('.result-filters button').last().click();
  await expect(correct.locator('> :not(summary)')).toHaveCount(count);
});

test('cold home displays canonical progress, first bootstrap and second split on demand',async({page})=>{
 await page.addInitScript(()=>{const original=window.fetch.bind(window);window.__lessonCalls=[];window.fetch=(input,init)=>{if(typeof input==='string'&&(/\/lessons\.json$/.test(input)||input.includes('/lesson-splits/v1/')))window.__lessonCalls.push(input);return original(input,init)}});
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();await expect(page.locator('.focus-metrics')).toContainText('0/30');await expect(page.locator('.focus-bars')).toContainText('레슨 0/');expect(await page.evaluate(()=>window.__lessonCalls)).toEqual([]);
 await page.locator('.focus-hero button.primary').click();await expect(page.locator('#app h1')).toContainText('Stages, Layers, Prims and Properties');expect(await page.evaluate(()=>window.__lessonCalls)).toEqual([]);
 await page.locator('nav button[data-tab="road"]').click();await page.locator('#lessonList button.lesson-action').nth(1).click();await expect(page.locator('#app')).toHaveAttribute('data-reader-lesson','L-D1-02');expect(await page.evaluate(()=>window.__lessonCalls)).toEqual(['content/associate-v2/lesson-splits/v1/L-D1-02.json']);
 await page.locator('nav button[data-tab="home"]').click();await expect(page.locator('.focus-hero')).toBeVisible();expect(await page.evaluate(()=>window.__lessonCalls)).toHaveLength(1);
});
test('cold home preserves a saved reading checkpoint and avoids stale split navigation',async({page})=>{
 await page.addInitScript(()=>{if(!localStorage.getItem('sssAcademyGuest:v2'))localStorage.setItem('sssAcademyGuest:v2',JSON.stringify({done:[],wrong:[],total:0,right:0,libraryDone:['L-D1-01'],readerPosition:{'L-D1-02':{section:'english',updated:Date.now()}}}));const original=window.fetch.bind(window);let release;const gate=new Promise(r=>release=r);window.__releaseSplit=release;window.__splitStarted=false;window.fetch=async(input,init)=>{if(typeof input==='string'&&input.includes('/lesson-splits/v1/')){window.__splitStarted=true;await gate}return original(input,init)}});
 await page.goto('/');await expect(page.locator('.focus-hero button.primary')).toContainText('읽던 레슨 이어보기');await page.locator('.focus-hero button.primary').click();await expect.poll(()=>page.evaluate(()=>window.__splitStarted)).toBe(true);
 await page.locator('.settings-trigger').click();await expect(page.locator('#app h1')).toHaveText('설정');await page.evaluate(()=>window.__releaseSplit());await expect.poll(()=>page.evaluate(()=>!!readerLessonAt(1))).toBe(true);await expect(page.locator('#app h1')).toHaveText('설정');
 await page.locator('.backline button').first().click();await expect(page.locator('.focus-hero')).toBeVisible();await page.locator('.focus-hero button.primary').click();await expect(page.locator('#app')).toHaveAttribute('data-reader-lesson','L-D1-02');await expect.poll(()=>page.evaluate(()=>document.querySelector('[data-reader-section="english"]').getBoundingClientRect().top)).toBeLessThan(200);
});

test('repeated bilingual lesson and integrated search matches canonical content',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="road"]').click();
  await expect(page.locator('#lessonSearch')).toBeVisible();
  for(const term of ['Stage','레이어','Composition','타임 샘플','missing phrase','']){
    await page.locator('#lessonSearch').fill(term);
    await expect.poll(()=>page.evaluate(()=>Array.isArray(library)&&library.length===30)).toBe(true);
    const expected=await page.evaluate(query=>library.filter(l=>lessonMatches(l,query)).length,term);
    await expect(page.locator('#lessonList .learning-row')).toHaveCount(expected);
  }
  await page.locator('nav button[data-tab="home"]').click();
  await page.locator('.focus-search').click();
  await expect(page.locator('#productSearchInput')).toBeVisible();
  for(const term of ['ＳＴＡＧＥ','레이어','Composition','타임 샘플','Stage 레이어']){
    await page.locator('#productSearchInput').fill(term);
    const expected=await page.evaluate(q=>library.map((l,i)=>({l,i})).filter(({l})=>productSearchMatches(q,[l.title,l.titleKo,l.summaryEn,l.explanationKo,JSON.stringify(l.keyTerms||[]),JSON.stringify(l.examPhrasesKo||[]),JSON.stringify(l.keyPointsEn||[])])).map(({i})=>'libraryLesson('+i+')'),term);
    expect(await page.locator('#productSearchResults button[onclick^="libraryLesson("]').evaluateAll(els=>els.map(el=>el.getAttribute('onclick')))).toEqual(expected);
  }
});
test('repeated result and home rendering retains bounded heap and no extra result nodes',async({page,context,browserName})=>{
  test.skip(browserName!=='chromium','CDP heap measurement uses Chromium');
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(async()=>{await loadBank();await loadLibrary()});
  const cdp=await context.newCDPSession(page);
  const cycle=()=>page.evaluate(async()=>{
    const qs=reviewPool().slice(0,55),answers=Object.fromEntries(qs.map((q,i)=>[i,q.answer]));
    renderBankResult({qs,answers,timed:true,started:Date.now()});
    filterResults(true);filterResults(false);
    await home();
  });
  for(let i=0;i<5;i++)await cycle();
  await cdp.send('HeapProfiler.collectGarbage');
  const before=await cdp.send('Runtime.getHeapUsage');
  for(let i=0;i<25;i++)await cycle();
  await cdp.send('HeapProfiler.collectGarbage');
  const after=await cdp.send('Runtime.getHeapUsage');
  expect(after.usedSize-before.usedSize).toBeLessThan(8*1024*1024);
  await expect(page.locator('.result-detail')).toHaveCount(0);
  await expect(page.locator('.focus-hero')).toBeVisible();
  console.log('ACADEMY_HEAP',JSON.stringify({before:before.usedSize,after:after.usedSize,cycles:25}));
});

test('wrong-note explanations load only on opening and remain identical after repeated toggles',async({page})=>{
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(async()=>{await loadBank();state.bankWrong=reviewPool().slice(0,100).map(q=>q.id);renderBankWrong()});
  const details=page.locator('details[data-wrong-explanation]');
  await expect(details).toHaveCount(100);
  await expect(details.locator('> :not(summary)')).toHaveCount(0);
  const first=details.first(),summary=first.locator('> summary');
  await summary.click();
  await expect(first.locator('> .beginner-result-explanation')).toHaveCount(1);
  await expect(first.locator('.beginner-selected-reason')).toHaveCount(0);
  await expect(first.locator('.beginner-review-options')).not.toHaveAttribute('open','');
  const semantic=await first.evaluate(d=>{
    const q=reviewPool().find(q=>q.id===d.dataset.wrongExplanation);
    const normalize=html=>{const tmp=document.createElement('div');tmp.innerHTML=html;return tmp.innerHTML};
    return {
      answer:d.querySelector('.beginner-result-answer').innerHTML===normalize(studyBilingual(q.options.find(o=>o.correct).text,q.options.find(o=>o.correct).textKo,languageMode(),q.id)),
      core:d.querySelector('.beginner-result-explanation > .beginner-review-explanation').innerHTML===normalize(questionExplanationMarkup(q,languageMode())),
      options:q.options.every(o=>d.querySelector('[data-review-option="'+o.id+'"] .beginner-review-explanation')?.innerHTML===normalize(optionExplanationMarkup(o,languageMode(),q.id)))
    };
  });
  expect(semantic).toEqual({answer:true,core:true,options:true});
  const expected=await first.evaluate(d=>[...d.children].slice(1).map(n=>n.outerHTML).join(''));
  await summary.click();await summary.click();
  await expect(first.locator('> .beginner-result-explanation')).toHaveCount(1);
  expect(await first.evaluate(d=>[...d.children].slice(1).map(n=>n.outerHTML).join(''))).toBe(expected);
  await expect(details.nth(1).locator('> :not(summary)')).toHaveCount(0);
  await page.locator('nav button[data-tab="home"]').click();
  await expect(page.locator('.focus-hero')).toBeVisible();
});

test('cold practice does not fetch dedicated exam files and restores saved answers',async({page})=>{
  const requests=[];page.on('request',r=>{if(isPack(r.url()))requests.push(new URL(r.url()).pathname)});
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'}).click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
  expect(requests.sort()).toEqual(['/content/associate-v2/questions.extra.json','/content/associate-v2/questions.json']);
  await page.locator('.answer-pick').first().click();
  const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
  expect(Object.keys(before.answers)).toHaveLength(1);
  requests.length=0;
  await page.reload();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 10');
  expect(requests.sort()).toEqual(['/content/associate-v2/questions.extra.json','/content/associate-v2/questions.json']);
  const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
  expect(after.id).toBe(before.id);expect(after.ids).toEqual(before.ids);expect(after.answers).toEqual(before.answers);
});
test('practice remains available if an unrelated dedicated exam download fails',async({page})=>{
  await page.route('**/content/associate-v2/questions.mock.expansion.json',r=>r.abort());
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#repeatMenu .mock-form').first().click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
  await expect(page.locator('#bankClock')).toBeVisible();
});

test('dedicated round missing or invalid falls back to canonical complete bank',async({page})=>{
  await page.route('**/mock-rounds/20261214-v1/M10.json',r=>r.fulfill({status:200,contentType:'application/json',body:'{"questions":[]}'}));
  const requests=[];page.on('request',r=>{if(isPack(r.url()))requests.push(r.url())});
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#fullMockMenu .mock-form').last().click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
  expect(requests).toHaveLength(6);
  const d=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
  expect(d.ids.every(id=>id.startsWith('QM-10-'))).toBe(true);
});

test('stage 7 wrong-note filters match previous source membership and order',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadBank();const pool=reviewPool();
    let checked=0;
    for(const ids of [[],pool.filter((q,i)=>i%3===0).map(q=>q.id),pool.map(q=>q.id)]){
      state.bankWrong=ids;
      for(const source of ['all','practice','mock','basic'])for(const domain of ['all',...Object.keys(domainNames)]){
        wrongSource=source;wrongDomain=domain;
        const expected=pool.filter(q=>ids.includes(q.id)&&(domain==='all'||q.domainId===domain)&&(source==='all'||(source==='practice'&&bank.some(x=>x.id===q.id))||(source==='mock'&&examBank.some(x=>x.id===q.id)))).map(q=>q.id);
        if(JSON.stringify(wrongQuestions().map(q=>q.id))!==JSON.stringify(expected))return {checked,error:source+'/'+domain};
        checked++;
      }
    }
    wrongSource='all';wrongDomain='all';state.bankWrong=pool.slice(0,10).map(q=>q.id);renderBankWrong();
    return {checked,error:null};
  });
  expect(result.error).toBeNull();expect(result.checked).toBeGreaterThan(40);
  await expect(page.locator('details[data-wrong-explanation]')).toHaveCount(10);
});
test('stage 7 indexed glossary keeps search order and live learning status',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(async()=>{await loadLibrary();glossaryPage()});
  const result=await page.evaluate(()=>{
    const terms=uniqueTerms(library),idx=glossaryIndex(library);let checked=0;
    if(idx!==glossaryIndex(library))return {checked,error:'cache reuse'};
    for(const status of ['known','review','new']){
      state.termStatus=Object.fromEntries([[termKey(terms[0].term),status]]);
      for(const query of ['', 'Stage','레이어','missing phrase',terms[0].term])for(const filter of ['all','known','review','new','unlearned']){
        document.getElementById('glossaryFilter').value=filter;renderGlossary(query);
        const key=query.trim().toLowerCase();
        const expected=terms.map((t,i)=>({...t,i})).filter(t=>[t.term,t.ko,t.definitionKo].join(' ').toLowerCase().includes(key)&&(filter==='all'||(filter==='unlearned'?statusFor(state,t.term)!=='known':statusFor(state,t.term)===filter))).sort((a,b)=>a.term.localeCompare(b.term,'en')).map(t=>'openGlossaryCard('+t.i+')');
        const actual=[...document.querySelectorAll('#glossaryList button')].map(b=>b.getAttribute('onclick'));
        if(JSON.stringify(actual)!==JSON.stringify(expected))return {checked,error:status+'/'+query+'/'+filter};
        if(document.getElementById('glossaryCount').textContent!==expected.length+' / '+terms.length+'개')return {checked,error:'count'};
        checked++;
      }
    }
    return {checked,error:null};
  });
  expect(result.error).toBeNull();expect(result.checked).toBe(75);
});

test('stage 8 dedicated resume preserves full draft and works without unrelated bank downloads',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#fullMockMenu .mock-form').last().click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
  await page.locator('.answer-pick').first().click();
  await page.locator('button[onclick="toggleBankFlag()"]').click();
  await page.evaluate(()=>jumpBank(3));
  const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
  expect(before.flags).toEqual([0]);expect(before.pos).toBe(3);
  await page.route('**/content/associate-v2/questions*.json',r=>r.abort());
  await page.reload();
  await expect(page.locator('.quiz-position')).toHaveText('문항 4 / 55');
  const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
  expect(after).toEqual(before);
});
test('stage 8 invalid partial revision falls back to complete canonical bank',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#fullMockMenu .mock-form').last().click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
  await page.locator('.answer-pick').first().click();
  const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft);
  await page.route('**/mock-rounds/20261214-v1/M10.json',async r=>{
    const response=await r.fetch(),data=await response.json();
    data.questions[0].stem+=' changed revision';
    await r.fulfill({response,json:data});
  });
  const requests=[];page.on('request',r=>{if(isPack(r.url()))requests.push(new URL(r.url()).pathname)});
  await page.reload();await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
  expect(requests).toHaveLength(6);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft)).toEqual(before);
});
test('stage 8 flag persists once on success and retries on storage failure',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.locator('nav button[data-tab="bankMenu"]').click();
  await page.locator('#fullMockMenu .mock-form').last().click();
  await expect(page.locator('.quiz-position')).toHaveText('문항 1 / 55');
  const counts=await page.evaluate(()=>{
    const original=persistBankDraft;let calls=0;
    try{
      persistBankDraft=()=>{calls++;return original()};
      toggleBankFlag();const success=calls;calls=0;
      persistBankDraft=()=>{calls++;return calls===1?false:original()};
      toggleBankFlag();return {success,retry:calls,flags:JSON.parse(localStorage.getItem('sssAcademyGuest:v2')).bankDraft.flags};
    }finally{persistBankDraft=original}
  });
  expect(counts).toEqual({success:1,retry:2,flags:[]});
});

test('stage 9 scoped highlight renderer preserves all fields and current edits',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();let checked=0;
    const previous=(l,field='ko')=>{let source=highlightSource(l,field),items=cleanHighlights(state.highlights).filter(x=>x.lesson===l.id&&(x.field||'ko')===field).map(x=>resolveHighlightRange(source,x)).filter(Boolean).sort((a,b)=>a.start-b.start),out='',pos=0;for(const x of items){if(x.start<pos)continue;out+=esc(source.slice(pos,x.start))+'<mark>'+esc(x.quote)+'</mark>';pos=x.end}return out+esc(source.slice(pos))};
    state.highlights=library.flatMap(l=>['ko','summaryEn','term-0','phrase-0','point-0'].flatMap(field=>{const source=highlightSource(l,field);return source.length>=4?[{lesson:l.id,field,start:0,end:4,quote:source.slice(0,4)}]:[]}));
    for(const l of library){const fields=['ko','summaryEn',...(l.keyTerms||[]).map((_,i)=>'term-'+i),...(l.keyPointsEn||[]).map((_,i)=>'point-'+i),...(l.examPhrasesKo||[]).map((_,i)=>'phrase-'+i)];const render=lessonHighlightRenderer(l);for(const field of fields){if(render(field)!==previous(l,field))return {checked,error:l.id+'/'+field};checked++}}
    const l=library[0];libraryLesson(0);let el=app.querySelector('[data-highlight-field="ko"]');const normalize=html=>{const d=document.createElement('div');d.innerHTML=html;return d.innerHTML};if(el.innerHTML!==normalize(previous(l)))return {checked,error:'initial DOM'};
    state.highlights=[];refreshHighlightFields(l);if(el.querySelector('mark')||el.innerHTML!==normalize(previous(l)))return {checked,error:'edit DOM'};
    return {checked,error:null};
  });
  expect(result.error).toBeNull();expect(result.checked).toBeGreaterThan(100);
});
test('stage 9 guided lesson sections match all-mode markup in every language',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();let checked=0;
    for(const l of library)for(const lang of ['ko','en','both']){
      if(!l.learningPath)continue;
      const parse=html=>{const d=document.createElement('div');d.innerHTML=html;return [...d.firstElementChild.children].map(x=>x.outerHTML)};
      const all=parse(guidedLessonMarkup(l,lang));
      const split=['intro','core','application','check'].flatMap(part=>parse(guidedLessonMarkup(l,lang,part)));
      if(JSON.stringify(all)!==JSON.stringify(split))return {checked,error:l.id+'/'+lang};
      checked++;
    }
    return {checked,error:null};
  });
  expect(result.error).toBeNull();expect(result.checked).toBeGreaterThan(0);
});

test('stage 10 indexed dictionary preserves canonical aliases, precedence and fresh results',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();
    const previous=function(text,ls){let key=expressionKey(text);if(!key)return null;for(const l of ls){for(const t of l.keyTerms||[])if([t.term,...String(t.term||'').split(' / ')].some(v=>expressionKey(v)===key))return {ko:t.ko,description:t.definitionKo,lesson:l.id};for(const t of l.examPhrasesKo||[])if(expressionKey(t.en)===key)return {ko:t.ko,description:'레슨에 수록된 시험 영어 표현입니다.',lesson:l.id}}return null};
    let checked=0;
    const keys=library.flatMap(l=>[...(l.keyTerms||[]).flatMap(t=>[t.term,...String(t.term||'').split(' / ')]),...(l.examPhrasesKo||[]).map(t=>t.en)]);
    for(const ls of [library,[...library].reverse(),library.slice(0,3),[]])for(const key of [...keys,'unknown expression','', '  ']){
      if(JSON.stringify(expressionLookup(key,ls))!==JSON.stringify(previous(key,ls)))return {checked,error:key};checked++;
    }
    const l={id:'test',keyTerms:[{term:'Alias / Name',ko:'first',definitionKo:'definition'},{term:'Name',ko:'second'}],examPhrasesKo:[{en:'Name',ko:'third'}]};
    const a=expressionLookup('name',[l]);a.ko='mutated';
    if(expressionLookup('name',[l]).ko!=='first')return {checked,error:'precedence or mutation'};
    return {checked,error:null};
  });
  expect(result.error).toBeNull();expect(result.checked).toBeGreaterThan(100);
});
test('stage 10 duplicate translate invocation is ignored while same panel is busy',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    const original=localTranslator;let calls=0,release;
    try{
      app.innerHTML='<div id="wordPanel"><p id="wordMachineResult"></p><small id="wordMachineLabel"></small><button id="wordTranslateButton">translate</button></div>';
      panelWordSelection={text:'Stage ten unique test phrase',timed:false};
      localTranslator={translate:()=>{calls++;return new Promise(r=>release=r)}};
      const first=translateSelectedWord();
      await Promise.resolve();await Promise.resolve();
      const second=translateSelectedWord();
      await second;
      if(!release)return {calls,error:'not started'};
      release('테스트 번역');await first;
      return {calls,text:document.getElementById('wordMachineResult').textContent,disabled:document.getElementById('wordTranslateButton').disabled};
    }finally{localTranslator=original;closeWordPanel()}
  });
  expect(result).toEqual({calls:1,text:'테스트 번역',disabled:false});
});
test('stage 10 highlight index preserves list order and original record indices',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();
    state.highlights=library.slice(0,5).flatMap(l=>['ko','summaryEn'].map(field=>({lesson:l.id,field,start:0,end:4,quote:highlightSource(l,field).slice(0,4)}))).filter(x=>x.quote.length===4);
    await highlightsPage();let checked=0;
    for(const lang of ['all','ko','en'])for(const lesson of ['all',library[0].id])for(const query of ['',library[0].title,'not found']){
      document.getElementById('highlightLanguage').value=lang;document.getElementById('highlightLesson').value=lesson;document.getElementById('highlightSearch').value=query;renderStudyHighlights();
      const expected=cleanHighlights(state.highlights).map((x,i)=>({x,i,j:library.findIndex(l=>l.id===x.lesson)})).filter(({x,j})=>highlightSearchMatch(x,library[j],query,lang,lesson)).map(({i,j})=>'openHighlightLesson('+j+','+i+')');
      const actual=[...document.querySelectorAll('#highlightList button[onclick^="openHighlightLesson("]')].map(b=>b.getAttribute('onclick'));
      if(JSON.stringify(actual)!==JSON.stringify(expected))return {checked,error:lang+'/'+lesson+'/'+query};checked++;
    }
    return {checked,error:null};
  });
  expect(result.error).toBeNull();expect(result.checked).toBe(18);
});

test('stage 11 repeated reading appearance and navigation state avoid redundant DOM writes',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(()=>{
    applyReadingSize();activeTab('home');
    const observer=new MutationObserver(()=>{});
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-reading-size']});
    observer.observe(document.querySelector('meta[name="theme-color"]'),{attributes:true,attributeFilter:['content']});
    for(const el of document.querySelectorAll('nav button[data-tab],.settings-trigger'))observer.observe(el,{attributes:true,attributeFilter:['aria-current','aria-expanded','aria-label']});
    for(let i=0;i<10;i++){applyReadingSize();activeTab('home')}
    const count=observer.takeRecords().length;observer.disconnect();
    return {count,active:document.querySelector('nav button[aria-current="page"]')?.dataset.tab};
  });
  expect(result).toEqual({count:0,active:'home'});
  await page.locator('.settings-trigger').click();
  await expect(page.locator('.settings-trigger')).toHaveAttribute('aria-expanded','true');
  await expect(page.locator('.settings-trigger')).toHaveAttribute('aria-current','page');
  await page.locator('.settings-trigger').click();
  await expect(page.locator('.settings-trigger')).toHaveAttribute('aria-expanded','false');
  await expect(page.locator('.focus-hero')).toBeVisible();
});
test('stage 11 scroll control remains usable after viewport rotation',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const button=page.locator('#scrollToTop');
  await expect(button).toBeHidden();
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  await expect(button).toBeVisible();
  for(const size of [{width:844,height:390},{width:1280,height:900},{width:390,height:844}]){
    await page.setViewportSize(size);
    await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
    await expect(button).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>{const b=document.getElementById('scrollToTop').getBoundingClientRect(),nav=document.querySelector('nav[aria-label="주 메뉴"]').getBoundingClientRect();return b.bottom<=nav.top&&b.top>=0})).toBe(true);
  }
  await button.click();await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeLessThan(480);await expect(button).toBeHidden();
});

test('stage 13 lesson selection resolves live toolbar and ignores removed lesson nodes',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();
    const oldNodes=[];let valid=0;
    for(let i=0;i<12;i++){
      libraryLesson(i%library.length);jumpReader('english');
      const toolbar=document.getElementById('selectionToolbar'),body=app.querySelector('[data-highlight-field="summaryEn"]');
      const text=[...body.childNodes].find(n=>n.nodeType===3&&n.textContent.length>=5);
      if(!text)return {error:'missing text',valid};
      const range=document.createRange();range.setStart(text,0);range.setEnd(text,5);
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
      document.onselectionchange();
      if(toolbar.hidden||highlightSelection?.lesson!==library[i%library.length].id)return {error:'selection',valid};
      oldNodes.push(toolbar);libraryList();document.onselectionchange();
      if(toolbar.isConnected)return {error:'detached toolbar',valid};valid++;
    }
    return {error:null,valid,detached:oldNodes.every(n=>!n.isConnected)};
  });
  expect(result).toEqual({error:null,valid:12,detached:true});
});
test('stage 13 translation cache stores only the displayable result limit',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    const original=localTranslator;
    try{
      app.innerHTML='<div id="wordPanel"><p id="wordMachineResult"></p><small id="wordMachineLabel"></small><button id="wordTranslateButton">translate</button></div>';
      const text='Stage thirteen bounded output';
      panelWordSelection={text,timed:false};
      localTranslator={translate:async()=> 'A'.repeat(25000)};
      await translateSelectedWord();
      return {cached:sessionTranslationCache.get(text)?.result.length,displayed:document.getElementById('wordMachineResult').textContent.length,saved:panelWordSelection.translation.length};
    }finally{localTranslator=original;closeWordPanel()}
  });
  expect(result).toEqual({cached:8000,displayed:8000,saved:8000});
});

test('v1.1 unchanged PWA update notice retains its actual text node after refresh and version checks',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(()=>AcademyPWA.check());
  await expect(page.locator('#pwaUpdate')).toBeHidden();
  const result=await page.evaluate(async()=>{
    const el=document.getElementById('pwaUpdateText'),title=document.getElementById('pwaUpdateTitle');
    const initial=el.firstChild,initialTitle=title.firstChild;
    let delivered=0;const observer=new MutationObserver(records=>{delivered+=records.length});
    observer.observe(document.getElementById('pwaUpdate'),{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
    for(let i=0;i<20;i++)AcademyPWA.refresh();
    await AcademyPWA.check();
    const count=delivered+observer.takeRecords().length;
    observer.disconnect();
    return {sameText:initial===el.firstChild,sameTitle:initialTitle===title.firstChild,count};
  });
  expect(result).toEqual({sameText:true,sameTitle:true,count:0});
});

test('v1.1 stage 17 PWA script retains a single request without speculative preload',async({page})=>{
  const requests=[];page.on('request',r=>{if(new URL(r.url()).pathname==='/pwa.js')requests.push(r.url())});
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(()=>AcademyPWA.check());
  await expect(page.locator('#pwaUpdate')).toBeHidden();
  expect(await page.locator('link[rel="preload"][as="script"][href="pwa.js"]').count()).toBe(0);
  expect(requests).toHaveLength(1);
  expect(await page.evaluate(()=>typeof AcademyPWA.check)).toBe('function');
});

test('stage 18 cold metadata stays usable while requested full search is pending',async({page})=>{
 await page.addInitScript(()=>{const original=window.fetch.bind(window);let release;const gate=new Promise(r=>release=r);window.__releaseFull=release;window.__fullCalls=0;window.fetch=async(input,init)=>{if(typeof input==='string'&&input.endsWith('/lessons.json')){window.__fullCalls++;await gate}return original(input,init)}});
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();await page.locator('nav button[data-tab="road"]').click();await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);await expect(page.locator('#lessonSearch')).toBeEnabled();expect(await page.evaluate(()=>window.__fullCalls)).toBe(0);
 await page.locator('#lessonSearch').fill('Stage');await expect(page.locator('#lessonSearchCount')).toContainText('불러오는 중');await expect.poll(()=>page.evaluate(()=>window.__fullCalls)).toBe(1);await page.locator('#lessonList .lesson-action').first().click();await expect(page.locator('.reader-section').first()).toBeVisible();expect(await page.evaluate(()=>library===null)).toBe(true);await page.evaluate(()=>window.__releaseFull());await expect.poll(()=>page.evaluate(()=>!!library)).toBe(true);await expect(page.locator('.reader-section').first()).toBeVisible();
});
test('stage 18 full search failure keeps metadata and retries safely',async({page})=>{
 await page.addInitScript(()=>{const original=window.fetch.bind(window);window.__failFull=true;window.fetch=(input,init)=>typeof input==='string'&&input.endsWith('/lessons.json')&&window.__failFull?Promise.reject(Error('synthetic offline')):original(input,init)});
 await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();await page.locator('nav button[data-tab="road"]').click();await page.locator('#lessonSearch').fill('Stage');await expect(page.getByRole('button',{name:'본문 검색 다시 시도'})).toBeVisible();await expect(page.locator('#lessonList .lesson-action')).toHaveCount(30);
 await page.evaluate(()=>{window.__failFull=false});await page.getByRole('button',{name:'본문 검색 다시 시도'}).click();await expect.poll(()=>page.evaluate(()=>!!library)).toBe(true);const expected=await page.evaluate(()=>library.filter(l=>lessonMatches(l,'Stage')).length);await expect(page.locator('#lessonList .learning-row')).toHaveCount(expected);
});

test('focused lesson reader preserves all 30 lessons, disclosures and selection tools',async({page})=>{
  await page.goto('/');await expect(page.locator('.focus-hero')).toBeVisible();
  const result=await page.evaluate(async()=>{
    await loadLibrary();const expected=['diagram','terms','explanation','english','robotics','compare','summary','mistakes','phrases','notes','practice','examples'];let checked=0;
    for(let i=0;i<library.length;i++){
      libraryLesson(i);
      const groups=[...app.querySelectorAll('details.reader-disclosure')];
      if(groups.length!==7||groups.some(d=>d.open))return {checked,error:'initial disclosure '+library[i].id};
      if(expected.some(k=>!readerElement(k)))return {checked,error:'missing section '+library[i].id};
      if(document.getElementById('selectionToolbar').closest('details.reader-disclosure')||document.getElementById('wordPanel').closest('details.reader-disclosure'))return {checked,error:'hidden selection tools'};
      jumpReader('english');
      if(!readerElement('english').closest('details.reader-disclosure').open||state.readerPosition[library[i].id]?.section!=='english')return {checked,error:'resume'};
      setReaderExpanded(true);if(groups.some(d=>!d.open))return {checked,error:'expand'};
      setReaderExpanded(false);if(groups.some(d=>d.open))return {checked,error:'collapse'};
      checked++;
    }
    return {checked,error:null};
  });
  expect(result).toEqual({checked:30,error:null});
});
