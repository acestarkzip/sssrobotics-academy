import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const html=read('index.html');
function part(a,b){const i=html.indexOf(a),j=html.indexOf(b,i+1);assert(i>=0&&j>i,a);return html.slice(i,j)}
const root='content/associate-v2/';
const course={lessons:root+'lessons.json',questions:root+'questions.json',mock:root+'questions.mock.json',practiceExtra:root+'questions.extra.json',mockExpansion:root+'questions.mock.expansion.json',mockSetsExpansion:root+'mock-sets.expansion.json'};
const files=new Map([...Object.values(course),'content/questions.json'].map(p=>[p,JSON.parse(read(p))]));
const build=fetch=>new Function('fetch','academyCourse','let bank=null,examBank=null,legacyBank=null,library=null;'+part('const dedicatedMockForms=','async function readQuestionPack(')+part('async function readQuestionPack(','let bankView=0')+part('async function loadLibrary()','let libraryView=0')+'return {loadPracticePacks,loadBank,loadLibrary,loadLegacyBank,reviewPool,forms:expandedMockForms}')(fetch,()=>course);
let requests=[],fail=false;
const make=()=>build(async p=>{requests.push(p);return {ok:!fail,json:async()=>files.get(p)}});
const api=make(),banks=await Promise.all([api.loadBank(),api.loadBank(),api.loadBank()]);
assert.equal(requests.length,5);assert.equal(banks[0],banks[1]);assert.equal(banks[1],banks[2]);assert.equal(banks[0].length,300);assert.equal(api.reviewPool().length,850);assert.equal(Object.keys(api.forms).length,8);
const expected=[...files.get(course.questions).questions,...files.get(course.practiceExtra).questions,...files.get(course.mock).questions,...files.get(course.mockExpansion).questions.filter(q=>!files.get(course.mock).questions.some(x=>x.id===q.id))];
assert.deepEqual(api.reviewPool(),expected);
requests=[];const lessons=await Promise.all([api.loadLibrary(),api.loadLibrary(),api.loadLibrary()]);assert.equal(requests.length,1);assert.equal(lessons[0],lessons[1]);assert.equal(lessons[0].length,30);
requests=[];await Promise.all([api.loadLegacyBank(),api.loadLegacyBank()]);assert.equal(requests.length,1);
const retry=make();fail=true;assert((await Promise.allSettled([retry.loadBank(),retry.loadBank()])).every(x=>x.status==='rejected'));fail=false;assert.equal((await retry.loadBank()).length,300);
const events={},frames=[];let reads=0,buttonReads=0,footerReads=0,writes=0,bottom='',hidden=true;
const button={get hidden(){return hidden},set hidden(v){hidden=v;writes++},style:{get bottom(){return bottom},set bottom(v){bottom=v;writes++}},getBoundingClientRect:()=>{buttonReads++;return {left:280,right:328,width:48,height:hidden?0:48}},addEventListener(){}};
const nav={getBoundingClientRect:()=>{reads++;return {top:720,height:80}}};
const win={scrollY:0,innerHeight:800,requestAnimationFrame:fn=>frames.push(fn),addEventListener:(k,fn)=>events[k]=fn};
const doc={getElementById:k=>k==='scrollToTop'?button:null,querySelector:s=>s.startsWith('nav')?nav:s==='.footer-note'?{getBoundingClientRect(){footerReads++;return {left:0,right:0,top:0,bottom:0,height:0}}}:null,documentElement:{style:{setProperty(){writes++}}}};
new Function('window','document',part('function initScrollToTop(){',"window.matchMedia?.('(prefers-color-scheme: light)')")+';initScrollToTop()')(win,doc);
reads=0;writes=0;for(let i=0;i<10;i++)events.scroll();assert.equal(frames.length,1);frames.shift()();assert.equal(reads,1);assert.equal(writes,0);assert.equal(buttonReads,0);assert.equal(footerReads,0);win.scrollY=600;events.scroll();frames.shift()();assert.equal(hidden,false);assert.equal(writes,2);assert.equal(bottom,'92px');assert.equal(buttonReads,1);assert.equal(footerReads,1);writes=0;events.scroll();frames.shift()();assert.equal(writes,0);win.scrollY=0;events.scroll();frames.shift()();assert.equal(hidden,true);assert.equal(writes,1);assert.equal(buttonReads,2);assert.equal(footerReads,2);
console.log('PASS: same 850-question pool, single-flight bank/lesson/legacy requests, retry, frame coalescing, unchanged scroll state produces no writes');

