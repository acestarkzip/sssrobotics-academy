import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const code=fs.readFileSync('pwa.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),html=fs.readFileSync('index.html','utf8');
function context(ua,platform,touch,standalone=false){const nodes={},handlers={},storage={};const win={location:{href:'https://academy.sssrobotics.com/'},addEventListener:(n,f)=>handlers[n]=f,matchMedia:()=>({matches:standalone,addEventListener(){}})};const ctx={window:win,navigator:{userAgent:ua,platform,maxTouchPoints:touch},document:{getElementById:id=>nodes[id]??null},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},location:{protocol:'file:'}};vm.runInNewContext(code,ctx);return {api:win.AcademyPWA,nodes,handlers,storage,win}}
for(const [ua,p,t,pattern] of [['iPhone','iPhone',5,/Safari에서 공유/],['Macintosh','MacIntel',5,/Safari에서 공유/],['Android','Linux',5,/웹에서 계속 학습/],['Android Chrome','Linux',5,/Chrome 메뉴/],['Android SamsungBrowser Chrome','Linux',5,/삼성 인터넷/],['Android EdgA Chrome','Linux',5,/Edge 메뉴/],['Android Firefox','Linux',5,/Firefox 메뉴/],['Windows','Win32',0,/Chrome·Edge/]]){const {api}=context(ua,p,t);assert.match(api.homeCard(),pattern);assert.match(api.installPage(),/academy-qr.svg/)}
assert.equal(context('iPhone','iPhone',5,true).api.homeCard(),'');
const {api,handlers,storage}=context('Android','Linux',5);await api.init();let prevented=false,prompted=false;handlers.beforeinstallprompt({preventDefault(){prevented=true},prompt:async()=>{prompted=true},userChoice:Promise.resolve({outcome:'accepted'})});assert(prevented);assert.match(api.homeCard(),/앱 설치하기/);await api.install();assert(prompted);handlers.appinstalled();assert.equal(api.homeCard(),'');api.dismiss();assert.equal(storage['sss-academy-install-dismiss-v1'],'1');
for(const p of ['pwa.js','academy-qr.svg']){assert(fs.existsSync(p));assert(sw.includes("'./"+p+"'"))}
assert(html.includes('id="pwaUpdate"'));assert(html.includes('isStudyActive:()=>Boolean(mock||bankRun||state.bankDraft)'));assert(!sw.includes('skipWaiting('));assert(!code.includes('sss-academy-v1'));assert(fs.readFileSync('academy-qr.svg','utf8').includes('https://academy.sssrobotics.com/'));
console.log('PASS: device guides, standalone suppression, install prompt event, dismissal, PWA asset cache and update safety static guards');

let version='beta-2026.12.11.3',onHome=true,build='beta-2026.12.11.3';const savedSeen={},updateNodes=Object.fromEntries(['pwaUpdate','pwaUpdateText','pwaReload','pwaUpdateTitle','pwaDismissUpdate','pwaCheckStatus'].map(id=>[id,{hidden:false,textContent:'',addEventListener(){}}]));
function versionContext(){let win={addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})};let ctx={window:win,navigator:{onLine:true},document:{getElementById:id=>updateNodes[id]??null},location:{protocol:'file:'},localStorage:{getItem:k=>savedSeen[k],setItem:(k,v)=>savedSeen[k]=v},fetch:async()=>({ok:true,json:async()=>({build:version})})};vm.runInNewContext(code,ctx);return win.AcademyPWA}
let ver=versionContext();await ver.init({build,isHome:()=>onHome});await ver.check();assert.equal(updateNodes.pwaUpdate.hidden,true);assert.match(updateNodes.pwaCheckStatus.textContent,/최신 화면/);version='beta-2026.12.11.4';await ver.check();assert.equal(updateNodes.pwaUpdate.hidden,false);onHome=false;ver.refresh();assert.equal(updateNodes.pwaUpdate.hidden,true);onHome=true;ver.refresh();assert.equal(updateNodes.pwaUpdate.hidden,false);ver.dismissUpdate();assert.equal(updateNodes.pwaUpdate.hidden,true);let reopened=versionContext();await reopened.init({build,isHome:()=>onHome});await reopened.check();assert.equal(updateNodes.pwaUpdate.hidden,true);version='beta-2026.12.11.5';await reopened.check();assert.equal(updateNodes.pwaUpdate.hidden,false);assert.equal(updateNodes.pwaReload.hidden,false);assert.match(updateNodes.pwaUpdateText.textContent,/2026\.12\.11\.5/);reopened.dismissUpdate();assert(updateNodes.pwaUpdate.hidden);assert.match(reopened.installPage(),/실제 기기 캡처가 아닙니다/);assert.match(reopened.installPage(),/기기별 설치 방법/);
console.log('PASS: home-only version notice, persistent dismissal across reload, newer version notification, install guide labels');

