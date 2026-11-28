import test from 'node:test';
import assert from 'node:assert/strict';
import { journeyFrame, wardrobeFrame } from '../continuous-journey.mjs';
const view={width:1440,height:900,mobile:false};
test('all chapter boundaries retain position, feet and scale instead of re-entering',()=>{
 for(let boundary=2;boundary<=15;boundary++) {
 const a=journeyFrame(boundary-.00001,view),b=journeyFrame(boundary+.00001,view);
 for(let i=0;i<2;i++) {
 assert.ok(Math.abs(a.actors[i].x-b.actors[i].x)<.2,`x at ${boundary}`);
 assert.ok(Math.abs(a.actors[i].feet-b.actors[i].feet)<.2,`feet at ${boundary}`);
 assert.ok(Math.abs(a.size-b.size)<.2,`size at ${boundary}`);
 assert.ok(b.actors[i].x>0&&b.actors[i].x<view.width,`on stage at ${boundary}`);
 }
 }
});
test('only the first welcome enters from outside the stage',()=>{
 const start=journeyFrame(1,view);assert.ok(start.actors[0].x<0);assert.ok(start.actors[1].x>view.width);
 const welcomed=journeyFrame(1.36,view);assert.ok(welcomed.actors.every(a=>a.x>0&&a.x<view.width));
});
test('the shared path reverses exactly, including through an outfit dissolve',()=>{
 for(const p of [2.92,3.5,4,8.95,10,14.94]) {
 const a=journeyFrame(p,view);journeyFrame(p+.5,view);assert.deepEqual(journeyFrame(p,view),a);
 const wardrobe=wardrobeFrame(p);assert.ok(wardrobe.every(x=>x.opacity>=0&&x.opacity<=1));
 assert.ok(Math.abs(wardrobe.reduce((sum,x)=>sum+x.opacity,0)-1)<1e-9);
 }
});
test('reading chapters retain smaller characters at the edges and walking never resets its phase',()=>{
 const a=journeyFrame(5.3,view),b=journeyFrame(4.3,view);
 assert.ok(a.size<b.size*.4);assert.ok(a.actors[0].x<view.width*.25);assert.ok(a.actors[1].x>view.width*.75);
 assert.equal(journeyFrame(8.999999,view).step,journeyFrame(9.000001,view).step);
});
test('wardrobe and dance cues never reset or jump the world coordinates',()=>{
 for(const point of [2.82,3.40,3.82,5.82,6.82,7.82,8.82,9.82,9.98,10.82,11.45,11.82,14.82]){
 const a=journeyFrame(point-.00001,view),b=journeyFrame(point+.00001,view);
 assert.ok(Math.abs(a.actors[0].x-b.actors[0].x)<.2,`continuous at cue ${point}`);
 }
});
