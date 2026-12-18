// Metal Spire. Publish a new offline manifest only after every file is ready.
const SCOPE=self.registration.scope, CACHE='ms-offline-v2', FONTS='ms-fonts-v1';
const url=p=>new URL(p,SCOPE).href;
const STATE=url('__precache_state');
const key=(p,h)=>url(p)+'?ms='+h;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let syncing,active;
async function current(c){
  if(!active) active=(await (await c.match(STATE))?.json())||{};
  return active;
}
async function request(req,ms,options={}){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),ms);
  try{
    const r=await fetch(req,{...options,signal:ctrl.signal});
    if(!r.ok) throw Error('HTTP '+r.status);
    return r;
  }finally{clearTimeout(timer);}
}
async function tell(data){
  for(const client of await self.clients.matchAll({includeUncontrolled:true}))
    client.postMessage({type:'offline',...data});
}
self.addEventListener('message',e=>{
  if(e.data!=='sync') return;
  if(!syncing) syncing=sync().catch(()=>tell({failed:true})).finally(()=>{syncing=null;});
  e.waitUntil(syncing);
});
async function sync(){
  const c=await caches.open(CACHE),old=await current(c);
  let files;
  try{
    const list=await (await request(url('precache.json'),12000,{cache:'no-store'})).json();
    files=list.files;
    if(!files?.['index.html']||!files['manifest.webmanifest']) throw Error('manifest');
  }catch{
    if(!old['index.html']) throw Error('no local manifest');
    files=old;
  }
  const entries=Object.entries(files),total=entries.length;
  const stored=new Set((await c.keys()).map(x=>x.url));
  const keep=new Set([STATE]);
  let done=0,next=0;
  const queue=[];
  for(const [p,h] of entries){
    if(!/^[a-f0-9]{10}$/.test(h)||!url(p).startsWith(SCOPE)) throw Error('invalid entry');
    const k=key(p,h); keep.add(k);
    if(stored.has(k)) done++; else queue.push([p,h,k]);
  }
  await tell({done,total});
  const legacy=await caches.has('ms-offline-v1')?await caches.open('ms-offline-v1'):null;
  async function verified(r,h){
    if(!r||r.status!==200) return false;
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-1',await r.clone().arrayBuffer()));
    return Array.from(hash.slice(0,5),b=>b.toString(16).padStart(2,'0')).join('')===h;
  }
  async function worker(){
    while(next<queue.length){
      const [p,h,k]=queue[next++];
      for(let attempt=0;attempt<3;attempt++){
        try{
          let r=attempt===0&&legacy?await legacy.match(url(p)):null;
          if(!await verified(r,h)){
            r=await request(url(p),20000,{cache:'reload'});
            if(!await verified(r,h)) throw Error('version');
          }
          await c.put(k,r); done++; break;
        }catch(err){
          if(err.name==='QuotaExceededError') throw err;
          if(attempt<2) await new Promise(resolve=>setTimeout(resolve,300*(attempt+1)));
        }
      }
      if(done%10===0&&done<total) await tell({done,total});
    }
  }
  if(queue.length&&self.navigator.onLine===false) return tell({failed:true,done,total});
  const result=await Promise.allSettled(Array.from({length:Math.min(4,queue.length)},worker));
  if(done!==total||result.some(r=>r.status==='rejected')) return tell({failed:true,done,total});
  if(JSON.stringify(files)!==JSON.stringify(old)) await c.put(STATE,new Response(JSON.stringify(files)));
  active=files;
  await tell({done,total});
  for(const k of stored) if(!keep.has(k)) await c.delete(k);
  await caches.delete('ms-offline-v1');
}
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url);
  if(req.method!=='GET') return;
  if(['fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname)) return e.respondWith(fontFirst(req));
  if(req.url.startsWith(SCOPE)) e.respondWith(serve(req,u));
});
async function serve(req,u){
  const path=u.origin+u.pathname;
  const p=path===SCOPE?'index.html':path.slice(SCOPE.length);
  const range=req.headers.get('range');
  try{
    const c=await caches.open(CACHE),files=await current(c);
    // Keep HTML and media on the same completed revision until the next refresh.
    if(files[p]){
      const hit=await c.match(key(p,files[p]));
      if(hit) return range?slice(hit,range):hit;
    }
  }catch{ /* Storage disabled: the online game still works. */ }
  try{ return await request(req,15000); }
  catch{
    if(await caches.has('ms-offline-v1')){
      const hit=await (await caches.open('ms-offline-v1')).match(url(p));
      if(hit) return range?slice(hit,range):hit;
    }
    return Response.error();
  }
}
async function slice(resp,range){
  const buf=await resp.arrayBuffer(),size=buf.byteLength;
  const m=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  const invalid=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  if(!m||(!m[1]&&!m[2])) return invalid();
  const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
  if(!Number.isSafeInteger(start)||start>end||start>=size) return invalid();
  return new Response(buf.slice(start,end+1),{status:206,headers:{
    'Content-Type':resp.headers.get('Content-Type')||'application/octet-stream',
    'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
}
async function fontFirst(req) {
  const c = await caches.open(FONTS), hit = await c.match(req);
  const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => null);
  return hit || (await net) || Response.error();
}
