/** A single HTTP byte range, including suffix ranges used by media decoders. */
export function byteRange(header,size){
 if(!header)return null;
 const match=/^bytes=(\d*)-(\d*)$/.exec(header);
 if(!match||(!match[1]&&!match[2])||size<=0)return{invalid:true};
 let start,end;
 if(!match[1]){const count=Number(match[2]);if(count<=0)return{invalid:true};start=Math.max(0,size-count);end=size-1;}
 else{start=Number(match[1]);end=match[2]?Math.min(size-1,Number(match[2])):size-1;}
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)return{invalid:true};
 return{start,end,length:end-start+1};
}
