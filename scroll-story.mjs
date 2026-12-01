import { sceneProgress, motionFrame } from './motion-math.mjs';
import { createCinema } from './cinema.mjs';
import { characterScene, spriteSheets } from './choreography.mjs';

const layers = {
  couple: ['characters-wedding', 'background-day'],
  'first-meeting': ['characters-meeting', 'background-day'],
  journeys: ['characters-journey', 'background-journey'],
  forever: ['characters-forever', 'background-sunset'],
  mandva: ['characters-mandva', 'background-day'],
  sangeet: ['characters-sangeet', 'background-evening'],
  carnival: ['characters-carnival', 'background-day'],
  wedding: ['characters-wedding', 'background-day'],
  closing: ['characters-closing', 'background-evening']
};

const imageCache = new Map();
function loadImage(name) {
  if (!imageCache.has(name)) {
    imageCache.set(name, new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => image.decode().then(() => resolve(image)).catch(reject);
      image.onerror = reject;
      image.src = `assets/layers/${name}.webp`;
    }));
  }
  return imageCache.get(name);
}

function makePetals(container, isEvening) {
  const field = document.createElement('div');
  field.className = `scene-atmosphere${isEvening ? ' is-evening' : ''}`;
  field.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 8; index++) {
    const petal = document.createElement('i');
    petal.className = 'scene-petal';
    petal.style.cssText = `--petal-x:${12 + (index * 31) % 83}%;--petal-y:${8 + (index * 23) % 80}%;--petal-angle:${index * 47}deg;--petal-delay:${-index * 1.7}s;--petal-size:${7 + index % 4 * 2}px`;
    field.append(petal);
  }
  container.append(field);
}

async function prepareCast(scene) {
  const sheet=spriteSheets[scene.element.id];
  if(!sheet || scene.castReady || scene.castLoading) return;
  scene.castLoading=true;
  try {
    const image=new Image();image.src=`assets/motion/${sheet}.webp`;
    await image.decode();
    for(const actor of scene.actors) actor.style.backgroundImage=`url("${image.src}")`;
    scene.castReady=true;scene.stage.classList.add('cast-ready');
  } catch { scene.stage.dataset.cast='fallback'; }
  scene.lastProgress=-1;scene.invalidate?.();
}

function renderCast(scene,progress,mobile) {
  const frame=characterScene(scene.element.id,progress,{width:innerWidth,height:innerHeight,mobile});
  const pair=frame.pair;
  const props={'--route-x':pair.x+'px','--route-y':pair.y+'px','--route-scale':pair.scale,'--route-turn':pair.turn+'deg','--pair-opacity':spriteSheets[scene.element.id]&&!scene.castReady?1:pair.opacity,'--petal-burst':frame.petals};
  for(const [name,value] of Object.entries(props))scene.stage.style.setProperty(name,String(value));
  frame.actors.forEach((data,index)=>{
    const actor=scene.actors[index];if(!actor)return;
    const vars={'--actor-x':data.x-data.size*.4+'px','--actor-y':data.feet-data.size+'px','--actor-height':data.size+'px','--actor-scale':data.scale,'--actor-turn':data.turn+'deg','--actor-opacity':data.opacity};
    for(const [name,value] of Object.entries(vars))actor.style.setProperty(name,String(value));
    actor.style.backgroundPosition=`${data.pose*100/3}% ${data.row*100}%`;
    actor.dataset.pose=String(data.pose);
  });
}

async function prepareLayers(scene) {
  if(document.documentElement.classList.contains('film-edition'))return;
  if (scene.loading || scene.ready || !scene.art || !layers[scene.element.id]) return;
  scene.loading = true;
  const [characters, background] = layers[scene.element.id];
  try {
    const images = await Promise.all([loadImage(background), loadImage(characters)]);
    const backgroundImage = images[0].cloneNode();
    const characterImage = images[1].cloneNode();
    for (const image of [backgroundImage, characterImage]) {
      image.alt = ''; image.draggable = false;
      image.removeAttribute('loading');
    }
    backgroundImage.className = 'depth-background';
    characterImage.className = 'depth-characters';
    const light = document.createElement('div'); light.className = 'scene-light';
    const shadow = document.createElement('div'); shadow.className = 'character-shadow';
    const sprig = document.createElement('div'); sprig.className = 'depth-foreground';
    sprig.innerHTML = '<span class="painted-sprig sprig-left"></span><span class="painted-sprig sprig-right"></span>';
    scene.art.append(backgroundImage, light, shadow, characterImage, sprig);
    // Preserve the approved flat picture until BOTH replacement layers have decoded.
    await Promise.all([backgroundImage.decode(), characterImage.decode()]);
    scene.art.classList.add('is-layered');
    scene.element.dataset.layers = 'ready';
    scene.ready = true;
    scene.stage.classList.add('has-world-path');
    scene.lastProgress=-1;scene.invalidate?.();
    prepareCast(scene);
  } catch {
    // A failed image request must never make the original invitation disappear.
    scene.art.querySelectorAll('.depth-background,.depth-characters,.scene-light,.character-shadow,.depth-foreground').forEach(node => node.remove());
    scene.element.dataset.layers = 'fallback';
  } finally { scene.loading = false; }
}

