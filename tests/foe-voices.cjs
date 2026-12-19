const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const h=fs.readFileSync('index.html','utf8'), old=fs.existsSync('audio-base/index.html')?fs.readFileSync('audio-base/index.html','utf8'):null;
const ctx={};vm.createContext(ctx);
for(const [start,end] of [['const AUDIO_FILES = {','\n};'],['const FOE_BARK={','};']]){
 const a=h.indexOf(start),b=h.indexOf(end,a);assert(a>=0&&b>a);vm.runInContext(h.slice(a,b+end.length)+';',ctx);
}
const p=JSON.parse(fs.readFileSync('precache.json'));
for(const id of ['basista','akustyk','support','roadie']){
 const filename=vm.runInContext('AUDIO_FILES[FOE_BARK['+JSON.stringify(id)+']]',ctx);
 assert.equal(filename,'vox/f-'+id+'.mp3');
 const f=fs.readFileSync('assets/'+filename);assert(f.length>1000);
 assert.equal(p.files['assets/'+filename],crypto.createHash('sha1').update(f).digest('hex').slice(0,10));
}
if(old){
 const strip=s=>s.replace(/  fBasista:'vox\/f-basista\.mp3'.*?\n/,'').replace(",basista:'fBasista',akustyk:'fAkustyk',support:'fSupport',roadie:'fRoadie'",'');
 assert.equal(strip(h),old,'Only audio mapping may change');
}
console.log('PASS 4 new foe mappings, MP3 assets, offline hashes, no unintended code changes');