const sw=read('sw.js');
const first=sw.indexOf('async function cacheOptional('),last=sw.indexOf("self.addEventListener('install'",first);
assert(first>=0&&last>first);
let active=0,maxActive=0;const attempted=[];
const fakeCache={add:async p=>{active++;maxActive=Math.max(maxActive,active);attempted.push(p);await Promise.resolve();active--;if(p==='bad')throw Error('optional unavailable')}};
await new Function(sw.slice(first,last)+';return cacheOptional')()(fakeCache,['a','b','bad','c','d','e','f']);
assert.equal(maxActive,3);assert.equal(attempted.length,7);assert.equal(new Set(attempted).size,7);
console.log('PASS: bounded optional cache concurrency, all resources attempted even after individual failure');

// Immutable lesson text only: per-object weak cache, never cache user notes or highlights.
const previousMatch=new Function("function lessonMatches(l,query){let terms=String(query||'').trim().toLowerCase().split(/\\s+/).filter(Boolean);let body=[l.title,l.titleKo,l.explanationKo,l.summaryEn,...(l.summaryKo||[]),...(l.keyPointsEn||[]),...(l.keyTerms||[]).flatMap(t=>[t.term,t.ko,t.definitionKo]),...(l.examPhrasesKo||[]).flatMap(t=>[t.en,t.ko])].filter(Boolean).join(' ').toLowerCase();return terms.every(t=>body.includes(t))};return lessonMatches")();
const nextMatch=new Function(part('function lessonMatches(l,query)','function searchLessonList()')+'return lessonMatches')();
let parity=0;for(const l of files.get(course.lessons).lessons){for(const q of ['','stage','레이어','Composition','타임 샘플','missing phrase','USD','Prim',l.titleKo,l.title]){assert.equal(nextMatch(l,q),previousMatch(l,q));parity++}}
assert.equal(parity,300);assert(nextMatch.index instanceof WeakMap);
console.log('PASS: 300 bilingual lesson search comparisons; weak object-keyed index');

requests=[];const partial=make();const [p1,p2]=await Promise.all([partial.loadPracticePacks(),partial.loadPracticePacks()]);assert.equal(p1,p2);assert.equal(requests.length,2);assert.deepEqual(p1.pool,expected.slice(0,300));assert.equal(partial.reviewPool().length,0);await partial.loadBank();assert.equal(requests.length,5);assert.deepEqual(partial.reviewPool(),expected);console.log('PASS: practice-only two requests, full-bank reuse and exact canonical 850-question parity');

const coldMeta=JSON.parse(html.match(/const HOME_LESSON_INDEX=(\[[^\n]+\]);/)[1]);assert.deepEqual(coldMeta,files.get(course.lessons).lessons.slice().sort((a,b)=>a.order-b.order).map(({id,titleKo,domainId,title,estimatedMinutes})=>({id,titleKo,domainId,title,estimatedMinutes})));console.log('PASS: all 30 cold lesson list rows match canonical metadata exactly');


