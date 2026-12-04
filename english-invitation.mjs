import {translations} from './translations.mjs';
import {events,gallery} from './content.mjs';
/** English presentation of authored invitation copy. Guest wishes are preserved verbatim. */
export function initEnglishInvitation(){
 const mode='en';const known=new Set(),attributes=new Map();
 Object.assign(translations,{'Moxali અને Meet — શરૂઆત':'Moxali & Meet — Back to the beginning','તસવીર બંધ કરો':'Close photograph','પહેલાની તસવીર':'Previous photograph','આગળની તસવીર':'Next photograph'});
 document.querySelectorAll('.story-line').forEach(p=>{const gu=[...p.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim(),en=p.querySelector('.en-echo')?.textContent.trim();if(gu&&en)translations[gu]=en;});
 gallery.forEach(p=>{translations['તસવીર ખોલો: '+p.title]='Open photograph: '+(translations[p.title]||p.title);});
 events.forEach(e=>{translations['સ્ત્રીઓ: '+e.her]='For her: '+(translations[e.her]||e.her);translations['પુરુષો: '+e.him]='For him: '+(translations[e.him]||e.him);});

 function match(value){const raw=value.trim();if(translations[raw])return{gu:raw,en:translations[raw],before:value.slice(0,value.indexOf(raw)),after:value.slice(value.indexOf(raw)+raw.length)};const core=raw.replace(/[\s↗↓↑→←＋+*⏸▶…]+$/gu,'');if(core&&translations[core])return{gu:core,en:translations[core],before:value.slice(0,value.indexOf(raw)),after:value.slice(value.indexOf(raw)+core.length)};return null;}
 function render(span){const item=match(span.dataset.original);if(!item)return;const value=item.before+(mode==='en'?item.en:item.gu)+item.after;if(span.textContent!==value)span.textContent=value;span.lang=mode==='en'?'en':'gu';}
 function collect(root){
  if(!root||root.nodeType!==1)return;
  if(root.matches('[data-original],.bilingual-subtitle,.en-echo,.language-switch'))return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let node;
  while(node=walker.nextNode())if(!node.parentElement.closest('script,style,textarea,input,.language-switch,[data-original],.bilingual-subtitle,.en-echo,.wish-note[data-user]')&&match(node.textContent))nodes.push(node);
  for(const text of nodes){const span=document.createElement('span');span.dataset.original=text.textContent;span.textContent=text.textContent;text.replaceWith(span);known.add(span);render(span);}
  for(const el of[root,...root.querySelectorAll('[placeholder],[aria-label]')])for(const attr of['placeholder','aria-label']){if(el.id==='music-toggle')continue;const value=el.getAttribute(attr);if(value&&match(value)&&!attributes.has(el))attributes.set(el,{[attr]:value});else if(value&&match(value)&&attributes.has(el)&&!attributes.get(el)[attr])attributes.get(el)[attr]=value;}
 }
 function apply(){document.documentElement.dataset.language=mode;document.documentElement.lang=mode==='en'?'en':'gu';document.title=mode==='en'?'Moxali & Meet — A story written in love':'Moxali & Meet — પ્રેમથી લખાયેલી એક વાર્તા';for(const span of known){if(span.isConnected)render(span);else known.delete(span);}for(const[el,attrs]of attributes){if(!el.isConnected){attributes.delete(el);continue;}for(const[attr,original]of Object.entries(attrs)){const m=match(original),value=mode==='en'?m.before+m.en+m.after:original;if(el.getAttribute(attr)!==value)el.setAttribute(attr,value);}}document.dispatchEvent(new CustomEvent('invitation-language',{detail:mode}));}
 collect(document.body);apply();
 new MutationObserver(records=>{let changed=false;for(const r of records)for(const n of r.addedNodes){if(n.nodeType===Node.TEXT_NODE){const parent=n.parentElement;if(parent&&!parent.closest('[data-original],.bilingual-subtitle,.en-echo,.language-switch')){collect(parent);changed=true;}}else if(n.nodeType===Node.ELEMENT_NODE&&!n.matches('[data-original],.bilingual-subtitle')){collect(n);changed=true;}}if(changed){apply();}}).observe(document.body,{childList:true,subtree:true});
}