export function initScrollStory(root = document) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const cinematic = matchMedia('(min-width: 1000px) and (min-height: 780px)');
  const scenes = [...root.querySelectorAll('[data-scene]')].map((element, index) => {
    element.classList.add('scroll-scene');
    const art = element.querySelector('.scene-art');
    const stage = document.createElement('div');
    stage.className = art ? 'scene-stage' : 'scene-stage plain-stage';
    while (element.firstChild) stage.append(element.firstChild);
    element.append(stage);
    if (art) {
      art.querySelector('img')?.classList.add('flat-scene-image');
      element.classList.add('has-scene-stage');
      if (layers[element.id]) element.classList.add('has-character-layers');
      if (['forever', 'mandva'].includes(element.id)) element.classList.add('seated-scene');
      makePetals(stage, ['sangeet','closing'].includes(element.id));
    }
    const items = [...element.querySelectorAll('.memory-card,.gallery-card,.blessing-card,.schedule-item,.venue-card,.family-frame')];
    items.forEach((item, itemIndex) => {
      item.classList.add('scroll-item');
      item.style.setProperty('--item-factor', String(0.65 + itemIndex % 3 * 0.35));
    });
    const actors=[];
    if(spriteSheets[element.id]) {
      const cast=document.createElement('div');cast.className='story-cast';cast.setAttribute('aria-hidden','true');
      for(let row=0;row<2;row++) {const actor=document.createElement('div');actor.className='story-actor';actor.dataset.character=row===0?'Moxali':'Meet';cast.append(actor);actors.push(actor);}
      stage.append(cast);
    }
    return { element, stage, art, index, items, actors, castReady:false, active: false, loading: false, ready: false, lastProgress: -1 };
  });

  let film = null;
  let animationFrame = 0;
  let destroyed = false;
  const active = new Set();
  const properties = {
    backgroundX: ['--background-x','px'], backgroundY: ['--background-y','px'], backgroundScale: ['--background-scale',''],
    characterX: ['--character-x','px'], characterY: ['--character-y','px'], characterScale: ['--character-scale',''], characterRotate: ['--character-rotate','deg'],
    foregroundX: ['--foreground-x','px'], foregroundY: ['--foreground-y','px'], copyY: ['--copy-y','px'], itemY: ['--item-y','px'], lightX: ['--light-x','%']
  };

  function render() {
    animationFrame = 0;
    if (destroyed || document.hidden || (reduced.matches && !film?.enabled)) return;
    const viewport = innerHeight;
    // Complete all geometry reads before style writes to avoid layout thrashing.
    const samples = film?.enabled ? film.sample() : [...active].map(scene => {
      const rect = scene.element.getBoundingClientRect();
      const pinned = cinematic.matches && scene.element.classList.contains('has-scene-stage');
      return { scene, progress: sceneProgress({ top: rect.top, height: rect.height, viewport, pinned }) };
    });
    const frames = samples.map(({ scene, progress }) => {
      return { scene, progress, frame: motionFrame(progress, { mobile: mobile.matches, direction: scene.index % 2 ? 1 : -1, dance: scene.element.id === 'sangeet' }) };
    });
    for (const { scene, progress, frame } of frames) {
      if (Math.abs(progress - scene.lastProgress) < 0.0002) continue;
      scene.lastProgress = progress;
      if(film?.enabled&&!document.documentElement.classList.contains('film-edition'))renderCast(scene,progress,mobile.matches);
      for (const [key, [property, unit]] of Object.entries(properties)) {
        for (const node of [scene.element, scene.stage]) node.style.setProperty(property, `${frame[key].toFixed(3)}${unit}`);
      }
      scene.element.style.setProperty('--scene-progress', progress.toFixed(4));
      scene.stage.style.setProperty('--scene-progress', progress.toFixed(4));
      scene.element.dataset.scrollProgress = progress.toFixed(3);
    }
  }
  function schedule() {
    if (!animationFrame && (!reduced.matches || film?.enabled) && !document.hidden) animationFrame = requestAnimationFrame(render);
  }
  function updatePreference() {
    const enabled = !reduced.matches;
    document.documentElement.classList.toggle('motion-on', enabled);
    document.documentElement.classList.toggle('motion-reduced', !enabled);
    if (!enabled && animationFrame) { cancelAnimationFrame(animationFrame); animationFrame = 0; }
    for (const scene of scenes) {
      scene.lastProgress = -1;
      if (enabled && scene.active) prepareLayers(scene);
    }
    film?.syncMode();
    schedule();
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      const scene = scenes.find(item => item.element === entry.target);
      scene.active = entry.isIntersecting;
      scene.element.classList.toggle('scene-active', scene.active);
      if (scene.active) {
        active.add(scene);
        if (!reduced.matches) prepareLayers(scene);
      } else active.delete(scene);
    }
    schedule();
  }, { rootMargin: '100% 0px 100% 0px', threshold: 0 }) : null;
  if (observer) scenes.forEach(scene => observer.observe(scene.element));
  else scenes.forEach(scene => { scene.active = true; active.add(scene); prepareLayers(scene); });

  scenes.forEach(scene=>{scene.invalidate=schedule;});
  film = createCinema(scenes, { reduced, mobile, requestRender: schedule, prepareLayers });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', updatePreference, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', updatePreference);
  cinematic.addEventListener('change', updatePreference);
  mobile.addEventListener('change', updatePreference);
  updatePreference();

  return { openInvitation: film.openInvitation, destroy: () => {
    destroyed = true;
    if (animationFrame) cancelAnimationFrame(animationFrame);
    observer?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', updatePreference);
    document.removeEventListener('visibilitychange', schedule);
    reduced.removeEventListener('change', updatePreference);
    cinematic.removeEventListener('change', updatePreference);
    mobile.removeEventListener('change', updatePreference);
  } };
}
