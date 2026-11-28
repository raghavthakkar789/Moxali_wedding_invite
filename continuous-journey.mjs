const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(n)?n:a));
const ease=n=>{const t=clamp(n);return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
const plain=new Set([2,5,7,12,13,14]);
const cues=[
 [1,'wedding'],[2.82,'meeting'],[3.40,'pair:meeting'],[3.82,'travel'],
 [5.82,'pair:forever'],[6.62,'travel'],[7.82,'pair:mandva'],[8.82,'dance'],
 [9.82,'pair:carnival'],[10.82,'wedding'],[11.45,'pair:wedding'],[11.82,'wedding'],[14.82,'pair:closing']
];
export const costumeAssets=Object.fromEntries([...new Set(cues.map(x=>x[1]))].map(key=>[key,key.startsWith('pair:')?`assets/layers/characters-${key.slice(5)}.webp`:`assets/motion/${key}.webp`]));

/** Costume dissolves use the global story cursor, without changing the shared path. */
export function wardrobeFrame(cursor) {
 const c=clamp(cursor,1,16);
 let index=0;
 for(let i=1;i<cues.length;i++){if(c<cues[i][0])break;index=i;}
 if(index===0)return[{asset:cues[0][1],opacity:1}];
 const t=ease((c-cues[index][0])/.18);
 if(t>=1)return[{asset:cues[index][1],opacity:1}];
 return[{asset:cues[index-1][1],opacity:1-t},{asset:cues[index][1],opacity:t}];
}

/** One world path, including the intervening reading chapters. Only the first shot enters. */
export function journeyFrame(cursor,{width=1440,height=900,mobile=false}={}) {
 const c=clamp(cursor,1,16),w=Math.max(1,width),h=Math.max(1,height);
 const small=mobile&&h<720;
 const big=mobile?(small?.34:.44):h<540?.61:.66;
 const mini=mobile?.145:.16;
 const home=mobile?[.34,.69]:[.56,.78];
 const anchors=[{at:1,x:[-.2,1.2],size:big,feet:.91}];
 for(let chapter=1;chapter<=15;chapter++){
  if(plain.has(chapter)){
   anchors.push({at:chapter-.02,x:[mobile?.075:.105,mobile?.925:.895],size:mini,feet:.92});
   anchors.push({at:chapter+.60,x:[mobile?.095:.15,mobile?.905:.85],size:mini,feet:.92});
  }else{
   const shift=chapter===4?-.07:chapter===9?-.015:0;
   const size=mobile&&(chapter===9||chapter===11)?(small?.29:.40):big;
   anchors.push({at:chapter+(chapter===1?.34:.14),x:home.map(x=>x+shift),size,feet:.91});
   anchors.push({at:chapter+.60,x:home.map(x=>x+(chapter===4?.07:.018)),size,feet:chapter===4?.895:.91});
  }
 }
 anchors.push({at:16,x:home.map(x=>x-.025),size:big*.78,feet:.86});
 let index=0;for(let i=1;i<anchors.length;i++){if(c<anchors[i].at)break;index=i;}
 const a=anchors[index],b=anchors[Math.min(index+1,anchors.length-1)];
 const t=a===b?0:ease((c-a.at)/(b.at-a.at));
 const size=mix(a.size,b.size,t)*h,feet=mix(a.feet,b.feet,t)*h;
 // A continuous global phase: no scene-local modulo or pose restart at a cut.
 const step=Math.floor((c-1)*28+.37),cycle=[0,1,2,1];
 const welcoming=c>=1.34&&c<1.65;
 const danceEnvelope=ease((c-8.82)/.18)*(1-ease((c-9.72)/.26));
 const sway=Math.sin((c-1)*Math.PI*5)*w*(mobile?.025:.018)*danceEnvelope;
 const actors=[0,1].map(row=>({
  row,x:mix(a.x[row],b.x[row],t)*w+(row===0?sway:-sway*.7),feet,
  size,direction:b.x[row]>=a.x[row]?1:-1,pose:welcoming?3:cycle[(step+row)%4],turn:Math.sin(c*Math.PI*5)*(row===0?2:-1.5)*danceEnvelope
 }));
 return{cursor:c,actors,size,feet,step,wardrobe:wardrobeFrame(c)};
}
