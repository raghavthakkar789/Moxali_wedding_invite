const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
const ease=n=>{const t=clamp(n);return t*t*t*(t*(t*6-15)+10);};
const range=(p,a,b)=>ease((p-a)/(b-a));
export function openingFrame(value){
 const p=clamp(value),enter=range(p,.16,.30),travel=range(p,.60,.84);
 return{progress:p,doors:range(p,.055,.28),doorAngle:range(p,.055,.28)*108,
  gateOpacity:1-range(p,.27,.37),gateScale:1+range(p,.1,.38)*.22,
  archScale:1+range(p,.16,.69)*1.25,archOpacity:1-range(p,.57,.73),courtScale:1+range(p,.12,.84)*.18,
  coverOpacity:1-range(p,.025,.105),paperEntry:enter,paperOpacity:enter*(1-range(travel,.12,.62)),paperScale:1+travel*2,
  welcomeOpacity:1-range(p,.425,.465),familyOpacity:range(p,.425,.465),travel,
  meetupOpacity:enter,meetupCopy:range(p,.84,.91),peopleX:(p-.84)*-17,backgroundX:(p-.84)*-5,
  chapter:p<.29?'doors':p<.60?'invitation':p<.84?'entering-meetup':'meetup'};
}
export function portalBounds(progress,{width,height,paperHeight,thumbnail=154}){
 const f=openingFrame(progress),q=f.travel,tw=Math.min(thumbnail,width*.42),th=tw*9/16;
 const landscape=height<540&&width>height,paperWidth=Math.min(650,width*.78);
 const x=landscape?width*.5+paperWidth*.25-tw*.5:(width-tw)*.5;
 const y=height*.5+paperHeight*.5-(landscape?25:44)-th;
 return{x:x*(1-q),y:y*(1-q),width:tw+(width-tw)*q,height:th+(height-th)*q};
}
