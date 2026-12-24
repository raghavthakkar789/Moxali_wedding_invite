import {weddingConfig} from './event-config.mjs';
import {scrollFilmFrame,storyProgress} from './scroll-film-math.mjs';
export {scrollFilmFrame,storyProgress} from './scroll-film-math.mjs';

/** A single paused video decoder follows native scroll; there is no playback clock. */
export function createScrollDecoder(video,onFrame=()=>{}){
 let target=0,ready=false,disposed=false,callback=0;
 function announce(){if(!disposed)onFrame(video.currentTime);}
 function seek(){
  if(disposed||!ready||video.readyState<2||!Number.isFinite(video.duration)||video.seeking)return;
  const t=Math.min(target,Math.max(0,video.duration-.05));
  if(Math.abs(video.currentTime-t)<1/45){announce();return;}
  video.currentTime=t;
 }
 function settled(){
  if(disposed)return;
  if(video.requestVideoFrameCallback){
   if(callback)video.cancelVideoFrameCallback?.(callback);
   callback=video.requestVideoFrameCallback((now,metadata)=>{callback=0;if(!disposed)onFrame(metadata.mediaTime);});
  }else announce();
  seek();
 }
 function loaded(){ready=Number.isFinite(video.duration)&&video.duration>0;seek();}
 function emptied(){ready=false;}
 video.addEventListener('emptied',emptied);video.addEventListener('loadeddata',loaded);video.addEventListener('seeked',settled);
 if(video.readyState>=2)loaded();
 return{seek(time){target=Math.max(0,time);seek();},dispose(){disposed=true;video.removeEventListener('emptied',emptied);video.removeEventListener('loadeddata',loaded);video.removeEventListener('seeked',settled);if(callback)video.cancelVideoFrameCallback?.(callback);}};
}