const first=context('iPhone','iPhone',5);let host={hidden:true,innerHTML:''};let guideNode={hidden:true};Object.assign(first.nodes,{pwaTopInstall:host,pwaQuickGuide:guideNode,pwaQuickGuideText:{textContent:''}});let isHome=true;await first.api.init({isHome:()=>isHome});assert.equal(host.hidden,false);assert.match(host.innerHTML,/앱 설치하기/);await first.api.install();assert.equal(guideNode.hidden,false);assert.match(first.nodes.pwaQuickGuideText.textContent,/홈 화면에 추가/);first.api.closeGuide();assert.equal(guideNode.hidden,true);isHome=false;first.api.refresh();assert.equal(host.hidden,true);isHome=true;first.api.refresh();assert.equal(host.hidden,false);first.handlers.appinstalled();assert.equal(host.hidden,true);
const direct=context('Android','Linux',5);Object.assign(direct.nodes,{pwaTopInstall:{hidden:true,innerHTML:''},pwaHomeStatus:{hidden:true,textContent:''},pwaQuickGuide:{hidden:true},pwaQuickGuideText:{textContent:''}});await direct.api.init();let directCalls=0;direct.handlers.beforeinstallprompt({preventDefault(){},prompt:async()=>{directCalls++},userChoice:Promise.resolve({outcome:'dismissed'})});await direct.api.install();assert.equal(directCalls,1);assert.match(direct.nodes.pwaHomeStatus.textContent,/취소/);assert.equal(direct.nodes.pwaQuickGuide.hidden,false);await direct.api.install();assert.equal(directCalls,1);assert(html.indexOf('id="pwaTopInstall"')<html.indexOf('id="app"'));assert(!html.includes('function pwaHomeCard(){return ""}'));console.log('PASS: visible top install CTA, native prompt, inline iOS fallback, cancellation, home only and installed hiding');

const settingsInstalled=context('Android','Linux',5,true);settingsInstalled.nodes.settingsInstallCard={hidden:false};await settingsInstalled.api.init();assert.equal(settingsInstalled.api.isInstalled(),true);assert.equal(settingsInstalled.nodes.settingsInstallCard.hidden,true);
const settingsBrowser=context('Android','Linux',5,false);settingsBrowser.nodes.settingsInstallCard={hidden:false};await settingsBrowser.api.init();assert.equal(settingsBrowser.api.isInstalled(),false);settingsBrowser.handlers.appinstalled();assert.equal(settingsBrowser.nodes.settingsInstallCard.hidden,true);
console.log('PASS: installation prompt hidden in installed settings');

version='rc-2026.12.12.3';await reopened.check();assert.equal(updateNodes.pwaReload.hidden,false);version='release-2026.12.14.1';await reopened.check();assert.equal(updateNodes.pwaReload.hidden,false);assert.match(updateNodes.pwaUpdateText.textContent,/release-2026/);console.log('PASS: RC and release build prefixes');


