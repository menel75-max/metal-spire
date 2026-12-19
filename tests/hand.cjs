const assert=require('node:assert/strict'),vm=require('node:vm');
const source=require('fs').readFileSync('index.html','utf8');
function part(a,b){
  const i=source.indexOf(a),j=source.indexOf(b,i);
  assert(i>=0&&j>i,a);return source.slice(i,j);
}
const handlers={},played=[],hand=Array.from({length:6},(_,i)=>({uid:i+1,id:'riff'}));
const S={hand,energy:3,foes:[],tempUp:{1:true},cardBonus:{1:4},pStr:2,freeTurn:{1:true}};
const ctx={S,archBadge:()=>'',artHTML:()=>'<div class="art">art</div>',document:{getElementById:id=>({id,addEventListener:(name,fn)=>handlers[name]=fn})},
  CARDS:{riff:{type:'attack',name:'Riff',desc:up=>String((up?10:5)+S._db)}},
  cardSize:()=>({step:40,ch:160}),layoutHand(){},audio:{play(){}},costOf:()=>2,playCard:uid=>played.push(uid)};
vm.runInNewContext([
  part('const $=id=>','const sleep='),part('const isUp=c=>','/* ==='),
  part('const foePassive=k=>','/* ==='),part('function descFor(c)','\n'),
  part('function cardHTML(', 'function createCardEl'),part('function previewHTML(c)','function updatePreview'),
  part('function handGesture','sceneEl.addEventListener(\'click\'')
].join('\n'),ctx);
const preview=()=>ctx.previewHTML(hand[0]);
assert.match(preview(),/Riff<i class="plus">[+]/);
assert.match(preview(),/class="cost">0</);
for(const token of ['static pv-card','class="art"','class="cdesc"','class="ctype"','1/6']) assert(preview().includes(token));assert.match(preview(),/>16</);
S.freeTurn={};S.wet=true;S.energy=1;assert.match(preview(),/class="cost">3</);assert.match(preview(),/Brakuje 2 dB/);
S.wet=false;S.energy=3;S.foes=[{hp:12,def:{passive:'bpm'}}];S.playedTurn=4;
assert.match(preview(),/limit 4 kart/);S.foes=[];S.playedTurn=0;
function event(type,x=0,y=0,id=1,uid=1){
  const el={style:{},dataset:{uid},_x:0,_y:0,setPointerCapture(){},classList:{add(){},remove(){},toggle(){}}};
  handlers[type]({clientX:x,clientY:y,pointerId:id,button:0,target:{closest:()=>el},preventDefault(){}});
}
event('pointerdown');event('pointermove',90);assert.equal(S.selected,3);
event('pointerup',90,0,2);event('pointermove',300,-120);event('pointerup',300,-120);
assert.equal(S.selected,6);assert.deepEqual(played,[]);
event('pointerdown',0,0,1,6);event('pointermove',-160);assert.equal(S.selected,2);
event('pointercancel');assert.equal(S.selected,6);assert.deepEqual(played,[]);
event('pointerdown');event('pointermove',0,-110);event('pointerup',0,-110);assert.deepEqual(played,[1]);
S.selected=null;event('pointerdown');event('pointerup');assert.equal(S.selected,1);
event('pointerdown');event('pointerup');assert.deepEqual(played,[1,1]);
event('pointerdown');event('lostpointercapture');event('pointerup');assert.equal(played.length,2);
console.log('PASS modified cost, upgrade, damage, restrictions, browse, cancellation, second pointer, drag and tap');
