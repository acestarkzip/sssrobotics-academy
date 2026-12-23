import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync('index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const extract=(a,b)=>{let start=script.indexOf(a),end=script.indexOf(b,start);assert(start>=0&&end>start);return script.slice(start,end)};
const clean=new Function('lessons','dayNum','cleanHighlights','cleanBankDraft',extract('function termKey(term)','async function importProgress')+'return cleanState')(Array(12).fill({}),s=>Date.parse(s+'T00:00:00Z')/86400000,new Function(extract('function cleanHighlights(raw)','function highlightedText')+'return cleanHighlights')(),new Function(extract('function cleanBankDraft(d)','function serializeBank')+'return cleanBankDraft')());
const legacy={done:[0,11],wrong:[3],total:12,right:9,target:'2026-12-31',period:21,libraryDone:['L-D1-01'],bankWrong:['Q-D1-001'],bookmarks:['Q-D1-002'],bankHistory:[{date:'2026-12-10',time:'12:00',correct:4,total:5,scores:{D1:{correct:4,total:5}}}],questionLanguage:'ko',onboarded:true};
const migratedDetailed=clean({...legacy,bankHistory:[...legacy.bankHistory,{date:'2026-12-13',total:2,correct:1,outcomes:[['Q-D1-001',3],['Q-D2-001',0]]}]});
assert.equal(migratedDetailed.bankHistory[0].outcomes,undefined);
assert.deepEqual(migratedDetailed.bankHistory[1].outcomes,[['Q-D1-001',3],['Q-D2-001',0]]);
assert.deepEqual(clean(JSON.parse(JSON.stringify(migratedDetailed))).bankHistory,migratedDetailed.bankHistory);
assert.equal(clean({...legacy,bankHistory:[{date:'2026-12-13',total:2,correct:1,outcomes:[['Q-D1-001',0]]}]}).bankHistory[0].outcomes,undefined);
const state=clean(legacy);for(const k of Object.keys(legacy)){if(k==='bankHistory')assert.equal(state[k][0].correct,4);else assert.deepEqual(state[k],legacy[k])}
assert.deepEqual(clean({...legacy,bookmarks:['<img onerror=alert(1)>','Q-D1-002']}).bookmarks,['Q-D1-002']);
assert.equal(clean({...legacy,target:'2026-02-31'}).target,undefined);
assert.equal(clean({...legacy,right:999}).right,12);
let paths=JSON.parse(script.match(/const resourceDocs=(\[[^;]+\]);/)[1]);
const render=new Function('esc','resourceDocs','library',extract('function resourceMarkup(md)','let planMarkdown')+'return resourceMarkup')(esc,paths,JSON.parse(fs.readFileSync('content/associate-v2/lessons.json','utf8')).lessons.sort((a,b)=>a.order-b.order));
for(const malicious of ['<script>alert(1)</script>','<img src=x onerror=alert(1)>','[click](javascript:alert(1))','**<svg onload=alert(1)>**'])assert(!/<(?:script|img|svg|a)\b/i.test(render(malicious)));
assert(render('| A | B |\n|---|---|\n| C | D |').includes('<table>'));
assert(render('\x60\x60\x60python\nx=1\n\x60\x60\x60').includes('<pre>'));
assert.equal(paths.length,5);
const sw=fs.readFileSync('sw.js','utf8');new Function(sw);for(const path of paths){assert(fs.existsSync(path));assert(sw.includes("'./"+path+"'"));assert(render(fs.readFileSync(path,'utf8')).length>100)}
assert(html.includes("localStorage.getItem('sss-academy-v1')"));
assert(/sss-academy-v[1-9]\d*/.test(sw), "Versioned service worker cache required");
console.log('PASS: syntax, legacy state, invalid input, resource HTML escaping, five documents and cache paths');

const rendered=paths.map(p=>render(fs.readFileSync(p,'utf8')));
assert.equal(rendered.reduce((s,x)=>s+(x.match(/<a href=/g)||[]).length,0),58);
// Stage 37 adds three official technical-reference links to the cram summary.
for(const url of ['https://openusd.org/release/glossary.html','https://openusd.org/release/api/class_usd_attribute.html','https://openusd.org/release/api/class_usd_variant_set.html'])assert(rendered[0].includes('href="'+url+'"'),url);
assert.equal(rendered.reduce((s,x)=>s+(x.match(/<hr>/g)||[]).length,0),23);
assert(rendered.every(x=>!/<p>---<\/p>|<code><strong>|<strong><code>|<h[234][^>]*>TASK \d+/.test(x)));
assert(render('- one\n- two\n\n1. first\n2. second\n\n*italic*').includes('<ul><li>one</li><li>two</li></ul>'));
assert(render('*italic*').includes('<em>italic</em>'));
assert(render('\x60**code**\x60').includes('<code>**code**</code>'));
assert(!render('[x](data:text/html,<script>)').includes('<a '));
assert(!render('[x](https://example.com/"onclick="alert(1))').includes('<a '));
assert(render('[x](https://example.com/)').includes('rel="noopener noreferrer"'));
for(let i=0;i<rendered.length;i++)for(const m of rendered[i].matchAll(/<a href="[^"]*" data-resource="(-?\d+)" data-anchor="([^"]*)">/g)){const idx=Number(m[1]);if(m[2])assert(rendered[idx<0?i:idx].includes('id="'+m[2]+'"'),m[2])}
assert(html.includes('.toolsgrid .resource-feature{grid-column:1/-1'));
console.log('PASS: 58 links, including three official technical references, 23 separators, list and inline syntax, internal anchors, unsafe link rejection and grid layout rule');

const md=fs.readFileSync('resources/openusd/02-study-plans.md','utf8');
const parse=new Function(extract('function parseStudyPlan(md,days)','function studyPlanCards')+'return parseStudyPlan')();
for(const n of [7,14,30]){let rows=parse(md,n);assert.equal(rows.length,n);assert(rows.every(row=>row.length===5))}
assert(html.includes('DEFAULT_EXAM_DATE="2027-01-05"'));assert(html.includes('class="brand-home"'));assert(!html.includes('class="wide pwa-footer"'));assert(html.includes('뒤로가기를 한 번 더 누르면 종료됩니다.'));
console.log('PASS: default date, brand home, install banner removal, study plan day counts and navigation notice');

const lessonData=JSON.parse(fs.readFileSync('content/lessons.json','utf8')).lessons.sort((a,b)=>a.order-b.order);
const links=new Function('esc','library',extract('function planLessonLinks(value)','function studyPlanCards')+'return planLessonLinks')(esc,lessonData);
assert(links('L-D1-01 (35)').includes(lessonData.find(l=>l.id==='L-D1-01').titleKo));
assert(links('L-D1-01 (35)').includes('onclick="libraryLesson('));
assert(!links('<img onerror=x>').includes('<img'));
const forms=JSON.parse(script.match(/const fixedMockForms=(\{[^;]+\});/)[1]);
const allQuestions=JSON.parse(fs.readFileSync('content/questions.json','utf8')).questions;
assert.equal(Object.keys(forms).length,5);assert.equal(new Set(['A','B','C'].flatMap(k=>forms[k])).size,165);assert.equal(new Set(Object.values(forms).flat()).size,200);assert.equal(new Set(Object.values(forms).map(a=>a.slice().sort().join(','))).size,5);
for(const ids of Object.values(forms)){assert.equal(ids.length,55);const selected=ids.map(id=>allQuestions.find(q=>q.id===id));assert(selected.every(Boolean));for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13}))assert.equal(selected.filter(q=>q.domainId===d).length,n)}
const cleanH=new Function(extract('function cleanHighlights(raw)','function highlightedText')+'return cleanHighlights')();
let highlight={lesson:'L-D1-01',start:0,end:3,quote:'abc'};assert.deepEqual(cleanH([highlight,{...highlight,lesson:'bad'},{...highlight,end:9}]),[highlight]);assert.deepEqual(clean({...legacy,highlights:[highlight]}).highlights,[highlight]);
const renderedHighlight=new Function('esc','state',extract('function cleanHighlights(raw)','function trackHighlight')+'return highlightedText')(esc,{highlights:[{lesson:'L-D1-01',start:0,end:3,quote:'<x>'}]});
assert.equal(renderedHighlight({id:'L-D1-01',explanationKo:'<x> test'}),'<mark>&lt;x&gt;</mark> test');
assert(html.includes('class="settings-trigger"'));assert(html.includes('flash-controls'));assert(html.includes('function glossaryPage()'));assert(html.includes('function filterResults(all)'));console.log('PASS: 5 distinct mock forms (A/B/C nonoverlapping, D/E reused), highlights sanitation/escaping, new UI hooks');

