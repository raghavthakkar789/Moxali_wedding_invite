/** A real seal button: tap, keyboard activation, or drag across the ribbon. */
export function createOpeningDesign(stage) {
 const copy=stage.querySelector('.hero-copy');
 const button=stage.querySelector('#open-invitation');
 const marker=document.createComment('invitation opening button');button.before(marker);
 const original=button.innerHTML;
 const design=document.createElement('div');design.className='gate-design';
 design.innerHTML=`<div class="gate-heading" aria-hidden="true"><span>સ્નેહથી મોકલેલું આમંત્રણ</span><strong lang="en">Moxali <em>&</em> Hardik</strong><i></i></div>
 <div class="gate-cabinet"><div class="gate-interior" aria-hidden="true"><span class="gate-flower">❧</span><span>પ્રેમથી લખાયેલી એક વાર્તા</span><strong lang="en">M & H</strong><span>આપનું હાર્દિક સ્વાગત છે</span></div><div class="gate-door gate-door-left" aria-hidden="true"></div><div class="gate-door gate-door-right" aria-hidden="true"></div><div class="gate-ribbon" aria-hidden="true"><i></i><i></i></div><div class="gate-seal-place"></div><div class="gate-sparkles" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="--spark:${i}"></i>`).join('')}</div></div>
 <p class="gate-touch-hint" id="gate-touch-hint">મુદ્રાને સ્પર્શ કરો અથવા રિબન પર સરકાવો<span>અને અમારી વાર્તામાં પધારો.</span></p>`;
 stage.append(design);stage.classList.add('gate-mode');
 button.classList.add('gate-seal');
 button.innerHTML='<span class="seal-monogram" lang="en">M<span>&</span>H</span><span class="seal-action">આમંત્રણ ખોલો</span>';
 button.setAttribute('aria-label','મુદ્રા ખોલીને આમંત્રણ જુઓ');button.setAttribute('aria-describedby','gate-touch-hint');
 design.querySelector('.gate-seal-place').append(button);
 let drag=null,pending=0,lastPointer=null;
 const cabinet=design.querySelector('.gate-cabinet');
 function resetTilt(){cabinet.style.setProperty('--gate-tilt-x','0deg');cabinet.style.setProperty('--gate-tilt-y','0deg');}
 design.addEventListener('pointermove',event=>{
  if(document.documentElement.classList.contains('invitation-opening')||event.pointerType==='touch')return;
  lastPointer={x:event.clientX,y:event.clientY};
  if(!pending)pending=requestAnimationFrame(()=>{pending=0;const r=cabinet.getBoundingClientRect();cabinet.style.setProperty('--gate-tilt-y',Math.max(-4,Math.min(4,(lastPointer.x-r.left-r.width/2)/r.width*8))+'deg');cabinet.style.setProperty('--gate-tilt-x',Math.max(-3,Math.min(3,-(lastPointer.y-r.top-r.height/2)/r.height*6))+'deg');});
 });
 design.addEventListener('pointerleave',resetTilt);
 button.addEventListener('pointerdown',event=>{if(button.disabled||event.button!==0)return;drag={id:event.pointerId,x:event.clientX};button.setPointerCapture(event.pointerId);});
 button.addEventListener('pointermove',event=>{if(!drag||drag.id!==event.pointerId)return;const distance=Math.max(-90,Math.min(90,event.clientX-drag.x));cabinet.style.setProperty('--seal-pull',distance+'px');});
 const endDrag=event=>{if(!drag||drag.id!==event.pointerId)return;const distance=event.clientX-drag.x;drag=null;cabinet.style.setProperty('--seal-pull','0px');if(event.type==='pointerup'&&Math.abs(distance)>=48)button.click();};
 button.addEventListener('pointerup',endDrag);button.addEventListener('pointercancel',endDrag);
 return {
  begin(){resetTilt();cabinet.style.setProperty('--seal-pull','0px');},
  finish(){if(pending)cancelAnimationFrame(pending);button.classList.remove('gate-seal');button.innerHTML=original;button.removeAttribute('aria-label');button.removeAttribute('aria-describedby');marker.after(button);design.hidden=true;copy.style.removeProperty('opacity');}
 };
}