export function initWeddingFilm(){
 const html=document.documentElement,reduced=matchMedia('(prefers-reduced-motion: reduce)');
 html.classList.remove('reference-edition','invitation-locked');html.classList.add('wedding-film-edition');
 for(const id of ['invitation','couple','families','first-meeting','journeys','memories','forever'])document.getElementById(id).hidden=true;
 const root=document.createElement('section');root.id='wedding-film';root.setAttribute('aria-label','Meet and Moxali wedding story');
 root.innerHTML=`<header class="film-cover"><span class="film-eyebrow">॥ શ્રી ગણેશાય નમઃ ॥</span><img src="assets/official-wedding-logo.jpg" alt="Meet & Moxali official wedding logo" class="film-official-logo"><p>With the blessings of our families</p><h1>Meet <i>&</i> Moxali</h1><p class="film-cover-date">25 — 26 January ${weddingConfig.year}</p><button class="film-open" type="button">Enter our wedding home <span aria-hidden="true">↓</span></button><span class="film-cover-hint">A story that unfolds as you scroll</span></header>
 <div class="film-scroll-journey" id="wedding-journey"><div class="film-sticky"><div class="film-viewport"><video class="film-motion" muted playsinline preload="auto" poster="assets/story-film/haveli.webp" aria-label="Animated haveli wedding journey, controlled by scrolling" disablepictureinpicture></video><div class="film-loading" role="status">Preparing the moving invitation…</div><p class="film-motion-note" hidden>Motion could not load. You can still read our invitation and explore every celebration below.</p></div><div class="film-caption"><img class="film-caption-logo" src="assets/official-wedding-logo.jpg" alt="Meet & Moxali"><div><span class="film-eyebrow">MEET & MOXALI · 25–26 JANUARY ${weddingConfig.year}</span><h2 class="film-chapter" aria-live="polite">The wedding home</h2><p class="film-description">The doors open to a beautiful beginning.</p></div></div><nav class="film-scroll-navigation" aria-label="Wedding story navigation"><span class="film-scroll-hint">Scroll to move through our story <b aria-hidden="true">↓</b></span><a href="#mandva">Explore celebrations ↘</a><div class="film-progress" role="progressbar" aria-label="Story progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div></nav></div></div>
 <details class="film-transcript"><summary>Read our wedding invitation</summary><div><p>With our families’ blessings, Meet and Moxali invite you to celebrate a lifetime of love and togetherness.</p><p>25–26 January ${weddingConfig.year} · SRK Resort & Fern.</p><p>Your presence makes our joy complete. Our next memory includes you.</p><a href="#mandva">View the celebration details ↓</a></div></details>`;
 document.querySelector('main').prepend(root);
 const journey=root.querySelector('.film-scroll-journey'),video=root.querySelector('video'),progress=root.querySelector('.film-progress'),loading=root.querySelector('.film-loading'),title=root.querySelector('.film-chapter'),description=root.querySelector('.film-description');
 const titles=['The wedding home','Welcome inside','Meet & Moxali','With our families','Our moments'];
 const descriptions=['The doors open to a beautiful beginning.','25–26 January '+weddingConfig.year+' · SRK Resort & Fern','Two hearts. One lifetime together.','Your presence makes our joy complete.','Our next memory includes you.'];
 let raf=0,chapter=-1,lastWanted=0,failed=false;
 const decoder=createScrollDecoder(video,time=>{root.dataset.decodedTime=time.toFixed(3);setCaption(time);});
 function setCaption(time){const c=time<8?0:time<12?1:time<20?2:time<24?3:4;if(c===chapter)return;chapter=c;root.dataset.chapter=String(c);title.textContent=titles[c];description.textContent=descriptions[c];}
 function render(){
  raf=0;const rect=journey.getBoundingClientRect(),p=reduced.matches?0:storyProgress(rect.top,rect.height,innerHeight),frame=scrollFilmFrame(p);
  root.dataset.scrollProgress=p.toFixed(5);root.dataset.targetTime=frame.time.toFixed(3);
  progress.setAttribute('aria-valuenow',String(Math.round(p*100)));progress.firstElementChild.style.transform=`scaleX(${p})`;
  if(!reduced.matches&&!failed){if(Math.abs(frame.time-lastWanted)>1/90||frame.time===0){lastWanted=frame.time;decoder.seek(frame.time);}}
  if(reduced.matches||failed)setCaption(frame.time);
  // Only the matching poster is used in the reduced-motion/static fallback.
  if(reduced.matches||failed)video.poster=`assets/story-film/${['haveli','entry','portraits','portraits','memories'][frame.chapter]}.webp`;
 }
 function request(){if(!raf)raf=requestAnimationFrame(render);}
 function loadMotion(){
  if(reduced.matches){loading.hidden=true;return;}
  if(!video.getAttribute('src')){
   video.src=matchMedia('(max-width:760px)').matches?'assets/story-film/journey-mobile.mp4':'assets/story-film/journey.mp4';
   video.load();
  }
 }
 video.addEventListener('loadeddata',()=>{loading.hidden=true;request();},{once:true});
 video.addEventListener('error',()=>{failed=true;loading.hidden=true;root.querySelector('.film-motion-note').hidden=false;video.removeAttribute('src');video.load();request();},{once:true});
 // Native back/forward scrolling is the sole controller. Never prevent wheel/touch events.
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)request();});
 reduced.addEventListener('change',()=>{if(reduced.matches){video.pause();video.removeAttribute('src');video.load();}else{failed=false;loadMotion();}request();});
 function openInvitation(){loadMotion();window.scrollTo({top:scrollY+journey.getBoundingClientRect().top,behavior:'instant'});request();return Promise.resolve();}
 root.querySelector('.film-open').onclick=()=>{document.querySelector('#background-music')?.play().catch(()=>{});openInvitation();};
 for(const image of document.querySelectorAll('.wedding-logo,.closing-wedding-emblem')){image.src='assets/official-wedding-logo.jpg';image.alt='Meet and Moxali official wedding logo';}
 for(const anchor of document.querySelectorAll('a[href="#invitation"]'))anchor.href='#wedding-film';
 loadMotion();window.__invitationAppReady=true;request();initHeritageMotion(reduced);
 return{openInvitation};
}

function initHeritageMotion(reduced){
 const targets=[...document.querySelectorAll('#selfie .keepsake-section-title,#blessings .keepsake-section-title,#gallery .keepsake-section-title,#event-details .event-detail-card,#venues .venue-card,#event-sections .scene-copy,#closing .scene-copy')];
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('heritage-arrived');observer.unobserve(entry.target);}},{threshold:.08,rootMargin:'0px 0px 30px'});
 targets.forEach(el=>{el.classList.add('heritage-arrival');observer.observe(el);});
 const images=[...document.querySelectorAll('#event-sections .scene-art img,#closing .scene-art img')];
 const active=new Set();let raf=0;
 function render(){raf=0;if(reduced.matches)return;for(const img of active){const rect=img.parentElement.getBoundingClientRect();const p=Math.max(-1,Math.min(1,(rect.top+rect.height/2-innerHeight/2)/innerHeight));img.style.transform=`translateY(${p*14}px) scale(1.045)`;}}
 function request(){if(!raf)raf=requestAnimationFrame(render);}
 const imageObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)active.add(entry.target);else active.delete(entry.target);}request();},{rootMargin:'10%'});
 images.forEach(img=>imageObserver.observe(img));window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 reduced.addEventListener('change',()=>{images.forEach(img=>img.style.removeProperty('transform'));request();});
}
