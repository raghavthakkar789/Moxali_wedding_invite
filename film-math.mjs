const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
export function smoothScrollPosition(current,target,elapsed,{reduced=false}={}){
 if(reduced||!Number.isFinite(current))return target;
 const next=current+(target-current)*(1-Math.exp(-Math.max(0,Math.min(64,elapsed))/86));
 return Math.abs(next-target)<.2?target:next;
}
export function reelFrame(progress,{transition='dissolve',reduced=false}={}){
 const p=clamp(progress),zoom=transition==='object-zoom'?ease((p-.72)/.28):0;
 return{progress:p,scale:reduced?1:1.025+p*.075+zoom*3.8,x:reduced?0:(p-.5)*-1.6,y:reduced?0:(p-.5)*-.8,blur:reduced?0:zoom*5,flare:zoom*.65};
}
export function splashFrame(index,progress){
 // The turmeric covers the outgoing Haldi frame, then clears to reveal the wedding.
 if(index===10)return ease((progress-.76)/.19);
 if(index===11)return 1-ease(progress/.22);
 return 0;
}
export function videoTime(progress,duration){return clamp(progress)*Math.max(0,Number.isFinite(duration)?duration:0);}