const focusedReview=new Function('esc','studyBilingual','questionExplanationMarkup','relatedLessonButton','optionExplanationMarkup','questionCodeBlock',extract('const beginnerPrimerData=','function beginnerPrimerMarkup(')+extract('function beginnerGuidePair(','function beginnerGuideLabel(')+extract('function beginnerReviewLabel(','const questionTopicCatalog=')+';return focusedAnswerReview')(esc,(en,ko)=>esc(en),()=> 'CORE_EXPLANATION',()=>'<button>RELATED_LESSON</button>',o=> 'OPTION_EXPLANATION_'+o.id,()=> '<code>ORIGINAL_CODE</code>');
const focusedQuestion={id:'TEST',answer:'B',stem:'Original question',lessonIds:['L-D1-01'],options:[{id:'A',text:'Wrong',correct:false},{id:'B',text:'Right',correct:true}]};
const reviewSession={orders:[focusedQuestion.options.slice().reverse()],answers:{0:'B'}};
const correctReview=focusedReview(focusedQuestion,reviewSession,0,'en');
assert(correctReview.includes('정답입니다'));assert(correctReview.includes('정답 · A'));assert(correctReview.includes('CORE_EXPLANATION'));assert(correctReview.includes('RELATED_LESSON'));assert(!correctReview.includes('data-selected-option='));
assert.match(correctReview,/<details class="focused-review-detail beginner-review-options"><summary>All option explanations/);
assert.match(correctReview,/<details class="focused-review-detail"><summary>문제 원문 및 한국어 번역/);
assert(correctReview.includes('Related lesson guidance, not a question-specific explanation'));
const focusedWrongReview=focusedReview(focusedQuestion,{...reviewSession,answers:{0:'A'}},0,'en');
assert(focusedWrongReview.includes('오답입니다'));assert.match(focusedWrongReview,/data-selected-option="A"[\s\S]*?OPTION_EXPLANATION_A/);
assert(!focusedWrongReview.includes('data-selected-option="B"'));
assert(extract('function bankScreen(','function bankBackLabel').includes('!m.timed&&m.answers[i]!==undefined?focusedAnswerReview(q,m,i,lang)'));assert(!extract('function mockScreen()','function pickMock').includes('q.explanationKo'));console.log('PASS: feedback placed in bank practice, legacy mock unchanged');

const draftCode=extract('function questionRevision(q)','function persistBankDraft');
const helpers=new Function(draftCode+'return {cleanBankDraft,serializeBank,restoreBankDraft,questionRevision,priorRevisionPool}')();
const qs=allQuestions.slice(0,55),now=Date.now(),m={id:'session-test',qs,orders:qs.map(q=>q.options.slice().reverse()),answers:{0:qs[0].options[0].id,4:qs[4].options[2].id},flags:[4,8],pos:4,timed:true,started:now,end:now+3600000,form:'A',source:'bank'};
const d=helpers.serializeBank(m);assert(d);const restored=helpers.restoreBankDraft(JSON.parse(JSON.stringify(d)),allQuestions);
assert.deepEqual(restored.qs.map(q=>q.id),qs.map(q=>q.id));assert.deepEqual(restored.orders.map(o=>o.map(x=>x.id)),d.orders);assert.deepEqual(restored.answers,m.answers);assert.deepEqual(restored.flags,m.flags);assert.equal(restored.pos,4);assert.equal(restored.end,m.end);assert.equal(restored.form,'A');assert.deepEqual(clean({...legacy,bankDraft:d}).bankDraft,d);
assert.equal(helpers.restoreBankDraft(d,allQuestions.filter(q=>q.id!==qs[0].id)),null);assert.equal(helpers.restoreBankDraft(d,allQuestions.map(q=>q.id===qs[0].id?{...q,stem:q.stem+' modified'}:q)),null);assert.equal(helpers.cleanBankDraft({...d,end:now+7200000}),null);assert.deepEqual(helpers.cleanBankDraft({...d,answers:{0:'bad'},flags:[-1,999,4,4]}).flags,[4]);assert.deepEqual(helpers.cleanBankDraft({...d,answers:{0:'bad'}}).answers,{});
assert.equal(helpers.cleanBankDraft({...d,ids:[...d.ids,d.ids[0]]}),null);
assert(html.includes("state.bankDraft=null;replaceRoute('bankResult'"));assert(html.includes("function renderBankResult(m)"));assert(html.includes("function routeBack()"));assert(html.includes("history.go(-old.depth)"));
console.log('PASS: timed session round trip, ordering, deadline, flags, content revision, invalid data and legacy state');

const navCode=extract('let backReady=false','function scrollTopView');
let entries=[{outside:true}],pos=0,handler,clock=10000,views=[];const hist={get state(){return entries[pos]},replaceState(v){entries[pos]=v},pushState(v){entries=entries.slice(0,pos+1);entries.push(v);pos++},go(n){if(pos+n>=0&&pos+n<entries.length){pos+=n;handler({state:entries[pos]})}},back(){this.go(-1)}};const toast={hidden:true,textContent:''};
const navModel=new Function('history','location','window','document','Date','setTimeout','clearTimeout','confirm',navCode+';let bankRun=null,mock=null,bankTimer=null,bankView=0,libraryView=0,selectedPlan=14;function stopMock(){};function home(){if(routeHome())return;window.render("home")};function settings(section=""){routeSub("settings",[section]);window.render("settings")};function pwaInstallPage(){routeSub("install");window.render("install")};function activeTab(){};function resourceLibrary(){routeSub("resources");window.render("resources")};async function openResource(i,a){routeSub("resource",[i,a]);window.render("resource")};async function loadLibrary(){};async function loadSelectedLesson(){};function libraryLesson(i){routeSub("lesson",[i]);window.render("lesson")};return {initBackNavigation,routeSub,routeHome,routeBack,toggleSettings,home,settings,pwaInstallPage,resourceLibrary,openResource,libraryLesson}')(hist,{href:'https://academy.test/'},{addEventListener(n,fn){handler=fn},render(v){views.push(v)},scrollY:0,scrollTo(){}},{getElementById(){return toast}},{now:()=>clock},()=>1,()=>{},()=>true);
navModel.initBackNavigation();navModel.libraryLesson(3);navModel.toggleSettings();assert.equal(hist.state.view,'settings');navModel.toggleSettings();assert.equal(hist.state.view,'lesson');assert.deepEqual(hist.state.args,[3]);navModel.toggleSettings();hist.back();assert.equal(hist.state.view,'lesson');navModel.home();assert.equal(hist.state.view,'home');navModel.resourceLibrary();await navModel.openResource(1,'');navModel.libraryLesson(3);assert.equal(hist.state.depth,3);hist.back();await Promise.resolve();assert.equal(hist.state.view,'resource');hist.back();assert.equal(hist.state.view,'resources');hist.back();assert.equal(hist.state.view,'home');navModel.settings();navModel.pwaInstallPage();assert.equal(hist.state.depth,2);hist.back();assert.equal(hist.state.view,'settings');navModel.home();assert.equal(hist.state.view,'home');hist.back();assert.equal(hist.state.view,'home');assert.match(toast.textContent,/한 번 더/);clock+=1000;hist.back();assert.equal(hist.state.academyRoute,'exit');
console.log('PASS: nested route history, home reset and two-back exit simulation');

const study=new Function(extract('function termKey(term)','function cleanState(s)')+'return {cleanStudyExtras,studyStats,noteFor,statusFor,uniqueTerms}')();
const oldExtras=study.cleanStudyExtras(legacy);assert.equal(oldExtras.dailyGoal,2);assert.equal(Object.keys(oldExtras.notes).length,0);
const extras={notes:{'L-D1-01':'<script>alert(1)</script>','bad':'bad','L-D1-02':'a'.repeat(3100)},termStatus:{stage:'known',layer:'review',bad:'bad',constructor:'known'},studyDays:{'2026-12-10':['L-D1-01','L-D1-01','invalid'],'2026-12-11':['L-D1-02'],'2026-02-31':['L-D1-01']},dailyGoal:3};
const parsed=clean({...legacy,...extras});assert.equal(parsed.notes['L-D1-02'].length,3000);assert.equal(parsed.notes.bad,undefined);assert.equal(parsed.termStatus.constructor,undefined);assert.equal(parsed.studyDays['2026-02-31'],undefined);assert.equal(parsed.studyDays['2026-12-10'].length,1);assert.equal(parsed.dailyGoal,3);
assert.equal(study.statusFor(parsed,' Stage '),'known');assert.equal(study.statusFor(parsed,'unknown'),'new');
assert.equal(study.studyStats(parsed,'2026-12-11').streak,2);assert.equal(study.studyStats(parsed,'2026-12-11').completed,1);assert.equal(study.studyStats(parsed,'2026-12-12').streak,2);assert.equal(study.studyStats(parsed,'2026-12-13').streak,0);
assert.equal(study.uniqueTerms(lessonData).length,112);
assert.equal(esc(study.noteFor(parsed,'L-D1-01')),'&lt;script&gt;alert(1)&lt;/script&gt;');
assert.deepEqual(clean(JSON.parse(JSON.stringify(parsed))).notes,parsed.notes);
assert(html.includes('function highlightsPage()'));assert(html.includes('function saveLessonNote(i,value)'));assert(html.includes('function mockComparison(hist)'));assert(html.includes('function markTerm(value)'));assert(html.includes('function workspacePage()'));
console.log('PASS: study notes, escaped text, term status, daily goal, dated lesson completion, streak, backup round trip, 112 unique terms');

for(const ids of Object.values(forms))assert.equal(new Set(ids).size,55);assert(html.includes('function openExamDate()'));assert(html.includes('function settingsAccountIntro()'));assert(html.includes('function settingsInstallIntro()'));assert(html.includes('brand-logo-192.webp'));assert(!html.includes('function releaseNotice()'));assert(html.includes('D/E형'));console.log('PASS: brand, 5 forms, date/settings/update hooks');

