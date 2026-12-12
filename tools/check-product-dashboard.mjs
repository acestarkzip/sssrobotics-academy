import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync('index.html','utf8');
const ctx=vm.createContext({});
vm.runInContext(html.slice(html.indexOf('function productDailyAccuracy('),html.indexOf('function productAccuracyChart(')),ctx);
const rows=ctx.productDailyAccuracy([{date:'2026-12-12',total:10,correct:8},{date:'2026-12-12',total:30,correct:12},{date:'2026-12-12',total:1,correct:2}],'2026-12-12');
assert.equal(rows.length,7);
assert.equal(rows[6].pct,50);
assert.equal(rows[6].total,40);
assert.equal(rows[0].pct,null);
assert.equal(ctx.productDailyAccuracy([],'invalid').length,0);
assert.ok(html.includes('examFocusReadiness()+productAccuracyChart(h)'));
assert.ok(html.includes(`'<div class="focus-home">'+homeGuideEntry()+examFocusHome()+homeExamTitle()+examFocusReadiness(true)`));
assert.ok(html.includes('+productWorkspaceTiles()+'));
console.log('PASS: actual-record weighted accuracy and product integrations');

vm.runInContext(html.slice(html.indexOf('function productPeriodStats('),html.indexOf('function productPeriodPanel(')),ctx);
const history=[{date:'2026-12-12',total:10,correct:8},{date:'2026-12-06',total:30,correct:12},{date:'2026-12-05',total:20,correct:20},{date:'2026-12-13',total:10,correct:10},{date:'2026-12-12',total:1,correct:2}];
assert.equal(ctx.productPeriodStats(history,'2026-12-12',7).total,40);
assert.equal(ctx.productPeriodStats(history,'2026-12-12',7).correct,20);
assert.equal(ctx.productPeriodStats(history,'2026-12-12',30).total,60);
assert.equal(ctx.productPeriodStats([],'2026-12-12',30).sessions,0);
assert.ok(html.includes('+productPeriodPanel()+'));
assert.ok(html.includes('+examFocusSmart()'));
console.log('PASS: period analytics and recommendation integration');

vm.runInContext(html.slice(html.indexOf('function productReadiness('),html.indexOf('function productReadinessPanel(')),ctx);
const readiness=ctx.productReadiness([{scores:{a:{correct:2,total:5},b:{correct:8,total:10},c:{correct:4,total:2}}}],{a:'A',b:'B',c:'C'});
assert.equal(readiness.covered,2);
assert.equal(readiness.weak.d,'a');
assert.equal(readiness.rows[2].pct,null);
assert.equal(ctx.productReadiness([],{a:'A'}).weak,null);
assert.ok(html.includes('+examFocusReadiness(true)+'));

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
assert.ok(html.includes('데이터 및 앱 정보</h2><button class="wide" onclick="productGuidePage()"'));
const release=JSON.parse(readFileSync('release.json','utf8'));
assert.match(release.build,/^beta-\d{4}\.\d{2}\.\d{2}\.\d+$/);
assert.ok(html.includes("ACADEMY_BUILD='"+release.build+"'"));

vm.runInContext(html.slice(html.indexOf('function examFocusStats('),html.indexOf('async function startExamFocusReview(')),ctx);
const date='2026-12-12',ls=['D1','D2','D3','D4'].map(d=>({id:d,domainId:d}));
const empty=ctx.examFocusStats({},ls,date);assert.equal(empty.weighted,null);assert.equal(empty.covered,0);assert.equal(empty.done,0);
const scores=Object.fromEntries(ls.map(l=>[l.domainId,{correct:8,total:10}]));const x=ctx.examFocusStats({libraryDone:['D1'],bankHistory:[{date,total:40,correct:32,scores},{date:'2026-12-01',total:40,correct:40,scores}]},ls,date);assert.equal(x.weighted,80);assert.equal(x.total,40);assert.equal(x.done,1);
const practice=Array.from({length:20},(_,i)=>({id:'Q'+i,domainId:i<10?'D1':'D2'}));const queue=ctx.examFocusQueue(practice,practice,['Q0','Q1','Q2','Q3','Q4','Q5','Q6'],empty.ranked);assert.equal(queue.length,10);assert.equal(new Set(queue.map(q=>q.id)).size,10);assert.equal(queue.filter(q=>['Q0','Q1','Q2','Q3','Q4','Q5','Q6'].includes(q.id)).length,6);
console.log('PASS: readiness evidence thresholds, recent weighted accuracy, unique mixed review');

