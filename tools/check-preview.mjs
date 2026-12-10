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
const render=new Function('esc',extract('function resourceMarkup(md)','async function openResource')+'return resourceMarkup')(esc);
for(const malicious of ['<script>alert(1)</script>','<img src=x onerror=alert(1)>','[click](javascript:alert(1))','**<svg onload=alert(1)>**'])assert(!/<(?:script|img|svg|a)\b/i.test(render(malicious)));
assert(render('| A | B |\n|---|---|\n| C | D |').includes('<table>'));
assert(render('\x60\x60\x60python\nx=1\n\x60\x60\x60').includes('<pre>'));
let paths=JSON.parse(script.match(/const resourceDocs=(\[[^;]+\]);/)[1]);assert.equal(paths.length,5);
const sw=fs.readFileSync('sw.js','utf8');new Function(sw);for(const path of paths){assert(fs.existsSync(path));assert(sw.includes("'./"+path+"'"));assert(render(fs.readFileSync(path,'utf8')).length>100)}
assert(html.includes("localStorage.getItem('sss-academy-v1')"));
assert(sw.includes("sss-academy-v7"));
console.log('PASS: syntax, legacy state, invalid input, resource HTML escaping, five documents and cache paths');