let compact=render('| 항목 | 내용 |\n|---|---|\n| 제목 | **설명** |',true);assert(compact.includes('resource-row-card'));assert(compact.includes('<strong>설명</strong>'));assert(!compact.includes('<table>'));for(const path of paths){let content=render(fs.readFileSync(path,'utf8'),true);assert(!content.includes('class="resource-table"'));assert(content.length>100)}
assert(html.includes('function progressPanel()'));assert(html.includes('function showStudyDay(day)'));assert(html.includes('selection-toolbar'));assert(html.includes('관리자에게 전달되지 않습니다.'));assert(!html.includes("currentRoute?.view==='settings'&&target.depth>0"));
assert(!extract('function lessonPractice(i)','function markLibrary').includes('state.libraryDone.push'));
assert.equal(JSON.parse(fs.readFileSync('release.json','utf8')).build,html.match(/ACADEMY_BUILD\s*=\s*['"]([^'"]+)['"]/)[1]);console.log('PASS: compact reader cards, learning state, study day controls, selection toolbar, update version');

const matchLesson=new Function(extract('function lessonMatches(l,query)','function relatedLessonButton')+'return lessonMatches')();
assert(matchLesson(lessonData[0],'Stage 레이어'));assert(!matchLesson(lessonData[0],'zzzznotfound'));assert(matchLesson(lessonData[0],''));
assert.equal(clean({...legacy,readingSize:'large'}).readingSize,'large');assert.equal(clean({...legacy,readingSize:'bad'}).readingSize,'normal');
assert(html.includes("section('핵심 요약'"));assert(html.includes("section('시험 영어 표현'"));assert(html.includes('function openQuestionLessons(id)'));assert(html.includes('function searchLessonList()'));assert.equal(JSON.parse(fs.readFileSync('release.json','utf8')).version,html.match(/ACADEMY_VERSION\s*=\s*['"]([^'"]+)['"]/)[1]);
console.log('PASS: searchable lesson text, saved reading preference, related lesson routes and public version label');

const v2=JSON.parse(fs.readFileSync('content/associate-v2/questions.json','utf8')).questions,v2l=JSON.parse(fs.readFileSync('content/associate-v2/lessons.json','utf8')).lessons,exams=JSON.parse(fs.readFileSync('content/associate-v2/questions.mock.json','utf8')).questions,examSets=JSON.parse(fs.readFileSync('content/associate-v2/mock-sets.json','utf8')).sets;
assert.equal(v2.length,200);assert.equal(v2l.length,30);assert.equal(exams.length,110);assert.equal(new Set([...v2,...exams].map(q=>q.id)).size,310);const oldIds=new Set(allQuestions.map(q=>q.id)),lessonIds=new Set(v2l.map(l=>l.id));assert(v2.every(q=>oldIds.has(q.id)));assert([...v2,...exams].every(q=>q.lessonIds.every(id=>lessonIds.has(id))&&q.options.filter(o=>o.correct).length===1&&q.options.find(o=>o.correct).id===q.answer));
assert.equal(new Set(examSets.flatMap(x=>x.questionIds)).size,110);for(const set of examSets){const selected=set.questionIds.map(id=>exams.find(q=>q.id===id));assert.equal(selected.length,55);assert(selected.every(Boolean));for(const [d,n] of Object.entries({D1:15,D2:14,D3:13,D4:13}))assert.equal(selected.filter(q=>q.domainId===d).length,n);const expectedDifficulty=set.id==='M2'?{Beginner:18,Intermediate:27,Advanced:10}:{Beginner:17,Intermediate:27,Advanced:11};assert.deepEqual(set.difficultyCounts,expectedDifficulty,set.id+' approved difficulty counts');for(const [d,n] of Object.entries(expectedDifficulty))assert.equal(selected.filter(q=>q.difficulty===d).length,n)}
const examSession={...m,id:'exam-test',qs:exams.slice(0,55),orders:exams.slice(0,55).map(q=>q.options),answers:{0:exams[0].answer},form:'M1'};const examDraft=helpers.serializeBank(examSession);assert(examDraft);assert.equal(helpers.restoreBankDraft(examDraft,[...v2,...exams]).form,'M1');assert.equal(helpers.restoreBankDraft(d,v2),null);assert(helpers.restoreBankDraft(d,allQuestions));assert.equal(clean({...legacy,bankDraft:examDraft}).bankDraft.form,'M1');
assert(html.includes("loadLegacyBank()"));assert(html.includes("fetch(academyCourse().lessons,{priority:'high'})"));assert(html.includes("lessons:'content/associate-v2/lessons.json'"));assert(html.includes("const pool=bank||practicePool"));assert(html.includes("practiceSelection(shuffle(pool.filter(q=>q.domainId===domain)),state.bankHistory,state.bankWrong,10)"));assert(html.includes("practiceOnly?(await loadPracticePacks()).pool:(await loadBank())"));assert(html.includes("reviewPool().filter"));
console.log('PASS: v2 content references, 110 separate exam questions, quotas, legacy draft restored from immutable v1, exam draft round trip');

const spaced=new Function(extract('function termKey(term)','function cleanState(s)')+'return {cleanTermReview,nextTermReview,termDue,reviewQueue}')();
let rv=spaced.nextTermReview(null,'known','2026-12-11');assert.deepEqual(rv,{level:1,due:'2026-12-12'});rv=spaced.nextTermReview(rv,'known','2026-12-12');assert.deepEqual(rv,{level:2,due:'2026-12-15'});assert.deepEqual(spaced.nextTermReview(rv,'review','2026-12-15'),{level:0,due:'2026-12-16'});assert.equal(spaced.nextTermReview({level:5},'known','2026-12-31').due,'2027-01-30');
const memory=clean({...legacy,termReview:{stage:rv,bad:{level:20,due:'2026-12-12'},layer:{level:1,due:'2026-02-31'}}});assert.deepEqual(memory.termReview.stage,rv);assert.equal(memory.termReview.bad,undefined);assert.equal(memory.termReview.layer,undefined);assert(!spaced.termDue(memory,'Stage','2026-12-14'));assert(spaced.termDue(memory,'Stage','2026-12-15'));assert(spaced.termDue(memory,'New term','2026-12-11'));assert.deepEqual(clean(JSON.parse(JSON.stringify(memory))).termReview,memory.termReview);
const jump=new Function(extract('function pendingIndex(m,flagged)','function jumpPending')+'return pendingIndex')();const testRun={qs:[0,1,2,3],pos:2,answers:{0:'a',2:'b'},flags:[0]};assert.equal(jump(testRun,false),3);assert.equal(jump(testRun,true),0);assert.equal(jump({...testRun,flags:[]},true),-1);assert.equal(jump({...testRun,answers:{0:'a',1:'a',2:'a',3:'a'}},false),-1);
assert(html.includes('모든 문항을 맞혔습니다'));assert(html.includes('id="resultEmpty"'));assert(html.includes('업데이트 변경 내역'));assert(html.includes('hero-next'));assert(html.includes('question-navigator'));console.log('PASS: review scheduling, state migration, unanswered/flagged navigation, perfect result and release notes');

const reader=new Function(extract('function termKey(term)','function cleanState(s)')+'return {cleanReaderPosition,latestReaderPosition,weeklyStudy}')();
const when=Date.now(),positions={'L-D1-01':{section:'explanation',updated:when-1000},'L-D1-02':{section:'terms',updated:when},'L-D1-03':{section:'bad',updated:when},bad:{section:'summary',updated:when}};
let savedReader=clean({...legacy,theme:'light',readerPosition:positions});
assert.equal(savedReader.theme,'light');assert.equal(clean({...legacy,theme:'bad'}).theme,'dark');assert.equal(Object.keys(savedReader.readerPosition).length,2);assert.equal(reader.latestReaderPosition({...savedReader,libraryDone:['L-D1-02']},lessonData).id,'L-D1-01');assert.equal(reader.latestReaderPosition(savedReader,lessonData).id,'L-D1-02');assert.deepEqual(clean(JSON.parse(JSON.stringify(savedReader))).readerPosition,savedReader.readerPosition);
let week=reader.weeklyStudy({studyDays:{'2026-12-11':['L-D1-01','L-D1-01','L-D1-02']},bankHistory:[{date:'2026-12-11',total:55}]},'2026-12-11');assert.equal(week.length,7);assert.equal(week[0].date,'2026-12-05');assert.equal(week[6].completed,2);assert.equal(week[6].submitted,55);assert.equal(week[0].completed,0);
assert(html.includes("html[data-theme=light]"));assert(html.includes('data-reader-section="diagram"'));assert(html.includes('data-reader-section="notes"'));assert(html.includes('function captureReaderPosition()'));assert(html.includes('function weeklyPanel()'));console.log('PASS: appearance preference, section checkpoint, legacy backup, seven-day study stats');

