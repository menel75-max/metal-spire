// Run from the repository root with node tests/mobile.cjs
const assert=require('node:assert/strict'),vm=require('node:vm');
const source=require('fs').readFileSync('index.html','utf8');
function section(a,b){
  const i=source.indexOf(a), j=source.indexOf(b,i);
  assert(i>=0&&j>i,a);return source.slice(i,j);
}
const context={S:null};
vm.runInNewContext(section('function handGeometry','function cardSize')+
  section('function fitMap','const mapResize')+
  section('function revealGeometry','let viewportFrame'),context);
let cases=0;
for(const [width,height] of [[320,568],[360,640],[360,800],[375,833],[390,844],[393,873],[412,915],[430,932],[480,960],[691,1536]]){
  const W=Math.min(480,width);
  for(const inset of [0,24,34]){
    let scene,amp;
    context.window={innerHeight:height+58,visualViewport:{height}};
    context.gameEl={clientWidth:W,clientHeight:height,style:{setProperty(k,v){
      if(k==='--visible-height')assert.equal(v,height+'px');
      else if(k==='--scene-height') scene=parseFloat(v);
      else if(k==='--amp-height') amp=parseFloat(v);
    }}};
    context.Weather={resize(){}};context.MenuFx={on:false};context.overlayEl={classList:{contains:()=>false}};
    context.$=()=>({});
    context.getComputedStyle=()=>({paddingTop:(8+inset)+'px'});
    context.syncViewport();
    const box=context.revealGeometry(W,scene,inset);
    assert(box.w<=224&&box.w<=W-24&&box.h===Math.round(box.w*1.45));
    assert(box.top>=inset&&box.top+box.h+24<=scene);
    assert(source.includes('#cardPreview,.eplay,.eplay.has-art,#cardPreview .pv-card{width:var(--reveal-w,224px);height:var(--reveal-h,325px)}'));
    const oldScene=Math.floor(Math.min(height*.525,Math.max(height*.5,height-78-W*.464-148)));
    assert.equal(scene+amp,oldScene+78); // existing hand room is conserved
    assert(amp>=98&&amp<=112);
    const rowArea=amp-5-11-4,mainRow=rowArea*1.52/2.52;
    assert(mainRow>=44);
    assert(W-26-18-Math.max(54,Math.min(72,(W-26)*.18))-Math.max(78,Math.min(110,(W-26)*.27))>=44);
    const bottom=height-scene-amp-38-inset;
    for(let n=1;n<=10;n++){
      const {mid,tilt,arc,y,cw,ch,step}=context.handGeometry(W,bottom,n);
      assert(y<=39&&cw>0);
      for(let i=0;i<n;i++){
        const f=mid?(i-mid)/mid:0,angle=tilt*f*Math.PI/180;
        for(const x of [-cw/2,cw/2])for(const dy of [-.85*ch,.15*ch]){
          const px=W/2+(i-mid)*step+x*Math.cos(angle)-dy*Math.sin(angle);
          const py=y+arc*f*f+.85*ch+x*Math.sin(angle)+dy*Math.cos(angle);
          assert(px>=0&&px<=W&&py>=0&&py<=bottom,JSON.stringify({W,height,inset,n,px,py,bottom}));
        }
      }
      cases++;
    }
    for(const act of [1,2])for(const panel of [160,230]){
      const ar=act===1?.75:.5625,space=height-48-46-15-19-inset-panel;
      const image={style:{}},box={clientWidth:W-20,clientHeight:space,style:{setProperty(k,v){box.clientHeight=Math.min(space,parseFloat(v))}}};
      context.overlayEl.querySelector=k=>k==='.tm-map'?box:image;
      context.fitMap(act);
      const w=parseFloat(image.style.width),h=parseFloat(image.style.height);
      assert(w<=W-20&&h<=space&&Math.abs(w/h-ar)<1e-6);
      cases++;
    }
  }
}
assert(source.includes("bg:'garaz',tint:0,weather:'rain'"));
console.log('PASS',cases,'portrait layout calculations, Garage rain setting');
