import test from 'node:test';
import assert from 'node:assert/strict';
import { characterScene } from '../choreography.mjs';
const viewport={width:1440,height:900};
test('the welcome characters enter from opposite sides and meet on the courtyard floor',()=>{
 const a=characterScene('couple',0,viewport),b=characterScene('couple',.45,viewport);
 assert.ok(a.actors[0].x<0);assert.ok(a.actors[1].x>viewport.width);
 assert.ok(b.actors[0].x>viewport.width*.4);assert.ok(b.actors[1].x<viewport.width);
 assert.equal(b.actors[0].pose,3);assert.equal(b.actors[1].pose,3);
});
test('the train-platform walk covers distance and switches stride poses',()=>{
 const a=characterScene('journeys',.3,viewport),b=characterScene('journeys',.7,viewport);
 assert.ok(b.actors[0].x-a.actors[0].x>viewport.width*.18);
 const poses=new Set([.31,.34,.37,.4,.43].map(p=>characterScene('journeys',p,viewport).actors[0].pose));
 assert.ok(poses.size>=3);
});
test('first meeting changes from separate walking figures into the approved seated composition',()=>{
 assert.equal(characterScene('first-meeting',.2,viewport).pair.opacity,0);
 assert.equal(characterScene('first-meeting',.5,viewport).pair.opacity,1);
 assert.equal(characterScene('first-meeting',.5,viewport).actors[0].opacity,0);
});
test('dance poses and positions change with scroll, and reverse exactly',()=>{
 const a=characterScene('sangeet',.35,viewport),b=characterScene('sangeet',.6,viewport);
 assert.notEqual(a.actors[0].x,b.actors[0].x);
 assert.deepEqual(characterScene('sangeet',.35,viewport),a);
});
test('paths clamp safely and reduced motion retains the approved still illustration',()=>{
 for(const id of ['couple','first-meeting','journeys','sangeet','wedding','mandva','forever','carnival','closing']){
 assert.deepEqual(characterScene(id,-10,viewport),characterScene(id,0,viewport));
 assert.deepEqual(characterScene(id,10,viewport),characterScene(id,1,viewport));
 const f=characterScene(id,.5,{...viewport,reduced:true});
 assert.equal(f.pair.opacity,1);assert.equal(f.pair.scale,1);assert.equal(f.pair.x,0);assert.equal(f.actors.length,0);
 }
});