const langHelpers=new Function(extract('function termKey(term)','function cleanState(s)')+'return {cleanExpressions,expressionLookup,personalRecommendation}')();
const expr={text:'Stage',question:'Q-D1-001',created:Date.now(),source:'A stage is composed.',ko:'스테이지는 합성된다.',note:'내 메모'};
assert.equal(langHelpers.cleanExpressions([expr,{...expr,text:' stage '},{...expr,question:'bad'}]).length,1);assert.deepEqual(clean({...legacy,expressions:[expr]}).expressions,[expr]);assert(langHelpers.expressionLookup('stage',lessonData)?.ko);assert.equal(langHelpers.expressionLookup('not in glossary',lessonData),null);
assert.equal(langHelpers.personalRecommendation({bankHistory:[{scores:{D1:{correct:2,total:5},D2:{correct:5,total:5}}}]}).domain,'D1');assert.equal(langHelpers.personalRecommendation({bankHistory:[{scores:{D1:{correct:0,total:1}}}]}),null);
let high=new Function('esc','state',extract('function cleanHighlights(raw)','function trackHighlight')+'return highlightedText')(esc,{highlights:[{lesson:'L-D1-01',field:'summaryEn',start:0,end:5,quote:'Stage'},{lesson:'L-D1-01',start:0,end:3,quote:'abc'}]});assert.equal(high({id:'L-D1-01',summaryEn:'Stage exists',explanationKo:'abc'},'summaryEn'),'<mark>Stage</mark> exists');assert.equal(high({id:'L-D1-01',summaryEn:'Stage exists',explanationKo:'abc'}),'<mark>abc</mark>');
assert(html.includes('wordTools(m.timed)'));assert(html.includes('if(!x||x.timed||bankRun?.timed)return'));assert(html.includes('function expressionsPage()'));assert(html.includes('function openRemainingLessons()'));console.log('PASS: bilingual highlight compatibility, saved expressions, exact dictionary lookup and recommendation thresholds');

const studyMarkup=new Function('esc',extract('function studyBilingual(en,ko,mode,id,timed=false)','function bindWordSelection')+'return {studyBilingual,wordTools}')(esc);
assert(!studyMarkup.studyBilingual('Stage','SECRET_KO','en','Q-D1-001',true).includes('SECRET_KO'));
assert(!studyMarkup.wordTools(true).includes('showSelectedWord'));assert(studyMarkup.wordTools(false).includes('showSelectedWord'));assert(html.includes('class="answer-pick"'));assert(html.includes('class="answer-copy"'));assert(studyMarkup.studyBilingual('Stage','스테이지','ko','Q-D1-001').includes('스테이지'));assert(studyMarkup.studyBilingual('Stage','스테이지','both','Q-D1-001').includes('class="translation"'));assert(html.includes("studyBilingual(q.stem,q.stemKo,lang,q.id,m.timed)"));assert(html.includes("studyBilingual(o.text,o.textKo,lang,q.id,m.timed)"));const timedBoth=studyMarkup.studyBilingual('Stage','스테이지','both','Q-D1-001',true);assert(timedBoth.includes('스테이지')&&timedBoth.includes('data-ko=""'));assert(!studyMarkup.studyBilingual('Stage','스테이지','ko','Q-D1-001',true).includes('Stage'));assert(studyMarkup.studyBilingual('Stage','','ko','Q-D1-001',true).includes('Stage'));console.log('PASS: English timed mode excludes Korean text, translated display modes, and timed tool restrictions');

assert(html.includes('onclick="toggleSettings()"'));assert(html.includes('aria-expanded="false"'));assert(html.includes('설정 닫기 및 이전 화면 복귀'));assert(html.includes('class="focus-tools"'));assert(html.includes('.focus-home{display:grid;gap:14px}'));assert(html.includes('academy-apple-touch.png'));console.log('PASS: settings toggle and previous-view history, branded icon reference and home section spacing');

const lessonExpr={...expr,question:'L-D1-01'};
assert.deepEqual(clean({...legacy,expressions:[lessonExpr]}).expressions,[lessonExpr]);
assert.equal(langHelpers.cleanExpressions([{...lessonExpr,question:'L-D9-01'}]).length,0);
assert(html.includes('data-lesson-word onclick="showSelectedWord(false)"'));
assert(html.includes('data-lesson-word onclick="saveSelectedWord()"'));
assert(html.includes('문제 원문 및 한국어 번역'));
const renderOption=new Function('studyBilingual',extract('function optionResult(','function finishBank()')+'return optionResult')((en,ko,mode,id)=>[en,ko,mode,id]);
assert.deepEqual(renderOption({text:'Stage',textKo:'스테이지'},'Q-D1-001'),['Stage','스테이지','both','Q-D1-001']);
const explanationHelpers=new Function('esc','studyBilingual',extract('function stableQuestionExplanation(','function libraryLesson(')+'return {questionExplanationMarkup,optionExplanationMarkup}')((s)=>String(s),(en,ko,mode,id)=>`<selectable data-id="${id}">${en}|${ko}|${mode}</selectable>`);
const explanationQuestion={id:'Q-D1-001',answer:'A',explanationEn:'English answer',explanationKo:'한국어 해설'};
assert(explanationHelpers.questionExplanationMarkup(explanationQuestion,'both').includes('<selectable data-id="Q-D1-001">English answer|한국어 해설|en</selectable>'));
assert(explanationHelpers.optionExplanationMarkup({explanationEn:'Wrong option',explanationKo:'오답 해설'},'en','Q-D1-001').includes('<selectable data-id="Q-D1-001">Wrong option|오답 해설|en</selectable>'));
assert(!explanationHelpers.questionExplanationMarkup(explanationQuestion,'ko').includes('<selectable'));
assert(!explanationHelpers.questionExplanationMarkup({...explanationQuestion,explanationEn:''},'both').includes('<selectable'));
const wrongReview=extract('function renderBankWrong()','async function bankWrongPage()');
assert(wrongReview.includes('wordTools(false)')&&wrongReview.includes('bindWordSelection(false)'));
let scrollCalls=[],renderCount=0,menuCount=0,group={outerHTML:''},nav={open:true},local={questionLanguage:'en'};
let setLang=new Function('state','bankRun','app','window','save','notifyAcademy','languagePicker','bankScreen','bankMenu',extract('function setQuestionLanguage(v,context)','function bilingual(en,ko,mode)')+'return setQuestionLanguage');
const fakeApp={querySelector:s=>s==='.language-segment'?group:nav};
const fakeWindow={scrollY:640,scrollTo:o=>scrollCalls.push(o.top)};
setLang(local,null,fakeApp,fakeWindow,()=>true,()=>{},()=>'<picker>',()=>{renderCount++},()=>{menuCount++})('both','quiz');
assert.equal(group.outerHTML,'<picker>');assert.equal(menuCount,0);assert.equal(scrollCalls.length,0);
setLang(local,{timed:false},fakeApp,fakeWindow,()=>true,()=>{},()=>'<picker>',()=>{renderCount++;nav={open:false}},()=>{menuCount++})('ko','quiz');
assert.equal(renderCount,1);assert.equal(nav.open,true);assert.deepEqual(scrollCalls,[640]);
setLang(local,{timed:true},fakeApp,fakeWindow,()=>true,()=>{},()=>'<picker>',()=>{renderCount++},()=>{menuCount++})('en','quiz');
assert.equal(local.questionLanguage,'en');assert.equal(renderCount,2);assert.equal(nav.open,true);assert.deepEqual(scrollCalls,[640,640]);
console.log('PASS: practice language toggle keeps scroll and navigator, bilingual review, lesson expression storage, timed language toggle preserves navigator and scroll');

const translatorHelpers=new Function('expressionKey','expressionLookup','esc',extract('let localTranslator=null','async function translateSelectedWord()')+'return {translatorAvailable,prepareLocalTranslator,translationError,wordRelatedTerms,wordContext,wordContextMarkup}')(s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/^[\s.,;:!?]+|[\s.,;:!?]+$/g,''),langHelpers.expressionLookup,esc);
const nativeOld=globalThis.Translator;
try{
 delete globalThis.Translator;
 assert.equal(translatorHelpers.translatorAvailable(),false);
 await assert.rejects(translatorHelpers.prepareLocalTranslator(),/unsupported/);
 let created=0,progress=[];
 globalThis.Translator={availability:async opts=>{assert.deepEqual(opts,{sourceLanguage:'en',targetLanguage:'ko'});return 'downloadable'},create:async opts=>{created++;opts.monitor({addEventListener:(type,handler)=>{assert.equal(type,'downloadprogress');handler({loaded:.5})}});return {translate:async s=>s==='hello'?'안녕하세요':''}}};
 const engine=await translatorHelpers.prepareLocalTranslator(x=>progress.push(x));
 assert.equal(await engine.translate('hello'),'안녕하세요');assert.equal(created,1);assert.deepEqual(progress,[50]);assert.equal(await translatorHelpers.prepareLocalTranslator(),engine);
}finally{if(nativeOld===undefined)delete globalThis.Translator;else globalThis.Translator=nativeOld}
const cx={text:'Stage',question:'L-D1-01',source:'Stage and layer',ko:'문맥'};
const matched=translatorHelpers.wordContext(cx,lessonData,[]);
assert(matched.direct);assert(matched.match.description);assert(translatorHelpers.wordContextMarkup(cx,matched,true).includes('스테이지'));
const unknown={text:'an unfamiliar phrase',question:'L-D1-01',source:'an unfamiliar phrase',ko:''};
const unknownContext=translatorHelpers.wordContext(unknown,lessonData,[]);
assert.equal(unknownContext.direct,'');assert(translatorHelpers.wordContextMarkup(unknown,unknownContext,true).includes('직접 해설 아님'));
const translatedExpr={...expr,translation:'검증용 번역'};
assert.deepEqual(clean({...legacy,expressions:[translatedExpr]}).expressions,[translatedExpr]);
assert.equal(clean({...legacy,expressions:[{...expr,translation:'x'.repeat(9000)}]}).expressions[0].translation.length,8000);
for(const length of [299,300,301,500,501,2000,2001,2954,4000]){
 const entry={...lessonExpr,text:'A'.repeat(length),source:'A'.repeat(length),translation:'가'.repeat(length)};
 assert.deepEqual(clean({...legacy,expressions:[entry]}).expressions[0],entry);
}
assert.equal(langHelpers.cleanExpressions([{...lessonExpr,text:'A'.repeat(4001)}]).length,0);
assert(!html.includes('translate.google.com'));assert(html.includes('onclick="installTranslationModel()"'));assert(html.includes('onclick="translateSelectedWord()"'));assert(html.includes('data-lesson-word onclick="showSelectedWord(true)"'));assert(html.includes('if(!x||x.timed||bankRun?.timed||!panel||panel.hidden||!out||btn?.disabled)return'));assert(html.includes('function openSavedExpression(i)'));
console.log('PASS: in-app translator capability, simulated download and translation, curriculum context, saved translation and exam isolation');

