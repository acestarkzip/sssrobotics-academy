import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync('index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const extract=(a,b)=>{let start=script.indexOf(a),end=script.indexOf(b,start);assert(start>=0&&end>start);return script.slice(start,end)};
const clean=new Function('lessons','dayNum','cleanHighlights',extract('function cleanState(s)','async function importProgress')+'return cleanState')(Array(12).fill({}),s=>Date.parse(s+'T00:00:00Z')/86400000,new Function(extract('function cleanHighlights(raw)','function highlightedText')+'return cleanHighlights')());
const legacy={done:[0,11],wrong:[3],total:12,right:9,target:'2026-12-31',period:21,libraryDone:['L-D1-01'],bankWrong:['Q-D1-001'],bookmarks:['Q-D1-002'],bankHistory:[{date:'2026-12-10',time:'12:00',correct:4,total:5,scores:{D1:{correct:4,total:5}}}],questionLanguage:'ko',onboarded:true};
const state=clean(legacy);for(const k of Object.keys(legacy)){if(k==='bankHistory')assert.equal(state[k][0].correct,4);else assert.deepEqual(state[k],legacy[k])}
assert.deepEqual(clean({...legacy,bookmarks:['<img onerror=alert(1)>','Q-D1-002']}).bookmarks,['Q-D1-002']);
assert.equal(clean({...legacy,target:'2026-02-31'}).target,undefined);
assert.equal(clean({...legacy,right:999}).right,12);
let paths=JSON.parse(script.match(/const resourceDocs=(\[[^;]+\]);/)[1]);
const render=new Function('esc','resourceDocs',extract('function resourceMarkup(md)','let planMarkdown')+'return resourceMarkup')(esc,paths);
for(const malicious of ['<script>alert(1)</script>','<img src=x onerror=alert(1)>','[click](javascript:alert(1))','**<svg onload=alert(1)>**'])assert(!/<(?:script|img|svg|a)\b/i.test(render(malicious)));
assert(render('| A | B |\n|---|---|\n| C | D |').includes('<table>'));
assert(render('\x60\x60\x60python\nx=1\n\x60\x60\x60').includes('<pre>'));
assert.equal(paths.length,5);
const sw=fs.readFileSync('sw.js','utf8');new Function(sw);for(const path of paths){assert(fs.existsSync(path));assert(sw.includes("'./"+path+"'"));assert(render(fs.readFileSync(path,'utf8')).length>100)}
assert(html.includes("localStorage.getItem('sss-academy-v1')"));
assert(sw.includes("sss-academy-v12"));
console.log('PASS: syntax, legacy state, invalid input, resource HTML escaping, five documents and cache paths');

const rendered=paths.map(p=>render(fs.readFileSync(p,'utf8')));
assert.equal(rendered.reduce((s,x)=>s+(x.match(/<a href=/g)||[]).length,0),55);
assert.equal(rendered.reduce((s,x)=>s+(x.match(/<hr>/g)||[]).length,0),23);
assert(rendered.every(x=>!/<p>---<\/p>|<code><strong>|<strong><code>|<h[234][^>]*>TASK \d+/.test(x)));
assert(render('- one\n- two\n\n1. first\n2. second\n\n*italic*').includes('<ul><li>one</li><li>two</li></ul>'));
assert(render('*italic*').includes('<em>italic</em>'));
assert(render('\x60**code**\x60').includes('<code>**code**</code>'));
assert(!render('[x](data:text/html,<script>)').includes('<a '));
assert(!render('[x](https://example.com/"onclick="alert(1))').includes('<a '));
assert(render('[x](https://example.com/)').includes('rel="noopener noreferrer"'));
for(let i=0;i<rendered.length;i++)for(const m of rendered[i].matchAll(/<a href="[^"]*" data-resource="(-?\d+)" data-anchor="([^"]*)">/g)){const idx=Number(m[1]);if(m[2])assert(rendered[idx<0?i:idx].includes('id="'+m[2]+'"'),m[2])}
assert(html.includes('.toolsgrid .resource-feature{grid-column:1/-1'));
console.log('PASS: 55 links, 23 separators, list and inline syntax, internal anchors, unsafe link rejection and grid layout rule');

const md=fs.readFileSync('resources/openusd/02-study-plans.md','utf8');
const parse=new Function(extract('function parseStudyPlan(md,days)','function studyPlanCards')+'return parseStudyPlan')();
for(const n of [7,14,30]){let rows=parse(md,n);assert.equal(rows.length,n);assert(rows.every(row=>row.length===5))}
assert(html.includes('DEFAULT_EXAM_DATE="2027-01-05"'));assert(html.includes('class="brand-home"'));assert(!html.includes('class="wide pwa-footer"'));assert(html.includes('뒤로가기를 한 번 더 누르면 종료됩니다.'));
console.log('PASS: default date, brand home, install banner removal, study plan day counts and navigation notice');

const lessonData=JSON.parse(fs.readFileSync('content/lessons.json','utf8')).lessons.sort((a,b)=>a.order-b.order);
const links=new Function('esc','library',extract('function planLessonLinks(value)','function studyPlanCards')+'return planLessonLinks')(esc,lessonData);
assert(links('L-D1-01 (35)').includes(lessonData.find(l=>l.id==='L-D1-01').titleKo));
assert(links('L-D1-01 (35)').includes('onclick="libraryLesson('));
assert(!links('<img onerror=x>').includes('<img'));
const navCode=extract('let backReady=false','function scrollTopView');
let entries=[{outside:true}],pos=0,handler,clock=10000,goHome=0;const history={get state(){return entries[pos]},replaceState(v){entries[pos]=v},pushState(v){entries=entries.slice(0,pos+1);entries.push(v);pos++},back(){if(pos>0){pos--;handler({state:entries[pos]})}}};const toast={hidden:true,textContent:''};
const model=new Function('history','location','window','document','Date','setTimeout','clearTimeout','confirm',navCode+';let bankRun=null,mock=null,bankTimer=null,bankView=0,libraryView=0;function stopMock(){};function home(){if(routeHome())return;return window.onHome()};return {initBackNavigation,routeSub,routeHome}')(history,{href:'https://academy.test/'},{addEventListener(n,fn){handler=fn},onHome(){goHome++}},{getElementById(){return toast}},{now:()=>clock},()=>1,()=>{},()=>true);
model.initBackNavigation();assert.equal(history.state.academyRoute,'home');model.routeSub();model.routeSub();assert.equal(history.state.academyRoute,'sub');history.back();assert.equal(history.state.academyRoute,'home');assert.equal(goHome,1);history.back();assert.equal(history.state.academyRoute,'home');assert.equal(toast.hidden,false);assert.match(toast.textContent,/한 번 더/);clock+=1000;history.back();assert.equal(history.state.academyRoute,'exit');
console.log('PASS: study plan lesson titles/links and simulated history transitions; real browser and physical exit still require QA');

const forms=JSON.parse(script.match(/const fixedMockForms=(\{[^;]+\});/)[1]);
const allQuestions=JSON.parse(fs.readFileSync('content/questions.json','utf8')).questions;
assert.equal(Object.keys(forms).length,3);assert.equal(new Set(Object.values(forms).flat()).size,165);
for(const ids of Object.values(forms)){assert.equal(ids.length,55);const selected=ids.map(id=>allQuestions.find(q=>q.id===id));assert(selected.every(Boolean));for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13}))assert.equal(selected.filter(q=>q.domainId===d).length,n)}
const cleanH=new Function(extract('function cleanHighlights(raw)','function highlightedText')+'return cleanHighlights')();
let highlight={lesson:'L-D1-01',start:0,end:3,quote:'abc'};assert.deepEqual(cleanH([highlight,{...highlight,lesson:'bad'},{...highlight,end:9}]),[highlight]);assert.deepEqual(clean({...legacy,highlights:[highlight]}).highlights,[highlight]);
const renderedHighlight=new Function('esc','state',extract('function cleanHighlights(raw)','function trackHighlight')+'return highlightedText')(esc,{highlights:[{lesson:'L-D1-01',start:0,end:3,quote:'<x>'}]});
assert.equal(renderedHighlight({id:'L-D1-01',explanationKo:'<x> test'}),'<mark>&lt;x&gt;</mark> test');
assert(html.includes('class="settings-trigger"'));assert(html.includes('flash-controls'));assert(html.includes('function glossaryPage()'));assert(html.includes('function filterResults(all)'));console.log('PASS: 3 nonoverlapping mock forms, highlights sanitation/escaping, new UI hooks');

assert(extract('function bankScreen()','function bankBackLabel').includes('정답입니다'));assert(!extract('function mockScreen()','function pickMock').includes('q.explanationKo'));console.log('PASS: feedback placed in bank practice, legacy mock unchanged');
