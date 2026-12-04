import {projectCard,quadMatrix} from './card-projection.mjs';
// Registration points belong to the book's paper, in the original 1280 × 720 frames.
const keys=[
 [190,[[779,354],[844,353],[818,431],[759,431]]],
 [199,[[827,320],[918,320],[889,423],[802,423]]],
 [209,[[855,297],[968,297],[931,419],[832,420]]],
 [219,[[864,295],[974,294],[937,416],[840,417]]],
 [229,[[864,295],[973,294],[936,415],[840,416]]],
 [244,[[864,294],[976,294],[936,416],[840,417]]],
 [259,[[864,294],[976,295],[935,415],[840,416]]],
 [274,[[863,298],[974,300],[934,420],[838,420]]],
 [288,[[860,294],[972,294],[930,417],[836,417]]]
];
export function bookQuad(frame){
 if(frame<keys[0][0]||frame>keys.at(-1)[0])return null;
 for(let i=1;i<keys.length;i++){const[a,qa]=keys[i-1],[b,qb]=keys[i];if(frame<=b){const t=(frame-a)/(b-a);return qa.map((p,j)=>p.map((v,k)=>v+(qb[j][k]-v)*t));}}
 return keys.at(-1)[1];
}
export function createBookMemory(view){
 const layer=document.createElement('div');layer.className='book-memory-registration';layer.hidden=true;layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<div class="book-memory-print"><svg viewBox="0 55 476 520" preserveAspectRatio="xMidYMid slice"><image href="assets/couple/book-memory.png" width="476" height="636"/></svg></div>';
 view.append(layer);const print=layer.firstElementChild;
 return({index,width,height,mobile})=>{const quad=bookQuad(index);layer.hidden=!quad;if(!quad)return;const points=projectCard(quad,{width,height,mobile,frame:index});print.style.transform=`matrix3d(${quadMatrix(points).join(',')})`;print.style.opacity='1';
 // While the camera is still entering the printed memory, clip to its photographed window.
 const windows=[[190,[453,300,826,548]],[199,[359,219,919,589]],[209,[210,96,1065,660]],[219,[0,0,1280,720]]];
 if(index<219){let box=windows[0][1];for(let i=1;i<windows.length;i++){const[a,qa]=windows[i-1],[b,qb]=windows[i];if(index<=b){const t=(index-a)/(b-a);box=qa.map((v,j)=>v+(qb[j]-v)*t);break;}}const[x,y,r,b]=box,clip=projectCard([[x,y],[r,y],[r,b],[x,b]],{width,height,mobile,frame:index});layer.style.clipPath=`polygon(${clip.map(p=>p.map(v=>v+'px').join(' ')).join(',')})`;}else layer.style.clipPath='none';
 layer.dataset.frame=String(index);};
}
