import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read=p=>JSON.parse(readFileSync(p,'utf8'));
const html=readFileSync('index.html','utf8');
const helpShards=['D1','D2','D3','D4'].map(d=>JSON.parse(readFileSync('content/associate-v2/study-help/v1/'+d+'.json','utf8')));
const helpMap=key=>Object.assign({},...helpShards.map(s=>s[key]));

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
const end=';\nasync function readQuestionPack(';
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

/* v4: validate live (canonical) bilingual fields without claiming semantic equivalence. */
const liveQuestions=[...merged.practice,...merged.exam];
const lessonById=new Map(lessons.map(l=>[l.id,l]));
const textPresent=v=>typeof v==='string'&&v.trim().length>0;
for(const q of liveQuestions){
 for(const k of ['stem','stemKo','explanationEn','explanationKo'])assert(textPresent(q[k]),q.id+' missing '+k);
 for(const o of q.options)for(const k of ['text','textKo','explanationEn','explanationKo'])assert(textPresent(o[k]),q.id+'/'+o.id+' missing '+k);
 for(const k of ['text','textKo'])assert.equal(new Set(q.options.map(o=>o[k].trim())).size,4,q.id+' duplicate '+k);
 for(const id of q.lessonIds)assert(lessonById.get(id)?.objectiveIds.includes(q.objectiveId),q.id+' objective/lesson mismatch');
 const letter=q.explanationKo.match(/^정답\s*[:：]\s*([A-D])\b/);
 if(letter)assert.equal(letter[1],q.answer,q.id+' canonical answer mismatch');
}
const liveById=new Map(liveQuestions.map(q=>[q.id,q]));
for(const id of ['Q-D1-067','Q-D4-051','QM-09-046']){
 const q=liveById.get(id);
 for(const o of q.options)assert.equal(o.textKo,o.text,id+' schema/renderer identifiers must match both languages');
}
assert(!liveById.get('Q-D1-002').explanationKo.includes('오답 A는'));
assert(!liveById.get('Q-D4-010').explanationKo.includes('선택지 A의 함정'));
const bilingualArchive=read('content/associate-v2/questions.previous-bilingual-v4-20261215.json').questions;
assert.equal(bilingualArchive.length,149);
const revisionStart=html.indexOf('function questionRevision('),revisionEnd=html.indexOf('function cleanBankDraft(',revisionStart);
vm.runInContext(html.slice(revisionStart,revisionEnd),ctx);
for(const old of bilingualArchive){
 const current=liveById.get(old.id);
 assert(current);assert.equal(current.answer,old.answer);
 assert.deepEqual(current.options.map(o=>[o.id,o.correct]),old.options.map(o=>[o.id,o.correct]));
 assert.notEqual(ctx.questionRevision(current),ctx.questionRevision(old));
}
assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-bilingual-v4-20261215.json',149)"));
console.log('PASS: 850 canonical bilingual question and explanation fields, 3400 options, objective links, answer IDs, targeted language parity and archived prior revisions');

/* v4.0 stage 2: guard targeted Korean technical qualifications. */
for(const [id,parts] of Object.entries({
 'Q-D1-005':['Stage.Save()','선택적'],
 'Q-D1-040':['framesPerSecond','폴백'],
 'QM-06-012':['framesPerSecond','폴백'],
 'Q-D2-024':['합성 진단','다른 아크'],
 'Q-D2-051':['GetResolveInfo(time)','항상'],
 'Q-D3-041':['리졸버','수신 환경'],
 'Q-D3-059':['환경','검증'],
 'Q-D4-009':['빌드','사용자 선택'],
 'Q-D4-012':['Hydra 1.x','씬 인덱스'],
 'Q-D4-050':['전통적인','씬 인덱스'],
 'Q-D4-052':['호환','플러그인']
})){
 const q=liveById.get(id);assert(q,id);
 for(const part of parts)assert(q.explanationKo.includes(part),id+' missing '+part);
}
const focused=helpMap('focusedHintsByQuestion');
for(const q of merged.practice)assert.equal(focused[q.id]?.[0],q.stem,q.id+' stale focused hint stem');
console.log('PASS: v4.0 stage 2 technical qualification regression and all 300 focused hint stems');

/* Stage 5: explanation coverage and readability triage (not a semantic certification). */
const explanationWordCount=s=>s.trim().split(/\s+/u).length;
const shortByDomain={D1:0,D2:0,D3:0,D4:0};
for(const q of liveQuestions){
  assert(q.lessonIds.length>0,q.id+' missing lesson');
  for(const key of ['explanationKo','explanationEn']){
    assert.equal(new Set(q.options.map(o=>o[key].normalize('NFKC').trim())).size,4,q.id+' duplicated option rationale '+key);
  }
  for(const o of q.options)if(explanationWordCount(o.explanationEn)<=7)shortByDomain[q.domainId]++;
}
const shortBaseline={D1:73,D2:53,D3:39,D4:36};
for(const [domain,count] of Object.entries(shortByDomain))assert(count<=shortBaseline[domain],domain+' terse English rationale count regressed');
for(const [id,terms] of Object.entries({
 'Q-D1-012':['서브트리','외부 타깃'],
 'Q-D1-041':['폴백','None'],
 'Q-D1-075':['실수 벡터','Held'],
 'Q-D2-058':['LIVERPS','같은 프림'],
 'Q-D2-065':['선택적 로드','LIVERPS'],
 'Q-D3-020':['배포 정책','불변 버전'],
 'Q-D3-023':['매니페스트','해시']
})){
  const q=liveById.get(id);
  for(const term of terms)assert(q.explanationKo.includes(term),id+' missing reasoning qualification '+term);
}
assert(liveById.get('Q-D4-051').options.find(o=>o.correct).explanationEn.includes('scene-index'));
console.log('PASS: stage 5 rationale coverage and targeted qualifications; short English rationale triage',shortByDomain);

/* Stage 6: all active question links; targeted API-name coverage screen. */
assert.equal(lessons.length,30);
const apiTokens=s=>[...new Set(s.match(/\b(?:[A-Za-z_]\w*\.)?(?:Get[A-Z]\w*|Set[A-Z]\w*|Compute[A-Z]\w*|FlattenLayerStack|Flatten|TraverseAll|Traverse|Create[A-Z]\w*|OpenMasked|LoadNone|LoadAll|DefinePrim|OverridePrim|RemovePrim|AddReference|AddPayload|AddInherit|AddSpecialize|Is[A-Z]\w*)\b/g)||[])].map(t=>t.split('.').pop());
let apiQuestionCount=0;
for(const q of liveQuestions){
 const linked=q.lessonIds.map(id=>lessonById.get(id));
 assert(linked.length&&linked.every(l=>l&&l.objectiveIds.includes(q.objectiveId)),q.id+' lesson link');
 const tokens=apiTokens([q.stem,q.code?.code,q.options.find(o=>o.correct)?.text].filter(Boolean).join(' '));
 if(tokens.length)apiQuestionCount++;
 const body=linked.map(l=>[l.summaryEn,l.explanationKo,...l.keyPointsEn,...l.codeExamples.map(c=>c.code)].join(' ')).join(' ');
 for(const token of tokens)assert(body.includes(token),q.id+' API token missing in linked lesson: '+token);
}
assert(apiQuestionCount>=18,'API coverage screen unexpectedly shrank');
for(const l of lessons)assert(l.questionIds.every(id=>liveById.get(id)?.lessonIds.includes(l.id)),l.id+' stale curated question reference');
for(const q of merged.practice)for(const o of q.options)assert(explanationWordCount(o.explanationEn)>7,q.id+'/'+o.id+' concise practice rationale regression');
assert(liveById.get('Q-D3-056').explanationKo.includes('유니코드'));
console.log('PASS: 850 question/objective/lesson links, 30 curated reverse links, targeted API lexical coverage and practice rationale triage');

/* Stage 7: explanation triage and explicit question assumptions. */
for(const q of liveQuestions)for(const o of q.options)assert(explanationWordCount(o.explanationEn)>7,q.id+'/'+o.id+' concise rationale regression');
assert(liveById.get('Q-D1-041').stem.includes('no schema fallback'));
assert(liveById.get('Q-D1-075').stem.includes('double3'));
assert(liveById.get('QM-01-014').stem.includes('default traversal'));
assert(liveById.get('QM-01-014').explanationEn.includes('inactive prim remains'));
console.log('PASS: stage 7 targeted rationale and assumption guards');

/* v4.0 stage 9: question revision and exact mock parity. */
const stage9Ids=['QM-02-010','QM-02-014','QM-03-015','QM-05-015','QM-05-046','QM-06-046','QM-06-029','QM-06-024','QM-02-038','QM-03-024','QM-06-022','QM-07-025','QM-08-045'];
for(const id of stage9Ids){
 const q=liveById.get(id),old=bilingualArchive.find(a=>a.id===id);
 assert(q&&old,id+' missing revision');
 assert.notEqual(ctx.questionRevision(q),ctx.questionRevision(old),id+' stale revision');
 assert.equal(q.answer,old.answer);
 assert.deepEqual(q.options.map(o=>[o.id,o.correct]),old.options.map(o=>[o.id,o.correct]));
}
assert(liveById.get('QM-06-024').options.find(o=>o.id==='D').textKo.includes('Robot_04'));
assert(liveById.get('QM-03-015').stem.includes('no scale transform'));
assert(liveById.get('QM-06-022').stem.includes('No population mask'));
assert(liveById.get('QM-06-029').options.find(o=>o.correct).text.includes('this property'));
assert(liveById.get('QM-05-015').options.find(o=>o.correct).text.includes('that visibility opinion'));
for(let i=1;i<=10;i++){
 const shard=read('content/associate-v2/mock-rounds/20261214-v1/M'+i+'.json').questions;
 assert.equal(shard.length,55);
 for(const q of shard)assert.deepEqual(q,liveById.get(q.id),q.id+' mock shard drift');
}
console.log('PASS: stage 9 archived revisions and exact 550-question mock parity');

