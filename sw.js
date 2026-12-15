const CACHE='sss-academy-v101-bilingual-quality-v4';const CORE=['./','./index.html','./data.js','./cloud-config.js','./account-sync.js','./pwa.js','./academy-analytics.js','./academy-analytics.js?v=20261213.07','./academy-qr.svg','./manifest.json','./brand-logo-192.webp','./academy-icon-192.png','./academy-icon-512.png','./academy-maskable-512.png','./academy-apple-touch.png','./brand-favicon.ico','./brand-favicon-64.png'];const OPTIONAL=['./content/associate-v2/lessons.json','./content/associate-v2/questions.json','./content/associate-v2/questions.previous-20261212.json','./content/associate-v2/questions.previous-round4-20261212.json','./content/associate-v2/questions.previous-round7-20261212.json','./content/associate-v2/questions.previous-bilingual-v4-20261215.json','./content/associate-v2/questions.mock.json','./content/associate-v2/mock-sets.json','./content/associate-v2/questions.extra.json','./content/associate-v2/questions.mock.expansion.json','./content/associate-v2/mock-sets.expansion.json','./content/associate-v2/diagrams/L-D1-01-layers-to-stage.svg','./content/associate-v2/diagrams/L-D2-02-strength-ladder.svg','./content/associate-v2/diagrams/L-D4-02-hydra-flow.svg','./content/associate-v2/diagrams/L-D1-02-concept.svg','./content/associate-v2/diagrams/L-D1-03-concept.svg','./content/associate-v2/diagrams/L-D1-04-concept.svg','./content/associate-v2/diagrams/L-D1-05-concept.svg','./content/associate-v2/diagrams/L-D1-06-concept.svg','./content/associate-v2/diagrams/L-D1-07-concept.svg','./content/associate-v2/diagrams/L-D2-01-concept.svg','./content/associate-v2/diagrams/L-D2-03-concept.svg','./content/associate-v2/diagrams/L-D2-04-concept.svg','./content/associate-v2/diagrams/L-D2-07-concept.svg','./content/associate-v2/diagrams/L-D2-05-concept.svg','./content/associate-v2/diagrams/L-D2-06-concept.svg','./content/associate-v2/diagrams/L-D3-01-concept.svg','./content/associate-v2/diagrams/L-D3-02-concept.svg','./content/associate-v2/diagrams/L-D3-03-concept.svg','./content/associate-v2/diagrams/L-D3-04-concept.svg','./content/associate-v2/diagrams/L-D3-05-concept.svg','./content/associate-v2/diagrams/L-D3-06-concept.svg','./content/associate-v2/diagrams/L-D3-07-concept.svg','./content/associate-v2/diagrams/L-D3-08-concept.svg','./content/associate-v2/diagrams/L-D4-01-concept.svg','./content/associate-v2/diagrams/L-D4-03-concept.svg','./content/associate-v2/diagrams/L-D4-04-concept.svg','./content/associate-v2/diagrams/L-D4-05-concept.svg','./content/associate-v2/diagrams/L-D4-06-concept.svg','./content/associate-v2/diagrams/L-D4-07-concept.svg','./content/associate-v2/diagrams/L-D4-08-concept.svg','./content/curriculum.json','./content/sources.json','./resources/openusd/01-exam-cram-summary.md','./resources/openusd/02-study-plans.md','./resources/openusd/03-exam-english-guide.md','./resources/openusd/04-hands-on-guide.md','./resources/openusd/05-faq.md'];async function cacheOptional(cache,paths,limit=3){
  // All previous offline resources remain eligible. Limit simultaneous downloads
  // so install does not flood the same connection used by the foreground app.
  let next=0;
  await Promise.all(Array.from({length:Math.min(limit,paths.length)},async()=>{
    while(next<paths.length){
      const asset=paths[next++];
      try{await cache.add(asset)}catch{/* preserve existing best-effort semantics */}
    }
  }));
}
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(CORE.map(p=>new Request(p,{cache:'reload'})));await cacheOptional(c,OPTIONAL)})()));self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sss-academy-v')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||new URL(req.url).pathname.endsWith('/release.json'))return;
  let cacheWrite=Promise.resolve();
  const result=(async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(req,new URL(req.url).pathname.endsWith('/academy-analytics.js')?{cache:'no-cache'}:undefined);
      // Deliver the original response without waiting for its clone to finish writing.
      if(response.ok&&response.type==='basic')cacheWrite=cache.put(req,response.clone()).catch(()=>{});
      return response;
    }catch{return await cache.match(req)||(req.mode==='navigate'?await cache.match('./index.html'):null)||Response.error()}
  })();
  e.respondWith(result);
  // Register synchronously during dispatch; keep the worker alive until the write settles.
  e.waitUntil(result.then(()=>cacheWrite,()=>{}));
});
