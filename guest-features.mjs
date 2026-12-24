import {ceremonyIcon} from './wedding-art.mjs';
import {translations} from './translations.mjs';
import {blessings} from './content.mjs';
export function initGuestFeatures(){
 const board=document.querySelector('#blessing-grid'),viewport=board.parentElement,reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const samples=[...blessings,{name:'દિશા',text:'તમારો દરેક દિવસ એકબીજાના પ્રેમથી મહેકતો રહે. ખૂબ ખૂબ શુભેચ્છાઓ!'},{name:'મોક્ષાલીનો પરિવાર',text:'હંમેશાં હસતાં રહો, સાથે ખીલતાં રહો. અમારી દીકરી અને જમાઈને ભરપૂર આશીર્વાદ.'}];
 function note(item,clone=false,index=0){
  const n=document.createElement('article');n.className='wish-note';n.dataset.paper=['folded','scalloped','postcard'][index%3];if(item.user)n.dataset.user='';if(clone){n.setAttribute('aria-hidden','true');n.inert=true;}
  const header=document.createElement('div');header.className='wish-card-header';const label=document.createElement('span');label.className='wish-addressee';label.lang='en';label.innerHTML='TO MOXALI & MEET<br><i>A little letter of love</i>';const stamp=document.createElement('span');stamp.className='wish-postage';stamp.setAttribute('aria-hidden','true');stamp.innerHTML=ceremonyIcon(index%2?'classic':'wedding');header.append(label,stamp);
  const body=document.createElement('div');body.className='wish-card-body';if(item.text.length>220)body.tabIndex=0;const text=document.createElement('blockquote');text.textContent=item.text;body.append(text);
  const footer=document.createElement('div');footer.className='wish-card-footer';const author=document.createElement('p');author.className='note-author';author.textContent=item.name;const relation=document.createElement('small');relation.textContent=item.relation||(item.user&&document.documentElement.dataset.language==='en'?'With love and blessings':'સ્નેહ અને આશીર્વાદ સાથે');footer.append(author,relation);const fold=document.createElement('span');fold.className='wish-paper-fold';fold.setAttribute('aria-hidden','true');n.append(header,body,footer,fold);return n;
 }
 function fill(){board.replaceChildren();for(let cycle=0;cycle<2;cycle++){const group=document.createElement('div');group.className='notes-group';if(cycle){group.setAttribute('aria-hidden','true');group.inert=true;}samples.forEach((s,index)=>group.append(note(s,cycle>0,index)));board.append(group);}}
 fill();viewport.addEventListener('pointerdown',()=>{viewport.classList.add('is-paused');const b=document.querySelector('#pause-notes');b.setAttribute('aria-pressed','true');b.textContent='ચાલુ કરો ▶';},{passive:true});document.querySelector('#pause-notes').addEventListener('click',e=>{const b=e.currentTarget,pause=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(pause));b.textContent=pause?'ચાલુ કરો ▶':'રોકો ⏸';viewport.classList.toggle('is-paused',pause);});
 document.querySelector('#wishes-form').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;const name=f.elements.name.value.trim(),text=f.elements.message.value.trim();if(!name||!text){document.querySelector('#wish-status').textContent='કૃપા કરીને નામ અને શુભેચ્છા લખો.';return;}samples.unshift({name,text,user:true,relation:f.elements.relation.value.trim()});fill();f.reset();document.querySelector('#wish-status').textContent='આપના સ્નેહ માટે આભાર! સંદેશ આ નમૂનારૂપ પોથીમાં ઉમેરાયો છે.';});
 const track=document.querySelector('.photo-track');track.tabIndex=-1;const originals=[...track.children];originals.forEach(n=>{const copy=n.cloneNode(true);copy.inert=true;copy.setAttribute('aria-hidden','true');copy.removeAttribute('data-gallery-index');track.append(copy);});
 const photoView=track.parentElement;document.querySelector('#photos-left').addEventListener('click',()=>{photoView.classList.add('is-paused');photoView.scrollBy({left:-300,behavior:reduced.matches?'instant':'smooth'});});document.querySelector('#photos-right').addEventListener('click',()=>{photoView.classList.add('is-paused');photoView.scrollBy({left:300,behavior:reduced.matches?'instant':'smooth'});});
 // Arrow controls switch the decorative automatic track into an ordinary scrollable gallery.
 photoView.addEventListener('pointerdown',()=>photoView.classList.add('is-paused'),{passive:true});photoView.addEventListener('keydown',()=>photoView.classList.add('is-paused'));

}
export {initSelfie} from './photo-booth.mjs';
