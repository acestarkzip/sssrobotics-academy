import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=path=>JSON.parse(readFileSync(path,'utf8'));
const root='content/associate-v2/';
const curriculum=read('content/curriculum.json');
const lessons=read(root+'lessons.json').lessons;
const domains=curriculum.domains;
const expected={D1:[27,7,231],D2:[26,7,218],D3:[24,8,202],D4:[23,8,199]};
const canonical=new Map();
for(const name of ['questions.mock.expansion.json','questions.mock.json','questions.json','questions.extra.json']){
 for(const q of read(root+name).questions)canonical.set(q.id,q);
}
assert.equal(canonical.size,850);
const objectives=new Map();
const lessonById=new Map(lessons.map(l=>[l.id,l]));
assert.equal(lessonById.size,30);
for(const domain of domains){
 const [weight,taskCount,itemCount]=expected[domain.id];
 assert.equal(domain.weightPercent,weight);
 assert.equal(domain.objectives.length,taskCount);
 assert.equal([...canonical.values()].filter(q=>q.domainId===domain.id).length,itemCount);
 for(const o of domain.objectives){
   assert(!objectives.has(o.id),o.id);
   objectives.set(o.id,{...o,domainId:domain.id});
   assert(o.lessonIds.length&&o.lessonIds.every(id=>lessonById.get(id)?.objectiveIds.includes(o.id)));
   assert([...canonical.values()].some(q=>q.objectiveId===o.id),o.id);
 }
}
assert.equal(objectives.size,30);
assert.equal(curriculum.exam.code,'NCA-OFW');
assert.equal(curriculum.exam.durationMinutes,60);
assert.deepEqual(curriculum.exam.questionCountRange,[50,60]);
assert.equal(curriculum.exam.language,'English');
assert.equal(curriculum.supplementalTopics.length,3);
for(const s of curriculum.supplementalTopics)assert(s.relatedObjectiveIds.every(id=>objectives.has(id)),s.id);
for(const q of canonical.values()){
 const objective=objectives.get(q.objectiveId);
 assert(objective&&objective.domainId===q.domainId,q.id);
 assert(q.lessonIds.length&&q.lessonIds.every(id=>objective.lessonIds.includes(id)&&lessonById.get(id)?.objectiveIds.includes(q.objectiveId)),q.id);
}
for(const lesson of lessons){
 const prior=new Set();
 const traverse=id=>{
   assert(!prior.has(id),lesson.id+' prerequisite cycle at '+id);
   const node=lessonById.get(id);assert(node,id+' missing prerequisite');
   prior.add(id);for(const parent of node.prerequisiteLessonIds||[])traverse(parent);prior.delete(id);
 };
 traverse(lesson.id);
}
const examples=lessons.flatMap(l=>l.codeExamples);
assert.equal(examples.length,53);
assert.equal(new Set(examples.map(e=>e.id)).size,53);
for(const [lang,count] of Object.entries({python:31,usda:16,shell:4,text:2}))assert.equal(examples.filter(e=>e.language===lang).length,count);
console.log('PASS: 30 official-topic labels/weights, 850 objective links, 3 supplemental mappings, acyclic prerequisites, 53 classified examples. Structural evidence only, not semantic certification.');
