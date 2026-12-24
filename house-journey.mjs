import {createScrollDecoder} from './wedding-film.mjs';
import {livingJourneyFrame,walkthroughFrame} from './living-event-math.mjs';
const clamp=n=>Math.max(0,Math.min(1,n));
export const corridorFrame=livingJourneyFrame;
export function initHouseJourney(){
 const html=document.documentElement;html.classList.add('house-journey');
 const main=document.querySelector('main'),cover=main.querySelector('.pc-cover'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // Keep the original live controls and their listeners, now in the garden itself.
 const rooms=['our-story','families','celebrations','gallery','selfie','blessings','venues'];
 const garden=document.createElement('section');garden.id='garden';garden.className='house-garden';garden.setAttribute('aria-labelledby','garden-title');
 garden.innerHTML=`<header class="house-garden-welcome"><span class="pc-index">THE GARDEN / TOGETHER AT LAST</span><img src="assets/official-wedding-logo.jpg" alt="Meet & Moxali official wedding logo"><h2 id="garden-title">Stay a little.<br><em>Celebrate with us.</em></h2><p>Our story, our celebrations, and a place for your memories.<br>All here, in our wedding garden.</p><span class="house-garden-scroll">WANDER THROUGH THE GARDEN ↓</span></header><div class="house-garden-pavilions"></div><div class="house-garden-farewell"><p>With love, always.</p><span>Meet & Moxali</span><a href="#invitation">Walk through our home again ↑</a></div>`;
 for(const id of rooms){
  let content=main.querySelector('#'+id);if(!content)continue;
  if(id==='families'){const replacement=document.createElement('section');replacement.id='families';replacement.className='house-family-content';replacement.innerHTML=content.querySelector('.pc-family-paper').innerHTML;content=replacement;}
  content.classList.add('house-garden-pavilion');garden.querySelector('.house-garden-pavilions').append(content);
 }
 document.querySelector('.pc-menu-toggle')?.remove();document.querySelector('.pc-menu')?.remove();
 cover.className='house-arrival';cover.querySelector('picture')?.remove();cover.querySelector('.pc-cover-shade')?.remove();cover.querySelector('.pc-cover-border')?.remove();
 cover.querySelector('.pc-enter')?.replaceWith(Object.assign(document.createElement('p'),{className:'house-scroll-cue',textContent:'Scroll gently. The doors are open to you. ↓'}));
 const tunnel=document.createElement('section');tunnel.id='wedding-journey';tunnel.className='house-film-journey';tunnel.setAttribute('aria-label','From our street, through our wedding home, to the garden');
 tunnel.innerHTML=`<div class="house-film-stage"><video class="house-film" muted playsinline preload="auto" poster="assets/story-film/integrated-walk-poster.webp" aria-label="One continuous camera walk from the street through our furnished wedding home to the garden"></video><video class="house-event-film" muted playsinline loop preload="none" aria-label="The ceremony continues while the camera rests"></video><div class="house-film-shade"></div><div class="house-film-inscription"><span class="house-film-kicker">MEET & MOXALI / OUR WEDDING HOME</span><h2>Welcome<br><em>inside.</em></h2><p>Every door holds a little of our forever.</p></div><div class="house-film-progress" role="progressbar" aria-label="Journey progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><span class="house-film-loading" role="status">Preparing your wedding home…</span></div><div class="house-walk-space" aria-hidden="true"></div>`;
 const stage=tunnel.querySelector('.house-film-stage');stage.append(cover);tunnel.append(garden);main.replaceChildren(tunnel);
 const sentinel=document.createElement('span');sentinel.id='closing';sentinel.hidden=true;main.append(sentinel);
 const video=tunnel.querySelector('.house-film'),eventVideo=tunnel.querySelector('.house-event-film'),inscription=tunnel.querySelector('.house-film-inscription'),title=inscription.querySelector('h2'),text=inscription.querySelector('p'),progress=tunnel.querySelector('.house-film-progress'),status=tunnel.querySelector('.house-film-loading');
 let raf=0,liveEvent=null,inView=false,filmFailed=false;
 const mobile=()=>matchMedia('(max-width:760px)').matches;
 function syncEvent(){if(liveEvent&&inView&&!reduced.matches&&!document.hidden&&!document.querySelector('dialog[open]'))eventVideo.play().catch(()=>{});else eventVideo.pause();}
 function showEvent(event){
  if(event?.id!==liveEvent?.id){
   eventVideo.pause();eventVideo.classList.remove('is-live');liveEvent=event;
   if(event&&!reduced.matches){eventVideo.src=`assets/story-film/integrated-${event.id}${mobile()?'-mobile':''}.mp4`;eventVideo.load();}
  }
  if(liveEvent&&eventVideo.readyState>=2)eventVideo.classList.add('is-live');syncEvent();
 }
 eventVideo.addEventListener('loadeddata',()=>{if(liveEvent){eventVideo.classList.add('is-live');syncEvent();}});
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncEvent();},{threshold:.1}).observe(stage);
 document.addEventListener('visibilitychange',syncEvent);
 new MutationObserver(syncEvent).observe(document.body,{attributes:true,attributeFilter:['class']});
 const decoder=createScrollDecoder(video,time=>{tunnel.dataset.decodedTime=time.toFixed(3);});
 function request(){if(!raf)raf=requestAnimationFrame(render);}
 function render(){
  raf=0;const rect=tunnel.getBoundingClientRect(),distance=tunnel.querySelector('.house-walk-space').offsetHeight,p=clamp(-rect.top/Math.max(1,distance)),frame=walkthroughFrame(p),gardenView=-rect.top>distance;
  showEvent(!gardenView?frame.event:null);
  cover.style.opacity=String(frame.arrivalOpacity);cover.inert=frame.arrivalOpacity<.1;
  inscription.style.opacity=gardenView?'0':frame.entrance?String(clamp((p-.09)/.025)):'1';
  const caption=frame.event||frame.home;
  if(caption){title.innerHTML=caption.title;text.textContent=caption.description;}
  else{title.innerHTML=frame.entrance?'Welcome<br><em>inside.</em>':frame.garden?'Our next memory<br><em>includes you.</em>':'A little further<br><em>into our forever.</em>';text.textContent=frame.entrance?'Come through. Our home is your home.':frame.garden?'Scroll into the garden. There is so much more to share.':'Follow the passage to our next celebration.';}
  tunnel.dataset.home=frame.home?.id||'';tunnel.dataset.event=liveEvent?.id||'';tunnel.dataset.rest=String(frame.rest);tunnel.dataset.targetTime=frame.time.toFixed(3);tunnel.dataset.progress=p.toFixed(5);tunnel.dataset.entrance=String(frame.entrance);
  progress.setAttribute('aria-valuenow',String(Math.round(p*100)));progress.firstElementChild.style.transform=`scaleX(${p})`;progress.hidden=gardenView;
  document.querySelector('.pc-chrome').classList.toggle('house-garden-chrome',gardenView);
  if(!reduced.matches&&!filmFailed)decoder.seek(frame.time);
 }
 function load(){if(reduced.matches){status.hidden=true;return;}video.src=`assets/story-film/integrated-walk-${mobile()?'mobile':'desktop'}.mp4`;video.load();}
 video.addEventListener('loadeddata',()=>{status.hidden=true;request();});video.addEventListener('error',()=>{filmFailed=true;status.textContent='Our invitation continues in the garden below.';status.hidden=false;});
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 reduced.addEventListener('change',()=>{for(const v of[video,eventVideo]){v.pause();v.removeAttribute('src');v.load();}liveEvent=null;filmFailed=false;load();request();});
 window.__palaceInvitation.openInvitation=()=>{scrollTo({top:innerHeight*.4,behavior:'instant'});document.querySelector('#background-music')?.play().catch(()=>{});request();return Promise.resolve();};
 load();request();
}
