import { journeyFrame, wardrobeFrame, costumeAssets } from './continuous-journey.mjs';

/** Persistent cast above the dissolving scenery, never owned by a chapter. */
export function createContinuousCast(viewport,{mobile,requestRender}) {
 const root=document.createElement('div');root.className='journey-cast';root.hidden=true;
 root.setAttribute('aria-hidden','true');root.inert=true;
 const slots=Array.from({length:2},()=>{
  const layer=document.createElement('div');layer.className='journey-costume';
  const actors=[0,1].map(row=>{const actor=document.createElement('div');actor.className='story-actor';actor.dataset.character=row===0?'Moxali':'Hardik';layer.append(actor);return actor;});
  const pair=document.createElement('img');pair.className='journey-pair';pair.alt='';pair.draggable=false;layer.append(pair);root.append(layer);
  return{layer,actors,pair,asset:null};
 });
 viewport.append(root);
 const cache=new Map();
 function load(asset){
  if(cache.has(asset))return cache.get(asset);
  const item={ready:false,failed:false,image:new Image()};cache.set(asset,item);
  item.image.src=costumeAssets[asset];
  item.image.decode().then(()=>{item.ready=true;requestRender();}).catch(()=>{item.failed=true;requestRender();});
  return item;
 }
 load('wedding');
 function hide(){root.hidden=true;viewport.classList.remove('continuous-cast-ready');}
 function render(cursor,{enabled,scene,next}={}){
  if(!enabled||cursor<1){hide();return;}
  const frame=journeyFrame(cursor,{width:innerWidth,height:innerHeight,mobile:mobile.matches});
  for(const outfit of [...frame.wardrobe,...wardrobeFrame(cursor+.6)])load(outfit.asset);
  // If a scenery plate failed, its original complete illustration remains the fallback.
  if((scene.art&&!scene.ready)||(next?.art&&!next.ready)){hide();return;}
  const ready=frame.wardrobe.filter(outfit=>load(outfit.asset).ready&&outfit.opacity>0);
  if(!ready.length){hide();return;}
  root.hidden=false;viewport.classList.add('continuous-cast-ready');
  root.dataset.cursor=cursor.toFixed(5);root.dataset.step=String(frame.step);
  const total=ready.reduce((sum,outfit)=>sum+outfit.opacity,0);
  slots.forEach((slot,index)=>{
   const outfit=ready[index];slot.layer.hidden=!outfit;if(!outfit)return;
   slot.layer.style.opacity=String(outfit.opacity/total);
   const paired=outfit.asset.startsWith('pair:');
   slot.layer.dataset.asset=outfit.asset;slot.layer.classList.toggle('is-paired',paired);
   if(slot.asset!==outfit.asset){
    const url=load(outfit.asset).image.src;
    if(paired)slot.pair.src=url;
    else for(const actor of slot.actors)actor.style.backgroundImage=`url("${url}")`;
    slot.asset=outfit.asset;
   }
   frame.actors.forEach((data,row)=>{
    const actor=slot.actors[row];
    actor.style.setProperty('--actor-x',data.x-data.size*.4+'px');
    actor.style.setProperty('--actor-y',data.feet-data.size+'px');
    actor.style.setProperty('--actor-height',data.size+'px');
    actor.style.setProperty('--actor-scale','1');actor.style.setProperty('--actor-opacity','1');
    const sourceDirection=outfit.asset==='meeting'&&row===1?-1:1;
    const facing=outfit.asset==='dance'||data.pose===3?1:data.direction*sourceDirection;
    actor.style.setProperty('--actor-facing',String(facing));
    actor.style.setProperty('--actor-turn',data.turn+'deg');
    actor.style.backgroundPosition=`${data.pose*100/3}% ${row*100}%`;actor.dataset.pose=String(data.pose);
   });
   const x=(frame.actors[0].x+frame.actors[1].x)/2;
   slot.pair.style.height=frame.size*.94+'px';slot.pair.style.width=frame.size*1.2+'px';
   slot.pair.style.transform=`translate3d(${x-frame.size*.6}px,${frame.feet-frame.size*.94}px,0)`;
  });
 }
 return{render,hide,root};
}
