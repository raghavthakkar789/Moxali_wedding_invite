const clamp=value=>Math.max(0,Math.min(1,Number.isFinite(value)?value:0));
const ease=value=>{const t=clamp(value);return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
const stride=p=>[0,1,2,1][Math.floor(Math.max(0,p)*24)%4];
export const spriteSheets={couple:'wedding','first-meeting':'meeting',journeys:'travel',sangeet:'dance',wedding:'wedding'};

/** Deterministic world-space movement and actual pose changes, all scrubbed by scroll. */
export function characterScene(id,progress,{width=1440,height=900,mobile=false,reduced=false}={}) {
 const p=clamp(progress),w=Math.max(1,width),h=Math.max(1,height);
 const pair={x:0,y:0,scale:1,turn:0,opacity:1};
 if(reduced)return{actors:[],pair,petals:0};
 const small=mobile&&h<720;
 const floor=h*(mobile?.91:.90);
 const event=id==='sangeet'||id==='wedding';
 const size=h*(mobile?(small?(event?.31:.36):(event?.42:.46)):h<540?.64:.68);
 const home=mobile?[.34,.69]:[.57,.78];
 const actor=(row,x,pose,opacity=1,scale=1,feet=floor,turn=0)=>({row,x:x*w,feet,size,pose,opacity,scale,turn});
 let actors=[];
 const arrive=ease(p/.3);
 if(id==='couple') {
  actors=[actor(0,mix(-.2,home[0],arrive),p<.3?stride(p):3),actor(1,mix(1.2,home[1],ease((p-.035)/.3)),p<.335?stride(p+.05):3)];
  const leave=ease((p-.75)/.25);
  actors.forEach((a,i)=>{a.x+=leave*w*.1;a.scale=1-leave*.13;a.feet-=leave*h*.035;a.pose=leave>0?stride(p+i*.04):a.pose;});
  pair.opacity=0;
 } else if(id==='first-meeting') {
  const join=ease((p-.32)/.1);
  actors=[actor(0,mix(-.16,home[0],arrive),arrive<1?stride(p):3,1-join),actor(1,mix(1.16,home[1],arrive),arrive<1?stride(p+.03):3,1-join)];
  pair.opacity=join;pair.x=ease((p-.75)/.25)*w*.035;
 } else if(id==='journeys') {
  const travel=ease(p/.25),walk=clamp((p-.25)/.75);
  const base=mix(-.45,mobile?.22:.44,travel)+walk*(mobile?.72:.55);
  actors=[actor(0,base,stride(p),1,1-walk*.18,floor-walk*h*.07),actor(1,base+(mobile?.3:.2),stride(p+.045),1,1-walk*.18,floor-walk*h*.07)];
  pair.opacity=0;
 } else if(id==='sangeet') {
  const enter=ease(p/.2),dance=clamp((p-.2)/.7),angle=dance*Math.PI*5;
  const sway=Math.sin(angle)*(mobile?.045:.035);
  actors=[actor(0,mix(-.2,home[0],enter)+sway,stride(dance*.7),1,1,floor-Math.abs(Math.sin(angle))*h*.008,Math.sin(angle)*2.8),actor(1,mix(1.2,home[1],enter)-sway*.7,stride(dance*.7+.045),1,1,floor-Math.abs(Math.sin(angle+1))*h*.006,-Math.sin(angle)*1.8)];
  pair.opacity=0;
 } else if(id==='wedding') {
  const walk=ease(p/.38),join=ease((p-.46)/.12);
  actors=[actor(0,mix(-.3,home[0],walk),p<.38?stride(p):3,1-join),actor(1,mix(-.1,home[1],ease((p-.025)/.38)),p<.405?stride(p+.04):3,1-join)];
  const intoGarden=ease((p-.72)/.28);
  pair.opacity=join;pair.scale=1-intoGarden*.27;pair.y=-intoGarden*h*.07;pair.x=intoGarden*w*.035;
 } else if(id==='forever'||id==='mandva') {
  pair.x=(1-arrive)*w*(id==='mandva'?.08:-.1);pair.y=(1-arrive)*h*.045;pair.scale=.84+arrive*.16;pair.opacity=ease(p/.16);
 } else if(id==='carnival') {
  const sway=Math.sin(clamp((p-.28)/.6)*Math.PI*3);
  pair.x=(1-arrive)*w*.24+sway*w*.012;pair.y=-Math.abs(sway)*h*.008;pair.turn=sway*1.2;pair.opacity=ease(p/.13);
 } else if(id==='closing') {
  const farewell=ease((p-.52)/.48);
  pair.x=(1-arrive)*w*.15-farewell*w*.025;pair.scale=.9+arrive*.1-farewell*.18;pair.y=-farewell*h*.04;pair.opacity=ease(p/.13);
 }
 return{actors,pair,petals:id==='carnival'?ease((p-.28)/.25):0};
}