const settingsCode=extract("function settings(section='')",'function preset(');assert(settingsCode.indexOf('+feedbackSettings()')>=0);assert(!settingsCode.includes('settings-overview'));assert(!settingsCode.includes('settingsQuickNav()'));assert(settingsCode.indexOf('id="settingsVersion"')<settingsCode.indexOf('+feedbackSettings()'));assert(settingsCode.indexOf('+feedbackSettings()')<settingsCode.indexOf('+translationSettings()'));assert(settingsCode.indexOf('+translationSettings()')<settingsCode.indexOf('+settingsAccountIntro()'));
assert(html.includes('id="adminFeedbackForm"'));assert(html.includes('아직 앱 내 발송은 불가능합니다.'));
const worker=(await import('../backend/feedback/worker.mjs')).default;
const goodOrigin='https://academy.sssrobotics.com', endpoint='https://test.example/feedback';
const rate={limit:async()=>({success:true})};
const env={RESEND_API_KEY:'test-key',FEEDBACK_FROM:'Academy <test@example.com>',FEEDBACK_TO:'admin@example.com',FEEDBACK_IP_LIMIT:rate,FEEDBACK_GLOBAL_LIMIT:rate};
const payload={category:'앱 오류',message:'테스트 문의',reply:'',version:'beta-v0.9.9-2026.12.11',requestId:'12345678-1234-1234-1234-123456789abc'};
const req=(body=payload,origin=goodOrigin)=>new Request(endpoint,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)});
assert.equal((await worker.fetch(req(payload,'https://bad.example'),env)).status,403);
assert.equal((await worker.fetch(req(),{})).status,503);
assert.equal((await worker.fetch(req({...payload,message:'x'}),env)).status,400);
assert.equal((await worker.fetch(req(),{...env,FEEDBACK_IP_LIMIT:{limit:async()=>({success:false})}})).status,429);
const origFeedbackFetch=globalThis.fetch;let attempts=0;
try{globalThis.fetch=async(url,opts)=>{attempts++;assert.equal(url,'https://api.resend.com/emails');assert.equal(opts.headers['Idempotency-Key'],'academy-feedback/'+payload.requestId);assert.deepEqual(JSON.parse(opts.body).to,['admin@example.com']);return new Response(JSON.stringify({id:'test-id'}),{status:200})};let res=await worker.fetch(req(),env);assert.equal(res.status,200);assert.deepEqual(await res.json(),{ok:true});assert.equal(attempts,1);globalThis.fetch=async()=>new Response('{}',{status:500});assert.equal((await worker.fetch(req(),env)).status,502)}finally{globalThis.fetch=origFeedbackFetch}
console.log('PASS: top settings feedback, backend disabled-state, input validation, rate limit and simulated email delivery');

const initialCode=extract('function restoreInitialView()','function captureRouteScroll');
let bootViews=[],bootApp={innerHTML:''},bootHistory={state:{academyVersion:2,view:'bankSession',args:['saved'],scroll:250}};
const initial=new Function('history','app','restoreRoute','home',initialCode+'return restoreInitialView')(bootHistory,bootApp,r=>bootViews.push(r),()=>bootViews.push('home'));
initial();assert.equal(bootViews[0].view,'bankSession');assert.deepEqual(bootViews[0].args,['saved']);assert.equal(bootViews[0].scroll,250);assert.match(bootApp.innerHTML,/복원 중/);
bootHistory.state={academyVersion:2,view:'home'};initial();assert.equal(bootViews[1],'home');
assert(html.includes('initBackNavigation();restoreInitialView();'));assert(html.includes('captureRouteScroll();captureReaderPosition();'));assert(html.includes('function showBankRestoreFailure(message)'));
const panelCode=extract('async function translateSelectedWord()','async function showSelectedWord(explain)');
const nodes={wordPanel:{isConnected:true,hidden:false},wordMachineResult:{textContent:''},wordTranslateButton:{disabled:false,textContent:''},wordMachineLabel:{textContent:''}};
const held={text:'a test sentence',timed:false};let called=0;
const panelTest=new Function('document','panelWordSelection','prepareLocalTranslator','translationDeadline','translationError','wordPanelToken','bankRun','sessionTranslationCache',panelCode+'return translateSelectedWord')({getElementById:k=>nodes[k]},held,async()=>({translate:async t=>{called++;assert.equal(t,held.text);return '번역 성공'}}),p=>p,e=>String(e),1,null,new Map());
await panelTest();assert.equal(called,1);assert.equal(held.translation,'번역 성공');assert.equal(nodes.wordMachineResult.textContent,'번역 성공');assert.equal(nodes.wordTranslateButton.disabled,false);
const blocked=new Function('document','panelWordSelection','prepareLocalTranslator','translationDeadline','translationError','wordPanelToken','bankRun','sessionTranslationCache',panelCode+'return translateSelectedWord')({getElementById:k=>nodes[k]},held,()=>{throw Error('must not run')},p=>p,e=>String(e),1,{timed:true},new Map());
await blocked();assert.equal(called,1);
assert.match(translatorHelpers.translationError({name:'NotAllowedError'}),/다시 눌러/);assert.match(translatorHelpers.translationError({message:'timeout'}),/초과/);
const installIntro=new Function('window','navigator',extract('function installedAcademy()','function feedbackEndpoint()')+'return settingsInstallIntro')({AcademyPWA:{isInstalled:()=>true}},{});
assert.equal(installIntro(),'');
console.log('PASS: refresh restores saved route, stable word panel selection, timed guard, visible errors and installed settings suppression');

const reviewState={bankWrong:['Q-D1-001','Q-D2-001'],wrong:[0,1],bookmarks:['Q-D1-001'],bankHistory:[{correct:1,total:2}],total:10,right:6,bankDraft:{id:'test'}};
let reviewSaveOk=true,reviewNotices=[];
const reviewRemove=new Function('state','save','notifyAcademy',extract('function removeReviewEntry(key','let wrongDomain=')+'return removeReviewEntry')(reviewState,()=>reviewSaveOk,m=>reviewNotices.push(m));
assert.equal(reviewRemove('bankWrong','Q-D1-001'),true);assert.deepEqual(reviewState.bankWrong,['Q-D2-001']);assert.deepEqual(reviewState.bookmarks,['Q-D1-001']);assert.deepEqual(reviewState.bankHistory,[{correct:1,total:2}]);
reviewSaveOk=false;assert.equal(reviewRemove('bankWrong'),false);assert.deepEqual(reviewState.bankWrong,['Q-D2-001']);assert.match(reviewNotices.at(-1),/유지/);
reviewSaveOk=true;assert.equal(reviewRemove('bankWrong'),true);assert.deepEqual(reviewState.bankWrong,[]);assert.equal(reviewRemove('wrong',0),true);assert.deepEqual(reviewState.wrong,[1]);assert.equal(reviewState.total,10);assert.equal(reviewState.right,6);assert.equal(reviewRemove('bankHistory'),false);assert.deepEqual(reviewState.bankDraft,{id:'test'});
assert(html.includes('onclick="clearBankWrong()"'));assert(html.includes('deleteBankWrong('));assert(html.includes('onclick="clearBasicWrong()"'));assert(html.includes('deleteBasicWrong('));assert(html.includes('shuffle(wrongQuestions()).slice(0,200)'));assert(html.includes('저장된 오답은 유지됩니다.'));
console.log('PASS: individual and full wrong-note deletion, save-failure rollback, historical score preservation, bounded retries and load error handling');

