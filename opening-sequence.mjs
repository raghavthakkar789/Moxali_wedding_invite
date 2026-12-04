import {createBookMemory} from './book-memory.mjs';
import {trackedCard,projectCard,quadMatrix} from './card-projection.mjs';
import { createFrameSequence } from './scroll-frames.mjs';
import { frameSequences } from './frame-sequences.mjs';
import { openingFrame,portalBounds } from './opening-math.mjs';
const clamp=n=>Math.max(0,Math.min(1,n));
/** One sticky stage, textured hinged objects and separately registered photographic layers. */
export function createOpeningSequence({reduced,requestRender}){
 const html=document.documentElement;
 const sources=['invitation','couple','families','first-meeting'].map(id=>document.getElementById(id));
 const originals=sources.map(node=>({node,classes:node.className,children:[...node.childNodes]}));
 const copies=sources.map(node=>node.querySelector('.hero-copy,.scene-copy,.family-frame'));
 const shell=document.createElement('div');shell.id='opening-sequence';shell.className='opening-scroll';shell.hidden=true;
 sources[0].before(shell);
 shell.innerHTML=`<div class="opening-sticky"><div class="opening-view">
 <div class="opening-court" aria-hidden="true"><img src="assets/opening/haveli-court.webp" alt="" fetchpriority="high"></div>
 <div class="invitation-carrier"><div class="invitation-object"><div class="paper-edge edge-left" aria-hidden="true"></div><div class="paper-edge edge-bottom" aria-hidden="true"></div><div class="invitation-paper"><header class="paper-heading"><span>શુભ લગ્નનું આમંત્રણ</span><strong lang="en">Moxali <i>&</i> Meet</strong><b aria-hidden="true">✧</b></header><div class="paper-messages"></div><div class="paper-date" lang="en">25 — 26 January <span>Jaipur</span></div><span class="paper-window-label">જ્યાંથી અમારી વાર્તા શરૂ થઈ</span></div></div></div>
 <div class="meetup-panel"><div class="meetup-pictures" aria-hidden="true"><img class="meetup-back" src="assets/opening/meetup-background.webp" alt="" decoding="async"><img class="meetup-people" src="assets/opening/meetup-couple.webp" alt="" decoding="async"></div><div class="meetup-shade" aria-hidden="true"></div><div class="meetup-copy-place"></div></div>
 <div class="haveli-gate" aria-hidden="true"><div class="gate-depth"><div class="haveli-leaf leaf-left"><span class="door-front"></span><span class="door-back"></span><span class="door-thickness"></span><span class="door-handle"><i></i></span></div><div class="haveli-leaf leaf-right"><span class="door-front"></span><span class="door-back"></span><span class="door-thickness"></span><span class="door-handle"><i></i></span></div></div></div>
 <div class="opening-arch" aria-hidden="true"><picture><source media="(max-width:700px)" srcset="assets/opening/foreground-arch-mobile.webp"><img src="assets/opening/foreground-arch.webp" alt=""></picture></div>
 <div class="opening-warmth" aria-hidden="true"></div>
 </div><div class="opening-navigation"><span class="opening-caption">હવેલીમાં આપનું સ્વાગત છે</span><span class="opening-track" aria-hidden="true"><i></i></span><span>સ્ક્રોલ કરીને પધારો <b aria-hidden="true">↓</b></span></div><p class="opening-announcement sr-only" aria-live="polite"></p></div>`;
 const view=shell.querySelector('.opening-view'),paper=shell.querySelector('.invitation-object'),messages=shell.querySelector('.paper-messages'),panel=shell.querySelector('.meetup-panel');
 const gate=shell.querySelector('.haveli-gate'),left=gate.querySelector('.leaf-left'),right=gate.querySelector('.leaf-right'),arch=shell.querySelector('.opening-arch'),court=shell.querySelector('.opening-court');
 const people=shell.querySelector('.meetup-people'),back=shell.querySelector('.meetup-back'),nav=shell.querySelector('.opening-navigation'),caption=shell.querySelector('.opening-caption'),bar=shell.querySelector('.opening-track i');
 const film=document.createElement('div');film.className='opening-film';view.append(film);
 const registerBook=createBookMemory(view);
 let registerCard=()=>{};
 const openingFilm=createFrameSequence(film,{...frameSequences.opening,focus:.5,onFrame:frame=>{registerCard(frame);registerBook(frame);},onReady:()=>{shell.classList.add('has-cinematic-opening');requestRender();}});
 const filmCopy=document.createElement('div');filmCopy.className='card-registration';filmCopy.hidden=true;filmCopy.innerHTML='<div class="card-ink"><span class="ink-ornament" aria-hidden="true">✧</span><p class="ink-eyebrow">શુભ લગ્નનું આમંત્રણ</p><p class="ink-names" lang="en">Moxali <i>&</i> Meet</p><h2>પ્રેમથી પધારજો.</h2><p class="ink-welcome">આપના પ્રેમ અને આશીર્વાદ સાથે<br>અમારા નવા અધ્યાયની શરૂઆત.</p><p class="ink-date" lang="en">25 — 26 January 2027</p></div><div class="card-source-copy sr-only"></div>';view.append(filmCopy);
 registerCard=({index,width,height,mobile})=>{const quad=trackedCard(index);filmCopy.hidden=!quad;if(!quad)return;const points=projectCard(quad,{width,height,mobile,frame:index});filmCopy.querySelector('.card-ink').style.transform=`matrix3d(${quadMatrix(points).join(',')})`;filmCopy.dataset.frame=String(index);};
 const sequence=createFrameSequence(shell.querySelector('.meetup-pictures'),frameSequences.meetup);
 const next=document.querySelector('#journeys');let enabled=false,initialized=false,lastChapter=null,progress=0;
 const stages={doors:'હવેલીમાં આપનું સ્વાગત છે',invitation:'પ્રેમથી મોકલેલું આમંત્રણ','entering-meetup':'એક યાદમાં પધારો',meetup:'જ્યાંથી વાત શરૂ થઈ'};
 function phaseAtScroll(){const r=shell.getBoundingClientRect();return clamp(-r.top/Math.max(1,shell.offsetHeight-innerHeight));}
 function at(p,{smooth=true}={}){const top=shell.getBoundingClientRect().top+scrollY;window.scrollTo({top:top+(shell.offsetHeight-innerHeight)*p,behavior:smooth&&!reduced.matches?'smooth':'instant'});requestRender();}
 function syncMode(){
  const desired=!reduced.matches;if(initialized&&desired===enabled)return;
  const anchor=()=>{const stage=document.querySelector('#directed-story');return stage&&!stage.hidden?stage:next;};
  const before=anchor().getBoundingClientRect().top;
  const inOpening=initialized&&(enabled?shell.getBoundingClientRect().top<=0&&shell.getBoundingClientRect().bottom>=innerHeight:originals.some(({node})=>{const r=node.getBoundingClientRect();return r.top<innerHeight/2&&r.bottom>innerHeight/2;}));
  const last=enabled?phaseAtScroll():Math.max(0,originals.findIndex(({node})=>{const r=node.getBoundingClientRect();return r.top<innerHeight/2&&r.bottom>innerHeight/2;}));
  enabled=desired;shell.hidden=!enabled;html.classList.toggle('opening-sequence-enabled',enabled);
  if(enabled){
   originals.forEach(({node},i)=>{node.replaceChildren(copies[i]);node.className=i===0?'opening-cover':i===3?'opening-meetup-copy':'opening-chapter';node.inert=false;node.removeAttribute('aria-hidden');});
   view.prepend(sources[0]);(openingFilm.available?filmCopy.querySelector('.card-source-copy'):messages).append(sources[1],sources[2]);shell.querySelector('.meetup-copy-place').append(sources[3]);
   if(inOpening)at([0,.36,.51,.88][last]||0,{smooth:false});
  }else{
   originals.forEach(({node,classes,children})=>{node.replaceChildren(...children);node.className=classes;node.style.removeProperty('opacity');node.style.removeProperty('transform');node.style.removeProperty('visibility');node.inert=false;node.removeAttribute('aria-hidden');shell.before(node);});
   html.classList.remove('opening-on');
   if(inOpening){const index=last<.29?0:last<.44?1:last<.68?2:3;sources[index].scrollIntoView({behavior:'instant'});}
  }
  if(initialized&&!inOpening)window.scrollBy({top:anchor().getBoundingClientRect().top-before,behavior:'instant'});
  initialized=true;lastChapter=null;requestRender();
 }
 function visibility(node,visible){if(!visible&&node.contains(document.activeElement))document.activeElement.blur();node.inert=!visible;node.setAttribute('aria-hidden',String(!visible));}
 function render(){
  if(!enabled)return;
  const rect=shell.getBoundingClientRect(),H=innerHeight,W=innerWidth;progress=phaseAtScroll();
  html.classList.toggle('opening-on',rect.bottom>H*.5&&rect.top<H);
  if(rect.bottom<0||rect.top>H)return;
  if(openingFilm.available){openingFilm.render(progress);film.style.opacity=String(clamp((progress-.17)/.10));}
  shell.dataset.stage=progress<.28?'doors':progress<.70?'welcome':'story';
  const f=openingFrame(progress),paperHeight=Math.min(H*.73,600),options={width:W,height:H,paperHeight},box=portalBounds(progress,options),origin=portalBounds(.36,options),offsetX=origin.x+origin.width/2-W/2,offsetY=origin.y+origin.height/2-H/2;
  shell.dataset.progress=progress.toFixed(6);shell.dataset.chapter=f.chapter;
  left.style.transform=`rotateY(${-f.doorAngle}deg)`;right.style.transform=`rotateY(${f.doorAngle}deg)`;
  gate.style.opacity=f.gateOpacity;gate.style.transform=`translate(-50%,-50%) scale(${f.gateScale})`;
  arch.style.transform=`scale(${f.archScale})`;arch.style.opacity=innerWidth<=760&&openingFilm.available?clamp((.28-progress)/.12):f.archOpacity;court.style.transform=`scale(${f.courtScale})`;
  paper.setAttribute('aria-hidden',String(progress<.29||progress>.72));paper.style.opacity=f.paperOpacity;paper.style.height=paperHeight+'px';paper.style.transformOrigin=`calc(50% + ${offsetX}px) calc(50% + ${offsetY}px)`;paper.style.transform=`translateX(${-f.travel*offsetX}px) translateY(${(1-f.paperEntry)*35-f.travel*offsetY}px) translateZ(${-(1-f.paperEntry)*230}px) rotateY(${(1-f.paperEntry)*-9}deg) rotateX(${(1-f.paperEntry)*5}deg) scale(${f.paperScale})`;
  panel.style.left=box.x+'px';panel.style.top=box.y+'px';panel.style.width=box.width+'px';panel.style.height=box.height+'px';panel.style.opacity=f.meetupOpacity;panel.style.borderWidth=(4*(1-f.travel))+'px';
  // Independent registered scene layers: perspective stays intact across the two photographs.
  people.style.transform=`translate3d(${f.peopleX}px,0,0) scale(${1.012+Math.max(0,progress-.84)*.025})`;back.style.transform=`translate3d(${f.backgroundX}px,0,0) scale(1.025)`;
  if(sequence.available)sequence.render(Math.max(0,Math.min(1,(progress-.60)/.4)));
  panel.style.setProperty('--meetup-reveal',f.travel);panel.style.setProperty('--meetup-copy',f.meetupCopy);
  sources[0].style.opacity=f.coverOpacity;sources[1].style.opacity=f.welcomeOpacity;sources[2].style.opacity=f.familyOpacity;sources[3].style.opacity=f.meetupCopy;
  visibility(sources[0],f.coverOpacity>.55);visibility(sources[1],progress>=.29&&progress<.445);visibility(sources[2],progress>=.445&&progress<.68);visibility(sources[3],progress>=.84);
  if(openingFilm.available){visibility(sources[1],false);visibility(sources[2],false);}
  bar.style.transform=`scaleX(${progress})`;nav.style.opacity=rect.bottom<H?Math.max(0,rect.bottom/H):1;
  if(lastChapter!==f.chapter){caption.textContent=stages[f.chapter];shell.querySelector('.opening-announcement').textContent=stages[f.chapter];lastChapter=f.chapter;}
 }
 // Anchors keep their expected positions within the shared camera timeline.
 document.addEventListener('click',event=>{const a=event.target.closest('a[href^="#"]');if(!a||!enabled)return;const index=sources.findIndex(node=>'#'+node.id===a.getAttribute('href'));if(index<0)return;event.preventDefault();at([0,.36,.51,.88][index]);});
 for(const img of shell.querySelectorAll('img')){img.addEventListener('load',requestRender,{once:true});img.addEventListener('error',()=>{img.style.visibility='hidden';requestRender();},{once:true});}
 Promise.all([people.decode(),back.decode()]).then(()=>{panel.classList.add('layers-ready');requestRender();}).catch(()=>{panel.classList.add('uses-fallback');requestRender();});
 reduced.addEventListener('change',syncMode);syncMode();
 return{render,get enabled(){return enabled;},advance(){if(!enabled){sources[1].scrollIntoView({behavior:'instant'});return Promise.resolve();}html.classList.add('invitation-opening');const start=performance.now(),from=scrollY,top=shell.getBoundingClientRect().top+scrollY,to=top+(shell.offsetHeight-innerHeight)*.34;return new Promise(resolve=>{function animate(now){const t=Math.min(1,(now-start)/1600),ease=t*t*(3-2*t);window.scrollTo({top:from+(to-from)*ease,behavior:'instant'});requestRender();if(t<1)requestAnimationFrame(animate);else{html.classList.remove('invitation-opening');resolve();}}requestAnimationFrame(animate);});}};
}
