export const clamp01=n=>Math.max(0,Math.min(1,n));
// Shared keyframes make the three generated shots one continuous 30-second take.
// Flat spans provide reading time without a timer or a section change.
export const scrollTimeStops=[[0,0],[.12,2],[.32,10],[.39,10],[.58,20],[.68,20],[.94,29.95],[1,29.95]];
export function scrollFilmFrame(progress){
 const p=clamp01(progress);let time=0;
 for(let i=1;i<scrollTimeStops.length;i++){const [a,ta]=scrollTimeStops[i-1],[b,tb]=scrollTimeStops[i];if(p<=b){time=ta+(tb-ta)*clamp01((p-a)/(b-a));break;}}
 return{progress:p,time,chapter:time<8?0:time<12?1:time<20?2:time<24?3:4};
}
export function storyProgress(top,height,viewport){return clamp01(-top/Math.max(1,height-viewport));}
