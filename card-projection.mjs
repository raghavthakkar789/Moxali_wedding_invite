import {cardTracking} from './card-tracking.mjs';
export function trackedCard(frame){const first=cardTracking[0].frame,last=cardTracking.at(-1).frame;if(frame<first||frame>last)return null;return cardTracking[Math.round(frame)-first]?.quad||null;}
const pixelRound=n=>{const base=Math.floor(n);return n-base===.5?(base%2===0?base:base+1):Math.round(n);};
export function projectCard(quad,{width,height,mobile=false,frame=0,count=289}){
 let points=quad.map(p=>[...p]),sw=1280,sh=720;
 if(mobile){const p=frame/(count-1),keys=[[0,.5],[.6,.5],[.72,.63],[.82,.7],[1,.7]];let focus=.7;for(let i=1;i<keys.length;i++){if(p<=keys[i][0]){const[a,x]=keys[i-1],[b,y]=keys[i],t=Math.max(0,Math.min(1,(p-a)/(b-a))),e=t*t*(3-2*t);focus=x+(y-x)*e;break;}}const wide=691,left=pixelRound(Math.max(0,Math.min(1280-wide,1280*focus-wide/2)));points=points.map(([x,y])=>[(x-left)*720/wide,y*750/720+55]);sw=720;sh=1280;}
 const scale=Math.max(width/sw,height/sh),ox=(width-sw*scale)/2,oy=(height-sh*scale)/2;return points.map(([x,y])=>[ox+x*scale,oy+y*scale]);
}
/** A single plane transform keeps every letter attached to the photographed paper. */
export function quadMatrix(p,width=400,height=540){
 const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=p,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1;
 let g=0,h=0;if(Math.abs(dx3)+Math.abs(dy3)>1e-8&&Math.abs(den)>1e-8){g=(dx3*dy2-dx2*dy3)/den;h=(dx1*dy3-dx3*dy1)/den;}
 const a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,e=y3-y0+h*y3;
 return[a/width,d/width,0,g/width,b/height,e/height,0,h/height,0,0,1,0,x0,y0,0,1];
}
