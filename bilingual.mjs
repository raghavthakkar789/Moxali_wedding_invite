import { translations } from './translations.mjs';
/** Mixed editorial mode, plus complete English and Gujarati reading modes. No persisted guest data. */
export function initBilingual(){
 let mode='both';const known=new Set();
 const controls=document.createElement('div');controls.className='language-switch';controls.setAttribute('role','group');controls.setAttribute('aria-label','Invitation language');
 controls.innerHTML='<button type="button" data-language="en" lang="en">EN</button><button type="button" data-language="gu" lang="gu">ગુ</button><button type="button" data-language="both" lang="en">Both</button>';
 document.querySelector('.site-header').insertBefore(controls,document.querySelector('#music-toggle'));
 function render(span){const gu=span.dataset.original,en=translations[gu];if(!en)return;const heading=span.closest('h2,h3,button,summary,label,.eyebrow,.opening-caption,.paper-heading,.paper-window-label');const language=mode==='both'?(heading?'en':'gu'):mode;span.lang=language;const value=(span.dataset.before||'')+(language==='en'?en:gu)+(span.dataset.after||'');if(span.textContent!==value)span.textContent=value;}
 function collect(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let node;
  while(node=walker.nextNode())if(!node.parentElement.closest('script,style,textarea,.language-switch,[data-original],.bilingual-subtitle')&&translations[node.textContent.trim()])nodes.push(node);
  for(const text of nodes){const span=document.createElement('span');span.dataset.before=text.textContent.match(/^\s*/)[0];span.dataset.after=text.textContent.match(/\s*$/)[0];span.dataset.original=text.textContent.trim();text.replaceWith(span);known.add(span);render(span);}
 }
 function subtitles(){
  document.querySelectorAll('h2,h3').forEach(heading=>{
   if(heading.closest('.opening-scroll')||heading.querySelector('.bilingual-subtitle'))return;
   const spans=[...heading.querySelectorAll('[data-original]')];if(!spans.length)return;
   const sub=document.createElement('span');sub.className='bilingual-subtitle';sub.lang='gu';sub.textContent=spans.map(s=>s.dataset.original).join(' ');heading.append(sub);
  });
 }
 function apply(){document.documentElement.dataset.language=mode;document.documentElement.lang=mode==='en'?'en':'gu';for(const span of known){if(span.isConnected)render(span);else known.delete(span);}controls.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===mode)));}
 controls.addEventListener('click',event=>{const button=event.target.closest('[data-language]');if(button){mode=button.dataset.language;apply();}});
 collect(document.body);subtitles();apply();
 const observer=new MutationObserver(records=>{let changed=false;for(const record of records)for(const node of record.addedNodes){if(node.nodeType===Node.TEXT_NODE){const parent=node.parentElement;if(parent&&!parent.closest('[data-original],.bilingual-subtitle,.language-switch')){collect(parent);changed=true;}}else if(node.nodeType===Node.ELEMENT_NODE&&!node.matches('[data-original],.bilingual-subtitle')){collect(node);changed=true;}}if(changed){subtitles();apply();}});
 observer.observe(document.body,{childList:true,subtree:true});
}
