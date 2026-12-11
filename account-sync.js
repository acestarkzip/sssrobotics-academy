(function(root){
'use strict';
const validConfig=c=>c?.enabled===true&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(c.url)&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(c.publishableKey);
const validUid=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
const accountKey=id=>{if(!validUid(id))throw Error('Invalid account ID');return 'sss-academy-account-v1:'+id.toLowerCase()};
const clone=v=>JSON.parse(JSON.stringify(v));
function validRemote(r){if(!r||!Number.isSafeInteger(r.revision)||r.revision<0||!(r.data===null||typeof r.data==='object'&&!Array.isArray(r.data)))throw Error('Invalid cloud response');return r}
function createClient(config,fetcher=root.fetch?.bind(root)){
let session=null,refreshing=null;
const request=async(path,body,token)=>{if(!validConfig(config))throw Error('Cloud connection disabled');let headers={'apikey':config.publishableKey,'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;let res=await fetcher(config.url+path,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store',credentials:'omit',redirect:'error'});if(!res.ok){let error=Error('서버 요청 실패 ('+res.status+')');error.status=res.status;throw error}let txt=await res.text();return txt?JSON.parse(txt):null};
function accept(data,expected){let id=data?.user?.id;if(!validUid(id)||expected&&id!==expected||typeof data.access_token!=='string'||typeof data.refresh_token!=='string')throw Error('Invalid authentication response');session={id,email:String(data.user.email||''),access:data.access_token,refresh:data.refresh_token,expires:Date.now()+Math.max(0,Number(data.expires_in)||0)*1000};return {id,email:session.email}}
async function token(){if(!session)throw Error('로그인이 필요합니다.');if(session.expires>Date.now()+30000)return session.access;if(!refreshing){let old=session;refreshing=request('/auth/v1/token?grant_type=refresh_token',{refresh_token:old.refresh}).then(data=>{if(session!==old)throw Error('세션이 변경되었습니다.');accept(data,old.id);return session.access}).finally(()=>{refreshing=null})}return refreshing}
return {enabled:validConfig(config),identity:()=>session?{id:session.id,email:session.email}:null,
send:email=>request('/auth/v1/otp',{email,create_user:false}),
verify:async(email,code)=>accept(await request('/auth/v1/verify',{email,token:code,type:'email'})),
read:async()=>validRemote(await request('/rest/v1/rpc/academy_read_progress',{},await token())),
write:async(revision,data)=>{let r=await request('/rest/v1/rpc/academy_write_progress',{expected_revision:revision,payload:data},await token());if(!r||typeof r.ok!=='boolean')throw Error('Invalid cloud write response');return {...validRemote(r),ok:r.ok}},
logout:async()=>{let old=session;session=null;if(old)await request('/auth/v1/logout?scope=local',{},old.access)},
forget:()=>{session=null}
}}
function parseLocal(raw,clean){try{let x=JSON.parse(raw);if(!x||!Number.isSafeInteger(x.revision)||x.revision<0||typeof x.dirty!=='boolean')return null;return {revision:x.revision,dirty:x.dirty,data:clean(x.data)}}catch{return null}}
function selectInitial(local,remote,clean,fresh){validRemote(remote);if(local?.dirty)return {revision:local.revision,dirty:true,data:clean(local.data),conflict:local.revision!==remote.revision};return {revision:remote.revision,dirty:false,data:remote.data===null?fresh():clean(remote.data),conflict:false}}
root.AcademyCloud=Object.freeze({validConfig,accountKey,createClient,parseLocal,selectInitial,clone});
})(typeof window!=='undefined'?window:globalThis);
