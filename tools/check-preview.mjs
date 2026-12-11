import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync('index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const extract=(a,b)=>{let start=script.indexOf(a),end=script.indexOf(b,start);assert(start>=0&&end>start);return script.slice(start,end)};
const clean=new Function('lessons','dayNum',extract('function cleanState(s)','async function importProgress')+'return cleanState')(Array(12).fill({}),s=>Date.parse(s+'T00:00:00Z')/86400000);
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
assert(sw.includes("sss-academy-v11"));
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
