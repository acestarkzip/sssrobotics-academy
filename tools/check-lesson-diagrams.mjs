import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
const lessons=JSON.parse(readFileSync('content/associate-v2/lessons.json','utf8')).lessons;
const registry=JSON.parse(html.match(/const lessonDiagrams=(\\{[^}]+\\})/)[1]);
assert.equal(lessons.length,30);assert.equal(Object.keys(registry).length,30);
for(const lesson of lessons){const f=registry[lesson.id];assert(f,lesson.id);const p='content/associate-v2/diagrams/'+f;assert(existsSync(p),p);const svg=readFileSync(p,'utf8');assert(/<svg\\b/.test(svg)&&/<title\\b/.test(svg)&&/<desc\\b/.test(svg),p);}
console.log('PASS: all 30 lessons link accessible concept diagrams');

const resolve=new Function(html.slice(html.indexOf('function resolveHighlightRange('),html.indexOf('function highlightedText('))+';return resolveHighlightRange')();
const mark={start:0,end:5,quote:'hello'};
assert.equal(resolve('prefix hello',mark).start,7);
assert.equal(resolve('prefix hello hello',mark),null);
assert.equal(resolve('gone',mark),null);
assert.equal(resolve('hello hello',mark).start,0);
console.log('PASS: unchanged, shifted, ambiguous and missing highlight quotes');