// GPT R4: restore drafts containing mixed archive generations and current items.
{
const read=p=>JSON.parse(fs.readFileSync('content/associate-v2/'+p,'utf8')).questions;
const a1=read('questions.previous-20261212.json'),a2=read('questions.previous-round4-20261212.json'),current=[...read('questions.json'),...read('questions.extra.json'),...read('questions.mock.json'),...read('questions.mock.expansion.json').filter(q=>!/^QM-0[12]-/.test(q.id))];
assert.equal(a1.length,125);assert.equal(a2.length,7);assert.equal(current.length,850);
const old=a1.find(q=>!a2.some(x=>x.id===q.id)),latestOld=a2[0],fresh=current.find(q=>q.id!==old.id&&q.id!==latestOld.id);const mixed=[old,latestOld,fresh];
const draft={id:'r4-mixed',ids:mixed.map(q=>q.id),revisions:mixed.map(helpers.questionRevision),orders:mixed.map(q=>q.options.map(o=>o.id).reverse()),answers:{0:old.answer,1:latestOld.answer},flags:[1],pos:1,timed:false,started:Date.now(),end:0,source:'bank',form:null};
const pool=helpers.priorRevisionPool(draft,current,[...a1,...a2]);const restored=helpers.restoreBankDraft(draft,pool);assert(restored);assert.deepEqual(restored.qs.map(helpers.questionRevision),draft.revisions);assert.deepEqual(restored.answers,draft.answers);assert.deepEqual(restored.orders.map(o=>o.map(x=>x.id)),draft.orders);
const earlier={...latestOld,stem:latestOld.stem+' earlier revision'};const earlierDraft={...draft,ids:[earlier.id],revisions:[helpers.questionRevision(earlier)],orders:[earlier.options.map(o=>o.id)],answers:{},flags:[],pos:0};assert.equal(helpers.priorRevisionPool(earlierDraft,current,[earlier,...a2])[0].stem,earlier.stem);assert.equal(helpers.restoreBankDraft(earlierDraft,helpers.priorRevisionPool(earlierDraft,current,a2)),null);
console.log('PASS: R4 mixed generations, same-ID archived revisions and fail-closed restore');
}

// R7: previous translated questions must resolve by exact revision.
{
const read=p=>JSON.parse(fs.readFileSync('content/associate-v2/'+p,'utf8')).questions;
const old=read('questions.previous-round7-20261212.json'),current=[...read('questions.json'),...read('questions.extra.json'),...read('questions.mock.json'),...read('questions.mock.expansion.json').filter(q=>!/^QM-0[12]-/.test(q.id))];
assert.equal(old.length,4);for(const q of old){const now=current.find(x=>x.id===q.id);assert(now);assert.equal(now.answer,q.answer);assert.notEqual(helpers.questionRevision(now),helpers.questionRevision(q));const d={ids:[q.id],revisions:[helpers.questionRevision(q)]};assert.equal(helpers.questionRevision(helpers.priorRevisionPool(d,current,old)[0]),d.revisions[0]);}
console.log('PASS: R7 previous translation revisions preserved');
}

// Question topic context: all 30 objectives, all live questions, language modes, timed guard.
{
const topicCode=extract('const questionTopicCatalog=','function bankScreen(');
const topic=new Function('esc',topicCode+'return {questionTopicCatalog,questionTopicMarkup}')(esc);
const curriculum=JSON.parse(fs.readFileSync('content/curriculum.json','utf8')).domains;
assert.equal(Object.keys(topic.questionTopicCatalog).length,4);
assert.equal(Object.values(topic.questionTopicCatalog).reduce((n,d)=>n+Object.keys(d.objectives).length,0),30);
const read=p=>JSON.parse(fs.readFileSync('content/associate-v2/'+p,'utf8')).questions;
const qs=[...read('questions.json'),...read('questions.extra.json'),...read('questions.mock.json'),...read('questions.mock.expansion.json').filter(q=>!/^QM-0[12]-/.test(q.id))];
assert.equal(qs.length,850);
for(const q of qs){const d=curriculum.find(d=>d.id===q.domainId),o=d.objectives.find(o=>o.id===q.objectiveId);assert(o,q.id);assert.equal(topic.questionTopicCatalog[d.id].objectives[o.id].ko,o.titleKo);const both=topic.questionTopicMarkup(q,'both');assert(both.includes(esc(d.titleKo))&&both.includes(esc(o.titleKo))&&both.includes(esc(o.title)));const timed=topic.questionTopicMarkup(q,'both',true);assert(timed.includes(esc(d.title))&&timed.includes(esc(d.titleKo))&&!timed.includes('question-topic-objective')&&!timed.includes('세부 학습 목표'));assert(!topic.questionTopicMarkup(q,'ko').includes('question-topic-en'));assert(!topic.questionTopicMarkup(q,'en').includes('시험 영역'));}
assert.equal(topic.questionTopicMarkup({domainId:'__proto__',objectiveId:'x'}),'');assert(!topic.questionTopicMarkup({domainId:'D2',objectiveId:'unknown'}).includes('question-topic-objective'));
assert(html.includes('questionTopicMarkup(q,lang,m.timed)'));const resultScreen=extract('function renderBankResult(m)','function filterResults(all)');
assert(resultScreen.includes('const mode=languageMode()'));
assert(resultScreen.includes('const resultBody=(q,i)=>questionTopicMarkup(q,mode)'));
assert(resultScreen.includes("</summary>'+ (ok?'':resultBody(q,i))")||resultScreen.includes("</summary>'+ (ok?'':resultBody(q,i))".replace("'+ ","'+")));
assert(resultScreen.includes("deferredResultBodies.set(d,()=>resultBody(m.qs[i],i))"));
assert(html.includes("d.insertAdjacentHTML('beforeend',render())"));
console.log('PASS: topic context for 850 questions, 30 objectives, language modes and timed exam guard');
}

// Early next after answer explanation; keep original bottom navigation and timed exam unchanged.
{
const screen=extract('function bankScreen(','function pendingIndex(');
assert.equal((screen.match(/class="quiz-actionbar"/g)||[]).length,1);
assert.equal((screen.match(/aria-label="이전 문항"/g)||[]).length,1);
assert(!screen.includes('>이전</button>')&&!screen.includes('>다음</button>')&&!screen.includes('feedbackNextButton'));
assert(screen.includes("i===m.qs.length-1?'submitBank()':'jumpBank("));
assert(screen.includes('onclick="submitBank()"')&&screen.includes('question-navigator'));
const focusedReviewSource=extract('function focusedAnswerReview(','const questionTopicCatalog=');
assert(screen.includes('!m.timed&&m.answers[i]!==undefined?focusedAnswerReview(q,m,i,lang)')&&focusedReviewSource.includes('questionExplanationMarkup(q,lang)')&&focusedReviewSource.includes('beginnerReviewOptions(q,m.orders[i],lang,true)')&&extract('function beginnerReviewOptions(','function beginnerResultExplanation(').includes('optionExplanationMarkup(o,mode,q.id)'));
const explanations=new Function('esc',extract('function studyBilingual(','function wordTools(')+extract('function stableQuestionExplanation(','function libraryLesson(')+';return {questionExplanationMarkup,optionExplanationMarkup}')(esc);
const example={answer:'B',explanationKo:'정답: B. 예시',explanationEn:'A < B'};
assert(explanations.questionExplanationMarkup(example,'both').includes('A &lt; B'));
assert(explanations.questionExplanationMarkup(example,'both').includes('정답: 예시'));
assert(!explanations.questionExplanationMarkup(example,'en').replace(/<[^>]*>/g,'').includes('예시'));
assert(!explanations.questionExplanationMarkup(example,'ko').includes('A &lt; B'));
assert(explanations.questionExplanationMarkup({answer:'A',explanationKo:'미번역'},'en').includes('English explanation not yet available.'));
assert(explanations.optionExplanationMarkup({explanationEn:'Wrong because ...',explanationKo:'오답'},'en').includes('Wrong because'));
const resultReview=extract('function renderBankResult(','function filterResults(');const sharedResult=extract('function beginnerResultExplanation(','function focusedAnswerReview(');const sharedOptions=extract('function beginnerReviewOptions(','function beginnerResultExplanation(');assert(resultReview.includes('const mode=languageMode()')&&resultReview.includes('beginnerResultExplanation(q,mode,m.answers[i],m.orders?.[i])')&&sharedResult.includes('questionExplanationMarkup(q,mode)')&&sharedResult.includes('beginnerReviewOptions(q,options||q.options,mode,Array.isArray(options))')&&sharedOptions.includes('optionExplanationMarkup(o,mode,q.id)'));const wrongReview=extract('function renderBankWrong(','function retryBank(');assert(wrongReview.includes('beginnerResultExplanation(q,languageMode(),undefined)'));
const packs=['questions.json','questions.extra.json','questions.mock.json','questions.mock.expansion.json'].map(f=>JSON.parse(fs.readFileSync('content/associate-v2/'+f,'utf8')).questions);
const legacyIds=new Set(packs[2].map(q=>q.id)),active=[...packs[0],...packs[1],...packs[2],...packs[3].filter(q=>!legacyIds.has(q.id))];
assert.equal(active.length,850);const translated=active.filter(q=>q.explanationEn);assert(translated.length>=84);
for(const q of translated){assert(q.explanationEn.length>30&&q.options.every(o=>typeof o.explanationEn==='string'&&o.explanationEn.length>15),q.id);}
assert.equal(translated.filter(q=>q.id.startsWith('QM-01-')).length,55);
assert(translated.some(q=>q.id==='Q-D3-022'));
console.log('PASS: single fixed quiz navigation, timed feedback guard, language-specific feedback, explicit fallback, and English explanation coverage');
}