for (const id of ['Q-D2-025','Q-D3-030','Q-D3-063','QM-09-038']) assert(bilingualArchive.some(q=>q.id===id),id+' prior revision missing');
console.log('PASS: stage 10 targeted revision archive');

for (const id of ['Q-D2-057','QM-05-002','QM-08-003']) assert(bilingualArchive.some(q=>q.id===id),id+' prior revision missing');
assert(liveById.get('Q-D1-004').explanationKo.includes('실제 기여'));
console.log('PASS: stage 11 provenance and strength qualifications');

/* Stage 11: exercise actual revision-aware recovery with a mixed 55-item timed draft. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const recovery=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M5','M8']){
  const current=merged.forms[form].map(id=>liveById.get(id));
  const qs=current.map(q=>bilingualArchive.find(old=>old.id===q.id)||q);
  assert(qs.some((q,i)=>recovery.questionRevision(q)!==recovery.questionRevision(current[i])));
  const started=Date.now()-120000;
  const session={id:'stage11-'+form,qs,orders:qs.map(q=>[q.options[2],q.options[0],q.options[3],q.options[1]]),answers:{0:qs[0].answer,12:qs[12].options[1].id},flags:[2,19,54],pos:19,timed:true,started,end:started+3600000,source:'bank',form};
  const saved=recovery.serializeBank(session);
  assert(saved);
  assert.equal(recovery.restoreBankDraft(saved,liveQuestions),null);
  const recovered=recovery.restoreBankDraft(saved,recovery.priorRevisionPool(saved,liveQuestions,bilingualArchive));
  assert(recovered,form+' recovery failed');
  assert.deepEqual(recovery.serializeBank(recovered),saved,form+' draft state changed');
  assert.equal(recovery.restoreBankDraft(saved,recovery.priorRevisionPool(saved,liveQuestions,[])),null);
 }
 console.log('PASS: M5/M8 55-question mixed revisions, shuffled choices, answers, flags, position and timer preserved; missing archive fails closed');
}

for(const id of ['Q-D1-073','Q-D2-069','QM-01-016','QM-08-011','QM-09-034']) assert(bilingualArchive.some(q=>q.id===id),id+' prior revision missing');

/* Stage 14: preserve bilingual conditions in the active question pack. */
for(const [id,answer,ko,en] of [
 ['Q-D4-036','D',['기존 프로토타입','새 프로토타입'],['authored damage variant','reuse an existing prototype']],
 ['QM-01-026','A',['독립적으로 복제','공유 레퍼런스'],['independently duplicated','Shared references']],
 ['QM-04-031','A',['형제 서브레이어','더 강한 기여'],['sibling layers','ownership']],
 ['QM-06-051','B',['원래 합성 아크','새 내부 레퍼런스'],['original authored asset reference','preserve scenegraph instancing']]
]){
 const q=liveById.get(id);
 assert(q,id+' missing stage 14 question');
 assert.equal(q.answer,answer);
 for(const term of ko)assert(q.explanationKo.includes(term),id+' missing KO qualification '+term);
 for(const term of en)assert(q.explanationEn.includes(term),id+' missing EN qualification '+term);
}
console.log('PASS: stage 14 targeted bilingual explanation conditions');

/* Stage 16: preserve prior question identities and precise conditions. */
for(const id of ["Q-D1-008","Q-D1-038","Q-D2-008","Q-D2-024","Q-D2-052","Q-D4-012","Q-D4-020","Q-D4-033"]){const q=liveById.get(id);assert(q,id+' missing stage 16 question');assert(bilingualArchive.some(v=>v.id===id),id+' missing exact previous revision');}
for(const [id,key,fragment] of [["Q-D1-038","D","successfully"],["Q-D4-012","C","Hydra 1.x"],["Q-D4-033","D","identical instancing keys"]]){const q=liveById.get(id);assert.equal(q.answer,key);assert(q.stem.includes(fragment),id+' missing condition');}

/* Stage 18: clarified conditions and prior revision protection. */
assert(liveById.get('QM-04-031').stem.includes('participating sibling'));
assert(liveById.get('QM-06-051').stem.includes('original authored external reference'));
for(const id of ['QM-04-031','QM-06-051'])assert(bilingualArchive.some(q=>q.id===id));

/* Stage 18: archived prior identities and variant selection exceptions. */
for(const id of ["Q-D1-054","Q-D2-030","Q-D2-044","Q-D2-074","Q-D2-075","QM-06-026","QM-09-028"])assert(bilingualArchive.some(q=>q.id===id),id+' previous version missing');
assert(liveById.get('QM-06-026').options.find(o=>o.correct).text.includes('At most one'));
assert(liveById.get('QM-09-028').stem.includes('Stage.Flatten()'));

/* Final integration 2: technical explanation qualifiers, unchanged question identity. */
assert(liveById.get('Q-D1-009').options.find(o=>o.correct).explanationKo.includes('kilogramsPerUnit'));
assert(liveById.get('Q-D1-009').explanationEn.includes('kilogramsPerUnit = 1'));
assert(liveById.get('QM-05-017').options.find(o=>o.correct).explanationKo.includes('소비 애플리케이션'));
assert(liveById.get('QM-06-009').options.find(o=>o.id==='B').explanationKo.includes('물리 속성의 유효성'));
console.log('PASS: targeted mass, class rendering and physics-validation explanation qualifiers');

/* P0: explicit independent copy condition and exact M1 previous revision recovery. */
{
 const q=liveById.get('QM-01-026'), old=bilingualArchive.find(x=>x.id===q.id);
 assert(q.stem.includes('without a shared body definition or reference'));
 assert(q.stemKo.includes('공유 레퍼런스 없이'));
 assert(old && ctx.questionRevision(q)!==ctx.questionRevision(old));
 const beforeWording=read('content/associate-v2/questions.previous-mock-wording-20261223.json').questions.find(x=>x.id===q.id);
 assert.equal(q.answer,old.answer);assert.deepEqual(beforeWording.options,old.options);assert.deepEqual(q.options.map(o=>[o.id,o.correct]),old.options.map(o=>[o.id,o.correct]));
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 // M1/M2 are legacy dedicated forms; expanded forms contain only M3–M10.
 const ids=legacyForms.M1;
 assert.equal(ids.length,55,'M1 dedicated form length');
 const qs=ids.map(id=>id===old.id?old:liveById.get(id));
 assert(qs.every(Boolean),'M1 missing recovery question');
 const pos=qs.findIndex(x=>x.id===old.id),started=Date.now()-120000;
 assert(pos>=0,'M1 previous revision must be in the recovery fixture');
 const saved=r.serializeBank({id:'p0-m1-archive',qs,orders:qs.map(x=>[...x.options].reverse()),answers:{[pos]:'A'},flags:[pos,0],pos,timed:true,started,end:started+3600000,source:'bank',form:'M1'});
 assert.equal(r.restoreBankDraft(saved,liveQuestions),null);
 const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,liveQuestions,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,liveQuestions,[])),null);
}
console.log('PASS: explicit M1 copy condition, old revision recovery and missing archive rejection');

/* Intensive stage 11: exact archived revisions and restore of a saved practice session. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const recovery=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const ids=["Q-D1-037","Q-D1-069","Q-D1-070","Q-D1-079","Q-D2-029","Q-D3-009"];
 const qs=ids.map(id=>bilingualArchive.find(q=>q.id===id));
 assert(qs.every(Boolean));
 const current=ids.map(id=>liveById.get(id));
 for(let i=0;i<ids.length;i++)assert.notEqual(recovery.questionRevision(qs[i]),recovery.questionRevision(current[i]));
 const session={id:'stage11-practice',qs,orders:qs.map(q=>[q.options[2],q.options[0],q.options[3],q.options[1]]),answers:{0:qs[0].answer,3:qs[3].options[1].id},flags:[1,4],pos:3,timed:false,started:Date.now()-60000,end:0,source:'bank'};
 const saved=recovery.serializeBank(session);assert(saved);
 assert.equal(recovery.restoreBankDraft(saved,current),null);
 const restored=recovery.restoreBankDraft(saved,recovery.priorRevisionPool(saved,current,bilingualArchive));assert(restored);
 assert.deepEqual(recovery.serializeBank(restored),saved);
 console.log('PASS: stage 11 exact archived practice revisions and draft round-trip');
}

/* Intensive stage 12: preserve exact earlier question revisions. */
{
 const ids=["Q-D2-021","Q-D2-031","Q-D2-036","Q-D2-039","Q-D2-042","Q-D2-043","Q-D2-045"];
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const recovery=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const qs=ids.map(id=>bilingualArchive.find(q=>q.id===id));assert(qs.every(Boolean));
 const current=ids.map(id=>liveById.get(id));
 const session={id:'stage12-practice',qs,orders:qs.map(q=>[q.options[2],q.options[0],q.options[3],q.options[1]]),answers:{0:qs[0].answer},flags:[1],pos:2,timed:false,started:Date.now()-60000,end:0,source:'bank'};
 const saved=recovery.serializeBank(session);assert(saved);assert.equal(recovery.restoreBankDraft(saved,current),null);
 const restored=recovery.restoreBankDraft(saved,recovery.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(recovery.serializeBank(restored),saved);
 console.log('PASS: stage 12 exact archived practice revisions and draft round-trip');
}

/* Intensive stage 14: archive exact old practice revisions and round-trip. */
{
 const ids=["Q-D2-060","Q-D2-061","Q-D2-063","Q-D2-066","Q-D2-070","Q-D2-072"];
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const qs=ids.map(id=>bilingualArchive.find(q=>q.id===id));const current=ids.map(id=>liveById.get(id));assert(qs.every(Boolean));
 const saved=r.serializeBank({id:'stage14-practice',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,2:qs[2].answer},flags:[1,4],pos:3,timed:false,started:Date.now()-60000,end:0,source:'bank'});
 assert(saved);assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 console.log('PASS: stage 14 previous revisions and complete practice-draft round trip');
}

