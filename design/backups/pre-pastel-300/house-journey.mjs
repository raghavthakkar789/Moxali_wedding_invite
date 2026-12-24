import {createScrollDecoder} from './wedding-film.mjs';
import {livingJourneyFrame} from './living-event-math.mjs';
const clamp=n=>Math.max(0,Math.min(1,n));
export const corridorFrame=livingJourneyFrame;
export function initHouseJourney(){
 const html=document.documentElement;html.classList.add('house-journey');
 const main=document.querySelector('main'),cover=main.querySelector('.pc-cover'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const rooms=['our-story','families','celebrations','gallery','selfie','blessings','venues'],dialogs=new Map();
 for(const id of rooms){let content=main.querySelector('#'+id);if(!content)continue;if(id==='families'){const n=document.createElement('section');n.id=id;n.className='house-family-content';n.innerHTML=content.querySelector('.pc-family-paper').innerHTML;content=n;}const dialog=document.createElement('dialog');dialog.className='house-room-dialog';dialog.setAttribute('aria-label',id.replaceAll('-',' '));dialog.innerHTML='<div class="house-room-chrome"><span>MEET & MOXALI</span><button type="button" aria-label="Return to the invitation">×</button></div><div class="house-room-interior palace-main"></div>';dialog.querySelector('.house-room-interior').append(content);dialog.querySelector('button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));document.body.append(dialog);dialogs.set(id,dialog);}
 const tunnel=document.createElement('section');tunnel.id='wedding-journey';tunnel.className='house-film-journey';tunnel.setAttribute('aria-label','From our street, through our wedding home, to the garden');
 tunnel.innerHTML=`<div class="house-film-stage"><video class="house-film" muted playsinline preload="auto" poster="assets/story-film/living-rooms-poster.webp" aria-label="One continuous camera walk from the street through our furnished wedding home to the garden"></video><img class="house-home-still" alt="A quiet detail of our wedding home" hidden><button class="house-camera-toggle" type="button" aria-pressed="false">Pause motion</button><video class="house-event-film" muted playsinline loop preload="none" aria-label="The ceremony continues while the camera rests"></video><div class="house-film-shade"></div><div class="house-film-inscription"><span class="house-film-kicker">MEET & MOXALI / OUR WEDDING HOME</span><h2>Welcome<br><em>inside.</em></h2><p>Every door holds a little of our forever.</p></div><div class="house-film-progress" role="progressbar" aria-label="Journey progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><span class="house-film-loading" role="status">Preparing your wedding home…</span></div>`;
 const stage=tunnel.querySelector('.house-film-stage');main.replaceChildren(cover,tunnel);
 const sentinel=document.createElement('span');sentinel.id='closing';sentinel.hidden=true;main.append(sentinel);
 const video=tunnel.querySelector('.house-film'),eventVideo=tunnel.querySelector('.house-event-film'),inscription=tunnel.querySelector('.house-film-inscription'),title=inscription.querySelector('h2'),text=inscription.querySelector('p'),progress=tunnel.querySelector('.house-film-progress'),status=tunnel.querySelector('.house-film-loading');
 let raf=0,liveEvent=null,inView=false,filmFailed=false,paused=false,heldFrame=null;
 const still=tunnel.querySelector('.house-home-still'),toggle=tunnel.querySelector('.house-camera-toggle');
 const mobile=()=>matchMedia('(max-width:760px)').matches;
 function syncEvent(){if(liveEvent&&liveEvent.kind!=='image'&&!paused&&inView&&!reduced.matches&&!document.hidden&&!document.querySelector('dialog[open]'))eventVideo.play().catch(()=>{});else eventVideo.pause();}
 function showEvent(event){const image=event?.kind==='image';still.hidden=!image;if(image){still.src=event.image;still.style.objectPosition=event.position||'50% 50%';}if(event?.id!==liveEvent?.id){eventVideo.pause();eventVideo.classList.remove('is-live');liveEvent=event;if(event&&!image&&!reduced.matches){eventVideo.src=`assets/story-film/${event.asset||'live-'+event.id}${mobile()?'-mobile':''}.mp4`;eventVideo.load();}}if(event&&!image&&eventVideo.readyState>=2)eventVideo.classList.add('is-live');syncEvent();}
 eventVideo.addEventListener('loadeddata',()=>{if(liveEvent&&liveEvent.kind!=='image'){eventVideo.classList.add('is-live');syncEvent();}});
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncEvent();},{threshold:.1}).observe(stage);
 document.addEventListener('visibilitychange',syncEvent);
 new MutationObserver(syncEvent).observe(document.body,{attributes:true,attributeFilter:['class']});
 const decoder=createScrollDecoder(video,time=>{tunnel.dataset.decodedTime=time.toFixed(3);});
 function request(){if(!raf)raf=requestAnimationFrame(render);}
 function render(){
  raf=0;const rect=tunnel.getBoundingClientRect(),p=clamp(-rect.top/Math.max(1,rect.height-innerHeight)),frame=paused&&heldFrame?heldFrame:livingJourneyFrame(p);showEvent(frame.event||frame.home);
  const caption=frame.event||frame.home;
  if(caption){title.innerHTML=caption.title;text.textContent=caption.description;}
  else{title.innerHTML=frame.time<2?'Welcome<br><em>inside.</em>':frame.time>=25?'Our next memory<br><em>includes you.</em>':'A little further<br><em>into our forever.</em>';text.textContent=frame.time<2?'Every door holds a little of our forever.':frame.time>=25?'All our celebrations lead to a lifetime together.':'Follow the passage to our next celebration.';}
  tunnel.dataset.home=frame.home?.id||'';tunnel.dataset.event=liveEvent?.id||'';tunnel.dataset.rest=String(frame.rest);tunnel.dataset.targetTime=frame.time.toFixed(3);tunnel.dataset.progress=p.toFixed(5);
  progress.setAttribute('aria-valuenow',String(Math.round(p*100)));progress.firstElementChild.style.transform=`scaleX(${p})`;

  if(!reduced.matches&&!filmFailed)decoder.seek(frame.time);
 }
 function load(){if(reduced.matches){status.hidden=true;return;}video.src=`assets/story-film/living-rooms-${mobile()?'mobile':'desktop'}.mp4`;video.load();}
 video.addEventListener('loadeddata',()=>{status.hidden=true;request();});video.addEventListener('error',()=>{filmFailed=true;status.textContent='Our invitation continues in the garden below.';status.hidden=false;});
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 reduced.addEventListener('change',()=>{for(const v of[video,eventVideo]){v.pause();v.removeAttribute('src');v.load();}liveEvent=null;filmFailed=false;load();request();});
 toggle.onclick=()=>{paused=!paused;heldFrame=paused?livingJourneyFrame(Number(tunnel.dataset.progress)):null;toggle.textContent=paused?'Resume motion':'Pause motion';toggle.setAttribute('aria-pressed',String(paused));syncEvent();request();};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const dialog=dialogs.get(a.getAttribute('href').slice(1));if(dialog){e.preventDefault();document.querySelector('.pc-menu')?.close();dialog.showModal();document.body.classList.add('dialog-open');dialog.scrollTop=0;}});
 const open=()=>{scrollTo({top:scrollY+tunnel.getBoundingClientRect().top,behavior:'instant'});request();return Promise.resolve();};cover.querySelector('.pc-enter').onclick=open;window.__palaceInvitation.openInvitation=open;
 load();request();
}
