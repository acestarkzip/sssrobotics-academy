import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync('index.html','utf8'),sw=readFileSync('sw.js','utf8');
const lessons=JSON.parse(readFileSync('content/associate-v2/lessons.json','utf8')).lessons;
const registry=JSON.parse(html.match(/const lessonDiagrams=(\{[^}]+\})/)[1]);
assert.equal(lessons.length,30);assert.equal(Object.keys(registry).length,30);
for(const lesson of lessons){
  assert(lesson.explanationKo.includes('【이 레슨의 목표】'),lesson.id);
  assert(lesson.summaryEn.includes('Applied reasoning:'),lesson.id);
  const f=registry[lesson.id];assert(f,lesson.id);
  const p='content/associate-v2/diagrams/'+f;assert(existsSync(p),p);
  const svg=readFileSync(p,'utf8');assert(/<svg\b/.test(svg)&&/<title\b/.test(svg)&&/<desc\b/.test(svg),p);
  assert(sw.includes("'./"+p+"'"),'offline manifest: '+p);
}
console.log('PASS: all 30 lessons have objectives, English reasoning, accessible diagrams and offline manifest entries');
const resolve=new Function(html.slice(html.indexOf('function resolveHighlightRange('),html.indexOf('function highlightedText('))+';return resolveHighlightRange')();
const mark={start:0,end:5,quote:'hello'};
assert.equal(resolve('prefix hello',mark).start,7);
assert.equal(resolve('prefix hello hello',mark),null);
assert.equal(resolve('gone',mark),null);
assert.equal(resolve('hello hello',mark).start,0);
console.log('PASS: unchanged, shifted, ambiguous and missing highlight quotes');

const source=html.slice(html.indexOf('const conceptFigures='),html.indexOf('function guidedLessonMarkup('));
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const selectionSource=html.split('\n').filter(line=>/^function (?:cleanHighlights|highlightIsEnglish|additionalHighlightSource|lessonSelectableText|highlightSource|resolveHighlightRange|lessonHighlightRenderer)\(/.test(line)).join('\n');
const make=new Function('esc','lessonDiagrams','academyCourse','languageMode','const state={highlights:[]};\n'+selectionSource+'\n'+source+';return {conceptFigures,conceptFigureMarkup,lessonDiagram,conceptVisualControls}') ;
assert.equal(Object.keys(make(esc,registry,()=>({diagrams:'diagrams/'}),()=> 'both').conceptFigures).length,30);
for(const mode of ['ko','en','both']){
 const api=make(esc,registry,()=>({diagrams:'diagrams/'}),()=>mode);
 for(const l of lessons){
  const v=api.conceptFigures[l.id];assert(v&&v[1].length>=2,l.id);
  const figure=api.conceptFigureMarkup(l,mode),whole=api.lessonDiagram(l);
  assert(figure.includes('<svg')&&figure.includes('<figcaption>'),l.id);
  if(mode!=='ko'){assert(figure.includes(esc(l.title))&&figure.includes(esc(v[2])),l.id);for(const n of v[1])assert(figure.includes(esc(n[1])),l.id);}
  if(mode!=='en'){assert(figure.includes(esc(l.titleKo))&&figure.includes(esc(v[3])),l.id);for(const n of v[1])assert(figure.includes(esc(n[2])),l.id);}
  if(mode==='en')assert(!figure.includes('lang="ko"'),l.id);
  if(mode==='ko')assert(!figure.includes('lang="en"'),l.id);
  assert(whole.includes('data-reader-section="diagram"')&&whole.includes('data-concept-lesson="'+l.id+'"')&&whole.includes(registry[l.id]),l.id);
  assert(whole.includes('openConceptZoom(this)')&&whole.includes('switchConceptLanguage(this,'),l.id);
 }
 const strength=api.conceptFigures['L-D2-02'][1].map(n=>n[1]);
 assert.deepEqual(strength,['Local','Inherits','Variant sets','Relocates','References','Payloads','Specializes']);
 assert(api.conceptFigureMarkup(lessons.find(l=>l.id==='L-D1-06'),mode).includes('concept-graph'));
 assert(api.conceptFigureMarkup(lessons.find(l=>l.id==='L-D2-06'),mode).includes('concept-selected'));
}
assert(html.includes('dialog.showModal()')&&html.includes('source.cloneNode(true)'));
console.log('PASS: 30 concept diagrams × 3 language modes, localized content, original SVG fallback, zoom and strength ordering');

const audited=make(esc,registry,()=>({diagrams:'diagrams/'}),()=> 'both');
const figure=id=>audited.conceptFigureMarkup(lessons.find(l=>l.id===id),'both');
assert(figure('L-D1-06').includes('0.4')&&figure('L-D1-06').includes('0.6')&&figure('L-D1-06').includes('0.8')&&figure('L-D1-06').includes('not an authored sample'));
assert(figure('L-D3-02').includes('Dependency: cell.usda → robot.usd'));
assert(figure('L-D3-05').includes('Yes → reuse it')&&figure('L-D3-05').includes('No → consider a custom schema'));
assert(figure('L-D4-02').includes('associated with one render delegate')&&figure('L-D4-02').includes('Hydra 2: scene indexes'));
assert(figure('L-D4-08').includes('not a chronological chain'));
const hydraSvg=readFileSync('content/associate-v2/diagrams/'+registry['L-D4-02'],'utf8');
assert(hydraSvg.includes('Selected Render Delegate')&&!hydraSvg.includes('Other delegate'));
const timeSvg=readFileSync('content/associate-v2/diagrams/'+registry['L-D1-06'],'utf8');
assert(timeSvg.includes('cy="249" r="7" fill="#fff"')&&timeSvg.includes('Interpolated'));
console.log('PASS: visual audit regression checks for time, dependency, schema choices, Hydra and ecosystem roles');
