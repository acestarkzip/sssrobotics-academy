const categories=new Set(['앱 오류','기능 개선','문제·해설 오류','번역 오류','기타 의견']);
const origin='https://academy.sssrobotics.com';
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store','Content-Type':'application/json; charset=utf-8','Vary':'Origin'};
const json=(status,body)=>new Response(JSON.stringify(body),{status,headers});
const validEmail=s=>typeof s==='string'&&s.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
async function readBounded(req){
 const reader=req.body?.getReader();if(!reader)throw Error('invalid');
 let length=0,parts=[];try{while(true){let {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>14000){await reader.cancel();throw Error('large')}parts.push(value)}}finally{reader.releaseLock()}
 let all=new Uint8Array(length),offset=0;for(const part of parts){all.set(part,offset);offset+=part.byteLength}return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(all))
}
export default {async fetch(req,env){
 if(new URL(req.url).pathname!=='/feedback')return json(404,{ok:false});
 if(req.headers.get('Origin')!==origin)return json(403,{ok:false});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return json(405,{ok:false});
 if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))return json(415,{ok:false});
 if(!env.RESEND_API_KEY||!env.FEEDBACK_FROM||!validEmail(env.FEEDBACK_TO)||!env.FEEDBACK_IP_LIMIT||!env.FEEDBACK_GLOBAL_LIMIT)return json(503,{ok:false});
 let ip=req.headers.get('CF-Connecting-IP')||'unknown';
 try{let a=await env.FEEDBACK_IP_LIMIT.limit({key:ip});if(!a.success)return json(429,{ok:false});let b=await env.FEEDBACK_GLOBAL_LIMIT.limit({key:'feedback'});if(!b.success)return json(429,{ok:false})}catch{return json(503,{ok:false})}
 let data;try{data=await readBounded(req)}catch(e){return json(e.message==='large'?413:400,{ok:false})}
 if(!data||typeof data!=='object'||Array.isArray(data))return json(400,{ok:false});
 if(typeof data.website==='string'&&data.website.trim())return json(200,{ok:true});
 if(!categories.has(data.category)||typeof data.message!=='string'||data.message.trim().length<3||data.message.length>2000||typeof data.reply!=='string'||(data.reply&&!validEmail(data.reply))||typeof data.version!=='string'||!/^(?:(?:beta|rc|release)-)?v\d+\.\d+\.\d+(?:-\d{4}\.\d{2}\.\d{2})?$/.test(data.version)||typeof data.requestId!=='string'||!/^[0-9a-f-]{36}$/i.test(data.requestId))return json(400,{ok:false});
 let body={from:env.FEEDBACK_FROM,to:[env.FEEDBACK_TO],subject:'[아카데미 피드백] '+data.category,text:'문의 유형: '+data.category+'\n앱 버전: '+data.version+'\n회신 이메일: '+(data.reply||'미입력')+'\n\n'+data.message.trim(),...(data.reply?{reply_to:data.reply}:{})};
 try{let response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'academy-feedback/'+data.requestId},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)});if(!response.ok)return json(502,{ok:false});let sent=await response.json();if(typeof sent.id!=='string'||!sent.id)return json(502,{ok:false});return json(200,{ok:true})}catch{return json(502,{ok:false})}
}};
