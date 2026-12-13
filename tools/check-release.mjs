import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(p,'utf8'), json=p=>JSON.parse(read(p));
const Q=json('content/questions.json').questions,L=json('content/lessons.json').lessons,S=json('content/sources.json').sources;
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const unique=(a,label)=>{assert(a.every(nonempty),label+' missing ID');assert.equal(new Set(a).size,a.length,label+' duplicate ID');return new Set(a)};
const qi=unique(Q.map(q=>q.id),'questions'),li=unique(L.map(l=>l.id),'lessons'),si=unique(S.map(s=>s.id),'sources');
assert.equal(Q.length,200);assert.equal(L.length,30);
for(const q of Q){assert(nonempty(q.stem)&&nonempty(q.stemKo)&&nonempty(q.explanationKo),q.id+' text');assert.equal(q.options.length,4,q.id);unique(q.options.map(o=>o.id),q.id+' options');assert.equal(q.options.filter(o=>o.correct===true).length,1,q.id);assert(q.options.some(o=>o.id===q.answer&&o.correct===true),q.id+' answer');assert(q.options.every(o=>nonempty(o.text)&&nonempty(o.textKo)&&nonempty(o.explanationKo)),q.id+' translation');assert(q.lessonIds.length&&q.lessonIds.every(id=>li.has(id)),q.id+' lesson');assert(q.sourceIds.length&&q.sourceIds.every(id=>si.has(id)),q.id+' source');assert(['D1','D2','D3','D4'].includes(q.domainId)&&['Beginner','Intermediate','Advanced'].includes(q.difficulty),q.id+' classification')}
for(const l of L){assert(nonempty(l.titleKo)&&nonempty(l.explanationKo),l.id);assert(l.questionIds.every(id=>qi.has(id)),l.id+' question');assert(l.sourceIds.every(id=>si.has(id)),l.id+' source')}
json('content/curriculum.json');
const html=read('index.html'), scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);assert(scripts.length);for(const s of scripts)new vm.Script(s);for(const p of ['data.js','sw.js'])new vm.Script(read(p));
const js=scripts.find(s=>s.includes('function weightedMock('));assert(js);const start=js.indexOf('function weightedMock('),end=js.indexOf('function startBank(',start);assert(end>start);
let seed=42;const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=new Function('shuffle',js.slice(start,end)+'return weightedMock')(shuffle);
for(let i=0;i<100;i++){const a=sample(Q);assert.equal(a.length,55);assert.equal(new Set(a.map(q=>q.id)).size,55);for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13}))assert.equal(a.filter(q=>q.domainId===d).length,n);for(const [d,n] of Object.entries({Beginner:17,Intermediate:27,Advanced:11}))assert.equal(a.filter(q=>q.difficulty===d).length,n)}
const m=json('manifest.json');assert.equal(m.name,'S급로봇연구소 아카데미');assert.equal(m.short_name,'S급로봇연구소 아카데미');for(const p of ['brand-logo-192.webp','brand-logo-500.png','brand-icon-512.svg','brand-maskable-512.svg','brand-apple-touch.png','brand-favicon.ico','brand-favicon-64.png'])assert(existsSync(p),p);for(const i of m.icons)assert(existsSync(i.src),i.src);assert(m.icons.some(i=>i.purpose==='maskable'&&i.sizes==='512x512'));assert.equal(read('CNAME').trim(),'academy.sssrobotics.com');
for(const k of ['text','textKo']){const n=Q.filter(q=>{const a=q.options.find(o=>o.id===q.answer);return q.options.every(o=>a[k].length>=o[k].length)}).length;console.log(k+' longest including ties: '+n+'/200 (informational)')}
console.log('PASS: content references, translations, JavaScript syntax, 100 mock samples, PWA assets and CNAME');

const V=json('content/associate-v2/questions.json').questions,VL=json('content/associate-v2/lessons.json').lessons,E=json('content/associate-v2/questions.mock.json').questions,SETS=json('content/associate-v2/mock-sets.json').sets;
assert.equal(V.length,200);assert.equal(E.length,110);assert.equal(VL.length,30);
assert.equal(new Set([...V,...E].map(q=>q.id)).size,310);
for(const q of [...V,...E]){assert(q.sourceIds.length&&q.sourceIds.every(id=>si.has(id)));assert(q.lessonIds.length&&q.lessonIds.every(id=>li.has(id)));assert(q.options.every(o=>nonempty(o.text)&&nonempty(o.textKo)&&nonempty(o.explanationKo)));assert(nonempty(q.stem)&&nonempty(q.stemKo)&&nonempty(q.explanationKo));assert.equal(q.options.filter(o=>o.correct===true).length,1);assert(q.options.some(o=>o.id===q.answer&&o.correct===true))}
for(const l of VL){assert(li.has(l.id));assert(l.sourceIds.every(id=>si.has(id)));assert(l.questionIds.every(id=>qi.has(id)))}
for(let i=0;i<100;i++){const a=sample(V);assert.equal(a.length,55);assert.equal(new Set(a.map(q=>q.id)).size,55);for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13}))assert.equal(a.filter(q=>q.domainId===d).length,n);for(const [d,n] of Object.entries({Beginner:17,Intermediate:27,Advanced:11}))assert.equal(a.filter(q=>q.difficulty===d).length,n)}
assert.equal(new Set(SETS.flatMap(x=>x.questionIds)).size,110);for(const x of SETS){assert.equal(x.questionIds.length,55);assert(x.questionIds.every(id=>E.some(q=>q.id===id)));assert.equal(x.durationMinutes,60)}
console.log('PASS: v2 source/lesson references and translations; 100 v2 random mock samples; dedicated exam separation');

for(const [name,size] of [['academy-icon-192.png',192],['academy-icon-512.png',512],['academy-maskable-512.png',512],['academy-apple-touch.png',180]]){const png=readFileSync(name);assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(png.readUInt32BE(16),size);assert.equal(png.readUInt32BE(20),size);assert.equal(png[24],8);assert.equal(png[25],2);if(size!==180)assert(m.icons.some(i=>i.src===name&&i.type==='image/png'&&i.sizes===size+'x'+size));}console.log('PASS: standard opaque raster icons and full academy name');


const enPage=read('en/index.html'), siteMap=read('sitemap.xml'), robots=read('robots.txt');
const locales=[['ko','https://academy.sssrobotics.com/'],['en','https://academy.sssrobotics.com/en/']];
for(const [lang,url] of locales){
  assert(siteMap.includes('<loc>'+url+'</loc>'),lang+' sitemap URL');
  for(const page of [html,enPage]) assert(page.includes('<link rel="alternate" hreflang="'+lang+'" href="'+url+'">'),lang+' reciprocal hreflang');
}
assert(html.includes('<link rel="canonical" href="'+locales[0][1]+'">'));
assert(enPage.includes('<link rel="canonical" href="'+locales[1][1]+'">'));
assert(enPage.includes('<html lang="en">')&&enPage.includes('<h1>')&&enPage.includes('href="/"'));
assert(html.includes('href="/en/" lang="en"'));
assert(enPage.includes('href="/brand-favicon.ico"')&&enPage.includes('href="/brand-favicon-64.png"'));
assert(robots.includes('Sitemap: https://academy.sssrobotics.com/sitemap.xml'));
assert(!/<meta[^>]+(?:noindex|http-equiv="refresh")/i.test(enPage));
console.log('PASS: English landing, reciprocal language links, canonical URLs, sitemap, navigation and favicon');
