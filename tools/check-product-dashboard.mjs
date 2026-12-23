import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('index.html','utf8');
const helpShards=['D1','D2','D3','D4'].map(d=>JSON.parse(readFileSync('content/associate-v2/study-help/v1/'+d+'.json','utf8')));
const helpMap=key=>Object.assign({},...helpShards.map(s=>s[key]));

const ctx=vm.createContext({});
vm.runInContext(html.slice(html.indexOf('function productDailyAccuracy('),html.indexOf('function productAccuracyChart(')),ctx);
const rows=ctx.productDailyAccuracy([{date:'2026-12-12',total:10,correct:8},{date:'2026-12-12',total:30,correct:12},{date:'2026-12-12',total:1,correct:2}],'2026-12-12');
assert.equal(rows.length,7);
assert.equal(rows[6].pct,50);
assert.equal(rows[6].total,40);
assert.equal(rows[0].pct,null);
assert.equal(ctx.productDailyAccuracy([],'invalid').length,0);
assert.ok(html.includes("reportFilteredMarkup()+'</div>'+examFocusReadiness()"));
assert.ok(html.includes(`'<div class="focus-home">'+homeGuideEntry()+examFocusHome(model)+homeExamTitle()+homeSavedPractice()+(typeof homeBackupNotice==='function'?homeBackupNotice():'')+examFocusReadiness(true,model)`));
assert.ok(html.includes('+productWorkspaceTiles()+'));
console.log('PASS: actual-record weighted accuracy and product integrations');

vm.runInContext(html.slice(html.indexOf('function productPeriodStats('),html.indexOf('function productPeriodPanel(')),ctx);
const history=[{date:'2026-12-12',total:10,correct:8},{date:'2026-12-06',total:30,correct:12},{date:'2026-12-05',total:20,correct:20},{date:'2026-12-13',total:10,correct:10},{date:'2026-12-12',total:1,correct:2}];
assert.equal(ctx.productPeriodStats(history,'2026-12-12',7).total,40);
assert.equal(ctx.productPeriodStats(history,'2026-12-12',7).correct,20);
assert.equal(ctx.productPeriodStats(history,'2026-12-12',30).total,60);
assert.equal(ctx.productPeriodStats([],'2026-12-12',30).sessions,0);
assert.ok(html.includes("['7','7일'],['30','30일'],['all','전체']"));
assert.ok(html.includes('+examFocusSmart()'));
console.log('PASS: period analytics and recommendation integration');

vm.runInContext(html.slice(html.indexOf('function productReadiness('),html.indexOf('function productReadinessPanel(')),ctx);
const readiness=ctx.productReadiness([{scores:{a:{correct:2,total:5},b:{correct:8,total:10},c:{correct:4,total:2}}}],{a:'A',b:'B',c:'C'});
assert.equal(readiness.covered,2);
assert.equal(readiness.weak.d,'a');
assert.equal(readiness.rows[2].pct,null);
assert.equal(ctx.productReadiness([],{a:'A'}).weak,null);
assert.ok(html.includes('+examFocusReadiness(true,model)+'));

vm.runInContext(html.slice(html.indexOf('function productSearchMatches('),html.indexOf('function productSearchRender(')),ctx);
assert.equal(ctx.productSearchMatches('stage 레이어',['Stage','레이어 구성']),true);
assert.equal(ctx.productSearchMatches('ＳＴＡＧＥ',['Stage']),true);
assert.equal(ctx.productSearchMatches('stage missing',['Stage']),false);
assert.ok(html.includes('onclick="productSearchPage()"'));

vm.runInContext(html.slice(html.indexOf('function productReviewPriority('),html.indexOf('function productNextStudy(')),ctx);
assert.equal(ctx.productReviewPriority({bankWrong:['Q1']},{a:'A'}).kind,'wrong');
assert.equal(ctx.productReviewPriority({bankHistory:[{scores:{a:{correct:2,total:5}}}]},{a:'A'}).domain,'a');
assert.equal(ctx.productReviewPriority({}, {a:'A'}).kind,'lesson');

vm.runInContext(html.slice(html.indexOf('function productExamQuick('),html.indexOf('function bankScreen(')),ctx);
assert.ok(ctx.productExamQuick({qs:[1,2],answers:{0:'a'},flags:[1]}).includes('미응답 1개 이동'));
assert.ok(ctx.productExamQuick({qs:[1],answers:{0:'a'},flags:[]}).includes('disabled'));
assert.ok(html.includes("m.timed?productExamQuick(m)"));
assert.ok(html.includes('02 · 첫 레슨 학습'));

vm.runInContext(html.slice(html.indexOf('const academyCourses='),html.indexOf('function productCoursePanel(')),ctx);
assert.equal(ctx.academyCourse().lessons,'content/associate-v2/lessons.json');
assert.equal(ctx.academyCourse('unknown'),null);
assert.equal(ctx.academyCourse('__proto__'),null);
assert.ok(html.includes('readQuestionPack(academyCourse().questions,200)'));
assert.ok(html.includes('+homeSavedPractice()+'));

