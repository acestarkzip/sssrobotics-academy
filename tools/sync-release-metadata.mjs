// release.json is the single reviewed metadata source; run node tools/sync-release-metadata.mjs before committing.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const meta=JSON.parse(fs.readFileSync('release.json','utf8'));
assert.match(meta.build,/^beta-\d{4}\.\d{2}\.\d{2}\.\d+$/);
assert.match(meta.version,/^rc-v\d+\.\d+\.\d+-\d{4}\.\d{2}\.\d{2}$/);
assert.equal(meta.version.slice(-10),meta.build.slice(5,15),'version/build date mismatch');
assert.ok(Array.isArray(meta.history)&&meta.history.length);
for(const entry of meta.history){assert.match(entry.date,/^\d{4}\.\d{2}\.\d{2}$/);assert.match(entry.verifiedBuild,/^(beta|rc|release)-\d{4}\.\d{2}\.\d{2}\.\d+$/);assert.match(entry.source,/^https:\/\/github\.com\/acestarkzip\/sssrobotics-academy\/actions\/runs\/\d+$/);assert.ok(entry.items.length&&entry.items.every(x=>typeof x.title==='string'&&x.title&&typeof x.text==='string'&&x.text));}
const marker='/* release-metadata:start */\nconst ACADEMY_BUILD='+String.fromCharCode(39)+meta.build+String.fromCharCode(39)+',ACADEMY_VERSION='+String.fromCharCode(39)+meta.version+String.fromCharCode(39)+';\nconst ACADEMY_RELEASE_HISTORY='+JSON.stringify(meta.history).replace(/</g,'\\u003c')+';\n/* release-metadata:end */';
const html=fs.readFileSync('index.html','utf8'),pattern=/\/\* release-metadata:start \*\/[\s\S]*?\/\* release-metadata:end \*\//g;
assert.equal([...html.matchAll(pattern)].length,1);
const next=html.replace(pattern,()=>marker);
if(process.argv.includes('--check'))assert.equal(next,html,'Run node tools/sync-release-metadata.mjs and commit generated metadata');
else if(next!==html)fs.writeFileSync('index.html',next);
console.log('PASS: release metadata, verified history and generated offline HTML agree');
