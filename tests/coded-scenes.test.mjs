import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { codedFrame,codedOrder } from '../coded-motion.mjs';
import { filmOrder } from '../film-manifest.mjs';

test('the coded experience preserves all chapters and the four event order',()=>{
 assert.deepEqual(codedOrder,filmOrder);
 assert.deepEqual(codedOrder.slice(8,12),['mandva','sangeet','carnival','wedding']);
});
test('scroll changes articulated dancing and family ceremony gestures and reverses exactly',()=>{
 const first=codedFrame(9.32),second=codedFrame(9.40);
 assert.notEqual(first.people[0].leftArm,second.people[0].leftArm);
 assert.notEqual(first.family[0].rightElbow,second.family[0].rightElbow);
 assert.deepEqual(codedFrame(9.32),first);
 assert.ok(codedFrame(10.45).family[2].handGlow>.9);
 assert.ok(codedFrame(11.5).people.every(p=>p.garland>.9));
 assert.notEqual(codedFrame(4.31).people[0].leftLeg,codedFrame(4.37).people[0].leftLeg);
});
test('persistent cast poses and positions have no resets at scene boundaries',()=>{
 for(let boundary=2;boundary<=15;boundary++){
  const before=codedFrame(boundary-.00001),after=codedFrame(boundary+.00001);
  for(let i=0;i<2;i++)for(const key of ['x','y','scale','head','leftArm','rightElbow'])assert.ok(Math.abs(before.people[i][key]-after.people[i][key])<.1,`${boundary}:${key}`);
 }
});
test('the Mandvo object zoom remains continuous into Sangeet and haldi covers the wedding cut',()=>{
 assert.ok(codedFrame(8.999).camera.scale>6.9);
 assert.ok(Math.abs(codedFrame(8.99999).camera.scale-codedFrame(9.00001).camera.scale)<.001);
 assert.equal(codedFrame(9.25).camera.scale,1);
 assert.equal(codedFrame(10.999).splash,1);assert.equal(codedFrame(11).splash,1);assert.equal(codedFrame(11.3).splash,0);
});
test('portrait and landscape compositions stay finite and keep the couple in frame',()=>{
 for(const [width,height] of [[320,568],[390,844],[844,390],[1440,900]])for(let c=1;c<16;c+=.09){
  const f=codedFrame(c,{width,height});for(const a of f.people){assert.ok(a.x>0&&a.x<f.width);for(const v of Object.values(a))assert.ok(Number.isFinite(v));}
 }
});
test('reduced motion removes gestures, particle travel and camera effects',()=>{
 const f=codedFrame(8.99,{reduced:true});assert.equal(f.camera.scale,1);assert.equal(f.particles,0);assert.equal(f.splash,0);
 assert.ok(f.people.every(a=>a.head===0&&a.turn===0&&a.leftLeg===0));
});
test('the cinematic runtime creates SVG scenery and no video players or external generation requests',async()=>{
 const src=await readFile('coded-stage.mjs','utf8'),entry=await readFile('film-player.mjs','utf8');
 assert.match(entry,/createCodedStage/);assert.match(src,/createElementNS/);
 assert.doesNotMatch(src,/createElement\(['"]video|\.mp4|\.webm|fetch\(|setInterval|Date\.now|performance\.now/);
});