/* Intensive stage 15 — recover old D3 wording with exact saved draft identity. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const old=bilingualArchive.find(q=>q.id==='Q-D3-016'),current=liveById.get('Q-D3-016');assert(old&&current);assert.notEqual(r.questionRevision(old),r.questionRevision(current));
 const saved=r.serializeBank({id:'stage15-d3-practice',qs:[old],orders:[[...old.options].reverse()],answers:{0:old.answer},flags:[0],pos:0,timed:false,started:Date.now()-1000,end:0,source:'bank'});
 assert.equal(r.restoreBankDraft(saved,[current]),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,[current],bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 console.log('PASS: stage 15 D3 archived wording preserves saved practice identity');
}

/* Intensive stage 15 — three additional D3 wording revisions. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const ids=["Q-D3-057","Q-D3-059","Q-D3-067"],qs=ids.map(id=>bilingualArchive.find(q=>q.id===id)),current=ids.map(id=>liveById.get(id));assert(qs.every(Boolean));
 const saved=r.serializeBank({id:'stage15-d3-final',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,2:qs[2].answer},flags:[1],pos:2,timed:false,started:Date.now()-1000,end:0,source:'bank'});
 assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
}

/* Intensive stage 16: D4 previous wording remains recoverable. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const ids=["Q-D4-029","Q-D4-063"],qs=ids.map(id=>bilingualArchive.find(q=>q.id===id)),current=ids.map(id=>liveById.get(id));assert(qs.every(Boolean));
 const saved=r.serializeBank({id:'stage16-d4-prior',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer},flags:[1],pos:1,timed:false,started:Date.now()-1000,end:0,source:'bank'});
 assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
}

/* Intensive stage 19: exact archived M1 revisions and corrected bilingual negation. */
for(const id of ["QM-01-041","QM-01-042","QM-01-045","QM-01-046"])assert(bilingualArchive.some(q=>q.id===id),id+' stage19 previous revision missing');
assert(liveById.get('QM-01-042').options.find(o=>o.id==='C').textKo.includes('기능은 아니다'));

/* Intensive stage 20: exact archived M2 revisions and technical conditions. */
for(const id of ["QM-02-017","QM-02-023","QM-02-029","QM-02-039","QM-02-045","QM-02-054"])assert(bilingualArchive.some(q=>q.id===id),id+' stage20 previous revision missing');
assert(liveById.get('QM-02-023').options.find(o=>o.id==='A').text.includes('through that arc'));
assert(liveById.get('QM-02-029').stem.includes('actual scenegraph instance'));
assert(liveById.get('QM-02-054').options.find(o=>o.id==='B').text.includes('Core Specification'));

/* Intensive stage 22: exact prior revision recovery for M4/M5. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M4','M5']){
  const ids=["QM-04-021","QM-04-045","QM-04-051","QM-04-053","QM-05-003"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));
  const current=Array.from(liveById.values()).filter(q=>q.id.startsWith('QM-0'+form.slice(1)+'-')).sort((a,b)=>a.id.localeCompare(b.id));assert.equal(current.length,55);
  const qs=current.map(q=>ids.includes(q.id)?bilingualArchive.filter(x=>x.id===q.id).slice(-1)[0]:q);assert(qs.every(Boolean));const pos=qs.findIndex(q=>ids.includes(q.id));assert(pos>=0);const now=Date.now();
  const saved=r.serializeBank({id:'stage22-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 }
}

/* Intensive stage 23: exact previous revision recovery for M5/M6. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M5','M6']){
  const ids=["QM-05-018","QM-05-020","QM-05-053","QM-06-014"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));
  const current=Array.from(liveById.values()).filter(q=>q.id.startsWith('QM-0'+form.slice(1)+'-')).sort((a,b)=>a.id.localeCompare(b.id));assert.equal(current.length,55);
  const qs=current.map(q=>ids.includes(q.id)?bilingualArchive.filter(x=>x.id===q.id).slice(-1)[0]:q);assert(qs.every(Boolean));const pos=qs.findIndex(q=>ids.includes(q.id));assert(pos>=0);const now=Date.now();
  const saved=r.serializeBank({id:'stage23-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 }
}

/* Intensive stage 24: exact prior M6/M7 revisions and timed draft recovery. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M6','M7']){
  const ids=["QM-06-027","QM-06-037","QM-06-045","QM-06-055","QM-07-001","QM-07-009"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));
  const current=Array.from(liveById.values()).filter(q=>q.id.startsWith('QM-0'+form.slice(1)+'-')).sort((a,b)=>a.id.localeCompare(b.id));assert.equal(current.length,55);
  const qs=current.map(q=>ids.includes(q.id)?bilingualArchive.filter(x=>x.id===q.id).slice(-1)[0]:q);assert(qs.every(Boolean));const pos=qs.findIndex(q=>ids.includes(q.id));assert(pos>=0);const now=Date.now();
  const saved=r.serializeBank({id:'stage24-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 }
 assert(liveById.get('QM-07-001').options.find(o=>o.correct).text.includes('loaded, defined, non-abstract'));
}

/* Intensive stage 25: exact prior M7/M8 revisions and timed draft recovery. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M7','M8']){
  const ids=["QM-07-010","QM-07-012","QM-07-013","QM-07-016","QM-07-018","QM-07-019","QM-07-020","QM-07-023","QM-07-024","QM-07-027","QM-07-031","QM-07-035","QM-07-038","QM-07-041","QM-07-043","QM-07-045","QM-07-046","QM-07-052","QM-07-053","QM-08-010"].filter(id=>id.startsWith('QM-0'+form.slice(1)+'-'));
  const current=Array.from(liveById.values()).filter(q=>q.id.startsWith('QM-0'+form.slice(1)+'-')).sort((a,b)=>a.id.localeCompare(b.id));assert.equal(current.length,55);
  const qs=current.map(q=>ids.includes(q.id)?bilingualArchive.filter(x=>x.id===q.id).slice(-1)[0]:q);assert(qs.every(Boolean));const pos=qs.findIndex(q=>ids.includes(q.id));assert(pos>=0);const now=Date.now();
  const saved=r.serializeBank({id:'stage25-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 }
 assert(liveById.get('QM-07-041').stem.includes('no site-level up-axis override'));
 assert(liveById.get('QM-07-052').stem.includes('actual instances'));
}

/* Intensive stage 26: exact prior M8/M9/M10 revisions and timed draft recovery. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M8','M9','M10']){
  const ids=["QM-08-012","QM-08-014","QM-08-018","QM-08-019","QM-08-021","QM-08-026","QM-08-034","QM-08-038","QM-08-053","QM-09-013","QM-09-017","QM-10-013"].filter(id=>id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-'));
  const current=Array.from(liveById.values()).filter(q=>q.id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-')).sort((a,b)=>a.id.localeCompare(b.id));assert.equal(current.length,55);
  const qs=current.map(q=>ids.includes(q.id)?bilingualArchive.filter(x=>x.id===q.id).slice(-1)[0]:q);assert(qs.every(Boolean));const pos=qs.findIndex(q=>ids.includes(q.id));assert(pos>=0);const now=Date.now();
  const saved=r.serializeBank({id:'stage26-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 }
}

/* Intensive stage 27: exact prior M9/M10 revisions and timed draft recovery. */
{
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const form of ['M9','M10']){
  const ids=["QM-09-018","QM-09-020","QM-09-024","QM-09-032","QM-09-035","QM-09-041","QM-09-045","QM-09-052","QM-10-023","QM-10-027","QM-10-037","QM-10-046","QM-10-048","QM-10-053","QM-10-055"].filter(id=>id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-'));
  const current=Array.from(liveById.values()).filter(q=>q.id.startsWith('QM-'+form.slice(1).padStart(2,'0')+'-')).sort((a,b)=>a.id.localeCompare(b.id));assert.equal(current.length,55);
  const qs=current.map(q=>ids.includes(q.id)?bilingualArchive.filter(x=>x.id===q.id).slice(-1)[0]:q);assert(qs.every(Boolean));const pos=qs.findIndex(q=>ids.includes(q.id));assert(pos>=0);const now=Date.now();
  const saved=r.serializeBank({id:'stage27-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer,[pos]:qs[pos].answer},flags:[0,pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert.equal(r.restoreBankDraft(saved,current),null);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,current,bilingualArchive));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);
 }
}

/* Stage 27: enforce completed evidence ledger against active canonical questions and linked lessons. */
{
 const digest=value=>{let h=2166136261;const str=JSON.stringify(value);for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0');};
 const lines=readFileSync('docs/education-v4-stage17-review-ledger.csv','utf8').trimEnd().split(/\r?\n/);
 const rows=lines.slice(1).map(line=>Array.from(line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g),m=>m[1].replace(/""/g,'"')));
 assert.equal(rows.length,850);assert.equal(new Set(rows.map(r=>r[0])).size,850);
 for(const r of rows){
  assert.equal(r.length,13);const q=liveById.get(r[0]);assert(q,r[0]);
  assert.equal(r[5].padStart(8,'0'),digest(q),q.id+' ledger question fingerprint');
  assert.equal(r[6].padStart(8,'0'),digest(q.lessonIds.map(id=>lessonById.get(id))),q.id+' ledger lesson fingerprint');
  assert.equal(r[4],q.answer);assert.equal(r[8],'targeted_review_recorded');assert(r[9]&&r[10],q.id+' missing evidence');
  assert.equal(r[11],q.id.startsWith('QM-')?'not_applicable_timed':'targeted_review_recorded');
 }
 assert.equal(rows.filter(r=>r[11]==='targeted_review_recorded').length,300);
 assert.equal(new Set(bilingualArchive.map(q=>q.id+':'+ctx.questionRevision(q))).size,149);
 const q=liveById.get('QM-08-012');assert(q.stem.includes('Neither timeCodesPerSecond nor framesPerSecond'));assert(q.stemKo.includes('framesPerSecond'));assert(q.explanationKo.includes('기본 24'));
 console.log('PASS: 850 semantic evidence records, 300 help records, question/lesson fingerprints and 149 unique archived revisions');
}

/* Stage 28: full help ledger fingerprint and per-revision restoration. */
{
 const digest=value=>{let h=2166136261;const str=JSON.stringify(value);for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0');};
 const rows=readFileSync('docs/education-v4-stage17-review-ledger.csv','utf8').trimEnd().split(/\r?\n/).slice(1).map(line=>Array.from(line.matchAll(/"((?:[^"]|"")*)"(?:,|$)/g),m=>m[1].replace(/""/g,'"')));
 const hints=helpMap('focusedHintsByQuestion');
 const concepts=helpMap('questionConceptByItem');
 for(const row of rows.filter(row=>row[11]==='targeted_review_recorded')){
  const q=liveById.get(row[0]);assert.equal(hints[q.id][0],q.stem);assert.equal(concepts[q.id][0],q.stem);
  assert.equal(row[12].padStart(8,'0'),digest([hints[q.id],concepts[q.id]]),q.id+' help fingerprint');
 }
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const live=Array.from(liveById.values());
 for(const old of bilingualArchive){
  const timed=old.id.startsWith('QM-'),form=timed?'M'+Number(old.id.slice(3,5)):null;
  const qs=timed?live.filter(q=>q.id.startsWith(old.id.slice(0,6))).sort((a,b)=>a.id.localeCompare(b.id)).map(q=>q.id===old.id?old:q):[old];
  assert.equal(qs.length,timed?55:1);const pos=qs.findIndex(q=>q.id===old.id),now=Date.now();
  const saved=r.serializeBank({id:'stage28-archive',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:old.answer},flags:[pos],pos,timed,started:now,end:timed?now+3600000:0,source:'bank',form});
  assert(saved,old.id);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,bilingualArchive));
  assert(restored,old.id);assert.deepEqual(r.serializeBank(restored),saved,old.id);
 }
 const curriculum=JSON.parse(readFileSync('content/curriculum.json','utf8'));
 assert.deepEqual(curriculum.domains.map(d=>[d.id,d.weightPercent,d.objectives.length]),[['D1',27,7],['D2',26,7],['D3',24,8],['D4',23,8]]);
 const objectiveIds=new Set(live.map(q=>q.objectiveId));
 assert.equal(objectiveIds.size,30);
 for(const d of curriculum.domains)for(const o of d.objectives)assert(objectiveIds.has(o.id),o.id);
 console.log('PASS: all 300 help fingerprints, every archived revision recovery, 30 objective coverage and official domain weights');
}

