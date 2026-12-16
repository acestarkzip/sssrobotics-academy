import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
const root='content/associate-v2/';
const canonical=fs.readFileSync(root+'lessons.json');
const full=JSON.parse(canonical);
const sourceBlob=createHash('sha1').update('blob '+canonical.length+'\0').update(canonical).digest('hex');
const lessons=full.lessons.slice().sort((a,b)=>a.order-b.order);
const dir=root+'lesson-splits/v1/';
const index={sourceBlob,schemaVersion:full.schemaVersion,language:full.language,lessons:lessons.map(({id,title,titleKo,domainId,order,estimatedMinutes})=>({id,title,titleKo,domainId,order,estimatedMinutes}))};
assert.equal(lessons.length,30);
assert.equal(new Set(lessons.map(l=>l.id)).size,30);
assert(lessons.every(l=>/^L-D[1-4]-\d{2}$/.test(l.id)));
const expected=new Map([['index.json',index],...lessons.map(lesson=>[lesson.id+'.json',{sourceBlob,lesson}])]);
if(process.argv.includes('--write')){
  fs.mkdirSync(dir,{recursive:true});
  for(const [name,value] of expected)fs.writeFileSync(dir+name,JSON.stringify(value)+'\n');
}
assert.deepEqual(fs.readdirSync(dir).sort(),[...expected.keys()].sort(),'unexpected or missing split file');
for(const [name,value] of expected)assert.deepEqual(JSON.parse(fs.readFileSync(dir+name,'utf8')),value,name);
const sizes=lessons.map(l=>gzipSync(fs.readFileSync(dir+l.id+'.json')).length).sort((a,b)=>a-b);
console.log('PASS: all 30 split payloads exactly match canonical data, order and source blob; gzip byte estimates', {full:gzipSync(canonical).length,index:gzipSync(fs.readFileSync(dir+'index.json')).length,min:sizes[0],median:(sizes[14]+sizes[15])/2,max:sizes[29]});