const homeHtml=html.slice(html.indexOf('async function academyHome()'),html.indexOf('function skipSetup()'));
assert(homeHtml.includes("'<div class=\"focus-home\">'+homeGuideEntry()+examFocusHome()+homeExamTitle()+examFocusReadiness(true)"));
assert(homeHtml.indexOf('examFocusReadiness(true)')<homeHtml.indexOf('학습 도구'));
assert(homeHtml.indexOf('학습 도구')<homeHtml.indexOf('homeSavedPractice()'));
assert(homeHtml.indexOf('homeGuideEntry()')<homeHtml.indexOf('examFocusHome()'));
assert(homeHtml.indexOf('examFocusHome()')<homeHtml.indexOf('homeExamTitle()'));
assert(homeHtml.indexOf('homeExamTitle()')<homeHtml.indexOf('examFocusReadiness(true)'));
assert.equal((homeHtml.match(/homeGuideEntry\(\)/g)||[]).length,1);
assert(html.includes('NVIDIA-Certified Associate: OpenUSD Foundations and Workflows <span>(NCA-OFW)</span>'));
assert(!homeHtml.includes('examFocusSmart()'));assert(!homeHtml.includes('examFocusTrend()'));
const readinessSource=html.slice(html.indexOf('function examFocusReadiness('),html.indexOf('function examFocusSmart('));
const readinessMarkup=new Function('examFocusModel','examFocusBars','esc',readinessSource+';return examFocusReadiness')(()=>({weighted:null,covered:0,latest:null}),()=>'<div>FULL DOMAIN BARS</div>',String);
assert(readinessMarkup(true).includes('분석 가능 영역'));assert(readinessMarkup(true).includes('FULL DOMAIN BARS'));assert(readinessMarkup(true).includes('최근 실전 모의고사'));assert(!readinessMarkup(true).includes('스마트 맞춤 복습'));assert.equal((readinessMarkup(true).match(/onclick="report\(\)"/g)||[]).length,1);
assert(readinessMarkup(false).includes('FULL DOMAIN BARS'));assert(readinessMarkup(false).includes('스마트 맞춤 복습'));
assert(ctx.productGuideItems().some(x=>x[0]==='스마트 맞춤 복습'&&x[2]==='report()'));
const heroSource=html.slice(html.indexOf('function examFocusHome()'),html.indexOf('function homeSavedPractice()'));
const sampleLessons=[{id:'L-D1-01',titleKo:'기초'},{id:'L-D2-05',titleKo:'비파괴 협업'}];
const makeHero=(saved,done=[])=>new Function('examFocusModel','rawDaysLeft','library','state','latestReaderPosition','DEFAULT_EXAM_DATE','readerLabels','esc',heroSource+';return examFocusHome()')(()=>({done:done.length,lessonTotal:2,total:0}),()=>24,sampleLessons,{libraryDone:done},()=>saved,'2027-01-05',{english:'영어 개념'},String);
const resumed=makeHero({index:1,position:{section:'english'}});
assert(resumed.includes("resumeReading(1,'english')"));assert(resumed.includes('비파괴 협업'));assert(!resumed.includes('libraryLesson(0)'));assert.equal((resumed.match(/class="primary wide"/g)||[]).length,1);
assert(makeHero(null).includes('libraryLesson(0)'));assert(makeHero(null,['L-D1-01','L-D2-05']).includes('bankMenu()'));
assert(html.includes('.focus-home .focus-panel>.sectionhead{margin:0 0 14px'));
console.log('PASS: exam summary first, unique resume action, home spacing');

