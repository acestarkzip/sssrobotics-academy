import { test, expect } from '@playwright/test';

const widths = [320, 390, 768, 1363];
const modes = ['ko', 'both', 'en'];
const themes = ['dark', 'light'];

async function openAcademy(page) {
  await page.goto('/');
  await expect(page.locator('.focus-hero')).toBeVisible();
  await page.evaluate(async () => { await loadLibrary(); });
}

// Each test uses an isolated browser profile; never touches real learner data.
for (const width of widths) for (const theme of themes) for (const mode of modes) {
  test(`education reader: 30 lessons / ${width}px / ${theme} / ${mode}`, async ({page}) => {
    test.setTimeout(90000);
    await page.setViewportSize({width, height: 844});
    await openAcademy(page);
    const rows = await page.evaluate(({theme, mode}) => {
      state.theme = theme;
      state.questionLanguage = mode;
      state.readingSize = 'normal';
      const result = [];
      for (let i=0; i<library.length; i++) {
        libraryLesson(i);
        const root = document.querySelector('#app');
        const p = root.querySelector('.guided-step p');
        const pairs = [...root.querySelectorAll('.guided-lesson .reader-language-pair')];
        const buttons = [...root.querySelectorAll('.reader-language-controls button,.reader-focus-actions button')];
        result.push({
          id: library[i].id,
          horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
          font: parseFloat(getComputedStyle(p).fontSize),
          line: parseFloat(getComputedStyle(p).lineHeight),
          stages: root.querySelectorAll('.beginner-stage').length,
          diagrams: root.querySelectorAll('.concept-figure').length,
          validLanguage: mode==='both'
            ? pairs.length===6 && pairs.every(x=>x.children.length===2 && x.children[0].lang==='en' && x.children[1].lang==='ko')
            : root.querySelectorAll('.guided-lesson p[lang="'+(mode==='ko'?'en':'ko')+'"]').length===0,
          sourcePreserved: root.querySelector('#highlightText').textContent===library[i].explanationKo,
          controls: buttons.length===5 && buttons.every(b=>b.getBoundingClientRect().height>=43),
          height: document.documentElement.scrollHeight
        });
      }
      return result;
    },{theme, mode});
    expect(rows).toHaveLength(30);
    for (const row of rows) {
      expect(row, row.id).toMatchObject({horizontalOverflow:false,stages:5,diagrams:1,validLanguage:true,sourcePreserved:true,controls:true});
      expect(row.font, row.id).toBeGreaterThanOrEqual(16);
      expect(row.line / row.font, row.id).toBeGreaterThanOrEqual(1.6);
    }
    console.log(`reader matrix: ${width}px ${theme}/${mode}: 30/30, mean page height ${Math.round(rows.reduce((n,r)=>n+r.height,0)/30)}px`);
  });
}

test('education reader: largest text and expanded material on all 30 lessons', async ({page}) => {
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:844});
  await openAcademy(page);
  const results=await page.evaluate(()=>{
    state.questionLanguage='both';state.readingSize='xlarge';
    const rows=[];
    for(let i=0;i<library.length;i++){
      libraryLesson(i);setReaderExpanded(true);
      const root=document.querySelector('#app');
      const p=root.querySelector('.guided-step p');
      rows.push({id:library[i].id,font:getComputedStyle(p).fontSize,
        primer:getComputedStyle(root.querySelector('.beginner-primer p')).fontSize,
        allOpen:[...root.querySelectorAll('.reader-disclosure')].every(d=>d.open),
        source:root.querySelector('#highlightText').textContent===library[i].explanationKo,
        overflow:document.documentElement.scrollWidth>innerWidth+1});
    }
    return rows;
  });
  expect(results).toHaveLength(30);
  for(const row of results)expect(row,row.id).toMatchObject({font:'20px',primer:'20px',allOpen:true,source:true,overflow:false});
});

