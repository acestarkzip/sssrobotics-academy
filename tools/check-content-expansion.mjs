import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read=p=>JSON.parse(readFileSync(p,'utf8'));
const html=readFileSync('index.html','utf8');
const practice=read('content/associate-v2/questions.json').questions;
const exam=read('content/associate-v2/questions.mock.json').questions;
const extra=read('content/associate-v2/questions.extra.json').questions;
const fullMock=read('content/associate-v2/questions.mock.expansion.json').questions;
const definition=read('content/associate-v2/mock-sets.expansion.json');
const lessons=read('content/associate-v2/lessons.json').lessons;
assert.equal(practice.length,200);
assert.equal(exam.length,110);
assert.equal(extra.length,100);
assert.equal(fullMock.length,550);
assert.equal(definition.sets.length,10);
const marker='const dedicatedMockForms=';
const end=';\nasync function fetchBankResource(';
const a=html.indexOf(marker),b=html.indexOf(end,a);
assert(a>=0&&b>a,'baseline forms must remain available');
const legacyForms=JSON.parse(html.slice(a+marker.length,b));
const ctx=vm.createContext({dedicatedMockForms:legacyForms});
const start=html.indexOf('function expandQuestionPacks(');
const stop=html.indexOf('async function loadBank(',start);
assert(start>=0&&stop>start);
vm.runInContext(html.slice(start,stop),ctx);
const merged=ctx.expandQuestionPacks(practice,exam,extra,fullMock,definition);
assert.equal(merged.practice.length,300);
assert.equal(merged.exam.length,550);
assert.equal(new Set([...merged.practice,...merged.exam].map(q=>q.id)).size,850);
assert.equal(Object.keys(merged.forms).length,8);
assert.equal(merged.forms.M10.length,55);
const lessonIds=new Set(lessons.map(l=>l.id));
for(const q of [...merged.practice,...merged.exam]){
  assert(q.lessonIds?.every(id=>lessonIds.has(id)),q.id+' unknown lesson');
  assert.equal(q.options?.length,4,q.id+' options');
  assert.equal(q.options.filter(o=>o.correct).length,1,q.id+' correct count');
  assert(q.options.some(o=>o.correct&&o.id===q.answer),q.id+' answer mismatch');
}
const byId=new Map(merged.exam.map(q=>[q.id,q]));
for(const set of definition.sets){
  const ids=set.id==='M1'||set.id==='M2'?legacyForms[set.id]:merged.forms[set.id];
  assert.equal(ids.length,55,set.id);
  assert.equal(new Set(ids).size,55,set.id);
  const qs=ids.map(id=>byId.get(id));
  assert(qs.every(Boolean),set.id+' missing questions');
  for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13})){
    assert.equal(qs.filter(q=>q.domainId===d).length,n,set.id+'/'+d);
  }
}
for(const original of exam)assert.equal(byId.get(original.id),original,'M1/M2 must retain original question revisions: '+original.id);
assert.throws(()=>ctx.expandQuestionPacks(practice,exam,[...extra,extra[0]],fullMock,definition),/중복|누락/);
assert.throws(()=>ctx.expandQuestionPacks(practice,exam,extra,fullMock.slice(0,-1),definition),/추가 모의고사/);
assert.throws(()=>ctx.expandQuestionPacks(practice,exam,extra,fullMock,{sets:definition.sets.slice(0,-1)}),/세트/);
assert(html.includes('readQuestionPack(academyCourse().practiceExtra,100)'));
assert(html.includes('readQuestionPack(academyCourse().mockExpansion,550)'));
assert(html.includes('Object.keys({...dedicatedMockForms,...expandedMockForms})'));
assert(html.includes('QM-(?:0[1-9]|10)-\\d{3}'));
const draftStart=html.indexOf('function cleanBankDraft('),draftStop=html.indexOf('function serializeBank(',draftStart);
assert(draftStart>=0&&draftStop>draftStart);
vm.runInContext(html.slice(draftStart,draftStop),ctx);
const m10=merged.forms.M10.map(id=>byId.get(id));
const started=Date.now()-60000;
const draft={id:'m10-draft',ids:m10.map(q=>q.id),orders:m10.map(q=>q.options.map(o=>o.id)),revisions:m10.map(()=>'abc12345'),answers:{0:'A'},flags:[0],pos:0,timed:true,started,end:started+3600000,source:'bank',form:'M10'};
assert.equal(ctx.cleanBankDraft(draft)?.form,'M10');
assert.equal(ctx.cleanBankDraft({...draft,ids:[...draft.ids,'QM-11-001'] }),null);
console.log('PASS: 850 questions, 10 forms, legacy M1/M2 revisions, saved M10 draft, invalid pack rejection');

{const menu=html.split('async function bankMenu()')[1].split('function weightedMock')[0];const steps=['STEP 01 · 영역별 개념 연습','STEP 02 · 반복 학습 모의고사','STEP 03 · 실전 평가 모의고사','STEP 04 · 결과 분석 및 오답 복습'];let previous=-1;for(const step of steps){const pos=menu.indexOf(step);assert.ok(pos>previous);previous=pos;}assert.ok(menu.includes('onclick="report()"'));assert.ok(menu.includes('onclick="wrong()"'));}

const retryCtx=vm.createContext({});
vm.runInContext(html.slice(html.indexOf('async function fetchBankResource('),html.indexOf('async function readQuestionPack(')),retryCtx);
let calls=0;retryCtx.fetch=async()=>{if(++calls===1)throw Error('offline');return {ok:true}};
assert.equal((await retryCtx.fetchBankResource('test')).ok,true);assert.equal(calls,2);
calls=0;retryCtx.fetch=async()=>{calls++;return {ok:false,status:503}};
await assert.rejects(retryCtx.fetchBankResource('test'),/503/);assert.equal(calls,2);
assert.ok(html.includes('onclick="bankMenu()">다시 불러오기'));
