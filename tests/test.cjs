const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const read=f=>fs.readFileSync(f,'utf8'),html=read('index.html'),sw=read('sw.js'),pc=JSON.parse(read('precache.json'));
const sha=b=>crypto.createHash('sha1').update(b).digest('hex').slice(0,10);
const part=(a,b)=>{let i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i,a);return html.slice(i,j)};
new vm.Script(part('<script>','</script>').slice(8));
for(const f of ['index.html','manifest.webmanifest'])assert.equal(sha(read(f)),pc.files[f]);
console.log('PASS syntax and version hashes');
const data=new Map(),notice={};
const ctx={assert,notice,$:()=>notice,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},CARDS:{},POTIONS:{tea:{}},POTION_MAX:3,RELICS:{boots:{}},EVENTS:[{id:'one'}]};
vm.runInNewContext([
part('let uidC=','/* ---------- WALKA GRUPOWA'),part('const TRASA=[','const STAGE_MODS'),part('function stageChoices','\n'),part('const SAVE_KEY=', 'function renderMenuSave'),part('const STATS_KEY=', 'function renderMenuRecords'),
`const isTrasa=()=>true;
newState(); S.deck.forEach(c=>CARDS[c.id]={});
Object.assign(S,{mode:'trasa',wave:-1,step:0,si:0,gold:50,relics:['boots'],potions:['tea'],seenEv:['one']});
const legacy=JSON.stringify({v:1,t:123,S:{...S,extra:'old'}});
localStorage.setItem(SAVE_KEY,legacy);assert.equal(loadSave().S.deck.length,12);assert(!('extra'in loadSave().S));
S.wave=1;S.gold=90;S.step=2;saveGame();saveGame();assert.equal(loadSave().S.gold,90);
const good=localStorage.getItem(SAVE_KEY);
for(const diff of [{deck:null},{deck:[S.deck[0],S.deck[0]]},{deck:[{...S.deck[0],id:'oops'}]},{si:9},{step:4},{hp:-2},{gold:'oops'},{potions:['oops']},{relics:['oops']}]){
 localStorage.setItem(SAVE_KEY,JSON.stringify({v:1,t:2,S:{...S,...diff}}));assert.equal(loadSave().S.gold,50);
}
localStorage.setItem(SAVE_KEY,'{');assert.equal(loadSave().S.gold,50);saveGame();assert.equal(loadSave().S.gold,90);
const write=localStorage.setItem;localStorage.setItem=()=>{throw Error('quota')};S.gold=100;saveGame();assert(notice.textContent.includes('Nie zapisano'));assert.equal(loadSave().S.gold,90);localStorage.setItem=write;
localStorage.setItem(STATS_KEY,JSON.stringify({maxStage:17,toursWon:3}));S.si=4;S.wave=12;finishTourStats(false);assert.equal(Stats.load().tourStage,5);assert.equal(Stats.load().maxStage,17);assert.equal(Stats.load().toursWon,3);
clearSave();assert.equal(loadSave(),null);`].join('\n'),ctx);
console.log('PASS legacy save, validation, backup, quota, statistics, cleanup');
const base='https://local.test/',all=new Map(),events=[],calls=[];
function cache(name){
 if(!all.has(name))all.set(name,new Map());const m=all.get(name);
 return {match:async k=>m.get(k)?.clone(),put:async(k,v)=>m.set(k,v.clone()),delete:async k=>m.delete(k),keys:async()=>[...m.keys()].map(url=>({url}))};
}
const files={'index.html':'v1','manifest.webmanifest':'{}','a.mp3':'0123456789','b':'first','c':'test','d':'test2','e':'test3'};
let fail=false,peak=0,busy=0;
const env={Response,Request,URL,AbortController,crypto:crypto.webcrypto,setTimeout,clearTimeout,
 self:{registration:{scope:base},navigator:{onLine:true},addEventListener(){},clients:{matchAll:async()=>[{postMessage:m=>events.push(m)}]}},
 caches:{open:async k=>cache(k),has:async k=>all.has(k),delete:async k=>all.delete(k)},
 fetch:async u=>{
 const p=u.slice(base.length);
 if(p==='precache.json')return Response.json({files:Object.fromEntries(Object.entries(files).map(([k,v])=>[k,sha(v)]))});
 calls.push(p);peak=Math.max(peak,++busy);await new Promise(r=>setTimeout(r,5));busy--;
 return new Response(fail&&p==='b'?'wrong':files[p])
 }};
vm.runInNewContext(sw,env);
(async()=>{
 cache('unrelated');await cache('ms-offline-v1').put(base+'c',new Response('test'));
 await env.sync();assert.equal(peak,4);assert(!calls.includes('c'));assert(all.has('unrelated'));assert(!all.has('ms-offline-v1'));
 const get=async(p,r)=>{const u=new URL(p,base);const x=await env.serve(new Request(u,r?{headers:{range:'bytes='+r}}:{}),u);return [x.status,await x.text()]};
 for(const [r,v] of [['2-4','234'],['-3','789'],['8-','89'],['8-200','89']])assert.deepEqual(await get('a.mp3',r),[206,v]);
 for(const r of ['15-','8-3','-0','-'])assert.deepEqual(await get('a.mp3',r),[416,'']);
 files['index.html']='v2';files.b='second';fail=true;calls.length=0;await env.sync();assert.equal(calls.filter(p=>p==='b').length,3);assert(events.at(-1).failed);assert.deepEqual(await get(''),[200,'v1']);
 fail=false;calls.length=0;await env.sync();assert.deepEqual(calls,['b']);assert.deepEqual(await get(''),[200,'v2']);
 calls.length=0;await env.sync();assert.equal(calls.length,0);env.fetch=async()=>{throw Error('offline')};await env.sync();assert.deepEqual(await get(''),[200,'v2']);
 console.log('PASS audio ranges, 4 workers, migration, hash mismatch, retries, atomic switch, offline, zero unchanged asset downloads');
})().catch(e=>{console.error(e);process.exitCode=1});
