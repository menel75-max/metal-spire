const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const html=fs.readFileSync('index.html','utf8'),manifest=JSON.parse(fs.readFileSync('precache.json','utf8'));
const path='assets/ruchy/r_ogluszony.webp',asset=fs.readFileSync(path);
assert.equal(asset.toString('ascii',0,4),'RIFF');
assert.equal(asset.toString('ascii',8,12),'WEBP');
assert.equal(manifest.files[path],crypto.createHash('sha1').update(asset).digest('hex').slice(0,10));
function section(a,b){const i=html.indexOf(a),j=html.indexOf(b,i);assert(i>=0&&j>i);return html.slice(i,j)}
const box={left:0,top:0,width:390,height:400};
const src={style:{}},reveals=[],calls=[];
const ctx={S:{hp:75,enemy:null},Assets:{enemyCards:['legacy'],enemyArt:{shield:'shield illustration'}},withIcons:s=>s,calcEnemyDmg:n=>n,
  $:()=>src,gameEl:{getBoundingClientRect:()=>box,appendChild:e=>reveals.push({html:e.innerHTML,cls:e.className})},sceneEl:{getBoundingClientRect:()=>box},enemyEl:{getBoundingClientRect:()=>box},heroEl:{getBoundingClientRect:()=>box},
  document:{createElement:()=>({className:'',style:{},offsetLeft:20,offsetTop:10,offsetWidth:224,offsetHeight:325,animate(){},remove(){},classList:{add(){}}})},
  audio:{play(){}},sleep:async()=>{},setTimeout(){},floatText(){},anim(){},renderStatus(){},planEnemyTurn:()=>[],enemyTell:async()=>{},doEnemyMove:async()=>{calls.push('attack')},flash(){}};
vm.runInNewContext(section('function intentInfo','/* ---------- KARTY ---------- */')+section('async function foeTurn','async function checkEnemyDead'),ctx);
(async()=>{
 for(const def of [{name:'Test bez grafiki'},{name:'Test z ramką',frame:0},{name:'Test z ilustracją',cardArt:'shield'}]){
   const e={def,hp:30,stun:1,intent:{type:'attack',art:'r_piskWOdsluchu',dmg:5},plan:[{type:'attack',dmg:5}]};ctx.S.enemy=e;
   assert.equal(ctx.intentArtKey(),'r_ogluszony');
   await ctx.foeTurn(e);
   assert.equal(e.stun,0);
   const reveal=reveals.at(-1);
   assert.match(reveal.cls,/stun ef-r_ogluszony has-art/);
   assert(reveal.html.includes(path));assert(reveal.html.includes('Ogłuszony'));assert(reveal.html.includes('Traci tę turę'));
   assert.equal(calls.length,0);
 }
 ctx.S.enemy.intent={type:'block',art:'shield',block:4};assert.equal(ctx.intentArtKey(),'shield');assert(ctx.intentArt().includes('shield illustration'));
 ctx.S.enemy.intent={type:'attack',art:'r_piskWOdsluchu',dmg:5};assert(ctx.intentArt().includes('r_piskWOdsluchu.webp'));
 console.log('PASS stun card illustration for every opponent, actual enemy-turn reveal markup, skipped moves, normal art and offline hash');
})().catch(err=>{console.error(err);process.exitCode=1});