assert(!homeHtml.includes('beginnerGuide()'));
assert(homeHtml.includes('onclick="detailedRoad()">전체 학습 로드맵'));
assert(html.includes("async function road(){routeSub('library')"));
assert(html.includes('libraryList(true)'));
const listSource=html.slice(html.indexOf('const lessonDomainInfo='),html.indexOf('function renderLessonList('));
const group=new Function('lessonState','lessonMatches',listSource+';return groupVisibleLessons')(l=>l.status,(l,q)=>l.title.includes(q));
const lessonsForGroup=[{domainId:'D1',status:'done',title:'Stage'},{domainId:'D1',status:'todo',title:'Layer'},{domainId:'D2',status:'todo',title:'Arc'}];
let groups=group(lessonsForGroup,'all','');assert.equal(groups.length,2);assert.equal(groups[0].done,1);assert.equal(groups[0].total,2);assert.equal(groups[1].rows[0].i,2);
groups=group(lessonsForGroup,'todo','Layer');assert.equal(groups.length,1);assert.equal(groups[0].rows[0].i,1);assert.equal(groups[0].total,2);
assert(ctx.productGuideItems().some(x=>x[0]==='스마트 맞춤 복습'));assert(ctx.productGuideItems().some(x=>x[1].includes('30개 레슨')));
console.log('PASS: library-first navigation, grouped original indices, filter and guide refresh');

const progressSource=html.slice(html.indexOf('function lessonState(l)'),html.indexOf('function lessonRow(l,i)'));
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
const help=new Function('esc','library',html.slice(html.indexOf('const questionHintByLesson='),html.indexOf('function bankScreen()'))+';return questionHelpMarkup')(String,[]);
assert.equal(help({lessonIds:['L-D1-01'],explanationKo:'SECRET'},true),'');
assert(!help({lessonIds:['L-D1-01'],explanationKo:'SECRET'},false).includes('SECRET'));
assert(help({lessonIds:['L-D1-01'],explanationKo:'SECRET'},false,true).includes('SECRET'));
console.log('PASS: gesture direction, practice-only hints and no premature explanation');

const activePacks=['questions.json','questions.extra.json','questions.mock.json','questions.mock.expansion.json'].map(f=>JSON.parse(readFileSync('content/associate-v2/'+f,'utf8')).questions);
const live=new Map([...activePacks[0],...activePacks[1],...activePacks[3],...activePacks[2]].map(q=>[q.id,q]));
const archived=JSON.parse(readFileSync('content/associate-v2/questions.previous-20261212.json','utf8')).questions;
assert.equal(live.size,850);assert.equal(archived.length,125);assert.equal([...live.values()].filter(q=>q.code?.language==='python').length,0);
assert(archived.every(q=>live.get(q.id)?.answer===q.answer));
const revisionSrc=html.slice(html.indexOf('function questionRevision(q)'),html.indexOf('function persistBankDraft'));
const restore=new Function(revisionSrc+';return {questionRevision,priorRevisionPool,restoreBankDraft,serializeBank}')();
const old=archived.find(q=>restore.questionRevision(q)!==restore.questionRevision(live.get(q.id))),unchanged=[...live.values()].find(q=>!archived.some(a=>a.id===q.id));
const now=Date.now(),qs=[old,unchanged],session={id:'prior-test',qs,orders:qs.map(q=>q.options),answers:{0:old.answer},pos:0,timed:false,started:now,end:0,source:'bank',flags:[]};
const draft=restore.serializeBank(session);assert(draft);assert.equal(restore.restoreBankDraft(draft,[...live.values()]),null);assert.equal(restore.restoreBankDraft(draft,restore.priorRevisionPool(draft,[...live.values()],archived)).answers[0],old.answer);
console.log('PASS: all 850 active questions, no Python output blocks, stable keys and mixed prior/current draft restoration');
