import assert from 'node:assert/strict';
import fs from 'node:fs';

const lessons = JSON.parse(fs.readFileSync('content/associate-v2/lessons.json', 'utf8')).lessons;
const practice = JSON.parse(fs.readFileSync('content/associate-v2/questions.json', 'utf8')).questions;
const mockQs = JSON.parse(fs.readFileSync('content/associate-v2/questions.mock.json', 'utf8')).questions;
const mockSets = JSON.parse(fs.readFileSync('content/associate-v2/mock-sets.json', 'utf8')).sets;
const sources = JSON.parse(fs.readFileSync('content/sources.json', 'utf8')).sources;

// 1. Lessons Integrity (30 lessons)
assert.equal(lessons.length, 30, 'Expected 30 associate-v2 lessons');
const lessonIds = new Set(lessons.map(l => l.id));
assert.equal(lessonIds.size, 30, 'Duplicate lesson IDs found');
const sourceIds = new Set(sources.map(s => s.id));
for (const l of lessons) {
  assert.ok(l.title && l.titleKo && l.explanationKo, `Missing required text in lesson ${l.id}`);
  assert.ok(Array.isArray(l.summaryKo) && l.summaryKo.length >= 2, `Insufficient summaryKo in ${l.id}`);
  assert.ok(Array.isArray(l.keyTerms) && l.keyTerms.length >= 1, `Missing keyTerms in ${l.id}`);
  for (const sid of l.sourceIds || []) assert.ok(sourceIds.has(sid), `Unknown sourceId ${sid} in ${l.id}`);
}

// 2. Practice (200) & Dedicated Mock (110) Integrity
assert.equal(practice.length, 200, 'Expected 200 practice questions');
assert.equal(mockQs.length, 110, 'Expected 110 dedicated mock questions');
const allQs = [...practice, ...mockQs];
const allIds = new Set(allQs.map(q => q.id));
assert.equal(allIds.size, 310, 'Duplicate question IDs across practice and mock');

const invalidApiPatterns = [
  /\bUsd\.Stage\.OpenAsAnonymous\b/,
  /\bSdfLayer\.FindOrOpenLayer\b/,
  /\bUsdGeom\.Mesh\.Create\b/,
  /\bUsd\.Prim\.GetAllProperties\b/
];

let codeQuestionCount = 0;
const stemBuckets = new Map();
for (const q of allQs) {
  assert.ok(q.stem && q.stemKo && q.explanationKo, `Missing stem/explanation in ${q.id}`);
  assert.ok(Array.isArray(q.options) && q.options.length === 4, `Expected 4 options in ${q.id}`);
  const correctOpts = q.options.filter(o => o.correct);
  assert.equal(correctOpts.length, 1, `Expected exactly 1 correct option in ${q.id}`);
  assert.equal(correctOpts[0].id, q.answer, `Answer mismatch in ${q.id}`);
  for (const o of q.options) {
    assert.ok(o.text && o.textKo && o.explanationKo, `Incomplete option ${o.id} in ${q.id}`);
  }
  assert.ok(Array.isArray(q.lessonIds) && q.lessonIds.length >= 1, `Missing lessonIds in ${q.id}`);
  for (const lid of q.lessonIds) assert.ok(lessonIds.has(lid), `Unknown lessonId ${lid} in ${q.id}`);
  if (q.code?.source) codeQuestionCount++;

  const fullText = [q.stem, q.code?.source || '', ...q.options.map(o => o.text)].join('\n');
  for (const pat of invalidApiPatterns) {
    assert.ok(!pat.test(fullText), `Invalid OpenUSD API name ${pat} detected in ${q.id}`);
  }

  const key = q.stem.trim().toLowerCase() + '||' + (q.code?.source || '').trim();
  assert.ok(!stemBuckets.has(key), `Duplicate question stem+code between ${stemBuckets.get(key)} and ${q.id}`);
  stemBuckets.set(key, q.id);
}
assert.equal(codeQuestionCount, 11, 'Expected 11 code-snippet questions in associate-v2');

// 3. Dedicated Mock Sets Blueprint Quotas
assert.equal(mockSets.length, 2, 'Expected 2 dedicated mock sets in live v2');
const mockMap = new Map(mockQs.map(q => [q.id, q]));
for (const set of mockSets) {
  assert.equal(set.questionIds.length, 55, `Mock set ${set.id} must have 55 questions`);
  const qs = set.questionIds.map(id => mockMap.get(id));
  assert.ok(qs.every(Boolean), `Missing question in mock set ${set.id}`);
  for (const [d, n] of Object.entries({ D1: 15, D2: 14, D3: 13, D4: 13 })) {
    assert.equal(qs.filter(q => q.domainId === d).length, n, `Domain quota mismatch ${d} in ${set.id}`);
  }
  for (const [lvl, n] of Object.entries({ Beginner: 17, Intermediate: 27, Advanced: 11 })) {
    assert.equal(qs.filter(q => q.difficulty === lvl).length, n, `Difficulty quota mismatch ${lvl} in ${set.id}`);
  }
}

// 4. Diagrams & Markdown Study Resources
for (const p of [
  'content/associate-v2/diagrams/L-D1-01-layers-to-stage.svg',
  'content/associate-v2/diagrams/L-D2-02-strength-ladder.svg',
  'content/associate-v2/diagrams/L-D4-02-hydra-flow.svg',
  'resources/openusd/01-exam-cram-summary.md',
  'resources/openusd/02-study-plans.md',
  'resources/openusd/03-exam-english-guide.md',
  'resources/openusd/04-hands-on-guide.md',
  'resources/openusd/05-faq.md'
]) {
  assert.ok(fs.existsSync(p) && fs.statSync(p).size > 200, `Missing or empty content asset: ${p}`);
}

console.log(`PASS: content quality audit (30 lessons, 200 practice Qs, 110 mock Qs, ${codeQuestionCount} code Qs, 0 stem+code duplicates, valid APIs/quotas/assets)`);
