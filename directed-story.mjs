import { createFrameSequence } from './scroll-frames.mjs';
import { frameSequences } from './frame-sequences.mjs';
import { directedChapters,storyLength,storyFrame,chapterPosition } from './story-direction.mjs';
const layered=new Set(['journeys','forever','mandva','sangeet','carnival','wedding']);
const layerKey=id=>id==='carnival'?'haldi':id==='journeys'?'journey':id;
/** Original stage director inspired by the reference's motion structure, using only our artwork. */
export function createDirectedStory({reduced,requestRender}){
 const html=document.documentElement;
 const sources=directedChapters.map(c=>document.getElementById(c.id));
 const originals=sources.map(node=>({node,className:node.className,style:node.getAttribute('style')}));
 const shell=document.createElement('div');shell.id='directed-story';shell.className='directed-scroll';shell.hidden=true;
 sources[0].before(shell);
 shell.innerHTML='<div class="directed-sticky"><div class="directed-scenes"></div><div class="directed-cast" aria-hidden="true"><img alt=""><img alt=""></div><div class="directed-splash" aria-hidden="true"></div><div class="directed-controls"><span class="directed-chapter"></span><span class="directed-track" aria-hidden="true"><i></i></span><button class="directed-next" type="button">આગળનો અધ્યાય <span aria-hidden="true">↓</span></button></div></div>';
 const sticky=shell.firstElementChild,stage=sticky.querySelector('.directed-scenes'),cast=sticky.querySelector('.directed-cast'),splash=sticky.querySelector('.directed-splash'),button=sticky.querySelector('.directed-next'),label=sticky.querySelector('.directed-chapter'),bar=sticky.querySelector('.directed-track i');
 const slots=[...cast.children].map(image=>({image,key:null})),cache=new Map();let enabled=false,initialized=false,index=0,last=-1;
 const maps=sources.map((node,i)=>{
  let art=node.querySelector('.scene-art');
  const generated=!art;
  if(!art){art=document.createElement('div');art.className='scene-art directed-generated-art';art.setAttribute('aria-hidden','true');art.innerHTML=`<img src="assets/film/${directedChapters[i].poster}.webp" alt="" loading="lazy">`;node.prepend(art);}
  const image=art.querySelector('img'),background=new Image();background.className='directed-background';background.alt='';art.append(background);
  const sequence=createFrameSequence(art,{...frameSequences[directedChapters[i].id],mobileFit:['mandva','sangeet','carnival','wedding'].includes(directedChapters[i].id)?'contain':'cover',onReady:requestRender});
  return{node,art,image,background,sequence,generated,cards:[...node.querySelectorAll('.memory-card,.gallery-card,.blessing-card,.venue-card')],index:i};
 });
 function load(id){
  if(frameSequences[id]?.frames.length>1||!layered.has(id))return null;if(cache.has(id))return cache.get(id);
  const key=layerKey(id),plate=new Image(),people=new Image(),item={plate,people,ready:false,failed:false};cache.set(id,item);
  plate.src=`assets/directed/${key}-family.webp`;people.src=`assets/directed/${key}-couple.webp`;
  Promise.all([plate.decode(),people.decode()]).then(()=>{item.ready=true;requestRender();}).catch(()=>{item.failed=true;requestRender();});return item;
 }
 const bottom=document.querySelector('#selfie');
 function at(id,p=.24,{instant=false}={}){const top=shell.getBoundingClientRect().top+scrollY;window.scrollTo({top:top+(shell.offsetHeight-innerHeight)*chapterPosition(id,p),behavior:instant||reduced.matches?'instant':'smooth'});requestRender();}
 function sync(){
  const desired=!reduced.matches;if(initialized&&desired===enabled)return;
  const before=bottom.getBoundingClientRect().top;
  const inside=initialized&&(enabled?shell.getBoundingClientRect().top<=0&&shell.getBoundingClientRect().bottom>=innerHeight:originals.some(({node})=>{const r=node.getBoundingClientRect();return r.top<innerHeight/2&&r.bottom>innerHeight/2;}));
  let restore=index;if(!enabled&&inside)restore=Math.max(0,originals.findIndex(({node})=>{const r=node.getBoundingClientRect();return r.top<innerHeight/2&&r.bottom>innerHeight/2;}));
  enabled=desired;shell.hidden=!enabled;html.classList.toggle('directed-enabled',enabled);
  if(enabled){shell.style.height=`${(storyLength+1)*100}svh`;maps.forEach(({node})=>{node.classList.add('directed-frame');stage.append(node);});if(inside)at(directedChapters[restore].id,.24,{instant:true});}
  else{
   originals.forEach(({node,className,style})=>{node.className=className;if(style===null)node.removeAttribute('style');else node.setAttribute('style',style);node.inert=false;node.removeAttribute('aria-hidden');node.hidden=false;shell.before(node);});
   maps.forEach(({cards})=>cards.forEach(c=>{c.inert=false;c.removeAttribute('aria-hidden');c.style.removeProperty('opacity');c.style.removeProperty('visibility');}));
   html.classList.remove('directed-on');if(inside)sources[restore].scrollIntoView({behavior:'instant'});
  }
  if(initialized&&!inside)window.scrollBy({top:bottom.getBoundingClientRect().top-before,behavior:'instant'});
  initialized=true;last=-1;requestRender();
 }
 function paint(slot,id,opacity,frame){
  const item=load(id);slot.image.hidden=!item?.ready;if(!item?.ready)return;
  if(slot.key!==id){slot.key=id;slot.image.src=item.people.src;}
  const zoom=id==='mandva'&&directedChapters[frame.index].id==='mandva'?frame.backgroundScale/1.035:1;slot.image.style.transformOrigin=id==='mandva'?'86% 70%':'65% 86%';
  slot.image.style.opacity=opacity;slot.image.style.transform=`translate3d(${frame.castX}px,${frame.castY}px,0) rotate(${frame.castTurn}deg) scale(${frame.castScale*zoom})`;
 }
 function render(){
  if(!enabled)return;
  const r=shell.getBoundingClientRect();html.classList.toggle('directed-on',r.top<innerHeight*.5&&r.bottom>innerHeight*.5);if(r.top>innerHeight||r.bottom<0)return;
  const p=Math.max(0,Math.min(1,-r.top/Math.max(1,shell.offsetHeight-innerHeight))),f=storyFrame(p);index=f.index;
  shell.dataset.cursor=f.cursor.toFixed(6);shell.dataset.chapter=directedChapters[index].id;shell.dataset.progress=f.progress.toFixed(6);
  for(let n=Math.max(0,index-1);n<=Math.min(maps.length-1,index+2);n++)load(directedChapters[n].id);
  maps.forEach((scene,i)=>{
   const outgoing=i===index,incoming=i===index+1&&f.blend>0,visible=outgoing||incoming,interactive=i===(f.blend>.5?index+1:index);
   scene.node.hidden=!visible;const readable=interactive&&(outgoing?f.copyOpacity:0)>.1;scene.node.inert=!readable;scene.node.setAttribute('aria-hidden',String(!readable));if(!visible){if(i===index+1)scene.sequence.render(0);else scene.sequence.release();return;}
   const id=directedChapters[i].id,item=load(id),opacity=outgoing?1:f.blend;
   scene.node.style.removeProperty('opacity');scene.node.style.setProperty('--directed-alpha',opacity);scene.node.style.setProperty('--directed-copy',outgoing?f.copyOpacity:0);
   if(scene.sequence.available){scene.sequence.render(outgoing?.12+.88*Math.min(1,f.progress/.86):.12*f.blend);scene.node.classList.toggle('has-cinematic-frames',scene.art.dataset.frameState==='ready');}
   const scale=scene.sequence.available?1:outgoing?f.backgroundScale:1.035;scene.art.style.transformOrigin=id==='mandva'?'86% 70%':'65% center';scene.art.style.transform=`translate3d(${scene.sequence.available?0:outgoing?f.backgroundX:6}px,0,0) scale(${scale})`;
   scene.node.classList.toggle('has-directed-layers',Boolean(item?.ready));if(item?.ready&&scene.background.src!==item.plate.src)scene.background.src=item.plate.src;
   scene.image.loading='eager';
   scene.cards.forEach((card,c)=>{const active=innerWidth>760||c===f.card(scene.cards.length);card.inert=!active;card.setAttribute('aria-hidden',String(!active));card.style.visibility=active?'visible':'hidden';card.style.opacity=active?'1':'0';});
  });
  // These are persistent DOM slots; a scenery transition does not restart the subject's path.
  paint(slots[0],directedChapters[index].id,1-f.blend,f);if(directedChapters[index+1])paint(slots[1],directedChapters[index+1].id,f.blend,f);else slots[1].image.hidden=true;
  splash.style.opacity=f.splash;splash.style.transform=`scale(${.45+f.splash*1.25})`;splash.hidden=f.splash<.001;
  bar.style.transform=`scaleX(${p})`;button.disabled=false;button.dataset.last=String(index===maps.length-1);
  if(last!==index){label.textContent=`${String(index+1).padStart(2,'0')} / ${maps.length}`;last=index;}
 }
 button.addEventListener('click',()=>{if(index===maps.length-1){document.querySelector('#selfie').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});return;}const scene=maps[index],f=storyFrame(Math.max(0,Math.min(1,-shell.getBoundingClientRect().top/(shell.offsetHeight-innerHeight))));if(innerWidth<=760&&scene.cards.length>1&&f.card(scene.cards.length)<scene.cards.length-1)at(directedChapters[index].id,.08+(f.card(scene.cards.length)+1.5)/scene.cards.length*.78);else at(directedChapters[Math.min(index+1,maps.length-1)].id);});
 document.addEventListener('click',event=>{const a=event.target.closest('a[href^="#"]');if(!a||!enabled)return;const chapter=directedChapters.find(c=>'#'+c.id===a.getAttribute('href'));if(chapter){event.preventDefault();at(chapter.id);}});
 reduced.addEventListener('change',sync);sync();
 return{render};
}
