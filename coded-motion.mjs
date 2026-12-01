const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(n)?n:a));
const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
export const codedOrder=['invitation','couple','families','first-meeting','journeys','memories','forever','celebrations','mandva','sangeet','carnival','wedding','venues','gallery','blessings','closing'];
const palette={
 royal:['#ab1844','#490e30','#efb94e','#174c43'],meeting:['#d13375','#691441','#f4bc58','#24566b'],travel:['#d66031','#832741','#efd19a','#25476a'],haldi:['#eaaa49','#ac4b3c','#ffe6ac','#4b998d'],dance:['#285ec1','#172f68','#d7ecff','#182637'],wedding:['#b61438','#510b26','#f4c25e','#eee0bc']
};
const wardrobe=[[0,'royal'],[2.8,'meeting'],[3.8,'travel'],[5.8,'royal'],[7.8,'royal'],[8.8,'dance'],[9.8,'haldi'],[10.8,'wedding']];
function color(a,b,t){const rgb=s=>s.match(/\w\w/g).map(v=>parseInt(v,16));const x=rgb(a.slice(1)),y=rgb(b.slice(1));return '#'+x.map((v,i)=>Math.round(mix(v,y[i],t)).toString(16).padStart(2,'0')).join('');}
function clothes(cursor){let i=0;for(let n=1;n<wardrobe.length;n++){if(cursor<wardrobe[n][0])break;i=n;}const current=wardrobe[i][1],previous=wardrobe[Math.max(0,i-1)][1],t=ease((cursor-wardrobe[i][0])/.22);return{style:current,colors:palette[current].map((v,n)=>color(palette[previous][n],v,t))};}
const reading=new Set([2,5,7,12,13,14]);
/** One global camera and cast timeline. No clock-driven loops or scene entrance resets. */
export function codedFrame(cursor,{width=1440,height=900,reduced=false}={}){
 const c=clamp(cursor,0,16),index=Math.min(15,Math.floor(c)),p=c-index;
 const mobile=width/height<.85,W=Math.max(280,width/height*900),H=900;
 const home=mobile?[.39,.70]:[.655,.805];
 const anchors=[{at:0,x:home,size:mobile?300:520,feet:mobile?600:796}];
 for(let n=1;n<=16;n++){
  const plain=reading.has(Math.min(15,n));
  anchors.push({at:n+.16,x:plain?(mobile?[.16,.86]:[.57,.91]):home,size:plain?(mobile?180:310):(mobile?310:555),feet:plain?(mobile?700:816):(mobile?590:804)});
  anchors.push({at:n+.72,x:plain?(mobile?[.18,.84]:[.59,.90]):home.map(x=>x+(n===4?.065:.008)),size:plain?(mobile?180:310):(mobile?310:555),feet:plain?(mobile?700:816):(mobile?590:804)});
 }
 let k=0;for(let n=1;n<anchors.length;n++){if(c<anchors[n].at)break;k=n;}
 const a=anchors[k],b=anchors[Math.min(k+1,anchors.length-1)],t=ease((c-a.at)/(b.at-a.at||1));
 const size=mix(a.size,b.size,t),feet=mix(a.feet,b.feet,t),wardrobe=clothes(c);
 const dance=ease((c-8.93)/.16)*(1-ease((c-9.84)/.14));
 const walk=(ease((c-3.82)/.22)*(1-ease((c-4.85)/.2)))*1;
 const blessing=ease((c-8.12)/.18)*(1-ease((c-8.7)/.15));
 const haldi=ease((c-10.10)/.22)*(1-ease((c-10.78)/.15));
 const garland=ease((c-11.20)/.22)*(1-ease((c-11.72)/.18));
 const meet=ease((c-3.12)/.15)*(1-ease((c-3.72)/.15));
 const phase=c*Math.PI*8;
 const familyOpacity=ease((c-7.90)/.16)*(1-ease((c-11.83)/.17));
 const people=[0,1].map(row=>{
  const side=row===0?1:-1,beat=Math.sin(phase+row*.8),stride=Math.sin(c*Math.PI*14+row*.8)*walk;
  return{
   x:mix(a.x[row],b.x[row],t)*W+side*beat*dance*(mobile?9:19),y:feet-Math.abs(beat)*dance*9,
   scale:size/470,turn:reduced?0:side*beat*(dance*3+haldi*1.6),head:reduced?0:side*(meet*7+haldi*5+Math.sin(c*5)*1.7),
   skirt:reduced?0:beat*(dance*5+walk*2),leftLeg:reduced?0:stride*14,rightLeg:reduced?0:-stride*14,
   leftArm:reduced?12:12+stride*9+side*beat*dance*32-(row===1?garland*85:0),
   rightArm:reduced?-12:-12-stride*9-side*beat*dance*32+(row===0?garland*85:0),
   leftElbow:reduced?-8:-8-dance*(55+beat*22)-(row===1?garland*58:0)-blessing*35-(row===0?meet*52:0),
   rightElbow:reduced?8:8+dance*(55-beat*22)+(row===0?garland*58:0)+meet*38+haldi*28,
   handGlow:haldi,garland,
  };
 });
 const family=Array.from({length:6},(_,i)=>{
  const left=i%2===0,side=left?1:-1,rank=Math.floor(i/2),beat=Math.sin(phase+i*1.1);
  const xs=mobile?[.07,.96,.21,.84,.12,.91]:[.51,.96,.57,.91,.48,.995];
  // Two relatives lean toward the couple to apply haldi / offer blessings.
  const apply=(i===2||i===3)?haldi:0;
  const clap=i<4?dance:0;
  return{x:xs[i]*W+side*apply*(mobile?16:25)+beat*dance*6,y:mobile?610-rank*8:795-rank*16,scale:(mobile?(rank===1?260:220):430-rank*12)/470,
   turn:reduced?0:beat*dance*4+side*apply*8,head:side*(blessing*5+apply*9),
   leftArm:reduced?10:10+beat*dance*28-clap*(22+beat*23)+(!left?apply*130:blessing*30),rightArm:reduced?-10:-10-beat*dance*28+clap*(22+beat*23)-(left?apply*130:blessing*30),
   leftElbow:reduced?-8:-8-dance*(40+beat*16)+clap*(39+beat*6)+(!left?apply*30:0),rightElbow:reduced?8:8+dance*(40-beat*16)-clap*(39-beat*26)-(left?apply*30:0),
   leftLeg:0,rightLeg:0,skirt:beat*dance*3,handGlow:apply,opacity:familyOpacity*(mobile&&rank===2?.45:1)};
 });
 const zoom=index===8?ease((p-.74)/.26):index===9?1-ease(p/.20):0;
 return{cursor:c,index,progress:p,width:W,height:H,mobile,wardrobe,people,family,
  camera:{scale:reduced?1:1+zoom*6,x:W*.89,y:705,pan:reduced?0:Math.sin(c*.32)*8},
  particles:reduced?0:c*240,train:reduced?0:(c-4)*W*.42,garland,haldi,dance,blessing,
  splash:reduced?0:index===10?ease((p-.76)/.19):index===11?1-ease(p/.22):0};
}
