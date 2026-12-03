export const frameIndex=(progress,count)=>Math.round(Math.max(0,Math.min(1,Number.isFinite(progress)?progress:0))*Math.max(0,count-1));
/** Scroll is the only playback clock. Decode a bounded window; paint nearest ready while seeking. */
export function createFrameSequence(target,{frames=[],mobileFrames=[],focus=.65,onReady=()=>{},onFrame=()=>{}}={}){
 const desktopFrames=frames;
 const chooseFrames=()=>mobileFrames.length&&innerWidth<=760&&innerHeight>innerWidth?mobileFrames:desktopFrames;
 frames=chooseFrames();target.dataset.mediaFormat=frames===mobileFrames?'portrait':'landscape';
 if(frames.length<2)return{available:false,render(){},release(){}};
 const canvas=document.createElement('canvas');canvas.className='scroll-frames';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;target.append(canvas);
 const context=canvas.getContext('2d',{alpha:false});if(!context){canvas.remove();return{available:false,render(){},release(){}};}
 const cache=new Map();let wanted=0,previous=0,active=0,queue=[],painted=-1,notified=false,disposed=false,goal=0,playhead=0,tickHandle=0,lastTick=0;
 function paint(){
  if(disposed)return;
  let index=wanted;
  if(!cache.get(index)?.ready){const ready=[...cache.keys()].filter(k=>cache.get(k).ready);if(!ready.length)return;index=ready.reduce((a,b)=>Math.abs(b-wanted)<Math.abs(a-wanted)?b:a);}
  const item=cache.get(index),w=target.clientWidth,h=target.clientHeight;if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*dpr),ch=Math.round(h*dpr),resized=canvas.width!==cw||canvas.height!==ch;
  if(!resized&&painted===index)return;
  if(resized){canvas.width=cw;canvas.height=ch;}
  const scale=Math.max(cw/item.image.naturalWidth,ch/item.image.naturalHeight),iw=item.image.naturalWidth*scale,ih=item.image.naturalHeight*scale;
  context.drawImage(item.image,(cw-iw)*(item.image.naturalWidth<item.image.naturalHeight?.5:innerWidth<761?focus:.5),(ch-ih)*.5,iw,ih);painted=index;canvas.hidden=false;canvas.dataset.frame=String(index);target.dataset.frameState='ready';
  onFrame({index,width:w,height:h,mobile:frames===mobileFrames});
  if(!notified){notified=true;onReady();}
 }
 function pump(){while(active<4&&queue.length){const index=queue.shift();if(cache.has(index))continue;active++;const image=new Image(),item={image,ready:false};cache.set(index,item);image.decoding='async';image.src=frames[index];image.decode().then(()=>{if(cache.get(index)===item){item.ready=true;paint();}}).catch(()=>{cache.delete(index);target.dataset.frameState=notified?'ready':'fallback';}).finally(()=>{active--;pump();});}}
 function prepare(index){
  disposed=false;wanted=index;const direction=wanted>=previous?1:-1;previous=wanted;target.dataset.requestedFrame=String(wanted);
  queue=[wanted];for(let n=1;n<=10;n++){queue.push(wanted+n*direction);if(n<=4)queue.push(wanted-n*direction);}queue=queue.filter(n=>n>=0&&n<frames.length&&!cache.has(n));
  for(const [n,item] of cache)if(Math.abs(n-wanted)>18&&item.ready)cache.delete(n);
  pump();paint();
 }
 function tick(time){
  tickHandle=0;if(disposed)return;
  const dt=Math.min(40,lastTick?time-lastTick:16);lastTick=time;
  playhead+=(goal-playhead)*(1-Math.exp(-dt/65));
  if(Math.abs(goal-playhead)<.1)playhead=goal;
  prepare(Math.round(playhead));
  if(playhead!==goal)tickHandle=requestAnimationFrame(tick);
 }
 function render(progress){
  const preferred=chooseFrames();if(preferred!==frames){frames=preferred;target.dataset.mediaFormat=frames===mobileFrames?'portrait':'landscape';queue=[];cache.clear();painted=-1;notified=false;}
  goal=frameIndex(progress,frames.length);disposed=false;
  if(painted<0||Math.abs(goal-playhead)>48){playhead=goal;prepare(goal);}
  else if(!tickHandle){lastTick=0;tickHandle=requestAnimationFrame(tick);}
 }
 function release(){if(disposed)return;queue=[];cache.clear();painted=-1;notified=false;target.dataset.frameState='loading';disposed=true;cancelAnimationFrame(tickHandle);tickHandle=0;canvas.width=1;canvas.height=1;canvas.hidden=true;}
 return{available:true,render,release};
}