/* Stage 30: dense reading cues must cover exact current source blocks, never stale text. */
{
 const cues=JSON.parse(html.match(/const beginnerLongBlockCues=(\{[^\n]+\});/)[1]);
 const all=Array.from(lessonById.values());let total=0;
 for(const l of all){const dense=l.explanationKo.split(/\n\s*\n/).filter(p=>p.length>300),items=cues[l.id]||[];assert.deepEqual(items.map(x=>x.source),dense,l.id);assert(items.every(x=>x.ko.trim()&&x.en.trim()),l.id);total+=items.length;}
 assert.equal(total,20);
 assert(html.includes("beginnerLongBlockMarkup(l,languageMode())+readerDetailOutline"));
 assert(html.includes("lessonRow(x.l,x.i)+beginnerReviewBridge(x.l,languageMode())"));
 const source=html.slice(html.indexOf('const beginnerLongBlockCues='),html.indexOf('function beginnerPrimerMarkup('));
 const f=new Function('highlightSource','esc','beginnerGuideLabel','beginnerGuidePair','beginnerPrimerData',source+';return {beginnerLongBlockMarkup,beginnerReviewBridge}')(l=>l.explanationKo,String,(ko,en,mode)=>mode==='en'?en:mode==='ko'?ko:en+' '+ko,(ko,en,mode)=>mode==='en'?en:mode==='ko'?ko:en+' '+ko,{});
 for(const l of all){assert.equal(f.beginnerLongBlockMarkup({...l,explanationKo:'changed source'},'both'),'');for(const mode of ['ko','en','both']){const v=f.beginnerLongBlockMarkup(l,mode);assert.equal((v.match(/class="beginner-long-block-item"/g)||[]).length,(cues[l.id]||[]).length,l.id);}}
 console.log('PASS: stage30 exact-source bilingual dense passage coverage and stale guard');
}

/* Stage 31: exact archives and safe highlight fallback. */
{
 for(const id of ['QM-01-021','QM-02-013','Q-D4-052'])assert(bilingualArchive.some(q=>q.id===id),id);
 assert(liveById.get('QM-01-021').stem.includes('locally defined')&&liveById.get('QM-01-021').stem.includes('sole source'));
 assert(liveById.get('QM-02-013').stem.includes('floating-point')&&liveById.get('QM-02-013').stem.includes('linear interpolation'));
 assert(liveById.get('Q-D4-052').stem.includes('installed, available and compatible'));
 assert(lessonById.get('L-D1-01').keyPointsEn.some(x=>x.includes('GetRootLayer()')));
 assert(lessonById.get('L-D3-03').keyPointsEn[2].includes('unless dependencies are migrated'));
 assert(lessonById.get('L-D3-07').keyPointsEn[0].includes('stage-level'));
 assert(lessonById.get('L-D4-02').keyPointsEn[1].includes('Hydra 2'));
 const src=html.slice(html.indexOf('function resolveHighlightRange('),html.indexOf('function highlightedText('));
 const resolve=new Function(src+';return resolveHighlightRange')();
 const old='Downstream overrides are keyed by prim path; changing a public path breaks them silently.';
 const x={lesson:'L-D3-03',field:'point-0',start:0,end:old.length,quote:old};
 assert.equal(resolve(lessonById.get(x.lesson).keyPointsEn[0],x),null);
 assert.equal(x.quote,old);
 const q='Downstream overrides',oldPartial={...x,end:q.length,quote:q};
 assert.equal(resolve(lessonById.get(x.lesson).keyPointsEn[0],oldPartial).start,0);
 assert(html.includes('저장한 문장은 보존됩니다.'));
 console.log('PASS: stage31 corrected conditions, preserved prior revisions and safe highlight fallback');
}

/* Stage 34: short literal answer names must not be revealed by pre-answer concepts or cues. */
{
 const hints=helpMap('focusedHintsByQuestion');
 const concepts=helpMap('questionConceptByItem');
 for(const [id,answer] of Object.entries({'Q-D2-055':'Relocates','Q-D3-070':'PointInstancer','Q-D4-009':'Storm','Q-D4-051':'UsdImaging'})){
  const q=liveById.get(id);assert.equal(q.options.find(o=>o.correct).text,answer,id);
  const fields=[...hints[id].slice(1),...concepts[id].slice(1)];
  assert(fields.every(v=>!v.toLowerCase().includes(answer.toLowerCase())),id+' pre-answer literal leak');
 }
 const curriculum=read('content/curriculum.json');
 const domains=new Map(curriculum.domains.flatMap(d=>d.objectives.map(o=>[o.id,d.id])));
 const sources=new Set(read('content/sources.json').sources.map(s=>s.id));
 for(const q of liveById.values()){
  assert.equal(domains.get(q.objectiveId),q.domainId,q.id);
  assert(q.sourceIds.length&&q.sourceIds.every(id=>sources.has(id)),q.id+' sources');
 }
 for(const l of lessons){
  assert(l.objectiveIds.every(id=>domains.get(id)===l.domainId),l.id);
  assert(l.sourceIds.length&&l.sourceIds.every(id=>sources.has(id)),l.id+' sources');
  assert(l.questionIds.every(id=>liveById.has(id)),l.id+' question links');
 }
 for(const set of definition.sets){
  assert.equal(set.durationMinutes,60,set.id);
  const expectedDifficulty=({"M2":{"Beginner":18,"Intermediate":27,"Advanced":10},"M9":{"Beginner":18,"Intermediate":27,"Advanced":10},"M10":{"Beginner":17,"Intermediate":28,"Advanced":10}})[set.id]||{Beginner:17,Intermediate:27,Advanced:11};
  assert.deepEqual(set.difficultyCounts,expectedDifficulty,set.id+' approved difficulty counts');
  for(const [label,n] of Object.entries(expectedDifficulty)){
   assert.equal(set.questionIds.map(id=>liveById.get(id)).filter(q=>q.difficulty===label).length,n,set.id+' '+label);
  }
 }
 assert.equal(new Set(lessons.flatMap(l=>l.codeExamples.map(c=>c.id))).size,53);
 console.log('PASS: stage34 four neutral pre-answer concepts, source and objective links, exam duration and difficulty tags, unique example IDs');
}

