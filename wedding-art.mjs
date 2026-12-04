/** Original vector wedding decorations, shared by the page and exported photographs. */
const flowers='<g fill="#B88A3B"><circle cx="0" cy="-8" r="7"/><circle cx="8" cy="0" r="7"/><circle cx="0" cy="8" r="7"/><circle cx="-8" cy="0" r="7"/></g><circle r="5" fill="#B88A3B"/>';
export const ceremonyIcons={
 mandva:'<path d="M40 72V32q10-20 20 0v40M28 72h44M25 25q25 22 50 0M32 27l-5 15m18-10-3 15m17-15 3 15m12-20 4 15"/><path d="M44 55q-16-18 0-21m12 21q16-18 0-21M45 50q15-5 9 14l-6 3M50 22v7"/>',
 sangeet:'<path d="M23 46q27-18 54 0v28q-27 16-54 0zM23 46l54 28M77 46 23 74M23 60h54M34 40l9-18m12 16 9-16"/><path d="M70 20v15m0-10 12-3v12"/><circle cx="67" cy="35" r="3"/><circle cx="79" cy="34" r="3"/>',
 haldi:'<path d="M18 58h64q-5 25-32 25T18 58zM18 58q32-12 64 0M34 79v8h32v-8"/><path d="M50 58V23m0 15q-20 0-17-15 17 0 17 15zm0 9q20 0 17-15-17 0-17 15z"/><circle cx="50" cy="19" r="8"/>',
 wedding:'<path d="M16 80V34h68v46M10 34q40-45 80 0M24 80V40m52 40V40M20 80h16m28 0h16M30 34v13m20-17v20m20-16v13"/><path d="M42 79q-10-12 0-21 7 7 3 12 12-6 13 9z"/>',
 classic:'<path d="M30 65q-17-34 6-40 14-3 14 18 0-21 14-18 23 6 6 40L50 83z"/><path d="M17 50q-12 20 8 32m58-32q12 20-8 32"/>'
};
export const ceremonyIcon=id=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="ceremony-icon"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ceremonyIcons[id]||ceremonyIcons.wedding}</g></svg>`;
export function toranMarkup(){return `<svg class="wedding-toran" viewBox="0 0 1200 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 15Q150 95 300 15Q450 95 600 15Q750 95 900 15Q1050 95 1200 15" fill="none" stroke="#B88A3B" stroke-width="12"/>${Array.from({length:41},(_,i)=>{const x=i*30,y=15+35*Math.sin((i%10)/10*Math.PI);return `<g transform="translate(${x} ${y})">${flowers}<path d="M0 13q-15 18 0 38 15-20 0-38" fill="#174C3C" stroke="#B88A3B" stroke-width="1"/></g>`;}).join('')}<g stroke="#B88A3B" stroke-width="2" fill="#B88A3B">${[150,450,750,1050].map(x=>`<path d="M${x} 50v35m-12 15q0-22 12-22t12 22z"/><circle cx="${x}" cy="105" r="3"/>`).join('')}</g></svg>`;}
export function drawWeddingFrame(ctx,{filter,color='#B88A3B',strength=.8}){
 const w=ctx.canvas.width,h=ctx.canvas.height,palettes={wedding:['#802D23','#B88A3B','#B88A3B'],mandva:['#D99083','#B88A3B','#B88A3B'],sangeet:['#174C3C','#B88A3B','#D99083'],haldi:['#B88A3B','#B88A3B','#B88A3B'],classic:['#174C3C','#B88A3B','#D99083']};const [base,petal,accent]=palettes[filter]||palettes.wedding;
 ctx.save();ctx.globalAlpha=.65+strength*.35;
 const flower=(x,y,r,c=petal)=>{ctx.save();ctx.translate(x,y);ctx.fillStyle=c;for(let n=0;n<10;n++){ctx.rotate(Math.PI/5);ctx.beginPath();ctx.ellipse(0,r*.6,r*.35,r*.57,0,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#B88A3B';ctx.beginPath();ctx.arc(0,0,r*.3,0,Math.PI*2);ctx.fill();ctx.restore();};
 const leaf=(x,y,turn=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(turn);ctx.fillStyle='#174C3C';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-17,18,0,40);ctx.quadraticCurveTo(17,18,0,0);ctx.fill();ctx.strokeStyle='#B88A3B';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,3);ctx.lineTo(0,35);ctx.stroke();ctx.restore();};
 const bell=(x,y)=>{ctx.strokeStyle=color;ctx.fillStyle='#B88A3B';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-34);ctx.lineTo(x,y);ctx.stroke();ctx.beginPath();ctx.moveTo(x-13,y+20);ctx.quadraticCurveTo(x-12,y,x,y);ctx.quadraticCurveTo(x+12,y,x+13,y+20);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(x,y+25,3,0,Math.PI*2);ctx.fill();};
 ctx.fillStyle=base;ctx.fillRect(0,0,19,h);ctx.fillRect(w-19,0,19,h);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.strokeRect(23,23,w-46,h-46);ctx.lineWidth=1;ctx.strokeRect(30,30,w-60,h-60);
 if(filter==='sangeet'){
  ctx.fillStyle=base;ctx.fillRect(0,0,w,26);for(let i=1;i<17;i++){const x=i*w/17,y=50+(i%3)*20;ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle=i%2?'#F5E6CF':accent;ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fill();}
  for(const x of[44,w-44]){ctx.save();ctx.translate(x,h-165);ctx.rotate(x<w/2?-.3:.3);ctx.fillStyle='#D99083';ctx.strokeStyle=color;ctx.lineWidth=3;ctx.fillRect(-26,-26,52,65);ctx.strokeRect(-26,-26,52,65);for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-26,-26+i*20);ctx.lineTo(26,-6+i*14);ctx.stroke();}ctx.restore();}
 }else{
  ctx.strokeStyle=petal;ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(0,30);ctx.quadraticCurveTo(w*.25,112,w*.5,30);ctx.quadraticCurveTo(w*.75,112,w,30);ctx.stroke();
  for(let i=0;i<=22;i++){const x=i*w/22,y=30+Math.sin((i%11)/11*Math.PI)*40;flower(x,y,14);if(i%2===0)leaf(x,y+12,i%4?.15:-.15);}
  for(const x of[w*.25,w*.75])bell(x,92);
  if(filter==='wedding'){for(const x of[31,w-31]){ctx.fillStyle=base;ctx.fillRect(x-9,50,18,h-210);for(let y=110;y<h-220;y+=48){flower(x,y,14,'#F5E6CF');flower(x,y+23,12,'#D99083');}}}
  if(filter==='haldi'){for(const x of[40,w-40])for(let i=0;i<9;i++)flower(x,110+i*31,15);ctx.fillStyle='#B88A3B';ctx.beginPath();ctx.ellipse(w/2,59,45,19,0,0,Math.PI);ctx.fill();flower(w/2,53,15);}
  if(filter==='mandva'){for(const x of[35,w-35]){for(let i=0;i<5;i++)leaf(x,120+i*55,x<w/2?-.3:.3);ctx.strokeStyle=color;ctx.lineWidth=3;ctx.strokeRect(x-9,h-218,18,45);flower(x,h-225,17);}}
 }
 // A silk inscription band keeps names readable without tinting the photograph.
 ctx.globalAlpha=1;ctx.fillStyle=base;ctx.beginPath();ctx.moveTo(0,h-139);ctx.quadraticCurveTo(w/2,h-170,w,h-139);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(20,h-135);ctx.quadraticCurveTo(w/2,h-165,w-20,h-135);ctx.stroke();
 for(const x of[35,w-35])flower(x,h-105,23);
 ctx.restore();
}
