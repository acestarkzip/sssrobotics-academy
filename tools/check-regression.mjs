import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
const pwa = fs.readFileSync('pwa.js', 'utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));

// 1. Validate all 310 Associate v2 questions (200 practice + 110 dedicated mock) and 1,240 options
const lessonsRaw = JSON.parse(fs.readFileSync('content/associate-v2/lessons.json', 'utf8'));
const practiceRaw = JSON.parse(fs.readFileSync('content/associate-v2/questions.json', 'utf8'));
const mockRaw = JSON.parse(fs.readFileSync('content/associate-v2/questions.mock.json', 'utf8'));
const mockSets = JSON.parse(fs.readFileSync('content/associate-v2/mock-sets.json', 'utf8'));
const sourcesRaw = JSON.parse(fs.readFileSync('content/sources.json', 'utf8'));

const lessons = Array.isArray(lessonsRaw) ? lessonsRaw : lessonsRaw.lessons;
const practiceQs = Array.isArray(practiceRaw) ? practiceRaw : practiceRaw.questions;
const mockQs = Array.isArray(mockRaw) ? mockRaw : mockRaw.questions;
const sources = Array.isArray(sourcesRaw) ? sourcesRaw : sourcesRaw.sources;

assert.equal(lessons.length, 30, 'Expected 30 v2 lessons');
assert.equal(practiceQs.length, 200, 'Expected 200 v2 practice questions');
assert.equal(mockQs.length, 110, 'Expected 110 dedicated mock questions');

const allQs = [...practiceQs, ...mockQs];
assert.equal(allQs.length, 310, 'Expected 310 total questions');

const lessonIds = new Set(lessons.map(l => l.id));
const sourceIds = new Set(sources.map(s => s.id));
const practiceIds = new Set(practiceQs.map(q => q.id));
const mockIds = new Set(mockQs.map(q => q.id));
assert.equal(practiceIds.size, 200, 'Practice question IDs must be unique');
assert.equal(mockIds.size, 110, 'Dedicated mock question IDs must be unique');
for (const id of mockIds) {
  assert(!practiceIds.has(id), `Dedicated mock ID ${id} overlaps practice pool`);
}

let totalOptions = 0;
let codeQuestionCount = 0;
for (const q of allQs) {
  assert(q.stem && q.stem.trim(), `${q.id}: empty stem`);
  assert(q.stemKo && q.stemKo.trim(), `${q.id}: empty stemKo`);
  assert(q.explanationKo && q.explanationKo.trim(), `${q.id}: empty explanationKo`);
  assert(Array.isArray(q.options) && q.options.length === 4, `${q.id}: expected 4 options`);
  totalOptions += q.options.length;
  assert.deepEqual(q.options.map(o => o.id), ['A', 'B', 'C', 'D'], `${q.id}: option IDs must be A..D`);
  const correctOpts = q.options.filter(o => o.correct === true);
  assert.equal(correctOpts.length, 1, `${q.id}: must have exactly 1 correct option`);
  assert.equal(correctOpts[0].id, q.answer, `${q.id}: answer must match correct option`);
  const optTexts = new Set();
  for (const o of q.options) {
    assert(o.text && o.text.trim(), `${q.id}/${o.id}: empty text`);
    assert(o.textKo && o.textKo.trim(), `${q.id}/${o.id}: empty textKo`);
    assert(o.explanationKo && o.explanationKo.trim(), `${q.id}/${o.id}: empty explanationKo`);
    optTexts.add(o.text.trim().toLowerCase());
  }
  assert.equal(optTexts.size, 4, `${q.id}: duplicate option text within question`);
  assert(Array.isArray(q.lessonIds) && q.lessonIds.length >= 1, `${q.id}: missing lessonIds`);
  for (const lid of q.lessonIds) assert(lessonIds.has(lid), `${q.id}: broken lessonId ${lid}`);
  for (const sid of q.sourceIds || []) assert(sourceIds.has(sid), `${q.id}: broken sourceId ${sid}`);
  assert(!JSON.stringify(q).includes('의견'), `${q.id}: forbidden term '의견' (use '오피니언')`);
  if (q.code) {
    codeQuestionCount++;
    const src = typeof q.code === 'string' ? q.code : q.code.source;
    assert(src && src.trim().length > 10, `${q.id}: empty code.source`);
  }
}
assert.equal(totalOptions, 1240, 'Expected 1,240 total options');
assert(codeQuestionCount >= 11, `Expected at least 11 code questions, found ${codeQuestionCount}`);

// Validate dedicated mock sets M1 & M2
assert.equal(mockSets.sets.length, 2, 'Expected 2 dedicated mock sets');
const seenInSets = new Set();
for (const s of mockSets.sets) {
  assert.equal(s.questionIds.length, 55, `Set ${s.id}: expected 55 questions`);
  assert.equal(new Set(s.questionIds).size, 55, `Set ${s.id}: duplicate question IDs`);
  for (const id of s.questionIds) {
    assert(mockIds.has(id), `Set ${s.id}: ${id} not in questions.mock.json`);
    assert(!seenInSets.has(id), `Set ${s.id}: ${id} duplicated across dedicated sets`);
    seenInSets.add(id);
  }
}

// 2. Regression: questionCodeBlock renders q.code safely across practice, result, and wrong notebook
assert(html.includes('function questionCodeBlock(q)'), 'Missing questionCodeBlock helper');
const codeBlockCalls = (html.match(/questionCodeBlock\(q\)/g) || []).length;
assert(codeBlockCalls >= 4, `Expected questionCodeBlock(q) definition + 3 call sites (practice, result, wrong), found ${codeBlockCalls}`);
const extract = (start, end) => {
  const i = html.indexOf(start), j = html.indexOf(end, i + start.length);
  assert(i >= 0 && j > i, `Could not extract ${start}`);
  return html.slice(i, j);
};
const escFn = new Function(extract('function esc(v)', 'async function loadLibrary()') + ';return esc')();
const qCodeFn = new Function('esc', extract('function questionCodeBlock(q)', 'function optionResult(o)') + ';return questionCodeBlock')(escFn);
assert.equal(qCodeFn({}), '');
const rendered = qCodeFn({ code: { language: 'python', source: 'print("<script>alert(1)</script>")' } });
assert(rendered.includes('<pre><code>') && rendered.includes('PYTHON') && !rendered.includes('<script>'), 'questionCodeBlock must render escaped code');

// 3. Regression: settingsInstallIntro uses opaque raster icon (light mode legibility)
assert(!html.includes('<div class="settings-install-title"><img src="brand-logo-192.webp"'), 'settingsInstallIntro must not use transparent brand-logo-192.webp');
assert(html.includes('<div class="settings-install-title"><img src="academy-icon-192.png"'), 'settingsInstallIntro must use opaque academy-icon-192.png');

// 4. Regression: installPage uses routeBack()
assert(pwa.includes('onclick="routeBack()">← 이전 화면</button>'), 'pwa.js installPage should return via routeBack()');

// 5. Regression: all manifest icons & SW precache assets exist on disk
for (const icon of manifest.icons) {
  assert(fs.existsSync(icon.src), `Manifest icon missing: ${icon.src}`);
  assert.equal(icon.type, 'image/png', `Manifest icon should be raster PNG: ${icon.src}`);
}
for (const m of sw.matchAll(/'\.\/([^']+)'/g)) {
  assert(fs.existsSync(m[1]), `SW precache path missing on disk: ${m[1]}`);
}

console.log(`PASS: 310 questions, 1,240 options, ${codeQuestionCount} code questions rendered safely, light-mode icon, routeBack install page and SW asset integrity`);
