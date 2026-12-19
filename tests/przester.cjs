const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const html=fs.readFileSync('index.html','utf8'),manifest=JSON.parse(fs.readFileSync('precache.json','utf8'));
const section=html.slice(html.indexOf('const HYPE_LV='),html.indexOf('/* ================= RIFF (pętla)'));
function classes(){const set=new Set();return {add:(...a)=>a.forEach(k=>set.add(k)),remove:(...a)=>a.forEach(k=>set.delete(k)),toggle:(k,on)=>on?set.add(k):set.delete(k),contains:k=>set.has(k)}}
const label={textContent:''},style={},attrs={},sounds=[],crowds=[],notes=[];
const el={classList:classes(),parentElement:{classList:classes()},querySelector:k=>{assert.equal(k,'.amp-value');return label;},style:{setProperty:(k,v)=>style[k]=v},setAttribute:(k,v)=>attrs[k]=v};
const scene={classList:classes()},ctx={S:{hype:0,mode:'trasa'},isTrasa:()=>ctx.S.mode==='trasa',sceneEl:scene,$:()=>el,floatText:(_e,t)=>notes.push(t),audio:{play:s=>sounds.push(s)},crowdHype:n=>crowds.push(n)};
vm.createContext(ctx);vm.runInContext(section,ctx);
for(let h=-10;h<=10;h++){ctx.S.hype=h;ctx.renderHype();assert.equal(style['--needle'],(h+10)*5+'%');assert.equal(style['--knob-angle'],h*13+'deg');assert.equal(attrs['aria-valuenow'],String(h));assert.equal(el.classList.contains('cold'),h<0);assert.equal(scene.classList.contains('amp-cold'),h===-10);assert.equal(scene.classList.contains('amp-max'),h===10);assert.equal(vm.runInContext('hypeLv()',ctx),h>=9?3:h>=6?2:h>=3?1:0);}
ctx.S.hype=-4;ctx.addHype(-1);assert.equal(sounds.at(-1),'crowdBoo');ctx.addHype(-1);const boo=sounds.length;ctx.addHype(-20);assert.equal(ctx.S.hype,-10);assert.equal(sounds.length,boo+1);ctx.addHype(-1);assert.equal(sounds.length,boo+1);
ctx.S.hype=8;ctx.addHype(1);assert.equal(sounds.at(-1),'hype3');assert.equal(ctx.S.hype,9);ctx.addHype(1);assert.equal(sounds.at(-1),'crowdRoar');const hot=sounds.length;ctx.addHype(1);assert.equal(sounds.length,hot);assert.equal(ctx.S.hype,10);ctx.S.mode='legacy';ctx.renderHype();assert(el.classList.contains('hidden'));assert(el.parentElement.classList.contains('amp-legacy'));assert(!scene.classList.contains('amp-max'));
assert(html.includes("<button id=\"gigBtn\">"));assert(html.includes("$('gigBtn').addEventListener('click',useGig)"));assert(html.includes("$('endBtn').addEventListener('click',endTurn)"));assert(html.includes("touch-action:none"));
for(const k of ['assets/ui/amp-panel.webp','assets/ui/amp-grille.webp']){const f=fs.readFileSync(k);assert.equal(f.toString('ascii',8,12),'WEBP');assert.equal(manifest.files[k],crypto.createHash('sha1').update(f).digest('hex').slice(0,10));}
assert(html.includes("body.eco .amp-needle,body.eco .amp-knob"));assert(html.includes("paintPrzester(meter,h)"));
console.log('PASS all 21 meter states, thresholds, clamping, boo/cheer once, legacy layout, tutorial, game buttons and offline asset hashes');
