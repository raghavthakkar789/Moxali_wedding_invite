import { createCinematicEffects } from './cinematic-effects.mjs';
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
/** Native reading flow, with small scroll-bound camera moves on the original realistic imagery. */
export function initEditorialStory(){
 const html=document.documentElement,button=document.querySelector('#open-invitation');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const scenes=[...document.querySelectorAll('[data-scene]')];
 const active=new Set();let raf=0,opened=false,opening=null;
 const effects=(()=>{try{return createCinematicEffects({reduced});}catch{return{render(){},available:false};}})();
 const pointer={x:0,y:0},target={x:0,y:0};
 const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');progress.innerHTML='<i></i>';document.body.append(progress);
 const bar=progress.firstElementChild;
 const images=scenes.map(scene=>({scene,image:scene.querySelector('.scene-art img'),art:scene.querySelector('.scene-art')}));
 const request=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(render);};
 function render(){
  raf=0;const H=innerHeight,full=html.scrollHeight-H;
  const frames=images.filter(({scene,image})=>image&&active.has(scene)).map(({scene,image,art})=>({image,id:scene.id,rect:art.getBoundingClientRect()}));
  pointer.x+=(target.x-pointer.x)*.12;pointer.y+=(target.y-pointer.y)*.12;
  if(Math.abs(target.x-pointer.x)+Math.abs(target.y-pointer.y)>.002&&!reduced.matches)request();
  for(const {image,rect} of frames){const p=clamp((H/2-rect.top)/(H+rect.height),-.5,1);image.style.transform=reduced.matches?'none':`perspective(1600px) translate3d(${(pointer.x*2).toFixed(2)}px,${(p*28+pointer.y*2).toFixed(2)}px,0) rotateX(${(-pointer.y*.35).toFixed(3)}deg) rotateY(${(pointer.x*.45).toFixed(3)}deg) scale(1.055)`;}
  effects.render(frames,{phase:scrollY/Math.max(1,H)*1.7,pointer});
  bar.style.transform=`scaleX(${clamp(scrollY/Math.max(1,full),0,1)})`;
  html.classList.toggle('has-scrolled',scrollY>70);
 }
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)active.add(entry.target);else active.delete(entry.target);}request();},{rootMargin:'15% 0px'});
 scenes.forEach(scene=>observer.observe(scene));
 // Copy stays visible without a timer; only small camera transforms follow native scroll.
 window.addEventListener('pointermove',event=>{if(event.pointerType==='touch'||reduced.matches)return;target.x=(event.clientX/innerWidth-.5)*2;target.y=(event.clientY/innerHeight-.5)*2;request();},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{target.x=0;target.y=0;request();});
 // Dialogs must remain free of decorative GPU effects.
 const dialogs=new MutationObserver(request);document.querySelectorAll('dialog').forEach(dialog=>dialogs.observe(dialog,{attributes:true,attributeFilter:['open']}));dialogs.observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)request();});reduced.addEventListener('change',()=>{images.forEach(({image})=>{if(image)image.style.transform='none';});request();});
 if('scrollRestoration' in history)history.scrollRestoration='manual';window.scrollTo({top:0,behavior:'instant'});
 html.classList.add('invitation-locked');
 const keepAtCover=()=>{if(!opened)window.scrollTo({top:0,behavior:'instant'});};
 window.addEventListener('scroll',keepAtCover,{passive:true});
 // Opening is finite and cancel-safe; subsequent navigation always uses native scrolling.
 function openInvitation(){
  if(opened){document.querySelector('#couple').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});return Promise.resolve();}
  if(opening)return opening;
  opened=true;html.classList.remove('invitation-locked');html.classList.add('invitation-opened');
  window.removeEventListener('scroll',keepAtCover);
  button.classList.add('is-opened');
  opening=Promise.resolve().then(()=>{document.querySelector('#couple').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});request();});
  return opening;
 }
 document.querySelector('.skip-link').addEventListener('click',()=>{if(!opened){opened=true;html.classList.remove('invitation-locked');window.removeEventListener('scroll',keepAtCover);}});
 html.classList.add('editorial-ready');window.__invitationAppReady=true;request();
 return{openInvitation};
}
