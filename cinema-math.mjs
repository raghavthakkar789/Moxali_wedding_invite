const clamp = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const smooth = value => { const t=clamp(value); return t*t*(3-2*t); };

export function chapterProgress({top,height,viewport,last=false}) {
  return clamp(-top/Math.max(1,height-(last?viewport:0)));
}

export function chapterFrame(progress, { last=false }={}) {
  const p=clamp(progress);
  const entrance=smooth(p/.13);
  const departure=last ? 0 : smooth((p-.72)/.16);
  return {
    copyOpacity: entrance*(1-departure),
    copyX: (1-entrance)*-32 + departure*-18,
    cameraScale: 1+p*.13,
    cameraX: (p-.5)*-18,
    nextOpacity: last ? 0 : smooth((p-.82)/.18),
    curtain: smooth((p-.8)/.2)
  };
}
export function cardFrame(progress,count) {
  const n=Math.max(1,count);
  const local=clamp((progress-.08)/.8)*n;
  return {index:Math.min(n-1,Math.floor(local)),progress:local>=n?1:local-Math.floor(local)};
}
export function chapterDuration(id) {
  if(id==='invitation') return 100;
  if(['memories','gallery','blessings'].includes(id)) return 460;
  if(id==='venues') return 380;
  if(['mandva','sangeet','carnival','wedding'].includes(id)) return 380;
  if(id==='closing') return 320;
  return 340;
}
