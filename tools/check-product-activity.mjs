import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('index.html','utf8');
const ctx=vm.createContext({});
vm.runInContext(html.slice(html.indexOf('function productActivity('),html.indexOf('function productHeatmap(')),ctx);
const rows=ctx.productActivity({studyDays:{'2026-12-12':['L-D1-01','L-D1-01']},bankHistory:[{date:'2026-12-12',total:30}]},'2026-12-12');
assert.equal(rows.length,28);
assert.equal(rows[27].lessons,1);
assert.equal(rows[27].questions,30);
assert.equal(rows[27].level,3);
assert.equal(rows[0].level,0);
assert.ok(!html.includes('+productHeatmap()+')); // retired from exam-focused screens
assert.ok(html.includes('+productMilestones()+'));
console.log('PASS: activity and milestone integration');
