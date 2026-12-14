import assert from 'node:assert/strict';
import fs from 'node:fs';
const root='content/associate-v2/';
const read=p=>JSON.parse(fs.readFileSync(root+p,'utf8'));
const basic=read('questions.mock.json'),full=read('questions.mock.expansion.json'),defs=read('mock-sets.expansion.json');
const map=new Map(full.questions.map(q=>[q.id,q]));for(const q of basic.questions)map.set(q.id,q);
assert.equal(map.size,550);assert.equal(defs.sets.length,10);
const dir=root+'mock-rounds/20261214-v1/';
if(process.argv.includes('--write'))fs.mkdirSync(dir,{recursive:true});
const seen=new Set();
for(const form of defs.sets){
  assert.match(form.id,/^M(?:[1-9]|10)$/);
  const n=String(Number(form.id.slice(1))).padStart(2,'0');
  const ids=Array.from({length:55},(_,i)=>'QM-'+n+'-'+String(i+1).padStart(3,'0'));
  assert.deepEqual(form.questionIds,ids);
  const data={schemaVersion:basic.schemaVersion,questions:ids.map(id=>{assert(map.has(id));assert(!seen.has(id));seen.add(id);return map.get(id)})};
  const path=dir+form.id+'.json';
  if(process.argv.includes('--write'))fs.writeFileSync(path,JSON.stringify(data)+'\n');
  assert.deepEqual(JSON.parse(fs.readFileSync(path,'utf8')),data);
}
assert.equal(seen.size,550);
console.log('PASS: ten 55-question round projections match canonical question objects and set order exactly');
