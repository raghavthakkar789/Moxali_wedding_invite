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

