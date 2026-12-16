import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';

const candidate=path.resolve(fileURLToPath(new URL('../../',import.meta.url)));
const baseline=path.resolve(process.argv[2]||'');
assert(fs.existsSync(path.join(baseline,'index.html'))&&baseline!==candidate,'baseline checkout required');
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.md':'text/markdown; charset=utf-8'};
async function serve(root){
  const cache=new Map();
  const server=http.createServer((req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost'),p=decodeURIComponent(url.pathname);
      let f=path.resolve(root,'.'+p);
      if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403).end();return}
      if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
      if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404).end();return}
      const type=mime[path.extname(f)]||'application/octet-stream';
      const gzip=/gzip/.test(req.headers['accept-encoding']||'')&&/^(text\/|application\/(?:javascript|json)|image\/svg)/.test(type);
      const key=f+'|'+gzip;
      if(!cache.has(key)){const data=fs.readFileSync(f);cache.set(key,gzip?gzipSync(data):data)}
      const body=cache.get(key);
      res.writeHead(200,{'Content-Type':type,'Content-Length':body.length,'Cache-Control':'no-cache',...(gzip?{'Content-Encoding':'gzip'}:{})});
      res.end(body);
    } catch {res.writeHead(500).end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  return {url:'http://127.0.0.1:'+server.address().port,close:()=>new Promise(r=>server.close(r))};
}
const sources={baseline:await serve(baseline),candidate:await serve(candidate)};
const browser=await chromium.launch({headless:true});
const scenarios=[{name:'mobile',width:390,height:844,throttle:true,runs:3},{name:'desktop',width:1280,height:900,throttle:false,runs:3},{name:'portrait',width:1080,height:1920,throttle:false,runs:1}];
const measurements=[];
const isPack=url=>/\/content\/associate-v2\/(?:questions(?:\.[^/]+)?|mock-sets\.expansion|mock-rounds\/20261214-v1\/M(?:[1-9]|10))\.json$/.test(new URL(url).pathname);
const round=x=>Math.round(x*100)/100;
// Stage 40: the old baseline predates the richer beginner review layout.
// Compare actual rendered canonical fields across versions, and retain exact
// markup hashes as diagnostics plus a strict repeatability gate within each build.
async function auditReviewContent(page,kind,view){
  return page.evaluate(({kind,view})=>{
    const qs=reviewPool().slice(0,view==='result'?55:100);
    const roots=[...document.querySelectorAll(view==='result'?'.result-detail':'.wrong-page .wrong-group section.card > details')];
    const fail=(id,field)=>{throw Error('review content parity '+view+' '+id+' '+field)};
    if(roots.length!==qs.length)fail('count',roots.length+'/'+qs.length);
    const norm=v=>String(v??'').trim();
    const has=(root,v,id,field)=>{if(!norm(v)||!root.textContent.includes(norm(v)))fail(id,field)};
    const line=(root,lang,v,id,field)=>{
      const n=[...root.querySelectorAll('.answer-explanation-line[lang="'+lang+'"]')].find(e=>norm(e.textContent)===norm(v));
      if(!n||!norm(v))fail(id,field);
      return norm(n.textContent);
    };
    return qs.map((q,i)=>{
      const d=roots[i],card=view==='result'?d:d.parentElement;
      if(view==='wrong'&&norm(card.querySelector('small.muted')?.textContent)!==q.id)fail(q.id,'wrong ID/order');
      has(card,q.stem,q.id,'English stem');has(card,q.stemKo,q.id,'Korean stem');
      const right=q.options.find(o=>o.id===q.answer);
      if(!right)fail(q.id,'answer ID');
      const main=kind==='candidate'?d.querySelector('.beginner-result-explanation'):d;
      if(!main)fail(q.id,'review body');
      const answer=kind==='candidate'?main.querySelector('.beginner-result-answer'):d;
      if(!answer)fail(q.id,'answer body');
      has(answer,right.text,q.id,'correct English');has(answer,right.textKo,q.id,'correct Korean');
      const reasoning=kind==='candidate'?main.querySelector(':scope > .beginner-review-explanation'):main;
      if(!reasoning)fail(q.id,'reasoning body');
      const en=line(reasoning,'en',q.explanationEn,q.id,'English reasoning');
      const ko=line(reasoning,'ko',stableQuestionExplanation(q),q.id,'Korean reasoning');
      if(kind==='candidate'&&main.querySelectorAll('[data-review-option]').length!==q.options.length)fail(q.id,'option count');
      const options=q.options.map(o=>{
        const block=kind==='candidate'?main.querySelector('[data-review-option="'+o.id+'"]'):main;
        if(!block)fail(q.id,'option '+o.id);
        has(block,o.text,q.id,'English option '+o.id);has(block,o.textKo,q.id,'Korean option '+o.id);
        return [o.id,o.correct,o.text,o.textKo,line(block,'en',o.explanationEn,q.id,'English option rationale '+o.id),line(block,'ko',o.explanationKo,q.id,'Korean option rationale '+o.id)];
      });
      if(!card.querySelector('.related-lesson')&&q.lessonIds?.length)fail(q.id,'related lesson');
      return [q.id,q.stem,q.stemKo,q.answer,en,ko,options];
    });
  },{kind,view});
}
async function measure(kind,scenario){
  const base=sources[kind].url;
  const ctx=await browser.newContext({viewport:{width:scenario.width,height:scenario.height},serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const page=await ctx.newPage();
  page.setDefaultTimeout(30000);
  const cdp=await ctx.newCDPSession(page);
  if(scenario.throttle){
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:200000,uploadThroughput:96000});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  }
  const packs=[],lessons=[];
  page.on('request',r=>{if(isPack(r.url()))packs.push(r.url());if(new URL(r.url()).pathname.endsWith('/associate-v2/lessons.json'))lessons.push(r.url())});
  await page.addInitScript(()=>{
    window.__academyPerf={lcp:0,layoutShiftSum:0,cls:0};let first=0,last=0,session=0;
    try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__academyPerf.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}
    try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.__academyPerf.layoutShiftSum+=e.value;if(session&&e.startTime-last<1000&&e.startTime-first<5000)session+=e.value;else{first=e.startTime;session=e.value}last=e.startTime;window.__academyPerf.cls=Math.max(window.__academyPerf.cls,session)}}).observe({type:'layout-shift',buffered:true})}catch{}
  });
  try {
    const t=performance.now();
    await page.goto(base+'/',{waitUntil:'domcontentloaded'});
    await page.locator('.focus-hero').waitFor({state:'visible'});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const homeMs=performance.now()-t;
    const startup=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return n?{ttfbMs:n.responseStart,htmlDownloadMs:n.responseEnd-n.responseStart,domAfterResponseMs:n.domContentLoadedEventEnd-n.responseEnd,htmlEncodedBytes:n.encodedBodySize,htmlDecodedBytes:n.decodedBodySize,scripts:performance.getEntriesByType('resource').filter(e=>e.initiatorType==='script').map(e=>({path:new URL(e.name).pathname,startMs:e.startTime,endMs:e.responseEnd,encodedBytes:e.encodedBodySize}))}:null});
    console.log('ACADEMY_STARTUP_DIAGNOSTIC '+JSON.stringify({kind,scenario:scenario.name,startup}));
    const homeLessonRequests=lessons.length;await page.waitForTimeout(500);const initial=await page.evaluate(()=>({...window.__academyPerf}));
    const lessonStart=performance.now();await page.locator('nav button[data-tab="road"]').click();
    await page.locator('#lessonList button.lesson-action').first().waitFor({state:'visible'});
    const lessonListMs=performance.now()-lessonStart;
    const actionStart=performance.now();await page.locator('#lessonList button.lesson-action').first().click();
    const actionClickMs=performance.now()-actionStart;
    await page.locator('.reader-section').first().waitFor({state:'visible'});
    const lessonMs=performance.now()-lessonStart;
    // Keep transfer/TTFB and reader DOM timing distinct; these are diagnostics, not relaxed gates.
    const lessonResource=await page.evaluate(()=>{const e=performance.getEntriesByType('resource').filter(x=>{const p=new URL(x.name).pathname;return p.endsWith('/associate-v2/lessons.json')||/\/associate-v2\/lesson-splits\/v1\/L-D[1-4]-\d{2}\.json$/.test(p)}).at(-1);return e?{path:new URL(e.name).pathname,durationMs:Math.round(e.duration*100)/100,ttfbMs:Math.round((e.responseStart-e.requestStart)*100)/100,downloadMs:Math.round((e.responseEnd-e.responseStart)*100)/100,transferBytes:e.transferSize,encodedBytes:e.encodedBodySize,decodedBytes:e.decodedBodySize}:null});
    console.log('ACADEMY_LESSON_DIAGNOSTIC '+JSON.stringify({kind,scenario:scenario.name,lessonResource,listVisibleMs:round(lessonListMs),actionClickMs:round(actionClickMs),readerAfterClickMs:round(lessonMs-lessonListMs-actionClickMs),readerAfterListMs:round(lessonMs-lessonListMs)}));
    const scroll=await page.evaluate(async()=>{
      const times=[];let prev=null;const extent=Math.max(0,document.documentElement.scrollHeight-innerHeight);
      for(let i=0;i<90;i++)await new Promise(resolve=>requestAnimationFrame(now=>{
        if(prev!==null)times.push(now-prev);prev=now;
        scrollTo({top:extent*i/89,behavior:'instant'});resolve();
      }));
      return {fps:1000*times.length/times.reduce((a,b)=>a+b,0),over33ms:times.filter(x=>x>33.4).length,samples:times.length};
    });
    const before=packs.length,menuStart=performance.now();
    await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#fullMockMenu .mock-form').last().waitFor({state:'visible'});
    const menuMs=performance.now()-menuStart,menuRequests=packs.length-before;
    const examStart=performance.now();
    await page.locator('#fullMockMenu .mock-form').last().click();
    await page.locator('.quiz-position').waitFor({state:'visible'});
    assert.equal(await page.locator('.quiz-position').textContent(),'문항 1 / 55');
    const examMs=performance.now()-examStart,examPackRequests=packs.length-before;
    // Benchmark the independent full-pool result and wrong-note flows, outside exam timing.
    await page.evaluate(async()=>{await loadBank();state.questionLanguage='both'});
    const result=await page.evaluate(()=>{
      const qs=reviewPool().slice(0,55),answers=Object.fromEntries(qs.map((q,i)=>[i,q.answer]));
      const start=performance.now();
      renderBankResult({qs,answers,timed:true,started:Date.now()});
      const initialMs=performance.now()-start;
      const initialNodes=document.querySelectorAll('.result-detail *').length;
      filterResults(true);
      const nodes=document.querySelectorAll('.result-detail *').length;
      const bodies=[...document.querySelectorAll('.result-detail')].map(d=>d.innerHTML).join('');
      return {initialMs,initialNodes,nodes,bodies};
    });
    const resultContent=await auditReviewContent(page,kind,'result');
    const wrong=await page.evaluate(async()=>{
      state.bankWrong=reviewPool().slice(0,100).map(q=>q.id);
      wrongSource='all';wrongDomain='all';
      const start=performance.now();renderBankWrong();
      const initialMs=performance.now()-start;
      const cards=[...document.querySelectorAll('.wrong-page .wrong-group section.card > details')];
      const initialNodes=cards.reduce((n,d)=>n+d.querySelectorAll('*').length,0);
      for(const d of cards)d.open=true;
      // Toggle events are asynchronous; snapshot only after each lazy explanation has materialized.
      const deadline=performance.now()+5000;
      while(cards.some(d=>d.children.length<2)){if(performance.now()>deadline)throw Error('wrong-note explanation did not materialize');await new Promise(r=>setTimeout(r,16))}
      const nodes=cards.reduce((n,d)=>n+d.querySelectorAll('*').length,0);
      return {initialMs,initialNodes,nodes,count:cards.length,bodies:cards.map(d=>d.innerHTML).join('')};
    });
    assert.equal(wrong.count,100,'wrong notes sample size');
    const wrongContent=await auditReviewContent(page,kind,'wrong');
    const wrongHash=createHash('sha256').update(wrong.bodies).digest('hex');
    const hash=createHash('sha256').update(result.bodies).digest('hex');
    const row={kind,scenario:scenario.name,homeMs:round(homeMs),lcpMs:round(initial.lcp),layoutShiftSum:round(initial.layoutShiftSum),cls:round(initial.cls),homeLessonRequests,lessonListMs:round(lessonListMs),lessonResource,readerAfterListMs:round(lessonMs-lessonListMs),lessonMs:round(lessonMs),homePlusLessonMs:round(homeMs+lessonMs),menuMs:round(menuMs),examMs:round(examMs),menuPlusExamMs:round(menuMs+examMs),menuRequests,totalPackRequests:examPackRequests,scrollFps:round(scroll.fps),scrollOver33ms:scroll.over33ms,resultMs:round(result.initialMs),resultInitialNodes:result.initialNodes,resultAllNodes:result.nodes,bodyHash:hash,resultContentHash:createHash('sha256').update(JSON.stringify(resultContent)).digest('hex'),wrongContentHash:createHash('sha256').update(JSON.stringify(wrongContent)).digest('hex'),wrongMs:round(wrong.initialMs),wrongInitialNodes:wrong.initialNodes,wrongAllNodes:wrong.nodes,wrongHash};
    console.log('ACADEMY_PERF '+JSON.stringify(row));return row;
  } finally {await ctx.close()}
}
async function measurePractice(kind,scenario){
  const base=sources[kind].url;
  const ctx=await browser.newContext({viewport:{width:scenario.width,height:scenario.height},serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const page=await ctx.newPage();page.setDefaultTimeout(30000);
  const cdp=await ctx.newCDPSession(page);
  if(scenario.throttle){await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:200000,uploadThroughput:96000});await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})}
  const packs=[];page.on('request',r=>{if(isPack(r.url()))packs.push(r.url())});
  try{
    await page.goto(base+'/',{waitUntil:'domcontentloaded'});await page.locator('.focus-hero').waitFor({state:'visible'});
    const start=performance.now();await page.locator('nav button[data-tab="bankMenu"]').click();
    await page.locator('#practiceMenu button',{hasText:'OpenUSD 기초'}).click();
    await page.locator('.quiz-position').waitFor({state:'visible'});
    assert.equal(await page.locator('.quiz-position').textContent(),'문항 1 / 10');
    const row={kind,scenario:scenario.name,practiceMs:round(performance.now()-start),practiceRequests:packs.length};
    console.log('ACADEMY_PRACTICE '+JSON.stringify(row));return row;
  }finally{await ctx.close()}
}
// Repeated reader/result/review navigation in fresh contexts, with explicit GC.
// These are retained JS heap and DOM counter samples, not real-device RAM.
async function measureLifecycle(kind,scenario){
  const base=sources[kind].url;
  const ctx=await browser.newContext({viewport:{width:scenario.width,height:scenario.height},serviceWorkers:'block',reducedMotion:'reduce'});
  await ctx.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  const page=await ctx.newPage();page.setDefaultTimeout(30000);
  const cdp=await ctx.newCDPSession(page);
  try{
    await page.goto(base+'/',{waitUntil:'domcontentloaded'});await page.locator('.focus-hero').waitFor({state:'visible'});
    await page.evaluate(async()=>{await loadLibrary();await loadBank()});
    const cycle=()=>page.evaluate(async()=>{
      libraryLesson(0);
      const body=app.querySelector('[data-highlight-field="summaryEn"]'),node=[...(body?.childNodes||[])].find(n=>n.nodeType===3&&n.textContent.length>=5);
      if(node){const range=document.createRange();range.setStart(node,0);range.setEnd(node,5);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);document.onselectionchange?.();sel.removeAllRanges()}
      const qs=reviewPool().slice(0,55),answers=Object.fromEntries(qs.map((q,i)=>[i,q.answer]));
      renderBankResult({qs,answers,timed:true,started:Date.now()});filterResults(true);filterResults(false);
      state.bankWrong=reviewPool().slice(0,100).map(q=>q.id);renderBankWrong();
      libraryList();
    });
    const sample=async()=>{await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await cdp.send('HeapProfiler.collectGarbage');const heap=await cdp.send('Runtime.getHeapUsage'),dom=await cdp.send('Memory.getDOMCounters');return {usedBytes:heap.usedSize,nodes:dom.nodes,documents:dom.documents,listeners:dom.jsEventListeners}};
    for(let i=0;i<5;i++)await cycle();
    const before=await sample(),samples=[{cycle:0,...before}];
    for(let batch=1;batch<=5;batch++){for(let i=0;i<5;i++)await cycle();samples.push({cycle:batch*5,...await sample()})}
    const after=samples.at(-1),growthBytes=after.usedBytes-before.usedBytes;
    assert.equal(await page.locator('.result-detail').count(),0,'result UI released after navigation');
    assert.equal(await page.locator('#selectionToolbar').count(),0,'reader toolbar absent after navigation');
    const row={kind,scenario:scenario.name,cycles:25,growthBytes,samples};
    console.log('ACADEMY_LIFECYCLE '+JSON.stringify(row));return row;
  }finally{await ctx.close()}
}
function median(a){const v=[...a].sort((x,y)=>x-y),m=Math.floor(v.length/2);return v.length%2?v[m]:(v[m-1]+v[m])/2}
try {
  for(const s of scenarios)for(let i=0;i<s.runs;i++)for(const k of (i%2?['candidate','baseline']:['baseline','candidate']))measurements.push(await measure(k,s));
  const summary={};
  for(const s of scenarios){
    const b=measurements.filter(r=>r.scenario===s.name&&r.kind==='baseline'),c=measurements.filter(r=>r.scenario===s.name&&r.kind==='candidate');
    const keys=['homeMs','lcpMs','layoutShiftSum','cls','homeLessonRequests','lessonListMs','lessonMs','homePlusLessonMs','menuMs','examMs','menuPlusExamMs','menuRequests','totalPackRequests','scrollFps','scrollOver33ms','resultMs','resultInitialNodes','resultAllNodes','wrongMs','wrongInitialNodes','wrongAllNodes'];
    summary[s.name]=Object.fromEntries(keys.map(k=>[k,{baseline:round(median(b.map(r=>r[k]))),candidate:round(median(c.map(r=>r[k])))}]));
  }
  fs.mkdirSync(path.join(candidate,'performance-report'),{recursive:true});
  fs.writeFileSync(path.join(candidate,'performance-report','comparison.json'),JSON.stringify({summary,measurements},null,2));
  console.log('ACADEMY_PERF_SUMMARY '+JSON.stringify(summary));
  for(const [name,stats] of Object.entries(summary)){
    assert.equal(stats.menuRequests.candidate,0,name+' menu must not fetch question packs');
    assert.equal(stats.totalPackRequests.candidate,1,name+' dedicated round uses one validated shard');
    if(name==='mobile')assert(stats.menuPlusExamMs.candidate<stats.menuPlusExamMs.baseline,name+' mobile dedicated exam improvement');
    assert(stats.resultInitialNodes.candidate<stats.resultInitialNodes.baseline,name+' deferred result DOM');
    const rows=measurements.filter(r=>r.scenario===name);
    assert.equal(new Set(rows.map(r=>r.resultContentHash)).size,1,name+' exact canonical result content parity');
    assert(stats.wrongInitialNodes.candidate<stats.wrongInitialNodes.baseline,name+' deferred wrong explanation DOM');
    assert.equal(new Set(rows.map(r=>r.wrongContentHash)).size,1,name+' exact canonical wrong-note content parity');
    for(const kind of ['baseline','candidate']){
      const group=rows.filter(r=>r.kind===kind);
      for(const field of ['bodyHash','wrongHash','resultAllNodes','wrongAllNodes'])assert.equal(new Set(group.map(r=>r[field])).size,1,name+' '+kind+' '+field+' repeatability');
    }
    console.log('ACADEMY_LEGACY_DOM_PARITY '+JSON.stringify({scenario:name,resultNodes:stats.resultAllNodes,wrongNodes:stats.wrongAllNodes,resultMarkupEqual:new Set(rows.map(r=>r.bodyHash)).size===1,wrongMarkupEqual:new Set(rows.map(r=>r.wrongHash)).size===1}));
    assert(stats.homeMs.candidate<=stats.homeMs.baseline*1.35+350,name+' home regression');
    assert.equal(stats.homeLessonRequests.candidate,0,name+' home must not load full lesson pack');
    assert(stats.homePlusLessonMs.candidate<=stats.homePlusLessonMs.baseline*1.35+600,name+' combined home/lesson regression');
    assert(stats.menuPlusExamMs.candidate<=stats.menuPlusExamMs.baseline*1.3+500,name+' combined menu and exam regression');
    if(name==='mobile')assert(stats.menuMs.candidate<stats.menuMs.baseline,name+' cold menu improvement');
  }
  const practice=[];
  for(const scenario of scenarios)for(let i=0;i<scenario.runs;i++)for(const kind of (i%2?['candidate','baseline']:['baseline','candidate']))practice.push(await measurePractice(kind,scenario));
  const practiceSummary={};
  for(const scenario of scenarios){const b=practice.filter(x=>x.kind==='baseline'&&x.scenario===scenario.name),c=practice.filter(x=>x.kind==='candidate'&&x.scenario===scenario.name);practiceSummary[scenario.name]={baselineMs:round(median(b.map(x=>x.practiceMs))),candidateMs:round(median(c.map(x=>x.practiceMs))),baselineRequests:median(b.map(x=>x.practiceRequests)),candidateRequests:median(c.map(x=>x.practiceRequests))};assert(c.every(x=>x.practiceRequests===2),'practice pack count');if(scenario.throttle)assert(practiceSummary[scenario.name].candidateMs<practiceSummary[scenario.name].baselineMs,'mobile practice improvement')}
  console.log('ACADEMY_PRACTICE_SUMMARY '+JSON.stringify(practiceSummary));
  fs.writeFileSync(path.join(candidate,'performance-report','practice.json'),JSON.stringify({summary:practiceSummary,measurements:practice},null,2));
  const lifecycle=[];
  for(const scenario of scenarios.filter(s=>s.name!=='portrait'))for(const kind of ['baseline','candidate'])lifecycle.push(await measureLifecycle(kind,scenario));
  fs.writeFileSync(path.join(candidate,'performance-report','lifecycle.json'),JSON.stringify(lifecycle,null,2));
  for(const row of lifecycle.filter(r=>r.kind==='candidate'))assert(row.growthBytes<8*1024*1024,row.scenario+' repeated navigation retained heap exceeds existing 8 MiB smoke budget');
  console.log('PASS: repeated reader, result and review lifecycle; 25 measured cycles after 5 warmups');
  console.log('PASS: controlled foreground performance comparison; not field metrics or Lighthouse');
} finally {await browser.close();await Promise.all(Object.values(sources).map(s=>s.close()))}