test('education reader: measure first lesson before/after the scoped CSS', async ({page})=>{
  await openAcademy(page);
  for(const width of [390,1363]){
    await page.setViewportSize({width,height:936});
    const size=await page.evaluate(()=>{
      state.questionLanguage='both';state.theme='light';state.readingSize='normal';
      libraryLesson(0);
      const style=[...document.querySelectorAll('style')].find(s=>s.textContent.includes('/* Education readability:'));
      const original=style.textContent;
      const measure=()=>({height:document.documentElement.scrollHeight,first:Math.round(document.querySelector('.beginner-stage').getBoundingClientRect().top+scrollY)});
      const after=measure();
      try{style.textContent=original.slice(0,original.indexOf('/* Education readability:'));return {before:measure(),after};}
      finally{style.textContent=original;}
    });
    console.log(`readability comparison ${width}px:`,JSON.stringify(size));
    expect(size.after.first).toBeLessThan(size.before.first);
    expect(size.after.height).toBeLessThan(size.before.height);
  }
});

test('education review: all 850 question review templates preserve all four options in three languages', async ({page})=>{
  test.setTimeout(90000);
  await openAcademy(page);
  const result=await page.evaluate(async()=>{
    await loadBank();const pool=reviewPool();const host=document.createElement('div');
    let count=0;
    for(const q of pool)for(const mode of ['ko','both','en']){
      const wrong=q.options.find(o=>!o.correct).id;
      const m={answers:{0:wrong},orders:[q.options]};
      for(const html of [focusedAnswerReview(q,m,0,mode),beginnerResultExplanation(q,mode,wrong,q.options)]){
        host.innerHTML=html;
        const options=[...host.querySelectorAll('[data-review-option]')];
        if(options.length!==4||options.some((el,j)=>el.dataset.reviewOption!==q.options[j].id)||!host.querySelector('.beginner-selected-reason')||!host.querySelector('.answer-explanation-line'))return {count,error:q.id+'/'+mode};
        count++;
      }
    }
    return {count,error:null,questions:pool.length};
  });
  expect(result).toEqual({count:5100,error:null,questions:850});
});

test('education quiz and feedback: responsive long questions, review, and no timed answer leakage', async ({page})=>{
  test.setTimeout(120000);
  await openAcademy(page);
  await page.evaluate(async()=>{
    await loadBank();
    startBank(false,'D1');
  });
  await expect(page.locator('.quiz-session')).toBeVisible();
  const failures=[];
  for(const width of widths){
    await page.setViewportSize({width,height:844});
    const report=await page.evaluate(()=>{
      const issues=[];
      const longest=(arr)=>arr.slice().sort((a,b)=>(b.stem.length+b.stemKo.length+b.options.reduce((n,o)=>n+o.text.length+o.textKo.length,0))-(a.stem.length+a.stemKo.length+a.options.reduce((n,o)=>n+o.text.length+o.textKo.length,0)))[0];
      const practice=longest(bank.filter(q=>q.domainId==='D1'));
      const mock=longest(examBank.filter(q=>q.domainId==='D2'));
      for(const theme of ['dark','light'])for(const mode of ['ko','both','en'])for(const phase of ['practice','feedback','timed']){
        state.theme=theme;state.questionLanguage=mode;state.readingSize='xlarge';
        const q=phase==='timed'?mock:practice;
        bankRun.qs=[q];bankRun.orders=[q.options];bankRun.pos=0;bankRun.timed=phase==='timed';
        bankRun.answers=phase==='feedback'?{0:q.options.find(o=>!o.correct).id}:{};
        bankRun.end=Date.now()+3600000;
        bankScreen(true);
        const app=document.querySelector('#app'), stem=app.querySelector('.quiz-stem'), options=[...app.querySelectorAll('.answer-copy')], review=app.querySelector('.focused-answer-review');
        if(review)for(const d of review.querySelectorAll('details'))d.open=true;
        const ok=options.length===4&&options.every(x=>parseFloat(getComputedStyle(x).fontSize)>=20)&&parseFloat(getComputedStyle(stem).fontSize)>=20 &&
          document.documentElement.scrollWidth<=innerWidth+1 && Boolean(review)===(phase==='feedback') &&
          (!review||review.querySelectorAll('[data-review-option]').length===4) &&
          [...app.querySelectorAll('.answer-pick')].every(b=>b.getBoundingClientRect().width>=43&&b.getBoundingClientRect().height>=43);
        if(!ok)issues.push({theme,mode,phase,id:q.id,overflow:document.documentElement.scrollWidth-innerWidth});
      }
      return issues;
    });
    failures.push(...report.map(x=>({width,...x})));
  }
  expect(failures).toEqual([]);
});
