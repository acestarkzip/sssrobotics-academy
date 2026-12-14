import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const root='content/associate-v2/';
const lessons=read(root+'lessons.json').lessons;
const curriculum=read('content/curriculum.json');
const sourceIds=new Set(read('content/sources.json').sources.map(s=>s.id));
const base=read(root+'questions.mock.json').questions;
const full=read(root+'questions.mock.expansion.json').questions;
const practice=[...read(root+'questions.json').questions,...read(root+'questions.extra.json').questions];
const map=new Map(full.map(q=>[q.id,q]));for(const q of base)map.set(q.id,q);
const pool=[...practice,...map.values()];
const ids=new Set(pool.map(q=>q.id)), lessonById=new Map(lessons.map(l=>[l.id,l]));
const objectiveMap=new Map(curriculum.domains.flatMap(d=>d.objectives.map(o=>[o.id,d.id])));
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
assert.equal(pool.length,850);assert.equal(ids.size,850);assert.equal(lessons.length,30);assert.equal(objectiveMap.size,30);
assert.deepEqual(curriculum.domains.map(d=>d.weightPercent),[27,26,24,23]);
for(const l of lessons){
 assert(l.objectiveIds.every(id=>objectiveMap.get(id)===l.domainId),l.id);
 assert(l.questionIds.every(id=>ids.has(id)),l.id);
 assert(l.sourceIds.length&&l.sourceIds.every(id=>sourceIds.has(id)),l.id);
 assert(nonempty(l.summaryEn)&&nonempty(l.explanationKo),l.id);
}
for(const q of pool){
 assert.equal(objectiveMap.get(q.objectiveId),q.domainId,q.id);
 assert(q.lessonIds.length&&q.lessonIds.every(id=>lessonById.get(id)?.objectiveIds.includes(q.objectiveId)),q.id);
 assert(q.sourceIds.length&&q.sourceIds.every(id=>sourceIds.has(id)),q.id);
 for(const field of ['stem','stemKo','explanationEn','explanationKo'])assert(nonempty(q[field]),q.id+' '+field);
 assert.equal(q.options.length,4,q.id);assert.equal(new Set(q.options.map(o=>o.id)).size,4,q.id);
 assert.equal(q.options.filter(o=>o.correct).length,1,q.id);assert(q.options.some(o=>o.id===q.answer&&o.correct),q.id);
 for(const o of q.options)for(const field of ['text','textKo','explanationEn','explanationKo'])assert(nonempty(o[field]),q.id+' '+o.id+' '+field);
}
const sets=read(root+'mock-sets.expansion.json').sets;
for(const set of sets){
 const qs=set.questionIds.map(id=>map.get(id));assert.equal(qs.length,55);assert.equal(set.durationMinutes,60);
 for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13}))assert.equal(qs.filter(q=>q.domainId===d).length,n,set.id+d);
 for(const [d,n] of Object.entries({Beginner:17,Intermediate:27,Advanced:11}))assert.equal(qs.filter(q=>q.difficulty===d).length,n,set.id+d);
}
const code=lessons.flatMap(l=>l.codeExamples);assert.equal(code.length,53);assert.equal(new Set(code.map(c=>c.id)).size,53);
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
const start=html.indexOf('function questionRevision('),end=html.indexOf('function persistBankDraft(',start);
assert(start>=0&&end>start);
const ctx={};vm.createContext(ctx);vm.runInContext(html.slice(start,end),ctx);
const archive=read(root+'questions.previous-education-20261214.json').questions;
assert.equal(archive.length,24);assert.equal(new Set(archive.map(q=>q.id)).size,24);
assert(html.includes("questions.previous-education-20261214.json',24)"));assert(sw.includes('questions.previous-education-20261214.json'));
const current=new Map(pool.map(q=>[q.id,q]));
for(const q of archive){const n=current.get(q.id);assert(n);assert.equal(n.answer,q.answer);assert.deepEqual(n.options.map(o=>[o.id,o.correct]),q.options.map(o=>[o.id,o.correct]));assert.notEqual(ctx.questionRevision(n),ctx.questionRevision(q));}
const qs=[...archive,...pool.filter(q=>!archive.some(a=>a.id===q.id)).slice(0,55-archive.length)];
const started=Date.now()-1000;
const draft={id:'education-qa-regression',ids:qs.map(q=>q.id),orders:qs.map(q=>q.options.map(o=>o.id).reverse()),revisions:qs.map(ctx.questionRevision),answers:Object.fromEntries(qs.map((q,i)=>[i,q.answer])),flags:[0,3],pos:5,timed:true,started,end:started+3600000,source:'bank',form:'M6'};
assert.equal(ctx.restoreBankDraft(draft,pool,lessons),null);
const restored=ctx.restoreBankDraft(draft,ctx.priorRevisionPool(draft,pool,archive),lessons);
assert(restored);assert.equal(restored.qs.length,55);assert.equal(restored.end,draft.end);assert.equal(restored.pos,draft.pos);
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(plain(restored.answers),draft.answers);assert.deepEqual(plain(restored.flags),draft.flags);
assert.deepEqual(plain(restored.orders.map(o=>o.map(v=>v.id))),draft.orders);
for(let i=0;i<qs.length;i++)assert.equal(ctx.questionRevision(restored.qs[i]),draft.revisions[i]);
console.log('PASS: 850 bilingual questions, 30 mapped objectives, ten balanced mock sets, 53 unique examples and 24 archived revisions; 55-question saved draft recovered with answers, order, flags and timer.');
console.log('This structural test does not establish per-question technical correctness or empirical difficulty.');