/* Stage 35: scan all practice cues for normalized full answer text in either language.
 * This is a lexical guard, not a semantic leakage proof. */
{
 const hints=helpMap('focusedHintsByQuestion');
 const concepts=helpMap('questionConceptByItem');
 const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 let count=0;
 for(const q of merged.practice){
  const correct=q.options.find(o=>o.correct);
  const answers=[correct.text,correct.textKo].map(norm).filter(t=>t.length>=3);
  const fields=[...hints[q.id].slice(1),...concepts[q.id].slice(1)].map(norm);
  for(const answer of answers)assert(fields.every(v=>!(' '+v+' ').includes(' '+answer+' ')),q.id+' normalized answer leak');
  count++;
 }
 assert.equal(count,300);
 console.log('PASS: stage35 normalized bilingual full-option leakage guard for 300 practice items');
}

// v5.7: retain immutable 149-entry archive and independently restore both immediately previous revisions.
{
 const prior=read('content/associate-v2/questions.previous-v57-20261216.json').questions;assert.equal(prior.length,2);assert.deepEqual(prior.map(q=>q.id),['QM-02-027','QM-08-026']);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-v57-20261216.json',2)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-v57-20261216.json'));
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const live=Array.from(liveById.values()),archives=[...bilingualArchive,...prior];assert.equal(new Set(archives.map(q=>q.id+':'+r.questionRevision(q))).size,151);
 for(const old of prior){const q=liveById.get(old.id);assert.equal(q.answer,old.answer);assert.deepEqual(q.options.map(o=>[o.id,o.correct]),old.options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(q),r.questionRevision(old));
 const qs=live.filter(v=>v.id.startsWith(old.id.slice(0,6))).sort((a,b)=>a.id.localeCompare(b.id)).map(v=>v.id===old.id?old:v),pos=qs.findIndex(v=>v.id===old.id),now=Date.now();assert.equal(qs.length,55);
 const saved=r.serializeBank({id:'v57-wording-archive',qs,orders:qs.map(v=>[...v.options].reverse()),answers:{[pos]:old.answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:'M'+Number(old.id.slice(3,5))});assert(saved);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,archives));assert(restored);assert.deepEqual(r.serializeBank(restored),saved);}
 assert(liveById.get('QM-02-027').stem.includes('only source'));assert(liveById.get('QM-02-027').stem.includes('no subsequent load operation'));assert(liveById.get('QM-08-026').options.every(o=>o.text.toLowerCase().includes('placement override')&&o.textKo.includes('배치 오버라이드')));
 console.log('PASS: original 149 archived revisions retained plus two exact prior versions, current wording and both 55-question restoration scenarios');
}

// v5.9: preserve the recoverable revision identities of PR #135 and #140 without importing duplicate archives.
{
 const evidence=read('content/audit/nca-ofw/pr-135-140-revision-reconciliation-v59.json');
 assert.deepEqual(evidence.sources.map(s=>[s.pr,s.rows.length]),[[135,24],[140,22]]);
 const root='content/associate-v2/';
 const names=['questions.previous-20261212.json','questions.previous-round4-20261212.json','questions.previous-round7-20261212.json','questions.previous-bilingual-v4-20261215.json','questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-education-effect-stage4-20261217.json','questions.previous-education-effect-stage5-20261217.json','questions.previous-education-effect-stage5b-20261217.json','questions.previous-education-effect-stage5c-20261217.json','questions.previous-education-effect-stage6a-20261217.json','questions.previous-education-effect-stage6b-20261217.json','questions.previous-mock-wording-20261223.json'];
 const all=names.flatMap(n=>read(root+n).questions),live=Array.from(liveById.values());
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 for(const source of evidence.sources){
  assert.equal(new Set(source.rows.map(q=>q.id+':'+q.revision)).size,source.rows.length);
  for(const row of source.rows){
   const current=liveById.get(row.id);assert(current,row.id);assert.equal(current.answer,row.answer);assert.deepEqual(current.options.map(o=>[o.id,o.correct]),row.options);
   const previous=all.find(q=>q.id===row.id&&r.questionRevision(q)===row.revision)||(r.questionRevision(current)===row.revision?current:null);assert(previous,row.id+' missing original PR revision');
   const timed=row.id.startsWith('QM-'),form=timed?'M'+Number(row.id.slice(3,5)):null;
   const qs=timed?live.filter(q=>q.id.startsWith(row.id.slice(0,6))).map(q=>q.id===row.id?previous:q):[previous];
   if(timed)assert.equal(qs.length,55);const pos=qs.findIndex(q=>q.id===row.id),now=Date.now();
   const saved=r.serializeBank({id:'pr-revision-v59',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:row.answer},flags:[pos],pos,timed,started:now,end:timed?now+3600000:0,source:'bank',form});assert(saved,row.id);
   const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,all));assert(restored,row.id+' restore');assert.deepEqual(r.serializeBank(restored),saved,row.id+' exact serialized round trip');
  }
 }
 console.log('PASS: all 46 PR #135/#140 revision occurrences remain recoverable with original answer/order identity and serialized draft round trip');
}

