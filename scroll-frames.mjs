export const frameIndex=(progress,count)=>Math.round(Math.max(0,Math.min(1,Number.isFinite(progress)?progress:0))*Math.max(0,count-1));
/** Bounded image cache and exact scroll-to-frame mapping. There is no video or playback timer. */
export function createFrameSequence(target,{frames=[]}={}){
 if(frames.length<2)return{available:false,render(){}};
 const canvas=document.createElement('canvas');canvas.className='scroll-frames';canvas.setAttribute('aria-hidden','true');canvas.inert=true;canvas.hidden=true;target.append(canvas);
 const context=canvas.getContext('2d',{alpha:false});if(!context){canvas.remove();return{available:false,render(){}};}
 const cache=new Map();let wanted=0;
 function paint(){
  const item=cache.get(wanted);if(!item?.ready)return;
  const w=target.clientWidth,h=target.clientHeight;if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  const scale=Math.max(canvas.width/item.image.naturalWidth,canvas.height/item.image.naturalHeight),iw=item.image.naturalWidth*scale,ih=item.image.naturalHeight*scale;
  context.drawImage(item.image,(canvas.width-iw)*.5,(canvas.height-ih)*.5,iw,ih);canvas.hidden=false;canvas.dataset.frame=String(wanted);target.dataset.frameState='ready';
 }
 function load(index){if(index<0||index>=frames.length||cache.has(index))return;
  const image=new Image(),item={image,ready:false};cache.set(index,item);image.decoding='async';image.src=frames[index];
  image.decode().then(()=>{item.ready=true;if(index===wanted)paint();}).catch(()=>{cache.delete(index);target.dataset.frameState='fallback';});
 }
 function render(progress){wanted=frameIndex(progress,frames.length);target.dataset.requestedFrame=String(wanted);load(wanted);
  for(let n=1;n<=3;n++){load(wanted+n);load(wanted-n);}
  for(const index of cache.keys())if(Math.abs(index-wanted)>5)cache.delete(index);
  paint();
 }
 return{available:true,render};
}
