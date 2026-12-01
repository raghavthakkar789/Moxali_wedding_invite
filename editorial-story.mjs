const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
/** Native reading flow, with small scroll-bound camera moves on the original realistic imagery. */
export function initEditorialStory(){
 const html=document.documentElement,button=document.querySelector('#open-invitation');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const scenes=[...document.querySelectorAll('[data-scene]')];
 const active=new Set();let raf=0,opened=false,opening=null;
 const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');progress.innerHTML='<i></i>';document.body.append(progress);
 const bar=progress.firstElementChild;
 const images=scenes.map(scene=>({scene,image:scene.querySelector('.scene-art img')}));
 const request=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(render);};
 function render(){
  raf=0;const H=innerHeight,full=html.scrollHeight-H;
  const frames=images.filter(({scene,image})=>image&&active.has(scene)).map(({scene,image})=>({image,rect:scene.getBoundingClientRect()}));
  for(const {image,rect} of frames){const p=clamp((H/2-rect.top)/(H+rect.height),-.5,1);image.style.transform=reduced.matches?'none':`translate3d(0,${(p*18).toFixed(2)}px,0) scale(1.045)`;}
  bar.style.transform=`scaleX(${clamp(scrollY/Math.max(1,full),0,1)})`;
  html.classList.toggle('has-scrolled',scrollY>70);
 }
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)active.add(entry.target);else active.delete(entry.target);}request();},{rootMargin:'15% 0px'});
 scenes.forEach(scene=>observer.observe(scene));
 // Copy stays visible without a timer; only small camera transforms follow native scroll.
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
