import { codedFrame,codedOrder } from './coded-motion.mjs';
import { sceneDefinitions,environment,foreground,personMarkup,splashMarkup } from './coded-art.mjs';
const NS='http://www.w3.org/2000/svg';
const group=(cls='')=>{const el=document.createElementNS(NS,'g');if(cls)el.setAttribute('class',cls);return el;};
const set=(el,name,value)=>el?.setAttribute(name,String(value));
const fixed=n=>Number(n.toFixed(3));
const familyColors=[['#d7862d','#6d372b','#e3c690','#c08d64'],['#724581','#372246','#eacb95','#687d67'],['#158a82','#134a50','#f7d79c','#2a7983'],['#dc674b','#8b3345','#e5c88d','#cabd9c'],['#3b6b8b','#20394e','#dfc18e','#50758a'],['#9e3b63','#4a1c43','#e4be82','#7b6274']];
/** The only clock is the scroll cursor. One persistent couple and six jointed relatives. */
export function createCodedStage(viewport,{reduced}){
 const root=document.createElement('div');root.className='reel-stage coded-stage';root.inert=true;root.setAttribute('aria-hidden','true');
 const svg=document.createElementNS(NS,'svg');svg.classList.add('coded-world');svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.innerHTML=sceneDefinitions;
 const camera=group('coded-camera'),background=group(),familyRoot=group('coded-family'),castRoot=group('coded-couple'),frontRoot=group();
 const slots=[0,1].map(()=>{const bg=group(),front=group();background.append(bg);frontRoot.append(front);return{bg,front,id:null};});
 camera.append(background,familyRoot,castRoot,frontRoot);svg.append(camera);
 function actor(key,options){const holder=group();holder.innerHTML=personMarkup(key,options);const node=holder.firstElementChild;const joints=Object.fromEntries([...node.querySelectorAll('[data-joint]')].map(el=>[el.dataset.joint,{el,base:el.getAttribute('transform')}]))
 ;return{node,joints,body:node.querySelector('[data-body]'),garland:node.querySelector('[data-garland]'),turmeric:node.querySelectorAll('[data-turmeric]'),dupatta:node.querySelector('[data-dupatta]'),book:node.querySelector('[data-sketchbook]'),camera:node.querySelector('[data-camera]'),turban:node.querySelector('[data-turban]'),shirt:node.querySelector('[data-shirt]'),necklace:node.querySelector('[data-necklace]'),lapel:node.querySelector('[data-lapel]'),bow:node.querySelector('[data-bow]'),stole:node.querySelector('[data-stole]')};}
 const couple=[actor('Moxali',{female:true}),actor('Meet',{female:false})];couple.forEach(a=>castRoot.append(a.node));
 const family=Array.from({length:6},(_,i)=>actor('relative-'+i,{female:i%2===0,elder:i<2,relative:true}));family.forEach(a=>familyRoot.append(a.node));
 const dust=group('coded-particles');
 dust.innerHTML=Array.from({length:38},(_,i)=>`<path data-particle="${i}" d="M-4 0q2-8 9-6 3 8-5 12Z" fill="${['#f1c176','#d54970','#e6ded0'][i%3]}" opacity=".7"/>`).join('');svg.append(dust);
 const splash=group();splash.innerHTML=splashMarkup();svg.append(splash);const splashNode=splash.firstElementChild;
 root.append(svg);viewport.prepend(root);
 let lastWidth=0,lastHeight=0;
 function paintActor(actor,data,colors,{wardrobe,relative=false}={}){
  const n=actor.node;set(n,'transform',`translate(${fixed(data.x)} ${fixed(data.y)}) scale(${fixed(data.scale)}) translate(-90 -470)`);
  set(n,'opacity',data.opacity??1);set(actor.body,'transform',`rotate(${fixed(data.turn||0)} 90 445)`);
  n.style.setProperty('--cloth',colors[0]);n.style.setProperty('--shade',colors[1]);n.style.setProperty('--accent',colors[2]);n.style.setProperty('--coat',colors[3]);n.style.setProperty('--coat-light','#'+colors[3].slice(1).match(/../g).map(v=>Math.min(255,parseInt(v,16)+22).toString(16).padStart(2,'0')).join(''));
  for(const [name,joint] of Object.entries(actor.joints))set(joint.el,'transform',`${joint.base} rotate(${fixed(data[name]||0)})`);
  actor.turmeric.forEach(el=>set(el,'opacity',data.handGlow||0));
  set(actor.garland,'opacity',relative?0:data.garland||0);
  set(actor.dupatta,'transform',`rotate(${fixed(-(data.skirt||0)*.6)} 116 145)`);
  const story=wardrobe==='meeting'||wardrobe==='travel';
  set(actor.book,'opacity',story?1:0);set(actor.camera,'opacity',story?1:0);
  set(actor.turban,'opacity',wardrobe==='wedding'||wardrobe==='royal'?1:0);
  set(actor.shirt,'opacity',wardrobe==='dance'?1:0);set(actor.necklace,'opacity',wardrobe==='dance'?0:1);set(actor.lapel,'opacity',wardrobe==='dance'?1:0);set(actor.bow,'opacity',wardrobe==='dance'?1:0);set(actor.stole,'opacity',wardrobe==='dance'?0:1);
 }
 function render({id,index,progress,next,nextOpacity=0,enabled=true}){
  root.hidden=!enabled;if(!enabled)return;
  const frame=codedFrame(index+progress,{width:innerWidth,height:innerHeight,reduced:reduced.matches});
  const W=frame.width,H=frame.height;
  if(W!==lastWidth||H!==lastHeight){set(svg,'viewBox',`0 0 ${W} ${H}`);slots.forEach(s=>s.id=null);lastWidth=W;lastHeight=H;}
  if(slots[1].id===id){[slots[0],slots[1]]=[slots[1],slots[0]];background.append(slots[0].bg,slots[1].bg);frontRoot.append(slots[0].front,slots[1].front);}
  function scenery(slot,key,opacity){
   if(!key){set(slot.bg,'opacity',0);set(slot.front,'opacity',0);return;}
   if(slot.id!==key){slot.id=key;slot.bg.innerHTML=environment(key,W,H);slot.front.innerHTML=foreground(key,W);slot.depths=[...slot.bg.querySelectorAll('[data-depth]')];slot.flames=[...slot.bg.querySelectorAll('[data-flame]'),...slot.front.querySelectorAll('[data-flame]')];slot.train=slot.bg.querySelector('[data-train]');slot.beams=slot.bg.querySelector('[data-beams]');slot.steam=slot.bg.querySelector('[data-steam]');}
   set(slot.bg,'opacity',opacity);set(slot.front,'opacity',opacity);
   const phase=frame.cursor;
   slot.depths.forEach((el,i)=>set(el,'transform',`translate(${fixed(frame.camera.pan*(i+1))} ${fixed(Math.sin(phase*.45)*(i+1)*2)})`));
   slot.flames.forEach((el,i)=>set(el,'transform',`skewX(${fixed(Math.sin(phase*35+i)*3)}) scale(1 ${fixed(1+Math.sin(phase*39+i)*.05)})`));
   set(slot.train,'transform',`translate(${fixed(frame.train)} 0)`);
   set(slot.beams,'transform',`rotate(${fixed(Math.sin(phase*4)*7)} ${W*.75} 210)`);
   set(slot.steam,'transform',`translate(0 ${fixed(-Math.sin(phase*8)*8)})`);
  }
  scenery(slots[0],id,1);scenery(slots[1],next,nextOpacity);
  // Same nodes and the same path survive every scene boundary; only materials interpolate.
  couple.forEach((actor,i)=>paintActor(actor,frame.people[i],frame.wardrobe.colors,{wardrobe:frame.wardrobe.style}));
  family.forEach((actor,i)=>paintActor(actor,frame.family[i],familyColors[i],{relative:true,wardrobe:frame.wardrobe.style}));
  set(castRoot,'opacity',index===0?.15:1);
  const z=frame.camera.scale,x=frame.camera.x,y=frame.camera.y;
  set(camera,'transform',`translate(${fixed(x)} ${fixed(y)}) scale(${fixed(z)}) translate(${fixed(-x)} ${fixed(-y)})`);
  set(dust,'opacity',reduced.matches?0:(index===9||index===11?.85:.25));
  [...dust.children].forEach((el,i)=>{const travel=frame.particles*(.4+(i%5)*.12),px=((i*97.71+Math.sin(frame.cursor+i)*30)%(W+60))-30,py=((i*53+travel)%1000)-80;set(el,'transform',`translate(${fixed(px)} ${fixed(py)}) rotate(${fixed(frame.cursor*100+i*37)}) scale(${frame.mobile?.55:1})`);});
  const amount=frame.splash;set(splashNode,'opacity',amount);set(splashNode,'transform',`translate(${W*.5} ${H*.49}) rotate(${fixed(-15+amount*20)}) scale(${fixed(.03+amount*Math.max(W,H)/240)})`);
  root.dataset.media='coded';root.dataset.shot=id;root.dataset.progress=progress.toFixed(5);root.dataset.cursor=frame.cursor.toFixed(5);root.dataset.splash=amount.toFixed(4);root.dataset.cast='persistent';root.dataset.characterMotion=reduced.matches?'reduced':'scroll';
 }
 return{render,hide(){root.hidden=true;}};
}
