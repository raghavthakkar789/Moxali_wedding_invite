import { filmShots,posterFor } from './film-manifest.mjs';
import { reelFrame,splashFrame,videoTime } from './film-math.mjs';

/** Two paused video layers, scrubbed to scroll time; photographic posters are the fallback. */
export function createFilmPlayer(viewport,{reduced,requestRender}){
 const root=document.createElement('div');root.className='reel-stage';root.setAttribute('aria-hidden','true');root.inert=true;
 const slots=Array.from({length:2},()=>{
  const layer=document.createElement('div');layer.className='reel-shot';
  const image=new Image();image.className='reel-poster';image.alt='';image.decoding='async';
  const video=document.createElement('video');video.className='reel-video';video.muted=true;video.playsInline=true;video.preload='metadata';video.disablePictureInPicture=true;
  const slot={layer,image,video,id:null,pending:0,ready:false};
  const seek=()=>{if(!slot.ready||video.seeking)return;const time=Math.min(videoTime(slot.pending,video.duration),Math.max(0,video.duration-.025));if(Math.abs(video.currentTime-time)>.025){try{video.currentTime=time;}catch{}}};
  video.addEventListener('loadedmetadata',()=>{slot.ready=true;seek();requestRender();});
  video.addEventListener('seeked',()=>{layer.classList.add('video-ready');seek();});
  video.addEventListener('error',()=>{slot.ready=false;layer.classList.remove('video-ready');});
  video.addEventListener('loadeddata',()=>{layer.classList.add('video-ready');requestRender();});
  slot.seek=seek;layer.append(image,video);root.append(layer);return slot;
 });
 const light=document.createElement('div');light.className='reel-light';
 const grain=document.createElement('div');grain.className='reel-grain';
 const splash=document.createElement('div');splash.className='reel-haldi';
 root.append(light,grain,splash);viewport.prepend(root);
 const preloaded=new Set();
 function prefetch(id){if(!id||preloaded.has(id))return;preloaded.add(id);const image=new Image();image.src=posterFor(filmShots[id].poster);}
 function paint(slot,id,p,opacity){
  const shot=filmShots[id];if(!shot){slot.layer.hidden=true;return;}
  slot.layer.hidden=false;
  if(slot.id!==id){
   slot.id=id;slot.layer.dataset.shot=id;slot.ready=false;slot.layer.classList.remove('video-ready');slot.video.pause();slot.video.removeAttribute('src');
   slot.image.src=posterFor(shot.poster);slot.layer.style.transformOrigin=shot.origin||'65% 48%';
   if(shot.video){slot.video.src=shot.video;slot.video.load();}else slot.video.load();
  }
  slot.pending=p;slot.seek();
  const frame=reelFrame(p,{transition:shot.transition,reduced:reduced.matches});
  slot.layer.style.opacity=String(opacity);
  slot.layer.style.transform=`translate3d(${frame.x}%,${frame.y}%,0) scale(${frame.scale})`;
  slot.layer.style.filter=frame.blur?`blur(${frame.blur}px)`:'none';
  const focus=shot.mobileFocus||[58,88];
  slot.layer.style.setProperty('--reel-focus',String(focus[0]+(focus[1]-focus[0])*Math.min(1,p/.76))+'%');
  root.dataset.media=shot.video?'video':'storyboard';
  return frame;
 }
 function render({id,index,progress,next,nextOpacity,enabled=true}){
  root.hidden=!enabled;if(!enabled){slots.forEach(s=>s.video.pause());return;}
  // Swap slots at the chapter boundary so the incoming decoded video survives the cut.
  if(slots[1].id===id){const old=slots[0];slots[0]=slots[1];slots[1]=old;root.insertBefore(slots[0].layer,light);root.insertBefore(slots[1].layer,light);}
  const frame=paint(slots[0],id,progress,1);
  if(next)paint(slots[1],next,0,nextOpacity||0);else slots[1].layer.hidden=true;
  root.dataset.media=filmShots[id].video?'video':'storyboard';
  prefetch(next);
  light.style.opacity=String(.12+(frame?.flare||0));
  const amount=reduced.matches?0:splashFrame(index,progress);
  splash.style.opacity=String(amount);splash.style.scale=String(.35+amount*1.35);splash.hidden=amount<.001;
  root.dataset.shot=id;root.dataset.progress=progress.toFixed(5);root.dataset.splash=amount.toFixed(4);
 }
 return{render,hide(){root.hidden=true;slots.forEach(s=>s.video.pause());}};
}