vm.runInContext(html.slice(html.indexOf('function productResultSummary('),html.indexOf('function renderBankResult(')),ctx);
const polishQ={answer:'A',options:[{id:'A'},{id:'B'}]};
const polish=ctx.productResultSummary({qs:[polishQ,polishQ,polishQ],answers:{0:'A',1:'B'}});
assert.equal(polish.attemptAccuracy,50);
assert.equal(polish.unanswered,1);
assert.equal(polish.wrong,1);
assert.equal(ctx.productResultSummary({qs:[polishQ],answers:{}}).attemptAccuracy,null);
assert.ok(html.includes("productSearchPage(){routeSub('search')"));
assert.ok(html.includes("case 'search':await productSearchPage()"));

vm.runInContext(html.slice(html.indexOf('function productGuideItems('),html.indexOf('function productGuidePage(')),ctx);
assert.equal(ctx.productGuideItems().length,9);
assert.ok(ctx.productGuideItems().every(x=>x[3].length===3));
assert.ok(html.includes("case 'guide':productGuidePage()"));
assert.ok(html.includes('onclick="productGuidePage()"'));

assert.ok(html.includes('JSON.stringify(l.keyTerms||[])'));
assert.ok(html.includes('JSON.stringify(l.examPhrasesKo||[])'));
assert.ok(html.includes('5문항 이상 제출한 영역'));
assert.ok(html.includes('누적 제출 기준이며 반복 응시도 포함됩니다'));
assert.ok(html.includes('그림으로 보는 이용 가이드'));
// Verify both settings groups and the guide action remain accessible.
const settingsGroups=Array.from(html.matchAll(/<section class="card settings-info-group">([\s\S]*?)<\/section>/g),m=>m[1]);
assert.equal(settingsGroups.length,2);
assert.match(settingsGroups[0],/<h2>계정 및 데이터<\/h2>/);
assert.match(settingsGroups[0],/onclick="backupPage\(\)"/);
assert.match(settingsGroups[1],/<h2>앱 및 이용 안내<\/h2>/);
assert.match(settingsGroups[1],/<button\b[^>]*\bonclick="productGuidePage\(\)"[^>]*>[\s\S]*?<span>아카데미 이용 가이드<\/span><\/button>/);
assert.match(settingsGroups[1],/<span>서비스 정보<\/span><\/summary><div class="academy-about">/);
const release=JSON.parse(readFileSync('release.json','utf8'));
assert.match(release.build,/^beta-\d{4}\.\d{2}\.\d{2}\.\d+$/);
assert.ok(html.includes("ACADEMY_BUILD='"+release.build+"'"));

vm.runInContext(html.slice(html.indexOf('function examFocusStats('),html.indexOf('async function startExamFocusReview(')),ctx);
const date='2026-12-12',ls=['D1','D2','D3','D4'].map(d=>({id:d,domainId:d}));
const empty=ctx.examFocusStats({},ls,date);assert.equal(empty.weighted,null);assert.equal(empty.covered,0);assert.equal(empty.done,0);
const scores=Object.fromEntries(ls.map(l=>[l.domainId,{correct:8,total:10}]));const x=ctx.examFocusStats({libraryDone:['D1'],bankHistory:[{date,total:40,correct:32,scores},{date:'2026-12-01',total:40,correct:40,scores}]},ls,date);assert.equal(x.weighted,80);assert.equal(x.total,40);assert.equal(x.done,1);
const practice=Array.from({length:20},(_,i)=>({id:'Q'+i,domainId:i<10?'D1':'D2'}));const queue=ctx.examFocusQueue(practice,practice,['Q0','Q1','Q2','Q3','Q4','Q5','Q6'],empty.ranked);assert.equal(queue.length,10);assert.equal(new Set(queue.map(q=>q.id)).size,10);assert.equal(queue.filter(q=>['Q0','Q1','Q2','Q3','Q4','Q5','Q6'].includes(q.id)).length,6);
{
 const complete={date,total:40,correct:32,scores};
 const inflated={date,total:1,correct:1,scores};
 const incomplete={date,total:40,correct:32,scores:{D1:{total:10,correct:8}}};
 const wrongSum={date,total:40,correct:31,scores};
 const noDetail={date,total:55,correct:40,timed:true};
 const history=[complete,inflated,incomplete,wrongSum,noDetail];
 const before=JSON.stringify(history);
 const guarded=ctx.examFocusStats({bankHistory:history},ls,date);
 assert.equal(guarded.weighted,80);
 assert.equal(guarded.covered,4);
 assert.equal(guarded.excludedDomainSessions,4);
 assert.equal(guarded.latest.correct,40);
 assert.equal(guarded.total,176);
 assert.equal(JSON.stringify(history),before);
 assert.equal(ctx.examFocusStats({bankHistory:[inflated]},ls,date).weighted,null);
 const impossible=ctx.examFocusStats({bankHistory:[{...complete,date:'2026-02-30'}]},ls,'2026-03-03');
 assert.equal(impossible.weighted,null);assert.equal(impossible.total,0);
 const onlyWrong=ctx.examFocusQueue([],practice,practice.map(q=>q.id),empty.ranked,10);
 assert.equal(onlyWrong.length,10);assert.equal(new Set(onlyWrong.map(q=>q.id)).size,10);
}
console.log('PASS: readiness evidence thresholds, recent weighted accuracy, unique mixed review');

