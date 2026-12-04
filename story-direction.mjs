const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
const ease=n=>{const t=clamp(n);return t*t*t*(t*(t*6-15)+10);};
export const directedChapters=[
 ['journeys',1.3,'journey'],['memories',1.7,'memories'],['forever',1.3,'forever'],
 ['mandva',1.6,'mandva'],['sangeet',1.6,'sangeet'],['carnival',2.3,'haldi'],['wedding',1.8,'wedding'],

].map(([id,span,poster],index)=>({id,span,poster,index}));
export const storyLength=directedChapters.reduce((n,s)=>n+s.span,0);
export function storyFrame(value){
 const cursor=clamp(value)*storyLength;let start=0,index=0;
 for(let i=0;i<directedChapters.length;i++){if(cursor<start+directedChapters[i].span||i===directedChapters.length-1){index=i;break;}start+=directedChapters[i].span;}
 const chapter=directedChapters[index],p=clamp((cursor-start)/chapter.span),last=index===directedChapters.length-1;
 // Preserve the celebration's pace, then give the filmed powder burst more scroll distance.
 const haldi=chapter.id==='carnival',elapsed=p*chapter.span;
 const playback=haldi?(elapsed<=1.14?elapsed/1.6:.7125+(elapsed-1.14)/1.16*.2875):p;
 const mediaProgress=.12+.88*Math.min(1,playback/.86);
 const blend=last?0:haldi?ease((p-.94)/.06):ease((p-.79)/.21),dance=chapter.id==='sangeet'?Math.sin(cursor*6)*ease(p/.18)*(1-ease((p-.76)/.24)):0;
 const zoom=chapter.id==='mandva'?ease((p-.68)/.32):0;
 const splash=0;
 return{cursor,index,progress:p,mediaProgress,blend,copyOpacity:(last?1:1-ease((playback-.70)/.18))*ease(playback/.12),
  backgroundScale:1.035+p*.045+zoom*2.4,backgroundX:(p-.5)*-12,
  // One global motion phase spans the scene boundaries; the wardrobe dissolves in place.
  castX:Math.sin(cursor*.6)*18+dance*15,castY:Math.sin(cursor*.8)*3-Math.abs(dance)*3,castTurn:dance*1.1,castScale:1.025+Math.sin(cursor*.3)*.006,
  splash,card:count=>Math.min(count-1,Math.floor(clamp((p-.08)/.78)*count))};
}
export function chapterPosition(id,progress=.24){let start=0;for(const s of directedChapters){if(s.id===id)return(start+s.span*clamp(progress))/storyLength;start+=s.span;}return 0;}