for(const [ua,p,t,button] of [['Android KAKAOTALK','Linux',5,/외부 브라우저 설치 안내/],['Android; wv)','Linux',5,/외부 브라우저 설치 안내/],['iPhone KAKAOTALK','iPhone',5,/Safari 설치 안내/]]){
  const c=context(ua,p,t);Object.assign(c.nodes,{pwaQuickGuide:{hidden:true},pwaQuickGuideText:{textContent:''},pwaHomeHint:{hidden:false,textContent:''}});
  assert.match(c.api.homeCard(),button);assert.match(c.api.installPage(),/외부 브라우저에서 설치/);assert.match(c.api.installPage(),/설치 주소 복사/);assert.doesNotMatch(c.api.installPage(),/id="pwaNativeCard"/);
  await c.api.startInstall();assert.equal(c.nodes.pwaQuickGuide.hidden,false);assert.equal(c.nodes.pwaHomeHint.hidden,true);c.api.refresh();assert.equal(c.nodes.pwaHomeHint.hidden,true);c.api.closeGuide();assert.equal(c.nodes.pwaHomeHint.hidden,false);
}
const compact=context('Android Chrome','Linux',5);Object.assign(compact.nodes,{pwaNativeCard:{hidden:true},pwaPageInstall:{hidden:true},pwaInstallStatus:{textContent:'',hidden:true}});
await compact.api.init();assert.match(compact.api.installPage(),/id="pwaNativeCard" class="card pwa-action-card" hidden/);assert.equal(compact.nodes.pwaNativeCard.hidden,true);
compact.handlers.beforeinstallprompt({preventDefault(){},prompt:async()=>{},userChoice:Promise.resolve({outcome:'accepted'})});assert.equal(compact.nodes.pwaNativeCard.hidden,false);assert.equal(compact.nodes.pwaPageInstall.hidden,false);
assert.match(context('Windows','Win32',0).api.installPage(),/pwa-qr-desktop/);
assert.match(html,/\.pwa-action-card\[hidden\]/);console.log('PASS: in-app handoff guidance, no duplicate visible instructions, conditional native card and desktop QR preservation');

for(const [ua,platform,touch,external,android] of [
 ['Android KAKAOTALK','Linux',5,true,true],['Android; wv)','Linux',5,true,true],
 ['iPhone KAKAOTALK','iPhone',5,true,false],['Android Chrome','Linux',5,false,true],
 ['iPhone Safari','iPhone',5,false,false],['Macintosh','MacIntel',5,false,false]
]){
 const c=context(ua,platform,touch);const home=c.api.homeCard(),page=c.api.installPage();
 assert.equal((home.match(/id="pwaHomeInstall"/g)||[]).length,1);
 assert.equal((home.match(/onclick="AcademyPWA.openExternal\(\)"/g)||[]).length,0);
 assert.equal((page.match(/onclick="AcademyPWA.openExternal\(\)"/g)||[]).length,0);
 Object.assign(c.nodes,{pwaQuickGuide:{hidden:true},pwaQuickGuideText:{textContent:''},pwaHomeHint:{hidden:false,textContent:''}});
 await c.api.startInstall();
 assert.equal(c.nodes.pwaHomeHint.hidden,true);assert.equal(c.nodes.pwaQuickGuide.hidden,false);
 c.api.refresh();assert.equal(c.nodes.pwaHomeHint.hidden,true);
 assert.equal(c.win.location.href,'https://academy.sssrobotics.com/');
 c.api.closeGuide();assert.equal(c.nodes.pwaHomeHint.hidden,false);assert.equal(c.nodes.pwaQuickGuide.hidden,true);
}
console.log('PASS: single home installation CTA, one visible instruction, KakaoTalk Android/iOS, Android WebView, Chrome, Safari and iPad-style UA');


