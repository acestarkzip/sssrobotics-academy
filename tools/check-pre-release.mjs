import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('index.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
const release = JSON.parse(fs.readFileSync('release.json', 'utf8'));
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// 1. DEP-001: release.json <-> index.html version/build sync + .nojekyll + SW cache
assert.ok(fs.existsSync('.nojekyll'), '.nojekyll must exist for GitHub Pages');
assert.ok(html.includes(`ACADEMY_BUILD='${release.build}'`), `ACADEMY_BUILD must match release.json (${release.build})`);
assert.ok(html.includes(`ACADEMY_VERSION='${release.version}'`), `ACADEMY_VERSION must match release.json (${release.version})`);
assert.ok(sw.includes("const CACHE='sss-academy-v30'"), 'sw.js must use sss-academy-v30');
assert.ok(!sw.includes("'./content/lessons.json'") && !sw.includes("'./content/questions.json'"), 'sw.js must not eagerly precache legacy v1 lessons/questions');

// 2. STAB-001: All 11 code-snippet questions render safely via questionCodeBlock()
const practice = JSON.parse(fs.readFileSync('content/associate-v2/questions.json', 'utf8')).questions;
const mockQs = JSON.parse(fs.readFileSync('content/associate-v2/questions.mock.json', 'utf8')).questions;
const codeQs = [...practice, ...mockQs].filter(q => q.code && q.code.source);
assert.equal(codeQs.length, 11, 'Expected 11 code-snippet questions in associate-v2');
const qcbSrc = script.slice(script.indexOf('function questionCodeBlock(q)'), script.indexOf('function bankScreen()'));
const qcb = new Function('esc', qcbSrc + ';return questionCodeBlock')(esc);
for (const q of codeQs) {
  const rendered = qcb(q);
  assert.ok(rendered.includes('<figure class="question-code">') && rendered.includes('<pre><code>'), `Missing code markup for ${q.id}`);
}
assert.equal(qcb({ stem: 'No code' }), '');
assert.ok(!qcb({ code: { language: 'usda', source: '<script>alert(1)</script>' } }).includes('<script>'));
assert.equal((html.match(/\+questionCodeBlock\(q\)\+/g) || []).length, 4, 'questionCodeBlock must render in bankScreen, feedback, renderBankResult, and renderBankWrong');

// 3. STAB-002 & UI-001 & PERF-001 & A11Y-001
assert.ok(html.includes('id="settingsInstallCard" class="card settings-feature"><div class="settings-install-title"><img src="academy-icon-192.png"'), 'Light mode install card must use academy-icon-192.png');
assert.ok(html.includes('html{overflow-y:scroll;scrollbar-gutter:stable}'), 'Desktop CLS guard must reserve scrollbar gutter');
assert.ok(html.includes('class="brand-home" title="S급로봇연구소 아카데미 홈"'), 'Brand button must not override visible text with mismatched aria-label');
assert.ok(html.includes('class="metric exam-date-card" onclick="openExamDate()" title="시험 예정일 확인 및 변경"'), 'Exam date metric must not override visible text with mismatched aria-label');
assert.ok(html.includes('.footer-note a,.pwa-qr a,#installDeviceGuide a{display:inline-flex;align-items:center;min-height:44px'), 'Inline links must meet 44px touch target');

// 4. UI-002: Smart selection toolbar flip above bottom selection
const placeSrc = script.slice(script.indexOf('function placeSelectionToolbar(toolbar,range)'), script.indexOf('\nfunction wordTools('));
const toolbar = { hidden: true, offsetWidth: 220, offsetHeight: 48, style: { left: '', top: '' } };
const rangeBottom = { getBoundingClientRect: () => ({ left: 40, top: 710, bottom: 734 }) };
const placeCtx = vm.createContext({ window: { innerWidth: 390, innerHeight: 844, visualViewport: { width: 390, height: 844, offsetLeft: 0, offsetTop: 0 } } });
vm.runInContext(placeSrc, placeCtx);
placeCtx.placeSelectionToolbar(toolbar, rangeBottom);
const placedTop = parseFloat(toolbar.style.top);
assert.ok(placedTop + 48 <= 710, `Bottom selection toolbar must flip above selection (top=${placedTop}, selTop=710)`);

// 5. REC-001: Cold restart restores last study view and pushes above home
const recStart = script.indexOf("const LAST_SESSION_KEY='sss-academy-last-session-v1'");
const recEnd = script.indexOf('function captureRouteScroll()');
const recSrc = script.slice(recStart, recEnd);
const memStore = new Map();
const ls = { getItem: k => (memStore.has(k) ? memStore.get(k) : null), setItem: (k, v) => memStore.set(k, String(v)), removeItem: k => memStore.delete(k) };
ls.setItem('sss-academy-last-session-v1', JSON.stringify({ view: 'lesson', args: [2], scroll: 820, savedAt: Date.now() }));
const pushed = [], restored = [];
const recCtx = vm.createContext({
  localStorage: ls,
  Date,
  location: { href: 'https://academy.test/' },
  window: { scrollY: 0 },
  app: { innerHTML: '' },
  history: { state: { academyRoute: 'home', academyVersion: 2, view: 'home', args: [], depth: 0, coldStart: true }, pushState: v => pushed.push(v) },
  restoreRoute: r => restored.push(r),
  home: () => restored.push('home')
});
vm.runInContext(recSrc.slice(recSrc.indexOf('function restoreInitialView()')), recCtx);
recCtx.restoreInitialView();
assert.equal(pushed.length, 1);
assert.equal(restored.length, 1);
assert.equal(restored[0].view, 'lesson');
assert.deepEqual([...restored[0].args], [2]);
assert.equal(restored[0].scroll, 820);

console.log('PASS: pre-release regression checks (DEP-001, STAB-001/002, UI-001/002, REC-001, PERF-001, SW-PERF-001, A11Y-001)');
