const PROPERTY_ID = '569371648';
const STREAM_ID = '16535027363';
const FIRST_DAY = '2026-12-12';
const TZ = 'Asia/Seoul';
function admin_() {
  const p = PropertiesService.getScriptProperties();
  const allowed = String(p.getProperty('ADMIN_EMAIL') || '').trim().toLowerCase();
  const active = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  const effective = String(Session.getEffectiveUser().getEmail() || '').trim().toLowerCase();
  if (!allowed || !active || active !== allowed || effective !== allowed) throw new Error('관리자 권한이 없습니다.');
  const property = String(p.getProperty('GA_PROPERTY_ID') || PROPERTY_ID).trim();
  if (property !== PROPERTY_ID) throw new Error('아카데미 전용 GA4 속성 ID와 일치하지 않습니다.');
  return 'properties/' + PROPERTY_ID;
}
function doGet() {
  try { admin_(); return HtmlService.createHtmlOutputFromFile('Dashboard').setTitle('SSS Robotics Academy | Admin Analytics').addMetaTag('viewport','width=device-width, initial-scale=1'); }
  catch (_) { return HtmlService.createHtmlOutput('관리자 권한 또는 속성 설정을 확인하세요.'); }
}
function date_(offset) { return Utilities.formatDate(new Date(Date.now() + offset * 86400000), TZ, 'yyyy-MM-dd'); }
function exact_(fieldName, value) { return {filter:{fieldName,stringFilter:{matchType:'EXACT',value}}}; }
function list_(fieldName, values) { return {filter:{fieldName,inListFilter:{values}}}; }
function and_(...expressions) { return {andGroup:{expressions}}; }
function or_(...expressions) { return {orGroup:{expressions}}; }
function match_(fieldName, value) { return {filter:{fieldName,stringFilter:{matchType:'FULL_REGEXP',value}}}; }
function metrics_(names) { return names.map(name=>({name})); }
function dimensions_(names) { return names.map(name=>({name})); }
function read_(response) {
  const rows = (response.rows || []).map(row=>({d:(row.dimensionValues||[]).map(x=>x.value),m:(row.metricValues||[]).map(x=>{const n=Number(x.value);return Number.isFinite(n)?n:null;})}));
  const metadata = response.metadata || {};
  return {rows,limited:!!(metadata.subjectToThresholding || metadata.dataLossFromOtherRow || (metadata.samplingMetadatas||[]).length),rowCount: Number(response.rowCount||rows.length)};
}
function query_(property, start, end, dims, mets, extra, limit, orderBys) {
  const stream = exact_('streamId',STREAM_ID);
  const body = {dateRanges:[{startDate:start,endDate:end}],dimensions:dimensions_(dims),metrics:metrics_(mets),dimensionFilter:extra?and_(stream,extra):stream,limit:String(limit||100)};
  if (orderBys) body.orderBys=orderBys;
  return read_(AnalyticsData.Properties.runReport(body,property));
}
function safe_(fn) { try {return fn();} catch (_) {return {error:true,rows:[],limited:false};} }
function value_(report,index=0) {return report.error||report.limited?null:report.rows.length?(report.rows[0].m[index]??null):0;}
function top_(name) {return [{metric:{metricName:name},desc:true}];}
// Use only fully elapsed acquisition cohorts; never present an immature cohort as zero retention.
function retention_(property,day) {
  const cohorts=[];
  for(let i=0;i<7;i++){const date=date_(-day-1-i);if(date>=FIRST_DAY)cohorts.push({name:'acq'+i,dimension:'firstSessionDate',dateRange:{startDate:date,endDate:date}});}
  if(!cohorts.length)return {rate:null,reason:'immature'};
  try {
    const response=read_(AnalyticsData.Properties.runReport({dimensions:dimensions_(['cohort','cohortNthDay']),metrics:metrics_(['cohortActiveUsers','cohortTotalUsers']),dimensionFilter:exact_('streamId',STREAM_ID),cohortSpec:{cohorts,cohortsRange:{granularity:'DAILY',startOffset:day,endOffset:day}}},property));
    if(response.limited)return {rate:null,reason:'limited'};
    let active=0,total=0;for(const row of response.rows){if(Number(row.d[1])!==day)continue;active+=row.m[0]||0;total+=row.m[1]||0;}
    return {rate:total>0?active/total:null,reason:total>0?'ok':'no_data',cohorts:cohorts.length};
  }catch(_){return {rate:null,reason:'unavailable'};}
}
function getDashboard(period) {
  const property=admin_();
  const allowed=['7','30','90','all']; if(!allowed.includes(String(period))) throw new Error('지원하지 않는 조회 기간입니다.');
  period=String(period);
  const end=date_(0), start=period==='all'?FIRST_DAY:[FIRST_DAY,date_(1-Number(period))].sort().pop();
  const q=(dims,mets,filter,limit,sort)=>query_(property,start,end,dims,mets,filter,limit,sort);
  const chartStart=[start,date_(-89)].sort().pop();
  const cq=(dims,mets,filter,limit,sort)=>query_(property,chartStart,end,dims,mets,filter,limit,sort);
  const count=['totalUsers','eventCount'];
  const learning=or_(list_('eventName',['lesson_complete','question_answered','question_result','practice_complete','mock_complete','translation_opened','vocabulary_saved']),and_(exact_('eventName','page_view'),match_('pagePath','/(lesson/[0-9]+|bankSession|legacyQuestion|legacyMock|cards|glossary|expressions|resource|workspace)')));
  const reports={};
  reports.summary=safe_(()=>q([],['totalUsers','activeUsers','newUsers','sessions','userEngagementDuration']));
  reports.lifetime=safe_(()=>query_(property,FIRST_DAY,end,[],['totalUsers']));
  reports.today=safe_(()=>query_(property,end,end,[],['totalUsers','activeUsers']));
  reports.week=safe_(()=>query_(property,date_(-6),end,[],['activeUsers']));
  reports.month=safe_(()=>query_(property,date_(-29),end,[],['activeUsers']));
  reports.learners=safe_(()=>q([],['totalUsers'],learning));
  reports.returning=safe_(()=>q([],['totalUsers'],exact_('newVsReturning','returning')));
  reports.events=safe_(()=>q(['eventName'],count,list_('eventName',['pwa_install_detected','pwa_standalone_launch','lesson_complete','question_answered','question_result','practice_complete','mock_complete','translation_opened','vocabulary_saved','language_changed']),30,top_('eventCount')));
  reports.daily=safe_(()=>cq(['date'],['totalUsers','activeUsers','userEngagementDuration'],null,100,[{dimension:{dimensionName:'date'}}]));
  reports.learnDaily=safe_(()=>cq(['date'],['totalUsers'],learning,100,[{dimension:{dimensionName:'date'}}]));
  reports.installDaily=safe_(()=>cq(['date'],['totalUsers'],exact_('eventName','pwa_install_detected'),100,[{dimension:{dimensionName:'date'}}]));
  reports.devices=safe_(()=>q(['deviceCategory','operatingSystem'],['totalUsers'],null,12,top_('totalUsers')));
  reports.countries=safe_(()=>q(['country'],['totalUsers'],null,10,top_('totalUsers')));
  reports.channels=safe_(()=>q(['sessionDefaultChannelGroup'],['sessions'],null,10,top_('sessions')));
  reports.lessons=safe_(()=>q(['pagePath'],['totalUsers','screenPageViews'],and_(exact_('eventName','page_view'),match_('pagePath','/lesson/[0-9]+')),30,top_('totalUsers')));
  reports.accuracy=safe_(()=>q(['customEvent:question_id'],['eventCount','customEvent:correct'],exact_('eventName','question_result'),50,top_('eventCount')));
  reports.languages=safe_(()=>q(['customEvent:language'],['eventCount'],exact_('eventName','language_changed'),5,top_('eventCount')));
  const realtime=safe_(()=>read_(AnalyticsData.Properties.runRealtimeReport({metrics:metrics_(['activeUsers']),dimensionFilter:exact_('streamId',STREAM_ID),minuteRanges:[{name:'last30',startMinutesAgo:29,endMinutesAgo:0}]},property)));
  const totals=reports.summary, users=value_(totals), active=value_(totals,1), engagement=value_(totals,4);
  const event=(name,index)=>reports.events.error||reports.events.limited?null:(reports.events.rows.find(r=>r.d[0]===name)?.m[index]??0);
  const rate=(a,b)=>a!==null&&b>0?a/b:null;
  return {period,start,end,chartStart,retention:{d1:retention_(property,1),d7:retention_(property,7),d30:retention_(property,30)},updated:Utilities.formatDate(new Date(),TZ,'yyyy-MM-dd HH:mm:ss'),summary:{lifetime:value_(reports.lifetime),visitors:users,newUsers:value_(totals,2),today:value_(reports.today),activeToday:value_(reports.today,1),activeWeek:value_(reports.week),activeMonth:value_(reports.month),realtime:value_(realtime),learners:value_(reports.learners),returning:value_(reports.returning),returnRate:rate(value_(reports.returning),users),engagement:active>0&&engagement!==null?engagement/active:null,sessions:value_(totals,3),installs:event('pwa_install_detected',0),standalone:event('pwa_standalone_launch',0),installRate:rate(event('pwa_install_detected',0),users),mockUsers:event('mock_complete',0),lessonCompletions:event('lesson_complete',1)},reports, realtimeUnavailable:!!(realtime.error||realtime.limited)};
}
