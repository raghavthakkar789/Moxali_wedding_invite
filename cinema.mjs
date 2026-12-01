import { chapterFrame, cardFrame, chapterDuration, chapterProgress } from './cinema-math.mjs';
import { createOpeningDesign } from './opening-design.mjs';
import { createContinuousCast } from './continuous-cast.mjs';
import { createFilmPlayer } from './film-player.mjs';
import { smoothScrollPosition } from './film-math.mjs';

/** One fixed film viewport; the original sections are its native scroll timeline. */
export function createCinema(scenes,{reduced,mobile,requestRender,prepareLayers}) {
  const html=document.documentElement;
  const main=document.querySelector('main');
  const filmEdition=html.classList.contains('film-edition');
  const footer=document.querySelector('.site-footer');
  const viewport=document.createElement('div');
  viewport.id='film-viewport';
  viewport.className='film-viewport';
  viewport.setAttribute('role','main');
  viewport.setAttribute('aria-label','Moxali અને Meetની લગ્નકથા');
  main.before(viewport);
  const controls=document.createElement('div');
  controls.className='film-controls';
  controls.innerHTML='<span class="film-chapter" aria-hidden="true"></span><span class="film-progress" aria-hidden="true"><i></i></span><span class="film-scroll-label">સ્ક્રોલ કરતાં વાર્તા આગળ વધશે</span><button type="button" class="film-next" aria-label="વાર્તામાં આગળ વધો">આગળ વધો <span aria-hidden="true">↓</span></button>';
  document.body.append(controls);
  const chapterLabel=controls.querySelector('.film-chapter');
  const progressBar=controls.querySelector('.film-progress i');
  const nextButton=controls.querySelector('.film-next');
  const number=new Intl.NumberFormat('gu',{minimumIntegerDigits:2,useGrouping:false,numberingSystem:'gujr'});
  const originalClasses=new Map();
  const originalColours=new Map();
  const originalDetails=new Map();
  const sceneTitles=new Map();
  let enabled=false;
  let opened=false;
  let opening=false;
  let currentIndex=0;
  let currentProgress=0;
  let openingPromise=null;
  let openingTimer=0;
  let finishOpening=null;
  let lastAnnounced=-1;
  let arrivalCancel=null;
  let cinematicY=scrollY,lastSample=performance.now();

  for(const scene of scenes) {
    originalClasses.set(scene,scene.stage.className);
    originalColours.set(scene,getComputedStyle(scene.element).backgroundColor);
    scene.stage.dataset.frameId=scene.element.id;
    scene.element.style.setProperty('--chapter-length',chapterDuration(scene.element.id)+'svh');
    scene.stage.querySelectorAll('details').forEach(details=>originalDetails.set(details,details.open));
    const copy=scene.stage.querySelector('.scene-copy');
    if(copy && !scene.element.classList.contains('hero')) {
      const title=document.createElement('div');
      title.className='film-title';
      const nodes=[...copy.children].filter(node=>node.matches('.eyebrow,h2'));
      sceneTitles.set(scene,{copy,title,nodes});
    }
  }

  const continuousCast=filmEdition?{render(){},hide(){}}:createContinuousCast(viewport,{mobile,requestRender});
  const reel=filmEdition?createFilmPlayer(viewport,{reduced,requestRender}):null;
  const openingDesign=createOpeningDesign(scenes[0].stage);
  originalClasses.set(scenes[0],scenes[0].stage.className);

  const blockedKeys=new Set(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ']);
  function blockWheel(event) { if(!opened) event.preventDefault(); }
  function blockTouch(event) { if(!opened && event.touches.length<2) event.preventDefault(); }
  function blockKey(event) {
    if(opened || !blockedKeys.has(event.key)) return;
    if(event.key===' ' && event.target.closest('button,input,textarea')) return;
    event.preventDefault();
  }
  function keepAtOpening() {
    if(!opened && scrollY!==0) window.scrollTo({top:0,behavior:'instant'});
  }
  function releaseGate() {
    html.classList.remove('invitation-locked');
    window.removeEventListener('wheel',blockWheel);
    window.removeEventListener('touchmove',blockTouch);
    window.removeEventListener('keydown',blockKey);
    window.removeEventListener('scroll',keepAtOpening);
  }
  html.classList.add('invitation-locked');
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  window.scrollTo({top:0,behavior:'instant'});
  window.addEventListener('wheel',blockWheel,{passive:false});
  window.addEventListener('touchmove',blockTouch,{passive:false});
  window.addEventListener('keydown',blockKey);
  window.addEventListener('scroll',keepAtOpening,{passive:true});

  function setSceneVisibility(scene,visible,interactive) {
    const stage=scene.stage;
    stage.hidden=!visible;
    stage.inert=!interactive;
    stage.setAttribute('aria-hidden',String(!interactive));
    stage.classList.toggle('is-current',interactive);
    stage.classList.toggle('is-preview',visible&&!interactive);
  }
  function syncMode() {
    if(reduced.matches) arrivalCancel?.();
    const desired=!reduced.matches || !opened;
    if(desired===enabled) {
      if(reduced.matches && opening) finishOpening?.();
      return;
    }
    const restoreIndex=currentIndex;
    enabled=desired;
    html.classList.toggle('cinema-on',enabled);
    viewport.hidden=!enabled;
    if(!enabled){continuousCast.hide();reel?.hide();cinematicY=scrollY;}
    controls.hidden=!enabled || !opened;
    footer.hidden=enabled;
    if(enabled) {
      main.inert=true;
      main.setAttribute('aria-hidden','true');
      for(const scene of scenes) {
        const source=scene.element;
        const classes=[...source.classList].filter(name=>!['scroll-scene','has-scene-stage','has-character-layers','scene-active'].includes(name));
        const colour=originalColours.get(scene);
        scene.stage.className=`${originalClasses.get(scene)} film-frame ${classes.join(' ')}`;
        scene.stage.classList.toggle('has-world-path',scene.ready);
        scene.stage.classList.toggle('cast-ready',scene.castReady);
        scene.stage.style.setProperty('--film-paper',colour==='rgba(0, 0, 0, 0)'?'#fbf7ee':colour);
        scene.stage.setAttribute('role','group');
        const label=source.getAttribute('aria-labelledby');
        if(label) scene.stage.setAttribute('aria-labelledby',label);
        const heading=sceneTitles.get(scene);
        if(heading) {heading.title.append(...heading.nodes);scene.stage.append(heading.title);}
        viewport.append(scene.stage);
        scene.stage.querySelectorAll('details').forEach(details=>{details.open=false;});
        setSceneVisibility(scene,scene.index===currentIndex,scene.index===currentIndex);
      }
    } else {
      main.inert=false;
      main.removeAttribute('aria-hidden');
      for(const scene of scenes) {
        scene.stage.hidden=false;
        scene.stage.inert=false;
        scene.stage.removeAttribute('aria-hidden');
        scene.stage.removeAttribute('role');
        scene.stage.removeAttribute('aria-labelledby');
        scene.stage.className=originalClasses.get(scene);
        scene.stage.style.removeProperty('--film-opacity');
        scene.stage.style.removeProperty('--film-copy-opacity');
        scene.stage.querySelectorAll('[data-film-card]').forEach(item=>{item.inert=false;item.removeAttribute('aria-hidden');});
        const heading=sceneTitles.get(scene);
        if(heading) {heading.copy.prepend(...heading.nodes);heading.title.remove();}
        scene.element.append(scene.stage);
      }
      for(const [details,open] of originalDetails) details.open=open;
    }
    scenes.forEach(scene=>{scene.lastProgress=-1;});
    requestRender();
    if(opened) requestAnimationFrame(()=>goTo(restoreIndex,.18,{instant:true}));
    if(reduced.matches && opening) finishOpening?.();
  }

  function goTo(index,progress=.18,{instant=false,focus=false,arrival=false}={}) {
    if(!arrival)arrivalCancel?.();
    if(!opened) return;
    const target=scenes[Math.max(0,Math.min(scenes.length-1,index))];
    const top=target.element.getBoundingClientRect().top+scrollY;
    const destination=enabled?top+target.element.offsetHeight*progress:Math.max(0,top-80);
    if(instant&&filmEdition)cinematicY=destination;
    window.scrollTo({top:destination,behavior:instant||reduced.matches?'instant':'smooth'});
    if(focus) requestAnimationFrame(()=>{
      const heading=target.stage.querySelector('h1,h2');
      heading?.setAttribute('tabindex','-1');
      heading?.focus({preventScroll:true});
    });
    requestRender();
  }

  function playArrival() {
    if(reduced.matches)return;
    let raf=0,start=null,stopped=false;
    const events=['wheel','touchstart','pointerdown','keydown'];
    function stop() {
      if(stopped)return;stopped=true;cancelAnimationFrame(raf);
      html.classList.remove('arrival-playing');
      events.forEach(name=>window.removeEventListener(name,stop,true));
      reduced.removeEventListener('change',stop);
      document.removeEventListener('visibilitychange',stop);
      arrivalCancel=null;
    }
    arrivalCancel=stop;html.classList.add('arrival-playing');
    events.forEach(name=>window.addEventListener(name,stop,{capture:true,passive:true}));
    reduced.addEventListener('change',stop);
    document.addEventListener('visibilitychange',stop);
    function advance(time) {
      if(stopped)return;
      start??=time;
      const t=Math.min(1,(time-start)/1800),ease=t*t*(3-2*t);
      goTo(1,.015+ease*.345,{instant:true,arrival:true});
      if(t<1)raf=requestAnimationFrame(advance);else stop();
    }
    raf=requestAnimationFrame(advance);
  }

  function sequenceCards(scene,p) {
    const cards=[...scene.stage.querySelectorAll('.memory-card,.gallery-card,.blessing-card,.venue-card')];
    const sequential=mobile.matches && cards.length>1;
    const sequence=cardFrame(p,cards.length);
    for(let index=0;index<cards.length;index++) {
      const card=cards[index];
      card.dataset.filmCard=String(index);
      const active=!sequential || index===sequence.index;
      card.style.setProperty('--film-card-opacity',active?'1':'0');
      card.style.setProperty('--film-card-x',sequential?(index-sequence.index)*55+'px':'0px');
      card.inert=!active;
      card.setAttribute('aria-hidden',String(!active));
    }
    scene.stage.dataset.cardIndex=String(sequence.index);
    scene.stage.dataset.cardCount=String(cards.length);
  }

  function sample() {
    const now=performance.now();
    cinematicY=filmEdition&&opened?smoothScrollPosition(cinematicY,scrollY,now-lastSample,{reduced:reduced.matches}):scrollY;
    lastSample=now;
    if(Math.abs(cinematicY-scrollY)>.2)requestRender();
    const scrollOffset=scrollY-cinematicY;
    let index=0;
    if(opened) {
      for(let i=0;i<scenes.length;i++) {
        if(scenes[i].element.getBoundingClientRect().top+scrollOffset<=1) index=i;
        else break;
      }
    }
    const current=scenes[index];
    const rect=current.element.getBoundingClientRect();
    const p=opened?chapterProgress({top:rect.top+scrollOffset,height:rect.height,viewport:innerHeight,last:index===scenes.length-1}):0;
    const frame=chapterFrame(p,{last:index===scenes.length-1});
    const next=opened&&frame.nextOpacity>0?scenes[index+1]:null;
    currentIndex=index;currentProgress=p;
    for(const scene of scenes) {
      const visible=scene===current || scene===next;
      const interactive=scene===current;
      if(scene.stage.hidden===visible || scene.stage.inert===interactive) setSceneVisibility(scene,visible,interactive);
      scene.stage.classList.toggle('scene-active',visible);
    }
    current.stage.style.setProperty('--film-opacity','1');
    current.stage.style.setProperty('--film-camera',String(frame.cameraScale));
    current.stage.style.setProperty('--film-camera-x',frame.cameraX+'px');
    current.stage.style.setProperty('--film-copy-opacity',String(!opened||index===0?1:frame.copyOpacity));
    current.stage.style.setProperty('--film-copy-x',(!opened||index===0?0:frame.copyX)+'px');
    sequenceCards(current,p);
    const samples=[{scene:current,progress:p}];
    prepareLayers(current);
    const future=scenes[index+1];
    reel?.render({id:current.element.id,index,progress:p,next:future?.element.id,nextOpacity:frame.nextOpacity,enabled:true});
    for(const neighbour of [current,future].filter(Boolean)) neighbour.stage.querySelectorAll('img[loading=lazy]').forEach(image=>{if(!filmEdition||!image.closest('.scene-art'))image.loading='eager';});
    if(future) prepareLayers(future);
    if(next) {
      next.stage.style.setProperty('--film-opacity',String(frame.nextOpacity));
      next.stage.style.setProperty('--film-camera','1');
      next.stage.style.setProperty('--film-camera-x','9px');
      next.stage.style.setProperty('--film-copy-opacity','0');
      sequenceCards(next,0);
      samples.push({scene:next,progress:0});
    }
    continuousCast.render(index+p,{enabled:opened&&!reduced.matches,scene:current,next});
    const full=Math.max(1,document.documentElement.scrollHeight-innerHeight);
    progressBar.style.scale=`${Math.min(1,cinematicY/full)} 1`;
    if(lastAnnounced!==index) {
      chapterLabel.textContent=`અધ્યાય ${number.format(index+1)} / ${number.format(scenes.length)}`;
      lastAnnounced=index;
    }
    nextButton.disabled=index===scenes.length-1;
    return samples;
  }

  nextButton.addEventListener('click',()=>{
    const scene=scenes[currentIndex];
    const cards=scene.stage.querySelectorAll('[data-film-card]');
    const sequence=cardFrame(currentProgress,cards.length);
    if(mobile.matches && cards.length>1 && sequence.index<cards.length-1) {
      goTo(currentIndex,.08+((sequence.index+1.5)/cards.length)*.8);
    } else goTo(currentIndex+1);
  });
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[href^="#"]');
    if(!anchor) return;
    const index=scenes.findIndex(scene=>'#'+scene.element.id===anchor.getAttribute('href'));
    if(index<0) return;
    if(!opened) {event.preventDefault();return;}
    if(enabled) {event.preventDefault();goTo(index);}
  });

  const dressDialog=document.createElement('dialog');
  dressDialog.className='blessing-dialog film-dress-dialog';
  dressDialog.setAttribute('aria-labelledby','film-dress-title');
  dressDialog.innerHTML='<button class="dialog-close" type="button" aria-label="પહેરવેશની માહિતી બંધ કરો">×</button><span class="little-flourish" aria-hidden="true">❧</span><h2 id="film-dress-title">પહેરવેશ માટે સૂચન</h2><div class="film-dress-content"></div>';
  document.body.append(dressDialog);
  let dressFocus=null;
  document.addEventListener('click',event=>{
    const summary=event.target.closest('.dress-code summary');
    if(!summary || !enabled) return;
    event.preventDefault();
    dressFocus=summary;
    const content=dressDialog.querySelector('.film-dress-content');
    content.replaceChildren(...[...summary.parentElement.querySelectorAll('p')].map(p=>p.cloneNode(true)));
    dressDialog.showModal();document.body.classList.add('dialog-open');
  });
  dressDialog.querySelector('button').addEventListener('click',()=>dressDialog.close());
  dressDialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');dressFocus?.focus({preventScroll:true});});

  function openInvitation() {
    if(opened) {goTo(1,.18,{focus:true});return Promise.resolve();}
    if(openingPromise) return openingPromise;
    opening=true;
    openingDesign.begin();
    scenes[0].stage.classList.add('is-opening');
    html.classList.add('invitation-opening');
    openingPromise=new Promise(resolve=>{
      finishOpening=()=>{
        if(opened) return;
        clearTimeout(openingTimer);
        opened=true;opening=false;
        html.classList.add('invitation-opened');
        html.classList.remove('invitation-opening');
        openingDesign.finish();
        releaseGate();
        scenes[0].stage.classList.remove('is-opening');
        controls.hidden=reduced.matches;
        syncMode();
        requestAnimationFrame(()=>{
          goTo(1,.015,{instant:true,focus:true});
          playArrival();
          resolve();
        });
      };
      openingTimer=setTimeout(finishOpening,reduced.matches?0:4600);
    });
    return openingPromise;
  }
  window.addEventListener('pageshow',keepAtOpening);
  syncMode();
  window.__invitationAppReady=true;
  return {get enabled(){return enabled;},get opened(){return opened;},syncMode,sample,openInvitation};
}