// Stage 12: simulate multiple events without network or real browser updates.
{
  let now=100000,fetches=0,updates=0,releaseUpdate=null,hold=false,fail=false,reloads=0,alerts=0;
  const events={},docEvents={},nodes=Object.fromEntries(['pwaUpdate','pwaUpdateText','pwaReload','pwaUpdateTitle','pwaDismissUpdate','pwaCheckStatus'].map(id=>[id,{hidden:false,textContent:'',addEventListener(n,fn){this[n]=fn}}]));
  const reg={waiting:null,installing:null,addEventListener(){},update:async()=>{updates++;if(hold)await new Promise(r=>releaseUpdate=r);if(fail)throw Error('offline')}};
  const nav={onLine:true,serviceWorker:{controller:{},addEventListener(){},register:async()=>reg}};
  const win={addEventListener:(n,f)=>events[n]=f,matchMedia:()=>({matches:false,addEventListener(){}})};
  const doc={visibilityState:'visible',getElementById:id=>nodes[id]??null,addEventListener:(n,f)=>docEvents[n]=f};
  vm.runInNewContext(code,{window:win,navigator:nav,document:doc,location:{protocol:'https:',reload(){reloads++}},alert(){alerts++},Date:{now:()=>now},localStorage:{getItem(){return null},setItem(){}},fetch:async()=>{fetches++;return {ok:true,json:async()=>({build:'beta-2026.12.14.99'})}}});
  const api=win.AcademyPWA;await api.init({build:'beta-2026.12.14.11',isStudyActive:()=>true});
  const flush=async()=>{for(let i=0;i<20;i++)await Promise.resolve()};
  await flush();
  const initial=fetches;hold=true;
  const manual=api.check();await flush();assert.equal(updates,1);
  events.online();docEvents.visibilitychange();const concurrent=api.check();await flush();
  assert.equal(updates,1);assert.equal(fetches,initial+1);
  hold=false;releaseUpdate();await Promise.all([manual,concurrent]);await flush();
  docEvents.visibilitychange();docEvents.visibilitychange();await flush();assert.equal(updates,1);
  await api.check();assert.equal(updates,2);assert.equal(fetches,initial+2);
  events.online();await flush();assert.equal(updates,3);
  now+=31000;docEvents.visibilitychange();await flush();assert.equal(updates,4);
  now+=31000;fail=true;docEvents.visibilitychange();await flush();assert.equal(updates,5);
  fail=false;docEvents.visibilitychange();await flush();assert.equal(updates,6);
  nav.onLine=false;const count=fetches;await api.check();docEvents.visibilitychange();await flush();assert.equal(fetches,count);assert.equal(updates,6);
  nodes.pwaReload.click();assert.equal(reloads,0);assert.equal(alerts,1);
}
console.log('PASS: stage 12 coalesced PWA checks, visibility cooldown, manual/reconnect bypass, retry, offline and active exam protection');


// Stage 15–16: unchanged update/installation notice must not replace live text nodes.
{
  const c=context('Android Chrome','Linux',5);let writes=0;
  function observed(initial={}){const values={hidden:false,textContent:'',...initial};return Object.defineProperties({addEventListener(){}},Object.fromEntries(Object.keys(values).map(k=>[k,{get:()=>values[k],set:v=>{writes++;values[k]=v},configurable:true}])))}
  for(const id of ['pwaUpdate','pwaUpdateText','pwaUpdateTitle','pwaReload','pwaTopInstall','pwaInstallCard','pwaHomeHint','pwaQuickGuide','settingsInstallCard'])c.nodes[id]=observed(id==='pwaQuickGuide'?{hidden:true}:{});
  await c.api.init({build:'beta-2026.12.14.16',version:'rc-v1.0.0-2026.12.12'});
  writes=0;for(let i=0;i<20;i++)c.api.refresh();
  assert.equal(writes,0,'unchanged UI must not mutate text or hidden state');
  assert.equal(c.nodes.pwaUpdate.hidden,true,'unverified version must not display an applied notice');
  c.api.dismissUpdate();assert.equal(c.nodes.pwaUpdate.hidden,true);assert.equal(writes,0);
}
console.log('PASS: mobile update notice unchanged refresh has zero redundant DOM writes');

assert(!code.includes('package=com.android.chrome'));assert.match(context('Android NAVER(inapp','Linux',5).api.homeCard(),/외부 브라우저 설치 안내/);assert.match(context('Android SamsungBrowser','Linux',5).api.installPage(),/English installation instructions/);