// v6.0: audit inactive M1/M2 duplicates and prove old revision recovery without importing them.
{
 const evidence=read('content/audit/nca-ofw/mock-duplicate-reconciliation-v60.json');
 const root='content/associate-v2/';
 const names=['questions.previous-20261212.json','questions.previous-round4-20261212.json','questions.previous-round7-20261212.json','questions.previous-bilingual-v4-20261215.json','questions.previous-v57-20261216.json','questions.previous-v65-20261216.json'];
 const packs=names.map(n=>read(root+n).questions),archives=packs.flat(),live=Array.from(liveById.values());
 const src=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
 const r=new Function(src+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const sig=q=>[q.id,q.stem,q.stemKo,q.answer,q.options.map(o=>[o.id,o.text,o.textKo])];
 const equal=(a,b)=>{try{assert.deepEqual(a,b);return true;}catch{return false;}};
 const diff=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].sort().filter(k=>!equal(a[k],b[k]));
 const expansionById=new Map(fullMock.map(q=>[q.id,q]));
 const actual=exam.map(q=>{
  const x=expansionById.get(q.id);assert(x,q.id+' inactive duplicate missing');assert.deepEqual(liveById.get(q.id),q,q.id+' canonical precedence');
  const canonicalRevision=r.questionRevision(q),inactiveRevision=r.questionRevision(x);
  const fields=diff(q,x),optionFields=q.options.flatMap((o,i)=>diff(o,x.options[i]).map(k=>o.id+'.'+k));
  const orderedIdentity=equal(q.options.map(o=>[o.id,o.correct]),x.options.map(o=>[o.id,o.correct]));assert(orderedIdentity,q.id+' answer/order changed');assert.equal(q.answer,x.answer);
  const archiveSources=!equal(sig(q),sig(x))?names.filter((n,i)=>packs[i].some(y=>equal(sig(y),sig(x)))):[];
  if(!equal(sig(q),sig(x))){
   assert.notEqual(canonicalRevision,inactiveRevision,q.id+' revision collision');assert(archiveSources.length,q.id+' inactive revision not archived');
   const form='M'+Number(q.id.slice(3,5)),items=live.filter(v=>v.id.startsWith(q.id.slice(0,6))).map(v=>v.id===q.id?x:v);
   assert.equal(items.length,55);const pos=items.findIndex(v=>v.id===q.id),now=Date.now();
   const saved=r.serializeBank({id:'v60-inactive-revision',qs:items,orders:items.map(v=>[...v.options].reverse()),answers:{[pos]:x.answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
   assert(saved,q.id);const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,archives));assert(restored,q.id+' restore');assert.deepEqual(sig(restored.qs[pos]),sig(x));assert.deepEqual(r.serializeBank(restored),saved,q.id+' serialized round trip');
  }
  return {id:q.id,fields,optionFields,canonicalRevision,inactiveRevision,answer:q.answer,orderedIdentity,archiveSources};
 });
 const approvedId='QM-02-052',prior=read('content/associate-v2/questions.previous-education-effect-stage5c-20261217.json').questions[0],historical=evidence.rows.find(q=>q.id===approvedId);
 assert.equal(prior.id,approvedId);assert(historical);assert.equal(r.questionRevision(prior),historical.canonicalRevision);assert.equal(historical.canonicalRevision,historical.inactiveRevision);assert.deepEqual(historical.fields,[]);assert.deepEqual(historical.optionFields,[]);assert.equal(historical.answer,prior.answer);
 const approvedCurrent=liveById.get(approvedId);assert.equal(r.questionRevision(approvedCurrent),'5ee3da4c');assert.deepEqual(approvedCurrent,expansionById.get(approvedId));
 const stage6Ids=["QM-02-004","QM-02-047","QM-02-051"],stage6Old=read('content/associate-v2/questions.previous-education-effect-stage6b-20261217.json').questions,stage6Inactive=read('content/audit/nca-ofw/stage6b-inactive-m2-prior.json').questions;
 const stage6Revisions={"QM-02-004":"3345381d","QM-02-047":"504b5b27","QM-02-051":"c6732c9f"};
 for(const id of stage6Ids){
  const before=stage6Old.find(q=>q.id===id),beforeInactive=stage6Inactive.find(q=>q.id===id),row=evidence.rows.find(q=>q.id===id),now=liveById.get(id);
  assert(before&&beforeInactive&&row&&now,id);
  assert.equal(r.questionRevision(before),row.canonicalRevision);assert.equal(r.questionRevision(beforeInactive),row.inactiveRevision);
  assert.deepEqual(diff(before,beforeInactive),row.fields);assert.deepEqual(before.options.flatMap((o,i)=>diff(o,beforeInactive.options[i]).map(k=>o.id+'.'+k)),row.optionFields);
  assert.equal(before.answer,row.answer);assert.deepEqual(before.options.map(o=>[o.id,o.correct]),beforeInactive.options.map(o=>[o.id,o.correct]));
  assert.equal(r.questionRevision(now),stage6Revisions[id]);assert.deepEqual(now,expansionById.get(id));
 }
 // 2026-12-23 distractor wording: exact prior canonical and inactive records still match the v6.0 evidence; both copies now share one text.
 const wordingOld=read('content/associate-v2/questions.previous-mock-wording-20261223.json').questions.filter(q=>/^QM-0[12]-/.test(q.id)),wordingInactive=read('content/audit/nca-ofw/mock-wording-20261223-inactive-prior.json').questions;
 assert.deepEqual(wordingInactive.map(q=>q.id),wordingOld.map(q=>q.id));const wordingIds=new Set(wordingOld.map(q=>q.id));
 for(const [i,before] of wordingOld.entries()){
  const beforeInactive=wordingInactive[i],row=evidence.rows.find(q=>q.id===before.id),now=liveById.get(before.id);assert(row&&now,before.id);
  assert.equal(r.questionRevision(before),row.canonicalRevision);assert.equal(r.questionRevision(beforeInactive),row.inactiveRevision);
  assert.deepEqual(diff(before,beforeInactive),row.fields);assert.deepEqual(before.options.flatMap((o,j)=>diff(o,beforeInactive.options[j]).map(k=>o.id+'.'+k)),row.optionFields);
  assert.equal(before.answer,row.answer);assert.deepEqual(now,expansionById.get(before.id));
  assert([...archives,...wordingOld].some(q=>equal(sig(q),sig(beforeInactive))),before.id+' inactive revision not archived');
 }
 const expected=evidence.rows.map(row=>wordingIds.has(row.id)?{...row,fields:[],optionFields:[],canonicalRevision:r.questionRevision(liveById.get(row.id)),inactiveRevision:r.questionRevision(liveById.get(row.id)),archiveSources:[]}:row.id===approvedId?{...row,canonicalRevision:r.questionRevision(approvedCurrent),inactiveRevision:r.questionRevision(approvedCurrent)}:stage6Ids.includes(row.id)?{...row,fields:[],optionFields:[],canonicalRevision:stage6Revisions[row.id],inactiveRevision:stage6Revisions[row.id],archiveSources:[]}:row);
 assert.deepEqual(actual,expected,'M1/M2 duplicate dispositions changed beyond explicitly archived stage5c revision');
 assert.equal(actual.length,110);assert.equal(evidence.rows.filter(q=>q.fields.length).length,95);assert.equal(actual.filter(q=>q.fields.length).length,42);assert.equal(evidence.rows.filter(q=>q.canonicalRevision!==q.inactiveRevision).length,11);assert.equal(actual.filter(q=>q.canonicalRevision!==q.inactiveRevision).length,2);
 console.log('PASS: 110 M1/M2 duplicate dispositions, 42 remaining field differences, 2 inactive revision recoveries with exact serialized draft round trip');
}

// v6.5: preserve the immediately previous practice question revision separately.
{
 const old=read('content/associate-v2/questions.previous-v65-20261216.json').questions[0],current=liveById.get(old.id);assert.equal(old.id,'Q-D2-061');assert.equal(current.answer,old.answer);assert.deepEqual(current.options,old.options);assert(!/inherits/i.test(current.stem));assert(!/상속|인헤릿/.test(current.stemKo));
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();const archives=[...bilingualArchive,...read('content/associate-v2/questions.previous-v57-20261216.json').questions,old];assert.equal(new Set(archives.map(q=>q.id+':'+r.questionRevision(q))).size,152);
 const draft=r.serializeBank({id:'v65-old-practice',qs:[old],orders:[[...old.options].reverse()],answers:{0:old.answer},flags:[0],pos:0,timed:false,started:Date.now(),end:0,source:'bank'});assert(draft);assert.equal(r.restoreBankDraft(draft,[current]),null);const restored=r.restoreBankDraft(draft,r.priorRevisionPool(draft,[current],archives));assert(restored);assert.deepEqual(r.serializeBank(restored),draft);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-v65-20261216.json',1)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-v65-20261216.json'));console.log('PASS: 151 prior versions plus exact v6.5 archived practice revision and draft round-trip');
}

// v7.0: exact two previous practice revisions, preserved 152 existing versions.
{
 const prior=read('content/associate-v2/questions.previous-v70-20261216.json').questions;assert.deepEqual(prior.map(q=>q.id),['Q-D4-053','Q-D4-062']);
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const archives=[...bilingualArchive,...read('content/associate-v2/questions.previous-v57-20261216.json').questions,...read('content/associate-v2/questions.previous-v65-20261216.json').questions,...prior];
 assert.equal(new Set(archives.map(q=>q.id+':'+r.questionRevision(q))).size,154);
 const current=prior.map(q=>liveById.get(q.id));
 for(let i=0;i<prior.length;i++){assert.equal(current[i].answer,prior[i].answer);assert.deepEqual(current[i].options.map(o=>[o.id,o.correct]),prior[i].options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current[i]),r.questionRevision(prior[i]));}
 const draft=r.serializeBank({id:'v70-old-practice',qs:prior,orders:prior.map(q=>[...q.options].reverse()),answers:{0:prior[0].answer,1:prior[1].answer},flags:[1],pos:1,timed:false,started:Date.now(),end:0,source:'bank'});
 assert(draft);assert.equal(r.restoreBankDraft(draft,current),null);const restored=r.restoreBankDraft(draft,r.priorRevisionPool(draft,current,archives));assert(restored);assert.deepEqual(restored.qs,prior);assert.deepEqual(r.serializeBank(restored),draft);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-v70-20261216.json',2)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-v70-20261216.json'));
 console.log('PASS: 154 archived revisions, two v7.0 exact old practice questions and serialized recovery');
}

// v7.2: Hydra source precision and dependent reader/help text.
{
 const l=lessonById.get('L-D4-02');assert(l);
 assert(l.summaryEn.includes('version- and build-dependent')&&l.summaryEn.includes('adapters for legacy delegates'));
 assert(l.keyPointsEn[2].includes('Embree is optional')&&l.keyPointsEn[4].includes('separately'));
 assert(l.explanationKo.includes('버전·빌드에 따라')&&l.explanationKo.includes('선택 빌드 항목')&&l.explanationKo.includes('어댑터'));
 assert(!l.explanationKo.includes('HdTiny도 들어 있습니다.')&&!l.explanationKo.includes('델리게이트는 읽기만 합니다.'));
 assert(l.learningPath.core.en.includes('compatible plugins')&&l.learningPath.core.ko.includes('실제 설치와 호환 여부'));
 const quick=JSON.parse(html.match(/const questionConceptByLesson=(\{[^\n]+\});/)[1]);assert.equal(quick[l.id].summary,l.summaryKo.slice(0,2).join('\n'));
 const primers=JSON.parse(html.match(/const beginnerPrimerData=(\{[^\n]+\});/)[1]);assert(primers[l.id].tipEn.includes('compatible plugins')&&primers[l.id].tipKo.includes('설치·버전·빌드'));
 for(const [id,token] of [['L-D1-03','Stage.Export'],['L-D3-02','CAD-to-simulation'],['L-D3-04','unresolved paths'],['L-D4-03','display transforms'],['L-D4-05','Sdf file-format plugin'],['L-D4-08','December 17, 2025']])assert(lessonById.get(id).learningPath.core.en.includes(token),id);
 console.log('PASS: seven targeted lesson precision revisions, Hydra bilingual body, guided core, quick concept and primer');
}


// Education effect stage 3: exact archived mock revisions and affected round projections.
{
 const archive=read('content/associate-v2/questions.previous-education-effect-20261217.json').questions;
 assert.deepEqual(archive.map(q=>q.id),["QM-03-032","QM-04-018","QM-05-014","QM-06-033","QM-07-048","QM-08-039","QM-09-044","QM-10-032","QM-10-046","QM-06-014"]);
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const live=Array.from(liveById.values());
 const legacy=[...bilingualArchive,...read('content/associate-v2/questions.previous-v57-20261216.json').questions,...read('content/associate-v2/questions.previous-v65-20261216.json').questions,...read('content/associate-v2/questions.previous-v70-20261216.json').questions];
 assert.equal(new Set([...legacy,...archive].map(q=>q.id+':'+r.questionRevision(q))).size,164);
 const exactBefore=["300e4b47","cbdfd724","293d869","d1093c7a","2cb744a2","41b5127b","ae446b95","70b5ddb9","795a7bc1","b4295d0a"];
 assert.deepEqual(archive.map(q=>r.questionRevision(q)),exactBefore);
 for(const old of archive){const q=liveById.get(old.id);assert.equal(q.answer,old.answer);assert.deepEqual(q.options.map(o=>[o.id,o.correct]),old.options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(q),r.questionRevision(old));assert.equal(q.difficulty,old.difficulty);}
 for(const n of [3,4,5,6,7,8,9,10]){
  const form='M'+n,set=definition.sets.find(s=>s.id===form),current=set.questionIds.map(id=>liveById.get(id));
  assert.deepEqual(read('content/associate-v2/mock-rounds/20261214-v1/'+form+'.json').questions,current);
  const qs=current.map(q=>archive.find(a=>a.id===q.id)||q),pos=qs.findIndex((q,i)=>r.questionRevision(q)!==r.questionRevision(current[i])),now=Date.now();
  assert(pos>=0);const saved=r.serializeBank({id:'education-effect-stage3-'+form,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:qs[pos].answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form});
  assert(saved);assert.equal(r.restoreBankDraft(saved,current),null);assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,legacy)),null);
  const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,[...legacy,...archive]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),saved);
 }
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-20261217.json',10)"));
 assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-20261217.json'));
 console.log('PASS: stage3 ten exact prior revisions, eight mixed 55-item timed drafts, affected projections and unchanged keys');
}

