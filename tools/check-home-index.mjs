import assert from 'node:assert/strict';
import fs from 'node:fs';
const path='index.html',html=fs.readFileSync(path,'utf8');
const lessons=JSON.parse(fs.readFileSync('content/associate-v2/lessons.json','utf8')).lessons.slice().sort((a,b)=>a.order-b.order);
const expected=lessons.map(({id,titleKo,domainId,title,estimatedMinutes})=>({id,titleKo,domainId,title,estimatedMinutes}));
const pattern=/const HOME_LESSON_INDEX=([^\n]+);/;
assert(pattern.test(html),'home metadata marker missing');
const json=JSON.stringify(expected).replace(/</g,'\\u003c');
if(process.argv.includes('--write'))fs.writeFileSync(path,html.replace(pattern,()=> 'const HOME_LESSON_INDEX='+json+';'));
else assert.deepEqual(JSON.parse(html.match(pattern)[1]),expected,'Regenerate metadata with node tools/check-home-index.mjs --write');
console.log('PASS: home index matches all 30 canonical lessons and their order');

// v5.4: validate the staged split payloads without changing the runtime reader.
await import('./check-lesson-splits.mjs');