// Installation guide prioritization and installed-page suppression.
{
 const c=context('Android SamsungBrowser Chrome','Linux',5);
 const page=c.api.installPage();
 assert(page.indexOf('id="installDeviceGuide"')<page.indexOf('다른 브라우저 설치 방법'));
 assert.match(page,/<details><summary>다른 브라우저 설치 방법/);
 assert.match(page,/Android · 삼성 인터넷/);
 c.nodes.pwaInstallInstructions={hidden:false};c.nodes.pwaInstalledMessage={hidden:true};
 await c.api.init();c.handlers.appinstalled();
 assert.equal(c.nodes.pwaInstallInstructions.hidden,true);assert.equal(c.nodes.pwaInstalledMessage.hidden,false);
 assert.match(c.api.installPage(),/id="pwaInstallInstructions" hidden/);
 assert.match(c.api.installPage(),/버전 및 업데이트/);
}

/* Samsung native install: early event capture, native prompt, fallback, and accepted outcome. */
{
 const c=context('Android SamsungBrowser/28.0 Chrome','Linux',5);
 Object.assign(c.nodes,{pwaQuickGuide:{hidden:true},pwaQuickGuideText:{textContent:''},pwaHomeHint:{hidden:false,textContent:''},pwaHomeStatus:{hidden:true,textContent:''},pwaNativeCard:{hidden:true},pwaPageInstall:{hidden:true,textContent:''},pwaInstallReady:{textContent:''},pwaInstallStatus:{hidden:true,textContent:''}});
 await c.api.init();
 assert.match(c.api.installPage(),/주소창 설치 아이콘/);
 assert.match(c.api.installPage(),/설치 상태 확인/);
 assert.equal(c.nodes.pwaNativeCard.hidden,false);
 await c.api.startInstall();
 assert.equal(c.nodes.pwaQuickGuide.hidden,false);
 assert.match(c.nodes.pwaQuickGuideText.textContent,/주소창의 \+/);
 let calls=0;
 c.handlers.beforeinstallprompt({preventDefault(){},prompt(){calls++;return Promise.resolve({outcome:'accepted'})}});
 assert.equal(c.nodes.pwaQuickGuide.hidden,true);
 assert.equal(c.nodes.pwaPageInstall.textContent,'앱 설치하기');
 await c.api.startInstall();
 assert.equal(calls,1);
 assert.match(c.nodes.pwaHomeStatus.textContent,/승인/);
 c.handlers.appinstalled();
 assert.equal(c.api.homeCard(),'');
}
{
 const nodes={pwaHomeStatus:{hidden:true,textContent:''}},handlers={};
 let calls=0,removed=false;
 const early={prompt(){calls++;return Promise.resolve({outcome:'accepted'})}};
 const win={__academyEarlyInstallEvent:early,__academyEarlyInstallCapture(){},removeEventListener(n){removed=n==='beforeinstallprompt'},addEventListener(n,f){handlers[n]=f},matchMedia:()=>({matches:false,addEventListener(){}})};
 vm.runInNewContext(code,{window:win,navigator:{userAgent:'Android SamsungBrowser',platform:'Linux'},document:{getElementById:id=>nodes[id]??null},location:{protocol:'file:'}});
 assert(removed);assert.equal(win.__academyEarlyInstallEvent,undefined);
 await win.AcademyPWA.init();
 await win.AcademyPWA.startInstall();
 assert.equal(calls,1);
 assert.match(nodes.pwaHomeStatus.textContent,/승인/);
 assert(html.indexOf('__academyEarlyInstallCapture')<html.indexOf('<link rel="manifest"')); const earlyScript=html.match(/<script id="academy-early-install">([\s\S]*?)<\/script>/)[1]; new vm.Script(earlyScript);
}
console.log('PASS: Samsung early install event, direct native prompt, delayed availability, manual fallback and installed suppression');
