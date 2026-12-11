import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync('index.html','utf8'), sw=readFileSync('sw.js','utf8');
const release=JSON.parse(readFileSync('release.json','utf8'));
for(const [key,name] of [['build','ACADEMY_BUILD'],['version','ACADEMY_VERSION']]){
 const actual=html.match(new RegExp(name+"\\s*=\\s*['\"]([^'\"]+)['\"]"))?.[1];
 assert.ok(actual, name+' missing');assert.equal(actual,release[key],name+' mismatch');
}
assert.match(release.build,/^beta-\d{4}\.\d{2}\.\d{2}\.\d+$/);
assert.match(release.version,/^beta-v\d+\.\d+\.\d+-\d{4}\.\d{2}\.\d{2}$/);
assert.equal(release.build.split('.').slice(0,3).join('.').slice(5),release.version.split('-').at(-1));
assert.match(sw,/const CACHE=['"]sss-academy-v\d+['"]/);
console.log('PASS: release metadata, runtime version and cache format');