// Education effect stage 4: exact old practice items and draft restore.
{
 const prior=read('content/associate-v2/questions.previous-education-effect-stage4-20261217.json').questions;
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 assert.deepEqual(prior.map(q=>q.id),["Q-D1-081","Q-D4-035","Q-D2-005","Q-D3-003","Q-D4-004","Q-D4-005","Q-D1-013","Q-D1-036"]);
 assert.deepEqual(prior.map(q=>r.questionRevision(q)),["26b84a35","6d395a98","8ec54d2d","8e2a6ffb","71720cb7","10813eee","33b34e2f","15594a06"]);
 const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};
 assert.deepEqual(prior.map(fp),["b3099222","bc8fbf65","93ae64b9","cdee3219","6a2e916f","93ca88ca","06a56f3b","d0daf934"]);
 const current=prior.map(q=>liveById.get(q.id));
 for(let i=0;i<prior.length;i++){assert.equal(current[i].answer,prior[i].answer);assert.equal(current[i].difficulty,prior[i].difficulty);assert.deepEqual(current[i].options.map(o=>[o.id,o.correct]),prior[i].options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current[i]),r.questionRevision(prior[i]));}
 const archives=[...bilingualArchive,...read('content/associate-v2/questions.previous-v57-20261216.json').questions,...read('content/associate-v2/questions.previous-v65-20261216.json').questions,...read('content/associate-v2/questions.previous-v70-20261216.json').questions,...read('content/associate-v2/questions.previous-education-effect-20261217.json').questions];
 assert.equal(new Set([...archives,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,172);
 const qs=prior.map((q,i)=>i%2?q:current[i]);
 const draft=r.serializeBank({id:'education-stage4-mixed-practice',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{1:qs[1].answer},flags:[1,3],pos:3,timed:false,started:Date.now(),end:0,source:'bank'});
 assert(draft);assert.equal(r.restoreBankDraft(draft,current),null);assert.equal(r.restoreBankDraft(draft,r.priorRevisionPool(draft,current,archives)),null);
 const restored=r.restoreBankDraft(draft,r.priorRevisionPool(draft,current,[...archives,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),draft);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-stage4-20261217.json',8)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-stage4-20261217.json'));
 console.log('PASS: stage4 eight exact prior practice questions and mixed revision draft round-trip');
}

// Education effect stage 5: exact old composition practice revisions.
{
 const prior=read('content/associate-v2/questions.previous-education-effect-stage5-20261217.json').questions;
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 assert.deepEqual(prior.map(q=>q.id),["Q-D2-004","Q-D2-024","Q-D2-042"]);
 assert.deepEqual(prior.map(q=>r.questionRevision(q)),["bc055a5b","34523d10","c4133cc7"]);
 const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};
 assert.deepEqual(prior.map(fp),["f0c3b0e2","c7edd7a5","4cccde2a"]);
 const current=prior.map(q=>liveById.get(q.id));
 for(let i=0;i<prior.length;i++){assert.equal(current[i].answer,prior[i].answer);assert.equal(current[i].difficulty,prior[i].difficulty);assert.deepEqual(current[i].options.map(o=>[o.id,o.correct]),prior[i].options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current[i]),r.questionRevision(prior[i]));}
 const archives=[...bilingualArchive,...['questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-v70-20261216.json','questions.previous-education-effect-20261217.json','questions.previous-education-effect-stage4-20261217.json'].flatMap(n=>read('content/associate-v2/'+n).questions)];
 assert.equal(new Set([...archives,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,175);
 const qs=[prior[0],current[1],prior[2]];
 const draft=r.serializeBank({id:'education-stage5-mixed-practice',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{0:qs[0].answer},flags:[2],pos:2,timed:false,started:Date.now(),end:0,source:'bank'});
 assert(draft);assert.equal(r.restoreBankDraft(draft,current),null);assert.equal(r.restoreBankDraft(draft,r.priorRevisionPool(draft,current,archives)),null);
 const restored=r.restoreBankDraft(draft,r.priorRevisionPool(draft,current,[...archives,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),draft);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-stage5-20261217.json',3)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-stage5-20261217.json'));
 console.log('PASS: stage5 three exact prior practice questions and mixed revision recovery');
}

// Stage 5b: exact prior practice revisions and mixed draft recovery.
{
 const prior=read('content/associate-v2/questions.previous-education-effect-stage5b-20261217.json').questions;
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 assert.deepEqual(prior.map(q=>q.id),["Q-D2-057","Q-D2-069","Q-D3-007","Q-D1-004","Q-D1-006","Q-D3-004"]);
 assert.deepEqual(prior.map(q=>r.questionRevision(q)),["d8d7f390","904e7c76","1a99d385","d59639b8","15b32b7b","88488ca4"]);
 const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};
 assert.deepEqual(prior.map(fp),["eac4f55d","08ace7bb","d8d08c4e","15490aed","116b632a","b6a94333"]);
 const current=prior.map(q=>liveById.get(q.id));
 for(let i=0;i<prior.length;i++){assert.equal(current[i].answer,prior[i].answer);assert.equal(current[i].difficulty,prior[i].difficulty);assert.deepEqual(current[i].options.map(o=>[o.id,o.correct]),prior[i].options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current[i]),r.questionRevision(prior[i]));}
 const archives=[...bilingualArchive,...['questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-v70-20261216.json','questions.previous-education-effect-20261217.json','questions.previous-education-effect-stage4-20261217.json','questions.previous-education-effect-stage5-20261217.json'].flatMap(n=>read('content/associate-v2/'+n).questions)];
 assert.equal(new Set([...archives,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,181);
 const qs=prior.map((q,i)=>i%2?q:current[i]),live=Array.from(liveById.values()),pos=1;
 const saved=r.serializeBank({id:'stage5b-practice',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:qs[pos].answer},flags:[pos],pos,timed:false,started:Date.now(),end:0,source:'bank'});
 assert(saved);assert.equal(r.restoreBankDraft(saved,live),null);assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,archives)),null);
 const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,[...archives,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),saved);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-stage5b-20261217.json',6)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-stage5b-20261217.json'));
 console.log('PASS: stage5b six exact prior practice revisions and mixed draft recovery');
}

// Stage 5c: M2 canonical/expansion/shard parity and exact old timed draft recovery.
{
 const prior=read('content/associate-v2/questions.previous-education-effect-stage5c-20261217.json').questions;assert.equal(prior.length,1);const old=prior[0];
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 assert.equal(r.questionRevision(old),'e07e4858');const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};assert.equal(fp(old),'f41c642c');
 const current=liveById.get(old.id);assert.equal(current.answer,old.answer);assert.equal(current.difficulty,old.difficulty);assert.deepEqual(current.options.map(o=>[o.id,o.correct]),old.options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current),r.questionRevision(old));
 const archives=[...bilingualArchive,...['questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-v70-20261216.json','questions.previous-education-effect-20261217.json','questions.previous-education-effect-stage4-20261217.json','questions.previous-education-effect-stage5-20261217.json','questions.previous-education-effect-stage5b-20261217.json'].flatMap(n=>read('content/associate-v2/'+n).questions)];
 assert.equal(new Set([...archives,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,182);
 const live=Array.from(liveById.values()),set=definition.sets.find(s=>s.id==='M2'),form=set.questionIds.map(id=>liveById.get(id));assert.deepEqual(read('content/associate-v2/mock-rounds/20261214-v1/M2.json').questions,form);assert.deepEqual(fullMock.find(q=>q.id===old.id),current);
 const qs=form.map(q=>q.id===old.id?old:q),pos=qs.findIndex(q=>q.id===old.id),now=Date.now();assert.equal(qs.length,55);assert(pos>=0);
 const saved=r.serializeBank({id:'stage5c-m2',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:old.answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:'M2'});
 assert(saved);assert.equal(r.restoreBankDraft(saved,live),null);assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,archives)),null);
 const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,[...archives,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),saved);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-stage5c-20261217.json',1)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-stage5c-20261217.json'));
 console.log('PASS: stage5c exact prior M2 revision, 55-item projection, canonical parity and mixed timed recovery');
}