// Lesson reader title order: default bilingual and English have English heading; Korean unchanged.
{
const title=new Function('esc',extract('function lessonTitleMarkup(','function libraryLesson(')+'return lessonTitleMarkup')(esc);
const lessons=JSON.parse(fs.readFileSync('content/associate-v2/lessons.json','utf8')).lessons;
assert.equal(lessons.length,30);for(const l of lessons){const en='<h1 lang="en">'+esc(l.title)+'</h1><p lang="ko">'+esc(l.titleKo)+'</p>';assert.equal(title(l,'both'),en);assert.equal(title(l,'en'),en);assert.equal(title(l,undefined),en);assert.equal(title(l,'ko'),'<h1 lang="ko">'+esc(l.titleKo)+'</h1><p lang="en">'+esc(l.title)+'</p>');}
assert(html.includes('lessonTitleMarkup(l,languageMode())'));console.log('PASS: all 30 lesson titles, Korean/English/default bilingual order');
}

// Beginner-first bilingual lesson pathway; retained legacy detail and optional practice.
{
const selectionSource='const state={highlights:[]};\n'+html.split('\n').filter(line=>/^function (?:cleanHighlights|highlightIsEnglish|additionalHighlightSource|lessonSelectableText|highlightSource|resolveHighlightRange|lessonHighlightRenderer)\(/.test(line)).join('\n')+'\n';
const guided=new Function('esc',selectionSource+extract('function guidedLessonMarkup(','function lessonTitleMarkup(')+'return guidedLessonMarkup')(esc);const ls=JSON.parse(fs.readFileSync('content/associate-v2/lessons.json','utf8')).lessons;assert.equal(ls.length,30);for(const l of ls){const p=l.learningPath;for(const v of [p.intro,p.core,p.application,p.check.question,p.check.answer]){assert(v.en.length>8&&v.ko.length>3,l.id);}const both=guided(l,'both'),ko=guided(l,'ko'),en=guided(l,'en');assert(both.includes(esc(p.intro.en))&&both.includes(esc(p.intro.ko)));assert(ko.includes(esc(p.core.ko))&&!ko.includes('lang="en"'));assert(en.includes(esc(p.core.en))&&!en.includes('lang="ko"'));assert(both.includes('<details>')&&both.includes(esc(p.check.answer.en)));}const stageSource=extract('function guidedLessonMarkup(','function lessonTitleMarkup(');const stages=new Function('esc',selectionSource+stageSource+';return {guidedLessonMarkup,beginnerStageHeading}')(esc);for(const l of ls){for(const mode of ['ko','en','both']){const p=l.learningPath;assert(p.goal.en.length>8&&p.goal.ko.length>3,l.id);const intro=stages.guidedLessonMarkup(l,mode,'intro'),core=stages.guidedLessonMarkup(l,mode,'core'),application=stages.guidedLessonMarkup(l,mode,'application'),check=stages.guidedLessonMarkup(l,mode,'check');for(const [markup,v] of [[intro,p.goal],[intro,p.intro],[core,p.core],[application,p.application],[check,p.check.question],[check,p.check.answer]]){if(mode!=='ko')assert(markup.includes(esc(v.en)),l.id);if(mode!=='en')assert(markup.includes(esc(v.ko)),l.id);if(mode==='ko')assert(!markup.includes('lang="en"'));if(mode==='en')assert(!markup.includes('lang="ko"'));}assert(check.includes('<details>'));}}const lessonOrder=extract('function libraryLesson(i){','function completeAndNext(i)');const sequence=["beginnerStageHeading(1,","guidedLessonMarkup(l,languageMode(),'intro')","lessonDiagram(l)","beginnerStageHeading(2,","guidedLessonMarkup(l,languageMode(),'core')","section('핵심 용어'","section('한국어 상세 해설'","section('English concept'","beginnerStageHeading(3,","guidedLessonMarkup(l,languageMode(),'application')","section('로봇 활용 사례'","section('헷갈리는 개념'","beginnerStageHeading(4,","section('핵심 요약'","section('주의할 점'","section('시험 영어 표현'","guidedLessonMarkup(l,languageMode(),'check')","lessonNote(l,i)","data-reader-section=\"practice\"","beginnerStageHeading(5,","section('코드 예제'"];let prev=-1;for(const token of sequence){const pos=lessonOrder.indexOf(token);assert(pos>prev,token);prev=pos;}assert(html.includes('Optional hands-on practice'));console.log('PASS: all 30 bilingual outcomes, five-stage lesson order, and optional coding after practice');console.log('PASS: 30 beginner-first bilingual paths and optional code guidance');
}

const compactQuiz=extract('function bankScreen(','function pendingIndex(');
assert(compactQuiz.indexOf('quiz-stem')<compactQuiz.indexOf('quiz-options'));
assert(compactQuiz.indexOf('quiz-options')<compactQuiz.indexOf('questionHelpMarkup(q'));
assert(compactQuiz.indexOf('quiz-options')<compactQuiz.indexOf('quiz-overview'));
assert(compactQuiz.indexOf('quiz-options')<compactQuiz.indexOf('quiz-instructions'));
assert(compactQuiz.includes('quiz-actionbar'));
assert(compactQuiz.includes('id="bankClock"'));
assert(compactQuiz.includes('wordTools(m.timed)'));
assert(compactQuiz.includes('m.timed?productExamQuick(m)'));
assert(html.includes('.quiz-actionbar{position:fixed;'));
console.log('PASS: question-first layout, deferred metadata and help, persistent navigation, timer and language tools');

const toolHome=extract('async function academyHome()','function activeTab(name)');
const toolNames=['workspacePage','flashcards','bookmarkPage','wrong','bankMenu','resourceLibrary','productSearchPage'];
const toolMarkup=toolHome.slice(toolHome.indexOf('class="focus-tools"'),toolHome.indexOf('</div></section>',toolHome.indexOf('class="focus-tools"')));
assert.deepEqual([...toolMarkup.matchAll(/onclick="(\w+)\(\)"/g)].map(m=>m[1]),toolNames);
assert(html.includes("case 'home':await home();break;"));
assert(html.includes('activeTab("home");return academyHome()'));
assert(html.includes("async function bankWrongPage(){routeSub('wrong');scrollTopView()"));
for(const [a,b] of [['function resourceLibrary()','async function openResourceQuestion'],['async function bookmarkPage()','function retryBookmarks'],['async function flashcards(','function flashAnswerMarkup'],['function showCard()','function termReviewLabel'],['async function workspacePage()','function setDailyGoal'],['async function bankMenu()','function weightedMock('],['function renderBankWrong()','async function bankWrongPage'],['async function productSearchPage()','function productReadiness(']]){
 const page=extract(a,b);assert(page.includes('onclick="routeBack()"'),a);assert(!page.includes('onclick="navigate(home)"'),a);assert(!page.includes('onclick="home()"'),a);
}
console.log('PASS: requested study tool order, previous screen controls and awaited home restoration');

{
// Exercise the real lesson selection handler with DOM-range stubs.
const source=extract('function lessonWordSelection(','async function copyHighlightedSelection()');
const test=new Function('document','window','app','highlightSource','closeWordPanel','placeSelectionToolbar','let highlightSelection=null,wordSelection=null;'+extract('function highlightIsEnglish(','function additionalHighlightSource(')+source+';return {trackHighlight,read:()=>({highlightSelection,wordSelection})}');
for(const length of [12,300,301,500,501,2000,2001,2954,4000,4001]){
 const quote='A'.repeat(length),node={nodeType:1,closest:()=>body},body={dataset:{highlightField:'summaryEn'},contains:x=>x===node},range={startContainer:node,endContainer:node,startOffset:0,toString:()=>quote};
 const buttons=Array.from({length:3},()=>({hidden:true,addEventListener(){}})),mark={disabled:false,addEventListener(){}},note={hidden:true},toolbar={hidden:true,isConnected:true,querySelectorAll:key=>key==='[data-lesson-word]'?buttons:key==='[data-highlight-action]'?[mark]:[mark,...buttons],querySelector:()=>note};
 const doc={getElementById:id=>id==='selectionToolbar'?toolbar:id==='highlightAdd'?mark:null,createRange:()=>({selectNodeContents(){},setEnd(){},toString:()=>''})};
 const sel={rangeCount:1,isCollapsed:false,anchorNode:node,getRangeAt:()=>range};
 const app={contains:()=>true};
 const api=test(doc,{getSelection:()=>sel},app,()=>quote,()=>{},t=>{t.hidden=false});
 api.trackHighlight({id:'L-D1-01'});doc.onselectionchange();
 assert.equal(toolbar.hidden,false,length);assert(buttons.every(b=>b.hidden===(length>4000)),length);assert.equal(mark.disabled,length>2000);assert.equal(note.hidden,length<=4000);assert.equal(api.read().wordSelection?.text.length,length<=4000?length:undefined);
 sel.isCollapsed=true;doc.onselectionchange();assert(toolbar.hidden);assert.equal(api.read().wordSelection,null);
}
console.log('PASS: long English selections, separate highlight limit, visible limit notice and selection cleanup');
}

const focusedBank=extract('function bankScreen(','function pendingIndex(');
const focusedMock=extract('function mockScreen()','function pickMock');
const focusedLegacy=extract('function question(){','function dayNum(');
for(const page of [focusedBank,focusedMock,focusedLegacy]){
 assert.equal((page.match(/class="quiz-actionbar(?: |")/g)||[]).length,1);
 assert(page.includes('class="quiz-content"'));
}
assert(focusedBank.includes('onclick="submitBank()"'));
assert(focusedMock.includes('onclick="submitMock()"'));
assert(focusedLegacy.includes("document.getElementById('legacyNext').disabled=false"));
assert(!focusedLegacy.includes('onclick="pos++;question()"'));
assert(html.includes('body:has(.quiz-session)>nav,body:has(.quiz-session) #scrollToTop,body:has(.quiz-session) .footer-note'));
assert(html.includes('.quiz-actionbar{bottom:0;left:0;right:0;transform:none;width:100%'));
assert(html.includes('calc(10px + env(safe-area-inset-bottom))'));
console.log('PASS: single quiz footer across three modes, global chrome hidden, early submit retained, legacy next enabled only after response');


