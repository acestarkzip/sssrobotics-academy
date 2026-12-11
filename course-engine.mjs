// Course-scoped preview engine. Never reads or writes the legacy Associate key.
export const CATALOG=Object.freeze([
 {id:'openusd-associate',title:'OpenUSD Associate',status:'published',href:'index.html',legacyStorage:'sss-academy-v1',plannedLessons:30,plannedQuestions:200},
 {id:'openusd-professional',title:'OpenUSD Professional',status:'preview',path:'courses/openusd-professional/content/',plannedLessons:42,plannedQuestions:280,mockCount:65,mockMinutes:120}
]);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function storageKey(id){if(!CATALOG.some(c=>c.id===id&&c.status==='preview'))throw Error('Unsupported course');return 'sss-academy-course-v1:'+id}
export function adaptPack(course,raw){
 if(course.status!=='preview')throw Error('Preview course only');
 const {curriculum,lessons,questions,sources}=raw;
 const domains=new Map(curriculum.domains.map(d=>[d.id,d]));
 const ls=lessons.lessons,qs=questions.questions,ss=sources.sources;
 const unique=(xs,label)=>{const ids=new Set(xs.map(x=>x.id));if(ids.size!==xs.length||xs.some(x=>typeof x.id!=='string'||!x.id))throw Error('Invalid '+label);return ids};
 const li=unique(ls,'lessons'),qi=unique(qs,'questions'),si=unique(ss,'sources');
 const modules=new Set(curriculum.modules.map(m=>m.id));
 for(const l of ls)if(!modules.has(l.moduleId)||!l.questionIds.every(id=>qi.has(id))||!l.sourceIds.every(id=>si.has(id)))throw Error('Invalid lesson '+l.id);
 for(const q of qs)if(!domains.has(q.domainId)||!q.lessonIds.length||!q.lessonIds.every(id=>li.has(id)&&ls.find(l=>l.id===id).questionIds.includes(q.id))||!q.sourceIds.every(id=>si.has(id))||q.options.length!==4||new Set(q.options.map(o=>o.id)).size!==4||q.options.filter(o=>o.correct===true).length!==1||!q.options.some(o=>o.id===q.answer&&o.correct===true))throw Error('Invalid question '+q.id);
 return {course,curriculum,lessons:ls.map(l=>({...l,objectiveIds:l.taskIds,groupId:l.moduleId})),questions:qs.map(q=>({...q,objectiveId:q.taskId})),sources:ss,domains};
}
export async function loadPack(course,fetcher=fetch){const pairs=await Promise.all(['curriculum','lessons','questions','sources'].map(async name=>{let r=await fetcher(course.path+name+'.json');if(!r.ok)throw Error('Cannot load '+name);return [name,await r.json()]}));return adaptPack(course,Object.fromEntries(pairs))}
export function emptyState(){return {completed:[],wrong:[],bookmarks:[],history:[],session:null,language:'both'}}
export function cleanState(value,pack){let v=value&&typeof value==='object'?value:{},o=emptyState(),ls=new Set(pack.lessons.map(l=>l.id)),qm=new Map(pack.questions.map(q=>[q.id,q]));const ids=(a,set)=>Array.isArray(a)?[...new Set(a.filter(x=>set.has(x)))]:[];o.completed=ids(v.completed,ls);o.wrong=ids(v.wrong,qm);o.bookmarks=ids(v.bookmarks,qm);o.language=['ko','en','both'].includes(v.language)?v.language:'both';o.history=Array.isArray(v.history)?v.history.filter(h=>h&&typeof h.date==='string'&&Number.isInteger(h.correct)&&Number.isInteger(h.total)&&h.correct>=0&&h.total>0&&h.correct<=h.total).slice(-500).map(h=>({date:h.date,correct:h.correct,total:h.total,domains:Object.fromEntries(Object.entries(h.domains||{}).filter(([d,x])=>pack.domains.has(d)&&x&&Number.isInteger(x.correct)&&Number.isInteger(x.total)&&x.correct>=0&&x.total>0&&x.correct<=x.total).map(([d,x])=>[d,{correct:x.correct,total:x.total}]))})):[];let s=v.session;if(s&&Array.isArray(s.ids)&&s.ids.length&&s.ids.length===new Set(s.ids).size&&s.ids.every(id=>qm.has(id))){let answers={};for(const id of s.ids)if(qm.get(id).options.some(x=>x.id===s.answers?.[id]))answers[id]=s.answers[id];o.session={ids:s.ids.slice(),answers,pos:Math.max(0,Math.min(s.ids.length-1,Number.isInteger(s.pos)?s.pos:0)),lessonId:ls.has(s.lessonId)?s.lessonId:null}}return o}
export function startSession(ids,pack,lessonId=null){const good=new Set(pack.questions.map(q=>q.id));let unique=[...new Set(ids)];if(!unique.length||!unique.every(id=>good.has(id)))throw Error('No valid practice questions');return {ids:unique,answers:{},pos:0,lessonId}}
export function choose(session,pack,optionId){let id=session.ids[session.pos],q=pack.questions.find(q=>q.id===id);if(!q||!q.options.some(o=>o.id===optionId)||Object.hasOwn(session.answers,id))return false;session.answers[id]=optionId;return true}
export function score(session,pack){let domains={},correct=0;const rows=session.ids.map(id=>{let q=pack.questions.find(x=>x.id===id),picked=session.answers[id],ok=picked===q.answer,d=domains[q.domainId]??={correct:0,total:0};d.total++;d.correct+=Number(ok);correct+=Number(ok);return {q,picked,ok}});return {correct,total:rows.length,domains,rows}}
export function finish(state,pack){if(!state.session)throw Error('No session');let res=score(state.session,pack);for(const row of res.rows){if(row.ok)state.wrong=state.wrong.filter(id=>id!==row.q.id);else if(row.picked!==undefined&&!state.wrong.includes(row.q.id))state.wrong.push(row.q.id)}state.history.push({date:new Date().toISOString(),correct:res.correct,total:res.total,domains:res.domains});state.session=null;return res}
export function mockAvailability(pack){let p=pack.curriculum.mockExamPlan;return {count:p.questionsPerForm,minutes:p.timeLimitMinutes,enabled:false,reason:'전체 문제은행 및 고정 A/B 세트 검증 전에는 실전 모의고사를 제공하지 않습니다.'}}