// Stage 19: network-first stays intact, but a slow cache write cannot delay the response.
// The real service worker fetch handler is executed with controlled cache/fetch doubles.
{
  const handlers={};const request={method:'GET',url:'https://academy.test/content/associate-v2/lessons.json',mode:'cors',headers:new Headers(),cache:'default'};
  let finishWrite,writeStarted=false,writeDone=false,fetchFail=false,writeFail=false,lastOptions;
  const cached={kind:'cached'},index={kind:'index'},clone={kind:'clone'},response={ok:true,type:'basic',redirected:false,headers:new Headers(),clone:()=>clone};
  let cachedValue=cached;
  const cache={
    put:(req,body)=>{assert.equal(body,clone);writeStarted=true;return new Promise((resolve,reject)=>{finishWrite=()=>{writeDone=true;writeFail?reject(Error('quota')):resolve()}})},
    match:async req=>req==='./index.html'?index:cachedValue,
    delete:async()=>true
  };
  new Function('self','caches','fetch','URL','Response',sw)(
    {registration:{scope:'https://academy.test/'},addEventListener:(name,fn)=>handlers[name]=fn},
    {open:async()=>cache},
    async (req,opts)=>{lastOptions=opts;if(fetchFail)throw Error('offline');return response},
    URL,{error:()=>({kind:'error'})}
  );
  function dispatch(req){let delivered,lifetime;handlers.fetch({request:req,respondWith:p=>{delivered=p},waitUntil:p=>{lifetime=p}});return {delivered,lifetime}}
  let event=dispatch(request);
  assert(event.delivered&&event.lifetime,'response and lifetime registered during dispatch');
  const received=await Promise.race([event.delivered,new Promise((_,reject)=>setTimeout(()=>reject(Error('cache write blocked response')),100))]);
  assert.equal(received,response);assert(writeStarted);assert.equal(writeDone,false);
  let lifetimeDone=false;event.lifetime.then(()=>lifetimeDone=true);await Promise.resolve();assert.equal(lifetimeDone,false);
  finishWrite();await event.lifetime;assert(writeDone);
  writeFail=true;event=dispatch(request);assert.equal(await event.delivered,response);finishWrite();await event.lifetime;
  fetchFail=true;event=dispatch(request);assert.equal(await event.delivered,cached);await event.lifetime;
  cachedValue=null;event=dispatch({...request,mode:'navigate'});assert.equal(await event.delivered,index);await event.lifetime;
  event=dispatch(request);assert.deepEqual(await event.delivered,{kind:'error'});await event.lifetime;
  for(const req of [{...request,method:'POST'},{...request,url:'https://other.test/a'},{...request,url:'https://academy.test/release.json'}])assert.equal(dispatch(req).delivered,undefined);
  fetchFail=false;event=dispatch({...request,url:'https://academy.test/academy-analytics.js?v=20261213.07'});assert.equal(await event.delivered,response);assert.deepEqual(lastOptions,{cache:'no-cache'});finishWrite();await event.lifetime;
}
// A connection that never answers: serve the saved copy after the wait, keep waiting when none exists.
{
  const handlers={};const request={method:'GET',url:'https://academy.test/content/associate-v2/lessons.json',mode:'cors',headers:new Headers(),cache:'default'};
  const waits=[];let pending=[],cachedValue={kind:'cached'},now=1000,puts=0;
  const response={ok:true,type:'basic',redirected:false,headers:new Headers(),clone:()=>({})};
  new Function('self','caches','fetch','URL','Response','setTimeout','clearTimeout','Date',sw)(
    {registration:{scope:'https://academy.test/'},addEventListener:(name,fn)=>handlers[name]=fn},
    {open:async()=>({put:async()=>{puts++},match:async()=>cachedValue,delete:async()=>true})},
    ()=>new Promise((resolve,reject)=>pending.push({resolve,reject})),URL,{error:()=>({kind:'error'})},
    (fn,ms)=>{waits.push({fn,ms});return waits.length},()=>{},{now:()=>now}
  );
  const dispatch=()=>{let delivered,lifetime;handlers.fetch({request,respondWith:p=>{delivered=p},waitUntil:p=>{lifetime=p}});return {delivered,lifetime}};
  const tick=()=>new Promise(r=>setTimeout(r,5));
  let event=dispatch();await tick();assert.equal(waits[0].ms,3000);waits[0].fn();assert.equal(await event.delivered,cachedValue);
  pending[0].resolve(response);await event.lifetime;assert.equal(puts,1,'late response still refreshes the saved copy');
  event=dispatch();await tick();assert.equal(waits[1].ms,3000,'a successful response resets the slow state');waits[1].fn();assert.equal(await event.delivered,cachedValue);
  event=dispatch();await tick();assert.equal(waits[2].ms,300,'following files do not each wait again');
  cachedValue=undefined;waits[2].fn();let done=false;event.delivered.then(()=>done=true);await tick();assert.equal(done,false);
  pending[2].resolve(response);assert.equal(await event.delivered,response);
}
{
  const select=new Function('shuffle',part('function cleanSessionOutcomes(','function sessionOutcomes(')+part('function practiceSelection(','function startBank(')+';return practiceSelection')(x=>x);
  const items=Array.from({length:25},(_,i)=>({id:'Q-D1-'+String(i+1).padStart(3,'0')}));
  const session=(qs,wrong=[])=>({total:qs.length,correct:qs.length-wrong.length,outcomes:qs.map(q=>[q.id,wrong.includes(q.id)?0:1])});
  const first=select(items,[],[],10),second=select(items,[session(first)],[],10);
  assert.equal(new Set([...first,...second].map(q=>q.id)).size,20);
  const history=[session(first),session(second)],third=select(items,history,[second[0].id],10).map(q=>q.id);
  assert.deepEqual(third.slice(0,5),items.slice(20).map(q=>q.id));assert.equal(third[5],second[0].id);assert.deepEqual(third.slice(6),first.slice(0,4).map(q=>q.id));
  assert.equal(select(items,[{total:10,correct:5}],undefined,10).length,10);
}
console.log('PASS: stalled network serves the saved copy; practice covers unanswered items, then errors, then oldest');
console.log('PASS: nonblocking cache write, synchronous event lifetime, network-first, offline fallback, failed write, release/analytics policies');