const vocab5=new Function(extract('function highlightIsEnglish(','function additionalHighlightSource(')+extract('function termKey(term)','function cleanState(s)')+'return {cleanExpressions,cleanExpressionReview,expressionDue,expressionReviewNext,expressionSearchMatch,expressionFilterMatch,highlightSearchMatch}')();
const v5legacy={text:'Stage',question:'L-D1-01',created:100,source:'Scene description',ko:'',note:'스테이지'};
assert.deepEqual(vocab5.cleanExpressions([v5legacy]),[v5legacy]);
assert.equal(vocab5.expressionDue(v5legacy,'2026-12-13'),true);
assert.equal(vocab5.expressionSearchMatch(v5legacy,null,'ＳＴＡＧＥ 스테이지'),true);
assert.equal(vocab5.expressionFilterMatch(v5legacy,null,'new','2026-12-13'),true);
const v5review=vocab5.expressionReviewNext(v5legacy,'known','2026-12-13');
assert.deepEqual(v5review,{level:1,due:'2026-12-14',status:'known'});
const v5saved={...v5legacy,review:v5review};
assert.deepEqual(clean(JSON.parse(JSON.stringify({...legacy,expressions:[v5saved]}))).expressions,[v5saved]);
assert.equal(vocab5.expressionDue(v5saved,'2026-12-13'),false);
assert.equal(vocab5.expressionDue(v5saved,'2026-12-14'),true);
assert.equal(vocab5.expressionReviewNext(v5saved,'known','2026-12-14').due,'2026-12-17');
assert.equal(vocab5.expressionReviewNext(v5saved,'review','2026-12-14').due,'2026-12-15');
assert.equal(vocab5.cleanExpressionReview({status:'known',level:1,due:'2026-02-30'}),null);
assert.deepEqual(vocab5.cleanExpressions([{...v5legacy,review:{status:'invalid',level:1,due:'2026-12-14'}}]),[v5legacy]);
assert.equal(vocab5.highlightSearchMatch({quote:'Stage',lesson:'L-D1-01',field:'summaryEn'},{titleKo:'기초'},'stage 기초','en','L-D1-01'),true);
assert.equal(vocab5.highlightSearchMatch({quote:'Stage',lesson:'L-D1-01',field:'summaryEn'},{titleKo:'기초'},'stage','ko','all'),false);
console.log('PASS: phase 5 vocabulary schedule, legacy backup, normalized search and highlight filters');


const goalNodes={settingsDailyGoal:{value:'2'},settingsGoalStatus:{textContent:''}};
let goalSaved=true,goalState={dailyGoal:2};
const settingsGoal=new Function('state','document','save',extract('function goalChoices(','function settingsResetIntro(')+'return {goalChoices,changeSettingsGoal,settingsGoalMarkup}')(goalState,{getElementById:id=>goalNodes[id]},()=>goalSaved);
assert.equal(settingsGoal.changeSettingsGoal('4'),true);
assert.equal(goalState.dailyGoal,4);
assert.match(goalNodes.settingsGoalStatus.textContent,/하루 4개/);
goalSaved=false;
assert.equal(settingsGoal.changeSettingsGoal('6'),false);
assert.equal(goalState.dailyGoal,4);
assert.equal(goalNodes.settingsDailyGoal.value,4);
assert.equal(settingsGoal.changeSettingsGoal('11'),false);
assert.equal(goalState.dailyGoal,4);
assert.match(settingsGoal.settingsGoalMarkup(),/value="4" selected/);
console.log('PASS: settings daily goal validation and save rollback');

assert(html.includes('readerOptionalSections'));
assert(html.includes('openReaderSection(readerElement(key))'));
assert(html.includes("!node.closest('details.reader-disclosure:not([open])')"));
assert(html.includes('reader-focus-actions'));
console.log('PASS: focused lesson disclosure, section navigation and visible checkpoint guards');


 // v5.0: isolate the service worker policy with real Request/Headers objects.
 {
 const swPolicy=new Function('self',sw+'\nreturn {publicCacheRequest,publicCacheResponse};')({registration:{scope:'https://academy.example/'},addEventListener(){}});
 const request=(path,init)=>new Request(new URL(path,'https://academy.example/'),init);
 for(const p of ['/','/index.html','/content/associate-v2/lessons.json','/content/associate-v2/questions.previous-bilingual-v4-20261215.json','/content/associate-v2/mock-rounds/20261214-v1/M10.json','/academy-analytics.js?v=20261213.07'])assert.equal(swPolicy.publicCacheRequest(request(p)),true,p);
 for(const p of ['/release.json','/api/account','/api/profile','/index.html?token=private','/content/associate-v2/mock-rounds/20261214-v1/M11.json','https://other.example/index.html'])assert.equal(swPolicy.publicCacheRequest(request(p)),false,p);
 assert.equal(swPolicy.publicCacheRequest(request('/index.html',{headers:{Authorization:'Bearer synthetic-test'}})),false);
 assert.equal(swPolicy.publicCacheRequest(request('/index.html',{headers:{Range:'bytes=0-50'}})),false);
 assert.equal(swPolicy.publicCacheRequest(request('/index.html',{cache:'no-store'})),false);
 assert.equal(swPolicy.publicCacheRequest(request('/index.html',{method:'POST'})),false);
 const response=(control,extra={})=>({ok:true,type:'basic',redirected:false,headers:new Headers({'Cache-Control':control}),...extra});
 assert.equal(swPolicy.publicCacheResponse(response('public, max-age=600')),true);
 for(const value of ['private','max-age=0, no-store','PUBLIC, Private="Set-Cookie"'])assert.equal(swPolicy.publicCacheResponse(response(value)),false,value);
 assert.equal(swPolicy.publicCacheResponse(response('public',{redirected:true})),false);
 assert.equal(swPolicy.publicCacheResponse(response('public',{ok:false})),false);
 console.log('PASS: public-only service worker cache and private response policy');
 }

// Release metadata drift and notification state regression guard.
{const {execFileSync}=await import('node:child_process');execFileSync(process.execPath,['tools/sync-release-metadata.mjs','--check'],{stdio:'inherit'});
const pwaSource=fs.readFileSync('pwa.js','utf8');
const nodes=Object.fromEntries(['pwaUpdate','pwaUpdateText','pwaReload','pwaUpdateTitle'].map(id=>[id,{hidden:true,textContent:''}]));
const saved=new Map(),fakeWindow={addEventListener(){},matchMedia(){return {matches:false}}},fakeDoc={getElementById:id=>nodes[id]},fakeStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)};
const instrumented=pwaSource.replace('window.AcademyPWA={','window.__test={set:(build,version,remote,remoteVersion,known,pending)=>{config.build=build;config.version=version;latest=remote;latestVersion=remoteVersion;versionKnown=known;waiting=pending;updateNotice()},dismissUpdate};window.AcademyPWA={');
new Function('window','document','navigator','localStorage',instrumented)(fakeWindow,fakeDoc,{},fakeStorage);
const test=fakeWindow.__test,v='rc-v1.0.0-2026.12.16',a='beta-2026.12.16.06',b='beta-2026.12.16.07',c='beta-2026.12.16.08';
test.set(a,v,a,v,true,false);assert.equal(nodes.pwaUpdate.hidden,true);
test.set(a,v,b,v,true,false);assert.equal(nodes.pwaUpdate.hidden,false);assert.ok(nodes.pwaUpdateText.textContent.includes(a)&&nodes.pwaUpdateText.textContent.includes(b));
test.dismissUpdate();test.set(a,v,b,v,true,false);assert.equal(nodes.pwaUpdate.hidden,true);
test.set(a,v,c,v,true,false);assert.equal(nodes.pwaUpdate.hidden,false);
test.set(c,v,c,v,false,false);assert.equal(nodes.pwaUpdate.hidden,true);
test.set(c,v,b,v,true,false);assert.equal(nodes.pwaUpdate.hidden,true);
test.set(c,v,c,v,true,true);assert.equal(nodes.pwaUpdate.hidden,false);assert.equal(nodes.pwaReload.hidden,true);
test.set(c,v,c,v,true,false);assert.equal(nodes.pwaUpdate.hidden,true);
console.log('PASS: same version, newer build, dismissed repeat, offline/rollback and waiting-worker notices');}

// Public release notes are readable in-app; provenance remains in release.json, not in rendered links.
{const render=new Function('esc',extract('const ACADEMY_RELEASE_HISTORY=','function academyReleaseHistory(')+extract('function academyReleaseHistory(', '\n')+';return academyReleaseHistory') (esc);const notes=render();assert.ok(notes.includes('2026.12.16'));assert.ok(notes.includes('교육 콘텐츠 정밀 개선'));assert.doesNotMatch(notes,/<a\b|github\.com|배포 검증 기록/);console.log('PASS: release notes retain content without external links');}