const homeHtml=html.slice(html.indexOf('async function academyHome()'),html.indexOf('function activeTab(name)'));
assert(homeHtml.includes("'<div class=\"focus-home\">'+homeGuideEntry()+examFocusHome(model)+homeExamTitle()+homeSavedPractice()+(typeof homeBackupNotice==='function'?homeBackupNotice():'')+examFocusReadiness(true,model)"));
assert(homeHtml.indexOf('examFocusReadiness(true,model)')<homeHtml.indexOf('학습 도구'));
assert(homeHtml.indexOf('homeSavedPractice()')<homeHtml.indexOf('examFocusReadiness(true,model)'));
assert(homeHtml.indexOf('examFocusReadiness(true,model)')<homeHtml.indexOf('학습 도구'));
assert(homeHtml.indexOf('homeGuideEntry()')<homeHtml.indexOf('examFocusHome(model)'));
assert(homeHtml.indexOf('examFocusHome(model)')<homeHtml.indexOf('homeExamTitle()'));
assert(homeHtml.indexOf('homeExamTitle()')<homeHtml.indexOf('examFocusReadiness(true,model)'));
assert.equal((homeHtml.match(/homeGuideEntry\(\)/g)||[]).length,1);
assert.equal((homeHtml.match(/examFocusModel\(\)/g)||[]).length,1);
const sharedModel={weighted:null,covered:0,latest:null};
let modelCalls=0;const testApp={innerHTML:''};
const runHome=new Function('app','examFocusModel','homeGuideEntry','examFocusHome','homeExamTitle','homeSavedPractice','examFocusReadiness','basicHome','let libraryView=0;'+homeHtml+';return academyHome()');
await runHome(testApp,()=>{modelCalls++;return sharedModel},()=>'<guide>',x=>{assert.equal(x,sharedModel);return '<hero>'},()=>'<title>',()=>'<saved>',(mode,x)=>{assert.equal(mode,true);assert.equal(x,sharedModel);return '<readiness>'},()=>assert.fail('home render fell back'));
assert.equal(modelCalls,1);assert(testApp.innerHTML.includes('<guide><hero><title><saved><readiness>'));
assert(html.includes('NVIDIA-Certified Associate: OpenUSD Foundations and Workflows <span>(NCA-OFW)</span>'));
assert(!homeHtml.includes('examFocusSmart()'));assert(!homeHtml.includes('examFocusTrend()'));
const readinessSource=html.slice(html.indexOf('function cleanSessionOutcomes('),html.indexOf('function sessionOutcomes('))+html.slice(html.indexOf('function observedAttemptStats('),html.indexOf('function examFocusSmart('));
const readinessMarkup=new Function('examFocusModel','examFocusBars','esc','state','today',readinessSource+';return examFocusReadiness')(()=>({weighted:null,covered:0,latest:null}),()=>'<div>FULL DOMAIN BARS</div>',String,{bankHistory:[]},()=>date);
assert(readinessMarkup(true).includes('기록상 첫 응답'));assert(readinessMarkup(true).includes('반복 응답'));
assert(readinessMarkup(true).includes('분석 가능 영역'));assert(readinessMarkup(true).includes('FULL DOMAIN BARS'));assert(readinessMarkup(true).includes('최근 실전 모의고사'));assert(!readinessMarkup(true).includes('스마트 맞춤 복습'));assert.equal((readinessMarkup(true).match(/onclick="report\(\)"/g)||[]).length,1);
assert(readinessMarkup(false).includes('FULL DOMAIN BARS'));assert(readinessMarkup(false).includes('스마트 맞춤 복습'));
assert(ctx.productGuideItems().some(x=>x[0]==='스마트 맞춤 복습'&&x[2]==='report()'));
const heroSource=html.slice(html.indexOf('function examFocusHome('),html.indexOf('function homeSavedPractice()'));
const sampleLessons=[{id:'L-D1-01',titleKo:'기초'},{id:'L-D2-05',titleKo:'비파괴 협업'}];
const makeHero=(saved,done=[],days=24,target='2027-01-05')=>new Function('examFocusModel','rawDaysLeft','library','state','latestReaderPosition','examTarget','readerLabels','esc',heroSource+';return examFocusHome()')(()=>({done:done.length,lessonTotal:2,total:0}),()=>days,sampleLessons,{libraryDone:done},()=>saved,()=>target,{english:'영어 개념'},String);
const resumed=makeHero({index:1,position:{section:'english'}});
assert(resumed.includes("resumeReading(1,'english')"));assert(resumed.includes('비파괴 협업'));assert(!resumed.includes('libraryLesson(0)'));assert.equal((resumed.match(/class="primary wide"/g)||[]).length,1);
assert(makeHero(null).includes('libraryLesson(0)'));assert(makeHero(null,['L-D1-01','L-D2-05']).includes('bankMenu()'));
assert(html.includes('.focus-home .focus-panel>.sectionhead{margin:0 0 14px'));
{const undated=makeHero(null,[],null,null);assert(undated.includes('<h1>미설정</h1>'));assert(undated.includes('날짜 설정'));assert(!/D[-+]\d/.test(undated));assert(makeHero(null).includes('D-24'));assert(makeHero(null,[],-5).includes('새 날짜 설정'))}
console.log('PASS: exam summary first, unique resume action, home spacing');

