import hashlib, json, pathlib, time, urllib.request, urllib.error, gzip
root=pathlib.Path('.')
base='https://academy.sssrobotics.com/'
expected=json.loads((root/'release.json').read_text())['build']
def fetch(path, bust=False):
    url=base+path+('?verify='+str(time.time_ns()) if bust else '')
    req=urllib.request.Request(url,headers={'Accept-Encoding':'gzip','User-Agent':'SSS-Academy-Release-Verification/1.0','Cache-Control':'no-cache'} if bust else {'Accept-Encoding':'gzip','User-Agent':'SSS-Academy-Release-Verification/1.0'})
    with urllib.request.urlopen(req,timeout=12) as response:
        headers={k.lower():v for k,v in response.headers.items()}
        body=response.read()
        if headers.get('content-encoding')=='gzip': body=gzip.decompress(body)
        return response.status,headers,body
def sha(b):return hashlib.sha256(b).hexdigest()
for attempt in range(8):
    try:
        status,h,body=fetch('release.json',True)
        actual=json.loads(body)['build']
        print('LIVE_VERSION',attempt,status,actual,'expected',expected,flush=True)
        if actual==expected:break
    except Exception as exc:print('LIVE_RETRY',type(exc).__name__,str(exc),flush=True)
    time.sleep(8)
else:raise SystemExit('Live version did not match or could not be reached')
for path in ['','index.html','sw.js','pwa.js','content/associate-v2/lessons.json','content/associate-v2/questions.json','content/associate-v2/questions.extra.json','en/','release.json']+['content/associate-v2/mock-rounds/20261214-v1/M'+str(i)+'.json' for i in range(1,11)]:
    local=root/(path+'index.html' if path.endswith('/') or not path else path)
    status,h,body=fetch(path)
    match=sha(body)==sha(local.read_bytes())
    print('LIVE_ASSET',path or '/',status,'hash_match',match,'cache',h.get('cf-cache-status',h.get('x-cache','not reported')),'age',h.get('age','not reported'),'encoding',h.get('content-encoding','identity'),'cache-control',h.get('cache-control','not reported'),flush=True)
    if status!=200 or not match:raise SystemExit('Live response differs: '+path)
print('PASS: public release matches repository assets; headers inspected; no cache purge or data mutation')