// Stage 6a: exact prior practice revisions, including one difficulty reclassification.
{
 const prior=read('content/associate-v2/questions.previous-education-effect-stage6a-20261217.json').questions;
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 assert.deepEqual(prior.map(q=>q.id),["Q-D2-008","Q-D4-001","Q-D4-006","Q-D4-014","Q-D4-025","Q-D1-007","Q-D3-005","Q-D1-016","Q-D2-010","Q-D2-012"]);
 assert.deepEqual(prior.map(q=>r.questionRevision(q)),["470489f8","48f37181","6441d313","872885b8","17499219","8cf9c0fe","1982df4","7c7a2700","f143d37c","dc8445a"]);
 const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};assert.deepEqual(prior.map(fp),["fc309da3","5b20a27b","9ea74b84","b960ac4b","499a4e58","9b1ec30b","27e4e8af","9afc6baa","cd86425a","e241bb4f"]);
 const current=prior.map(q=>liveById.get(q.id));
 for(let i=0;i<prior.length;i++){assert.equal(current[i].answer,prior[i].answer);assert.equal(current[i].difficulty,i===0?'Intermediate':prior[i].difficulty);assert.deepEqual(current[i].options.map(o=>[o.id,o.correct]),prior[i].options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current[i]),r.questionRevision(prior[i]));}
 const archives=[...bilingualArchive,...['questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-v70-20261216.json','questions.previous-education-effect-20261217.json','questions.previous-education-effect-stage4-20261217.json','questions.previous-education-effect-stage5-20261217.json','questions.previous-education-effect-stage5b-20261217.json','questions.previous-education-effect-stage5c-20261217.json'].flatMap(n=>read('content/associate-v2/'+n).questions)];
 assert.equal(new Set([...archives,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,192);
 const qs=prior.map((q,i)=>i%2?current[i]:q),live=Array.from(liveById.values()),pos=0;
 const saved=r.serializeBank({id:'stage6a-practice',qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:qs[pos].answer},flags:[pos],pos,timed:false,started:Date.now(),end:0,source:'bank'});
 assert(saved);assert.equal(r.restoreBankDraft(saved,live),null);assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,archives)),null);
 const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,[...archives,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),saved);
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-stage6a-20261217.json',10)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-stage6a-20261217.json'));
 console.log('PASS: stage6a ten exact practice revisions and mixed draft recovery');
}

// Stage 6b: exact prior canonical and inactive M2 records, reclassification and timed draft recovery.
{
 const prior=read('content/associate-v2/questions.previous-education-effect-stage6b-20261217.json').questions;
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 assert.deepEqual(prior.map(q=>q.id),["QM-02-004","QM-09-007","QM-10-009","QM-02-047","QM-02-051","QM-04-017","QM-04-048"]);
 assert.deepEqual(prior.map(q=>r.questionRevision(q)),["c6c06d0e","c5a5fd03","6694191f","2fb4b9a9","e32a7e92","1dfb5e71","e5db1d66"]);
 const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};assert.deepEqual(prior.map(fp),["b18bd078","56dd4dc0","ea338744","05565131","59eae39c","e134de8d","a8925cac"]);assert.deepEqual(read('content/audit/nca-ofw/stage6b-inactive-m2-prior.json').questions.map(fp),["169ba21c","ce1293b3","5790caa5"]);
 const current=prior.map(q=>liveById.get(q.id)),labels={'QM-02-004':'Beginner','QM-09-007':'Beginner','QM-10-009':'Intermediate'};
 for(let i=0;i<prior.length;i++){assert.equal(current[i].answer,prior[i].answer);assert.equal(current[i].difficulty,labels[prior[i].id]||prior[i].difficulty);assert.deepEqual(current[i].options.map(o=>[o.id,o.correct]),prior[i].options.map(o=>[o.id,o.correct]));assert.notEqual(r.questionRevision(current[i]),r.questionRevision(prior[i]));}
 const archives=[...bilingualArchive,...['questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-v70-20261216.json','questions.previous-education-effect-20261217.json','questions.previous-education-effect-stage4-20261217.json','questions.previous-education-effect-stage5-20261217.json','questions.previous-education-effect-stage5b-20261217.json','questions.previous-education-effect-stage5c-20261217.json','questions.previous-education-effect-stage6a-20261217.json'].flatMap(n=>read('content/associate-v2/'+n).questions)];
 assert.equal(new Set([...archives,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,199);
 const live=Array.from(liveById.values());
 for(const formId of ['M2','M4','M9','M10']){
  const set=definition.sets.find(s=>s.id===formId),form=set.questionIds.map(id=>liveById.get(id));assert.deepEqual(read('content/associate-v2/mock-rounds/20261214-v1/'+formId+'.json').questions,form);
  const qs=form.map(q=>prior.find(x=>x.id===q.id)||q),pos=qs.findIndex(q=>r.questionRevision(q)!==r.questionRevision(liveById.get(q.id))),now=Date.now();assert.equal(qs.length,55);assert(pos>=0);
  const saved=r.serializeBank({id:'stage6b-'+formId,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:qs[pos].answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:formId});
  assert(saved);assert.equal(r.restoreBankDraft(saved,live),null);assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,archives)),null);
  const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,[...archives,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),saved);
 }
 assert(html.includes("readQuestionPack('content/associate-v2/questions.previous-education-effect-stage6b-20261217.json',7)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/questions.previous-education-effect-stage6b-20261217.json'));
 console.log('PASS: stage6b seven exact prior mock revisions, three reclassifications, four complete round projections and mixed timed recovery');
}

// 2026-12-23: distractor wording for M1/M2/M6 and lesson pointers. Answers, stems, order and explanations stay fixed; old drafts restore exactly.
{
 const name='questions.previous-mock-wording-20261223.json',prior=read('content/associate-v2/'+name).questions;
 const r=new Function(html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'))+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
 const fp=value=>{let h=2166136261,s=JSON.stringify(value);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};
 assert.equal(prior.length,77);assert.deepEqual(['01','02','06'].map(n=>prior.filter(q=>q.id.startsWith('QM-'+n+'-')).length),[30,30,17]);assert.equal(fp(prior),'246d04de');
 const strip=q=>({...q,options:q.options.map(o=>o.correct?o:{...o,text:'',textKo:''})});
 for(const old of prior){
  const now=liveById.get(old.id);assert.deepEqual(strip(now),strip(old),old.id+' changed beyond distractor wording');assert.notEqual(r.questionRevision(now),r.questionRevision(old));
  for(const key of ['text','textKo'])assert.equal(new Set(now.options.map(o=>o[key])).size,4,old.id+' duplicate '+key);
 }
 const earlier=[...bilingualArchive,...['questions.previous-v57-20261216.json','questions.previous-v65-20261216.json','questions.previous-v70-20261216.json','questions.previous-education-effect-20261217.json','questions.previous-education-effect-stage4-20261217.json','questions.previous-education-effect-stage5-20261217.json','questions.previous-education-effect-stage5b-20261217.json','questions.previous-education-effect-stage5c-20261217.json','questions.previous-education-effect-stage6a-20261217.json','questions.previous-education-effect-stage6b-20261217.json'].flatMap(n=>read('content/associate-v2/'+n).questions)];
 assert.equal(new Set([...earlier,...prior].map(q=>q.id+':'+r.questionRevision(q))).size,276);
 const live=Array.from(liveById.values()),absolute=/\b(always|never|only|every|all|automatically|must|any|guarantees?)\b/i;
 for(const formId of ['M1','M2','M6']){
  const form=definition.sets.find(s=>s.id===formId).questionIds.map(id=>liveById.get(id));assert.deepEqual(read('content/associate-v2/mock-rounds/20261214-v1/'+formId+'.json').questions,form);
  const qs=form.map(q=>prior.find(x=>x.id===q.id)||q),pos=qs.findIndex(q=>prior.includes(q)),now=Date.now();assert.equal(qs.length,55);assert(pos>=0);
  const saved=r.serializeBank({id:'mock-wording-'+formId,qs,orders:qs.map(q=>[...q.options].reverse()),answers:{[pos]:qs[pos].answer},flags:[pos],pos,timed:true,started:now,end:now+3600000,source:'bank',form:formId});
  assert(saved);assert.equal(r.restoreBankDraft(saved,live),null);assert.equal(r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,earlier)),null);
  const restored=r.restoreBankDraft(saved,r.priorRevisionPool(saved,live,[...earlier,...prior]));assert(restored);assert.deepEqual(restored.qs,qs);assert.deepEqual(r.serializeBank(restored),saved);
  // Picking the longest option, or striking out absolute words, should not beat ordinary guessing by much.
  for(const key of ['text','textKo']){
   const hits=form.reduce((sum,q)=>{const max=Math.max(...q.options.map(o=>o[key].length)),longest=q.options.filter(o=>o[key].length===max);return sum+(longest.some(o=>o.correct)?1/longest.length:0)},0);
   assert(hits/55>=.15&&hits/55<=.30,formId+' '+key+' longest-option score '+hits/55);
  }
  const giveaway=form.filter(q=>!absolute.test(q.options.find(o=>o.correct).text)&&q.options.some(o=>!o.correct&&absolute.test(o.text)));assert(giveaway.length<=2,formId+' absolute-word giveaway '+giveaway.map(q=>q.id));
 }
 const lessonByTitle=new Map([...lessonById.values()].map(l=>[l.titleKo,l]));let pointers=0;
 for(const q of live)for(const m of q.explanationKo.matchAll(/레슨 「([^」]+)」([^\n]*)/g))for(const step of m[2].matchAll(/(\d+)단계 '([^']+)'/g)){
  const lesson=lessonByTitle.get(m[1]);assert(lesson,q.id+' lesson title');pointers++;
  const heading=lesson.explanationKo.split('\n').find(line=>line.startsWith(step[1]+'단계'));assert(heading&&heading.includes(step[2]),q.id+' stale lesson pointer '+step[0]);
 }
 assert(pointers>0);
 assert(html.includes("readQuestionPack('content/associate-v2/"+name+"',77)"));assert(readFileSync('sw.js','utf8').includes('./content/associate-v2/'+name));
 console.log('PASS: 77 exact prior mock revisions, distractor-only wording, M1/M2/M6 timed recovery, guess cues and '+pointers+' lesson pointers');
}