assert(!homeHtml.includes('beginnerGuide()'));
assert(homeHtml.includes('onclick="detailedRoad()">전체 학습 로드맵'));
assert(html.includes("async function road(){libraryList(true);}"));
const roadSource=html.slice(html.indexOf('async function road()'),html.indexOf('function wrong(){return bankWrongPage()}'));
let listCalls=0;await new Function('libraryList',roadSource+';return road()')((reset)=>{assert.equal(reset,true);listCalls++});assert.equal(listCalls,1);
assert(html.includes('libraryList(true)'));
const listSource=html.slice(html.indexOf('const lessonDomainInfo='),html.indexOf('function renderLessonList('));
const group=new Function('lessonState','lessonMatches',listSource+';return groupVisibleLessons')(l=>l.status,(l,q)=>l.title.includes(q));
const lessonsForGroup=[{domainId:'D1',status:'done',title:'Stage'},{domainId:'D1',status:'todo',title:'Layer'},{domainId:'D2',status:'todo',title:'Arc'}];
let groups=group(lessonsForGroup,'all','');assert.equal(groups.length,2);assert.equal(groups[0].done,1);assert.equal(groups[0].total,2);assert.equal(groups[1].rows[0].i,2);
groups=group(lessonsForGroup,'todo','Layer');assert.equal(groups.length,1);assert.equal(groups[0].rows[0].i,1);assert.equal(groups[0].total,2);
assert(ctx.productGuideItems().some(x=>x[0]==='스마트 맞춤 복습'));assert(ctx.productGuideItems().some(x=>x[1].includes('30개 레슨')));
console.log('PASS: library-first navigation, grouped original indices, filter and guide refresh');

const progressSource=html.slice(html.indexOf('function lessonState(l)'),html.indexOf('function lessonRow(l,i,'));
const lessonStateFor=s=>new Function('state',progressSource+';return lessonState')(s);
assert.equal(lessonStateFor({})({id:'a'}),'todo');
assert.equal(lessonStateFor({readerPosition:{a:{section:'summary'}}})({id:'a'}),'progress');
assert.equal(lessonStateFor({libraryDone:['a'],readerPosition:{a:{section:'summary'}}})({id:'a'}),'done');
assert(html.includes('Composition and Scene Assembly'));
const pageCount=new Function(html.slice(html.indexOf('function cramPageCount('),html.indexOf('function setupCramNavigator('))+';return cramPageCount')();
assert.equal(pageCount(0),1);assert.equal(pageCount(6),1);assert.equal(pageCount(7),2);assert.equal(pageCount(43),8);
assert(html.includes('if(i===0)setupCramNavigator(reader)'));assert(html.includes('.flash-definition{min-height:0;overflow:visible;flex:none}'));
console.log('PASS: study status, official headings, cram pagination and flashcard layout guards');

