import {createScrollDecoder} from './wedding-film.mjs';
import {events} from './content.mjs';
import {translations} from './translations.mjs';
import {wardrobePlan} from './wardrobe-plan.mjs';
import {livingJourneyFrame} from './living-event-math.mjs';
const clamp=n=>Math.max(0,Math.min(1,n));
export const corridorFrame=livingJourneyFrame;
export function initHouseJourney(){
 const html=document.documentElement;html.classList.add('house-journey','pastel-300');
 const main=document.querySelector('main'),cover=main.querySelector('.pc-cover'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const rooms=['our-story','families','celebrations','gallery','selfie','blessings','venues'],features=[];
 for(const id of rooms){let content=main.querySelector('#'+id);if(!content)continue;if(id==='families'){const n=document.createElement('section');n.id=id;n.className='house-family-content';n.innerHTML=content.querySelector('.pc-family-paper').innerHTML;content=n;}content.classList.add('house-garden-pavilion');features.push(content);}
 const wordmark=document.querySelector('.pc-wordmark');if(wordmark){wordmark.href='#wedding-journey';wordmark.innerHTML='<img src="assets/official-wedding-logo.jpg" alt="Meet & Moxali">';}
 document.querySelector('.pc-menu-toggle')?.remove();document.querySelector('.pc-menu')?.remove();
 const tunnel=document.createElement('section');tunnel.id='wedding-journey';tunnel.className='house-film-journey';tunnel.setAttribute('aria-label','From our street, through our wedding home, to the garden');
 tunnel.innerHTML=`<div class="house-film-stage"><video class="house-film" muted playsinline preload="auto" poster="assets/illustrated-invite/poster-entrance-mobile.webp" aria-label="One continuous camera walk from the street through our furnished wedding home to the garden"></video><img class="house-home-still" alt="A quiet detail of our wedding home" hidden><button class="house-camera-toggle" type="button" aria-pressed="false">Pause motion</button><video class="house-event-film" muted playsinline loop preload="none" aria-label="The ceremony continues while the camera rests"></video><div class="house-film-shade"></div><div class="house-film-inscription"><span class="house-film-kicker">MEET & MOXALI / OUR WEDDING HOME</span><h2>Welcome<br><em>inside.</em></h2><p>Every door holds a little of our forever.</p></div><div class="house-event-details" hidden></div><div class="house-film-progress" role="progressbar" aria-label="Journey progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><span class="house-film-loading" role="status">Preparing your wedding home…</span></div>`;
 const stage=tunnel.querySelector('.house-film-stage');

 const arrival=document.createElement('div');arrival.className='house-arrival';arrival.innerHTML=cover.innerHTML;arrival.querySelector('picture')?.remove();arrival.querySelector('.pc-cover-shade')?.remove();arrival.querySelector('.pc-enter')?.remove();arrival.querySelector('.pc-cover-copy').insertAdjacentHTML('beforeend','<p class="house-scroll-cue">Scroll gently to open the doors ↓</p>');stage.append(arrival);
 const walk=document.createElement('div');walk.className='house-walk-space';walk.setAttribute('aria-hidden','true');
 const garden=document.createElement('section');garden.id='garden';garden.className='house-garden';garden.setAttribute('aria-label','Our garden gathering');garden.innerHTML='<header class="house-garden-welcome"><span class="pc-index">OUR GARDEN GATHERING</span><h2>Stay a little.<br><em>Make a memory.</em></h2><p>Our story brings us here, together. Discover the celebrations, meet our families, leave a blessing and take a little memory home.</p><nav class="garden-directory" aria-label="Explore our garden"><a href="#our-story">Our story</a><a href="#families">Our families</a><a href="#celebrations">Celebrations</a><a href="#gallery">Photographs</a><a href="#selfie">Photo studio</a><a href="#blessings">Leave a blessing</a><a href="#venues">Venues</a></nav><span class="house-garden-scroll">STAY, EXPLORE & CELEBRATE ↓</span></header><div class="house-garden-pavilions"></div><div class="house-garden-farewell"><p>With love, always.</p><span>Meet & Moxali</span><a href="#wedding-journey">Back to our front door ↑</a></div>';
 garden.querySelector('.house-garden-pavilions').append(...features);tunnel.append(walk,garden);main.replaceChildren(tunnel);
 const details=stage.querySelector('.house-event-details');
 const sentinel=document.createElement('span');sentinel.id='closing';sentinel.hidden=true;main.append(sentinel);
 const video=tunnel.querySelector('.house-film'),eventVideo=tunnel.querySelector('.house-event-film'),inscription=tunnel.querySelector('.house-film-inscription'),title=inscription.querySelector('h2'),text=inscription.querySelector('p'),progress=tunnel.querySelector('.house-film-progress'),status=tunnel.querySelector('.house-film-loading');
 let raf=0,liveEvent=null,inView=false,filmFailed=false,paused=false,heldFrame=null,targetMasterTime=0,decodedMasterTime=-1,loopFading=false,fadeTimer=0;
 const still=tunnel.querySelector('.house-home-still'),toggle=tunnel.querySelector('.house-camera-toggle');
 const mobile=()=>innerWidth<=760||innerHeight>innerWidth;let activeMobile=mobile();
 const isLoop=event=>event&&event.kind!=='image'&&event.kind!=='master';
 function syncEvent(){if((eventVideo.classList.contains('is-live')||loopFading)&&!paused&&inView&&!reduced.matches&&!document.hidden&&!document.querySelector('dialog[open]'))eventVideo.play().catch(()=>{});else eventVideo.pause();}
 function settleScene(){
  const target=Math.min(targetMasterTime,Number.isFinite(video.duration)?video.duration-.05:targetMasterTime);
  if(Math.abs(decodedMasterTime-target)>.09)return;
  if(isLoop(liveEvent)){if(eventVideo.readyState>=2&&!video.seeking){clearTimeout(fadeTimer);loopFading=false;eventVideo.classList.add('is-live');syncEvent();}}
  else if(eventVideo.classList.contains('is-live')){eventVideo.classList.remove('is-live');loopFading=true;clearTimeout(fadeTimer);fadeTimer=setTimeout(()=>{loopFading=false;syncEvent();},360);}
 }
 function showEvent(event){const image=event?.kind==='image';still.hidden=!image;if(image){still.src=event.image;still.style.objectPosition=event.position||'50% 50%';}
  if(event?.id!==liveEvent?.id){liveEvent=event;if(isLoop(event)&&!reduced.matches){clearTimeout(fadeTimer);loopFading=false;eventVideo.pause();eventVideo.classList.remove('is-live');eventVideo.src=`assets/illustrated-invite/${event.asset||event.id}-${mobile()?'mobile':'desktop'}.mp4`;eventVideo.load();}}
  settleScene();syncEvent();
 }
 eventVideo.addEventListener('loadeddata',settleScene);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncEvent();},{threshold:.1}).observe(stage);
 document.addEventListener('visibilitychange',syncEvent);
 new MutationObserver(syncEvent).observe(document.body,{attributes:true,attributeFilter:['class']});
 const decoder=createScrollDecoder(video,time=>{decodedMasterTime=time;tunnel.dataset.decodedTime=time.toFixed(3);settleScene();});
 function request(){if(!raf)raf=requestAnimationFrame(render);}
 function render(){
  raf=0;const rect=tunnel.getBoundingClientRect(),p=clamp(-rect.top/Math.max(1,stage.clientHeight+walk.offsetHeight)),frame=paused&&heldFrame?heldFrame:livingJourneyFrame(p);targetMasterTime=frame.time;showEvent(frame.event||frame.home);
  const position='50% 50%';video.style.objectPosition=position;eventVideo.style.objectPosition=position;
  const caption=frame.event||frame.home;
  if(caption){title.innerHTML=frame.event?caption.title.replace('<br>',' '):caption.title;text.textContent=caption.description;}
  else{title.innerHTML=frame.time<2?'Welcome<br><em>inside.</em>':frame.time>=25?'Our next memory<br><em>includes you.</em>':'A little further<br><em>into our forever.</em>';text.textContent=frame.time<2?'Every door holds a little of our forever.':frame.time>=25?'All our celebrations lead to a lifetime together.':'Follow the passage to our next celebration.';}
  tunnel.dataset.home=frame.home?.id||'';tunnel.dataset.event=frame.event?.id||'';
  arrival.style.opacity=String(1-clamp(p/.035));arrival.hidden=p>=.035;inscription.style.opacity=p<.035?'0':'1';
  details.hidden=!frame.event;
  if(frame.event&&details.dataset.event!==frame.event.id){const e=events.find(e=>e.id===frame.event.id),w=wardrobePlan[e.id];details.dataset.event=e.id;details.innerHTML=`<p class="house-event-label-date">${frame.event.description} · ${e.period==='સવાર'?'Morning':'Evening'}</p><p class="house-event-description">${translations[e.description]||e.description}</p><div class="house-dress-code"><span>DRESS CODE · ${translations[w.theme]||w.theme}</span><p><b>For her</b> ${w.women.map(l=>l.en).join(' / ')}</p><p><b>For him</b> ${w.men.map(l=>l.en).join(' / ')}</p></div>`;}
  tunnel.dataset.rest=String(frame.rest);tunnel.dataset.targetTime=frame.time.toFixed(3);tunnel.dataset.progress=p.toFixed(5);
  inscription.style.bottom='';
  if(frame.event){const q=clamp((p-frame.event.from)/(frame.event.to-frame.event.from)),fade=clamp((1-q)/.12);details.dataset.phase=q<.15?'intro':q<.45?'description':'outfits';details.style.setProperty('--label-date',String(clamp(q/.12)*fade));details.style.setProperty('--label-description',String(clamp((q-.15)/.18)*fade));details.style.setProperty('--label-outfits',String(clamp((q-.45)/.15)*fade));}

  progress.setAttribute('aria-valuenow',String(Math.round(p*100)));progress.firstElementChild.style.transform=`scaleX(${p})`;

  if(!reduced.matches&&!filmFailed)decoder.seek(frame.time);else{still.hidden=false;still.src=`assets/illustrated-invite/poster-${frame.event?.id||frame.home?.id||(frame.time>=27?'garden':'entrance')}-${mobile()?'mobile':'desktop'}.webp`;still.style.objectPosition=position;}
 }
 function load(){clearTimeout(fadeTimer);loopFading=false;eventVideo.classList.remove('is-live');eventVideo.pause();decodedMasterTime=-1;activeMobile=mobile();video.poster=`assets/illustrated-invite/poster-entrance-${mobile()?'mobile':'desktop'}.webp`;if(reduced.matches){status.hidden=true;return;}video.src=`assets/illustrated-invite/master-${mobile()?'mobile':'desktop'}.mp4`;video.load();}
 video.addEventListener('loadeddata',()=>{status.hidden=true;request();});video.addEventListener('error',()=>{filmFailed=true;clearTimeout(fadeTimer);loopFading=false;eventVideo.classList.remove('is-live');eventVideo.pause();status.textContent='Our invitation continues in the garden below.';status.hidden=false;});
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',()=>{if(activeMobile!==mobile()){liveEvent=null;eventVideo.pause();eventVideo.classList.remove('is-live');load();}request();},{passive:true});
 reduced.addEventListener('change',()=>{for(const v of[video,eventVideo]){v.pause();v.removeAttribute('src');v.load();}liveEvent=null;filmFailed=false;load();request();});
 toggle.onclick=()=>{paused=!paused;heldFrame=paused?livingJourneyFrame(Number(tunnel.dataset.progress)):null;toggle.textContent=paused?'Resume motion':'Pause motion';toggle.setAttribute('aria-pressed',String(paused));syncEvent();request();};
 const open=()=>{scrollTo({top:0,behavior:'instant'});request();return Promise.resolve();};window.__palaceInvitation.openInvitation=open;
 for(const card of garden.querySelectorAll('.pc-event-card')){const image=card.querySelector('.pc-event-picture img');if(image){const picture=document.createElement('picture'),source=document.createElement('source');source.media='(min-width:1000px)';source.srcset=`assets/illustrated-invite/poster-${card.id}-desktop.webp`;image.src=`assets/illustrated-invite/poster-${card.id}-mobile.webp`;image.before(picture);picture.append(source,image);}const e=events.find(e=>e.id===card.id),w=wardrobePlan[card.id];if(e&&w)card.querySelector('.pc-event-actions').insertAdjacentHTML('beforebegin',`<p>${translations[e.description]||e.description}</p><p class="house-garden-dress"><strong>Dress code</strong><br>For her: ${w.women.map(l=>l.en).join(' / ')}<br>For him: ${w.men.map(l=>l.en).join(' / ')}</p>`);}
 load();request();
}