const swipe=new Function(html.slice(html.indexOf('function flashSwipeDirection('),html.indexOf('function bindFlashGesture('))+';return flashSwipeDirection')();
assert.equal(swipe(70,4),1);assert.equal(swipe(-70,4),-1);assert.equal(swipe(15,5),0);assert.equal(swipe(60,90),0);
const explanationSource=html.slice(html.indexOf('function stableQuestionExplanation('),html.indexOf('function libraryLesson('));
const explain=new Function(explanationSource+';return stableQuestionExplanation')();
assert.equal(explain({answer:'B',explanationKo:'정답: B. 예시'}),'정답: 예시');
assert.equal(explain({answer:'B',explanationKo:'그대로 유지'}),'그대로 유지');
const selectableExplanationSource=html.split('\n').filter(line=>/^function (?:studyBilingual|explanationMarkup|questionExplanationMarkup)\(/.test(line)).join('\n');
const help=new Function('esc','library',explanationSource+selectableExplanationSource+'\n'+html.slice(html.indexOf('const questionHintByLesson='),html.indexOf('function bankScreen('))+';for(const shard of arguments[2])questionHelpCache.set(shard.domain,shard);return questionHelpMarkup')(String,[],helpShards);
assert.equal(help({lessonIds:['L-D1-01'],explanationKo:'SECRET'},true),'');
assert(!help({lessonIds:['L-D1-01'],explanationKo:'SECRET'},false).includes('SECRET'));
assert(help({lessonIds:['L-D1-01'],explanationKo:'SECRET'},false,true).includes('SECRET'));
console.log('PASS: gesture direction, practice-only hints and no premature explanation');

const activePacks=['questions.json','questions.extra.json','questions.mock.json','questions.mock.expansion.json'].map(f=>JSON.parse(readFileSync('content/associate-v2/'+f,'utf8')).questions);
const live=new Map([...activePacks[0],...activePacks[1],...activePacks[3],...activePacks[2]].map(q=>[q.id,q]));
const archived=JSON.parse(readFileSync('content/associate-v2/questions.previous-20261212.json','utf8')).questions;
assert.equal(live.size,850);
// Focused hint coverage: all current practice questions, both languages, no answer before submission.
const focusedHints=helpMap('focusedHintsByQuestion');
const d1Practice=[...activePacks[0],...activePacks[1]].filter(q=>['D1','D2','D3','D4'].includes(q.domainId));
assert.equal(d1Practice.length,300);
assert.equal(Object.keys(focusedHints).length,d1Practice.length);
assert.equal(new Set(Object.values(focusedHints).map(v=>v[1])).size,d1Practice.length);
assert.equal(new Set(Object.values(focusedHints).map(v=>v[2])).size,d1Practice.length);
for(const q of d1Practice){
  const [stem,ko,en]=focusedHints[q.id];
  assert.equal(stem,q.stem,q.id);
  assert(ko.trim()&&en.trim(),q.id);
  assert(help(q,false,false,'ko').includes(ko),q.id);
  assert(help(q,false,false,'en').includes(en),q.id);
  assert.equal(help(q,true,false,'both'),'');
  const staged=help(q,false,false,'en');
  assert(staged.includes('Step 1')&&staged.includes('Step 2')&&staged.includes('Step 3'),q.id);
  const third=q.options.find(o=>o.correct===false&&o.id!==q.answer&&o.text);
  assert(third&&staged.includes(third.text),q.id+' distractor');
  // Stage 1 should not repeat the entire correct choice verbatim (short tokens excluded).
  const right=q.options.find(o=>o.correct===true&&o.id===q.answer);
  assert(right,q.id+' consistent answer key');
  const normalizeHint=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]+/g,' ').trim();
  for(const [answer,hint] of [[right.textKo,ko],[right.text,en]]){
    const n=normalizeHint(answer);
    if(n.length>=4)assert(!normalizeHint(hint).includes(n),q.id+' first hint repeats correct choice');
  }
  const optionIdentity=s=>String(s||'').normalize('NFC').trim(); // USDA punctuation and case are significant.
  assert.notEqual(optionIdentity(third.text),optionIdentity(right.text),q.id+' invalid English distractor');
  assert.notEqual(optionIdentity(third.textKo),optionIdentity(right.textKo),q.id+' invalid Korean distractor');

  assert(!staged.includes(q.explanationKo),q.id+' premature explanation');
  assert(help({...q,stem:q.stem+' revised'},false,false,'ko').includes('레슨 공통 힌트'));
}
assert(html.includes('focusedAnswerReview(q,m,i,lang)'));
assert(html.includes('선택지별 상세 해설'));
console.log('PASS: 300 bilingual focused hints and progressive help, revision guard and exam restriction');

const itemConcepts=helpMap('questionConceptByItem');
assert.equal(Object.keys(itemConcepts).length,300);
for(const field of [1,2,3,4])assert.equal(new Set(Object.values(itemConcepts).map(v=>v[field])).size,300);
for(const q of d1Practice){
  const [stem,conceptKo,conceptEn,reasonKo,reasonEn]=itemConcepts[q.id];
  assert.equal(stem,q.stem,q.id);
  const right=q.options.find(o=>o.correct===true&&o.id===q.answer);
  const wrong=q.options.find(o=>o.correct===false&&o.id!==q.answer&&o.text);
  const clean=v=>String(v||'').replace(/^\s*\[(?:정답|오답)(?:\s*[^\]]*)?\]\s*/u,'');
  for(const mode of ['ko','en','both']){
    const pre=help(q,false,false,mode),post=help(q,false,true,mode);
    if(mode!=='en'){assert(pre.includes(conceptKo)&&pre.includes(reasonKo),q.id+' KO concept');assert(post.includes(clean(right.explanationKo))&&post.includes(clean(wrong.explanationKo)),q.id+' KO rationale');}
    if(mode!=='ko'){assert(pre.includes(conceptEn)&&pre.includes(reasonEn),q.id+' EN concept');assert(post.includes(right.explanationEn)&&post.includes(wrong.explanationEn),q.id+' EN rationale');}
    assert(!pre.includes('Reasoning for this question')&&!pre.includes('이 문항의 판단 근거'),q.id+' premature rationale');
    assert(!pre.includes('Common misconception · review')&&!pre.includes('대표 오개념 · 복습'),q.id+' premature misconception');
    assert.equal(help(q,true,false,mode),'',q.id+' timed help');
    assert.equal(help(q,true,true,mode),'',q.id+' timed help after answer');
    const stale=help({...q,stem:q.stem+' revised'},false,false,mode);
    assert(stale.includes(mode==='en'?'Lesson-level concept check':'레슨 공통 판단 기준'),q.id+' stale concept');
    assert(!stale.includes(mode==='en'?conceptEn:conceptKo),q.id+' stale concept exposure');
    if(mode!=='en')assert(!stale.includes(reasonKo),q.id+' stale KO clue');if(mode!=='ko')assert(!stale.includes(reasonEn),q.id+' stale EN clue');
  }
}
for(const id of ['Q-D2-039','Q-D2-058','Q-D4-051','Q-D1-067']){
  const q=live.get(id);
  assert(q&&itemConcepts[id][0]===q.stem,id);
}
assert(!focusedHints['Q-D2-058'].slice(1).some(t=>/0\.5|1\.5/.test(t)));
assert(!itemConcepts['Q-D2-058'].slice(1).some(t=>/0\.5|1\.5/.test(t)));
console.log('PASS: 300 item-specific bilingual concepts and 900 language-mode checks, feedback gates and stale-item guards');


for(const q of live.values())assert(!/^\s*(?:정답\s*[:：]\s*|정답은\s*)[A-D](?=\s|[.．):：]|$)/u.test(explain(q)),q.id+' stale answer letter');
assert(help({lessonIds:['L-D1-01'],answer:'B',explanationKo:'정답: B. 예시'},false,true).includes('정답: 예시'));assert.equal(archived.length,125);assert.equal([...live.values()].filter(q=>q.code?.language==='python').length,0);
assert(archived.every(q=>live.get(q.id)?.answer===q.answer));
const revisionSrc=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
const restore=new Function(revisionSrc+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
const old=archived.find(q=>restore.questionRevision(q)!==restore.questionRevision(live.get(q.id))),unchanged=[...live.values()].find(q=>!archived.some(a=>a.id===q.id));
const now=Date.now(),qs=[old,unchanged],session={id:'prior-test',qs,orders:qs.map(q=>q.options),answers:{0:old.answer},pos:0,timed:false,started:now,end:0,source:'bank',flags:[]};
const draft=restore.serializeBank(session);assert(draft);assert.equal(restore.restoreBankDraft(draft,[...live.values()]),null);assert.equal(restore.restoreBankDraft(draft,restore.priorRevisionPool(draft,[...live.values()],archived)).answers[0],old.answer);
console.log('PASS: all 850 active questions, no Python output blocks, stable keys and mixed prior/current draft restoration');

const domainRender=html.slice(html.indexOf('function renderLessonList('),html.indexOf('let highlightSelection=',html.indexOf('function renderLessonList(')));
const domainNodes={lessonList:{innerHTML:''},lessonSearchCount:{textContent:''}};
const renderDomain=new Function('document','library','groupVisibleLessons','lessonDomainInfo','domainNames','esc','lessonRow',domainRender+';return renderLessonList')({getElementById:id=>domainNodes[id]},lessonsForGroup,group,{D1:['기초',27,'OpenUSD Fundamentals'],D2:['합성',26,'Composition']},{},String,(l,i)=>'<div>lesson '+i+'</div>');
renderDomain('all','');
assert.equal((domainNodes.lessonList.innerHTML.match(/class="library-domain-group"/g)||[]).length,2);
assert.match(domainNodes.lessonList.innerHTML,/<header class="library-domain-title">[\s\S]*?시험 비중 27%[\s\S]*?<\/header><div class="card library-domain">/);
assert.match(domainNodes.lessonList.innerHTML,/읽기 완료 진도/);
assert.equal(domainNodes.lessonSearchCount.textContent,'3 / 3개 레슨');
renderDomain('todo','Layer');
assert.equal((domainNodes.lessonList.innerHTML.match(/class="library-domain-group"/g)||[]).length,1);
assert.match(domainNodes.lessonList.innerHTML,/lesson 1/);
console.log('PASS: external lesson domain headings, preserved progress, filter and original indices');

const phase4 = vm.createContext({});
vm.runInContext(html.slice(html.indexOf('function cleanSessionOutcomes('),html.indexOf('function cleanState(')),phase4);
vm.runInContext(html.slice(html.indexOf('function reportHistory('),html.indexOf('function reportMetric(')),phase4);
const id='Q-D1-001', id2='Q-D2-001';
const fixture=[
 {date:'2026-12-13',total:2,correct:1,timed:false,outcomes:[[id,0],[id2,1]]},
 {date:'2026-12-13',total:1,correct:0,timed:false,outcomes:[[id,2]]},
 {date:'2026-12-12',total:2,correct:1,timed:true,form:'M1',outcomes:[[id,3]]},
 {date:'2026-11-01',total:10,correct:8,timed:true,form:'A'},
 {date:'2026-12-14',total:3,correct:3}
];
assert.equal(phase4.reportHistory(fixture,'2026-12-13','7','all').length,3);
assert.equal(phase4.reportHistory(fixture,'2026-12-13','30','practice').length,2);
assert.equal(phase4.reportHistory(fixture,'2026-12-13','all','mock').length,2);
assert.equal(phase4.reportHistory(fixture,'2026-12-13','all','dedicated').length,1);
assert.equal(phase4.reportHistory(fixture,'2026-12-13','all','all').length,4);
const tracked=phase4.outcomeSummary(fixture);
assert.equal(tracked.sessions,3);assert.equal(tracked.repeat,1);assert.equal(tracked.reviewAttempts,2);assert.equal(tracked.reviewCorrect,1);
assert.equal(phase4.cleanSessionOutcomes([[id,0],[id,1]],2,1),null);
assert.equal(phase4.cleanSessionOutcomes([[id,1]],1,0),null);
assert.equal(phase4.cleanSessionOutcomes([['__proto__',0]],1,0),null);
assert.equal(phase4.cleanSessionOutcomes(undefined,3,1),null);
const outcomes=phase4.sessionOutcomes({qs:[{id,answer:'A',options:[{id:'A'},{id:'B'}]},{id:id2,answer:'A',options:[{id:'A'}]}],answers:{0:'A'}},[id]);
assert.equal(JSON.stringify(outcomes),JSON.stringify([[id,3]]));
const trend=phase4.reportTrend(phase4.reportHistory(fixture,'2026-12-13','7','all'),'2026-12-13','7');
assert.equal(trend.length,7);assert.equal(trend.at(-1).pct,33);assert.equal(trend[0].pct,null);
const monthly=phase4.reportTrend(phase4.reportHistory(fixture,'2026-12-13','all','all'),'2026-12-13','all');
assert.equal(monthly.length,2);assert.equal(monthly[0].key,'2026-11');
const repeatedQueue=ctx.examFocusQueue(practice,practice,['Q0','Q1','Q2','Q3','Q4','Q5','Q6'],empty.ranked,10,new Map([['Q6',5]]));
assert.equal(repeatedQueue[0].id,'Q6');assert.equal(new Set(repeatedQueue.map(q=>q.id)).size,10);
console.log('PASS: filtered date/mode analytics, weighted trend, outcome integrity, repeat prioritization and legacy records');

/* Urgent stage 2: no storage migration; observed first vs repeated answered items. */
vm.runInContext(html.slice(html.indexOf('function observedAttemptStats('),html.indexOf('function examFocusReadiness(')),phase4);
const attemptHistory=[
 {date:'2026-12-01',total:2,correct:1,outcomes:[[id,1]]},
 {date:'2026-12-08',total:1,correct:1},
 {date:'2026-12-12',total:3,correct:1,outcomes:[[id,1],[id2,0]]},
 {date:'2026-12-13',total:3,correct:2,outcomes:[[id2,3],['Q-D3-001',1],['Q-D4-001',2]]},
 {date:'2026-12-14',total:1,correct:1,outcomes:[['Q-D1-002',1]]}
];
const snapshot=JSON.stringify(attemptHistory);
const attempts=phase4.observedAttemptStats(attemptHistory,'2026-12-13');
assert.equal(JSON.stringify(attempts),JSON.stringify({first:{total:2,correct:1},repeat:{total:3,correct:2},legacy:1}));
assert.equal(JSON.stringify(attemptHistory),snapshot);
assert.match(phase4.observedAttemptMarkup(attemptHistory,'2026-12-13'),/기록상 첫 응답/);
assert.match(phase4.observedAttemptMarkup(attemptHistory,'2026-12-13'),/상세 응답이 없는 과거 기록 1회/);
assert.match(phase4.observedAttemptMarkup([],'2026-12-13'),/—/);
const objectivePool=[{id:'wrong',domainId:'D2',objectiveId:'2.4'},{id:'other-domain',domainId:'D1',objectiveId:'1.1'},{id:'same-concept',domainId:'D2',objectiveId:'2.4'},{id:'different-concept',domainId:'D2',objectiveId:'2.1'}];
const conceptQueue=ctx.examFocusQueue(objectivePool,objectivePool,['wrong'],empty.ranked,3,new Map([['wrong',4]]));
assert.equal(conceptQueue[0].id,'wrong');assert.equal(conceptQueue[1].id,'same-concept');assert.equal(new Set(conceptQueue.map(q=>q.id)).size,3);
assert.equal(ctx.examFocusQueue(objectivePool,objectivePool,[],empty.ranked,2)[0].id,'other-domain');
console.log('PASS: observed first/repeated response separation, legacy exclusion, immutable history, concept-linked review priority');
// Education effect stage 1: recorded-unanswered transfer item wins over a previously answered peer.
{
 const pool=[{id:'saved-wrong',domainId:'D2',objectiveId:'2.4'},{id:'answered-peer',domainId:'D2',objectiveId:'2.4'},{id:'unanswered-peer',domainId:'D2',objectiveId:'2.4'}];
 const observed=new Set(['saved-wrong','answered-peer']),before=JSON.stringify(pool);
 const baseline=ctx.examFocusQueue(pool,pool,['saved-wrong'],empty.ranked,2,new Map());
 assert.equal(baseline[1].id,'answered-peer');
 const improved=ctx.examFocusQueue(pool,pool,['saved-wrong'],empty.ranked,2,new Map(),observed);
 assert.equal(improved[0].id,'saved-wrong');assert.equal(improved[1].id,'unanswered-peer');
 const allSeen=ctx.examFocusQueue(pool,pool,['saved-wrong'],empty.ranked,3,new Map(),new Set(pool.map(q=>q.id)));
 assert.equal(allSeen.length,3);assert.equal(new Set(allSeen.map(q=>q.id)).size,3);
 assert.equal(JSON.stringify(pool),before);assert.equal(observed.size,2);
}
console.log('PASS: recorded-unanswered transfer preference and reviewed fallback');

// v6.2: initial dashboard and lesson action geometry remain stable.
{
 const source=html.slice(html.indexOf('function animatePage('),html.indexOf('function readingSize('));
 const calls=[],app={dataset:{},getAnimations:()=>[],animate:(frames,options)=>calls.push({frames,options})};
 const run=new Function('app','window','document',source+';return animatePage')(app,{matchMedia:()=>({matches:false})},{querySelector:()=>null});
 run('home');assert.equal(calls.length,0);run('library');run('lesson');run('cards');assert.equal(calls.length,0);
 run('report');assert(calls[0].frames.some(f=>Object.hasOwn(f,'transform')));
 const reduced=new Function('app','window','document',source+';return animatePage')(app,{matchMedia:()=>({matches:true})},{querySelector:()=>null});reduced('library');assert.equal(calls.length,1);
 console.log('PASS: initial home motion suppressed, lesson navigation geometry stable, reduced-motion respected');
}

// v6.5: actual domain shard inventory and cache isolation.
assert(!html.includes('const focusedHintsByQuestion='));assert(!html.includes('const questionConceptByItem='));
const helpLoader=html.slice(html.indexOf('const questionHelpCache='),html.indexOf('function hydrateQuestionHelp('));
const helpRequests=[];const helpLoad=new Function('fetch',helpLoader+';return {loadQuestionHelp,questionHelpCache}')(async path=>{helpRequests.push(path);return {ok:true,json:async()=>helpShards.find(s=>path.endsWith(s.domain+'.json'))}});
assert.equal(helpLoad.questionHelpCache.size,0);const [a65,b65]=await Promise.all([helpLoad.loadQuestionHelp('D2'),helpLoad.loadQuestionHelp('D2')]);assert.equal(a65,b65);assert.equal(helpRequests.length,1);assert.equal(helpLoad.questionHelpCache.size,1);assert.deepEqual(a65,helpShards[1]);await assert.rejects(()=>helpLoad.loadQuestionHelp('D5'));
assert(!helpMap('focusedHintsByQuestion')['Q-D2-052'].slice(1).some(v=>/inactive|unloaded|비활성|언로드/i.test(v)));assert(!helpMap('questionConceptByItem')['Q-D2-049'].slice(3).some(v=>/GetEditTarget/.test(v)));
console.log('PASS: domain shard counts, lazy deduplicated help fetch, timed help hidden and all existing help rendering checks');

// v6.6: transient errors and malformed shards must never poison the cache.
{
 const variants=[{ok:false},{ok:true,json:async()=>({...helpShards[1],domain:'D1'})},{ok:true,json:async()=>helpShards[1]}];let calls=0;
 const api=new Function('fetch',helpLoader+';return {loadQuestionHelp,questionHelpCache,questionHelpPending}')(async()=>variants[calls++]);
 for(let i=0;i<2;i++){await assert.rejects(()=>api.loadQuestionHelp('D2'));assert.equal(api.questionHelpCache.size,0);assert.equal(api.questionHelpPending.size,0)}
 assert.deepEqual(await api.loadQuestionHelp('D2'),helpShards[1]);assert.equal(calls,3);
 const q=live.get('Q-D2-025');const sentinel={...q,options:[],explanationEn:'ENGLISH_SENTINEL',explanationKo:'KOREAN_SENTINEL'};
 const en=help(sentinel,false,true,'en'),visible=markup=>markup.replace(/<[^>]*>/g,'');
 assert(visible(en).includes('ENGLISH_SENTINEL'));assert(!visible(en).includes('KOREAN_SENTINEL'));assert(en.includes('data-ko="KOREAN_SENTINEL"'));
 assert(visible(help(sentinel,false,true,'ko')).includes('KOREAN_SENTINEL'));assert(!visible(help(sentinel,false,true,'ko')).includes('ENGLISH_SENTINEL'));
 const both=visible(help(sentinel,false,true,'both'));assert(both.includes('ENGLISH_SENTINEL')&&both.includes('KOREAN_SENTINEL'));for(const mode of ['en','ko','both'])assert.equal(help(sentinel,true,true,mode),'');
 console.log('PASS: failed/malformed domain fetch retry, exact cache recovery and PR140 English-only fallback sentinel');
}
