import test from 'node:test';
import assert from 'node:assert/strict';
import { openingFrame,portalBounds } from '../opening-math.mjs';

test('doors are scroll controlled, followed by a readable invitation and entry into the meetup',()=>{
 const start=openingFrame(0),hinge=openingFrame(.17),card=openingFrame(.36),family=openingFrame(.52),meet=openingFrame(.94);
 assert.equal(start.doorAngle,0);assert.equal(start.coverOpacity,1);
 assert.ok(hinge.doorAngle>20&&hinge.doorAngle<108);
 assert.equal(card.paperOpacity,1);assert.equal(card.coverOpacity,0);assert.equal(card.travel,0);
 assert.equal(family.familyOpacity,1);assert.equal(family.welcomeOpacity,0);
 assert.equal(meet.meetupCopy,1);assert.equal(meet.paperOpacity,0);assert.equal(meet.archOpacity,0);
});
test('every scene value is deterministic and reverses to the same pose without timers',()=>{
 const before=openingFrame(.19);openingFrame(.9);assert.deepEqual(openingFrame(.19),before);
 assert.deepEqual(openingFrame(-1),openingFrame(0));assert.deepEqual(openingFrame(2),openingFrame(1));
 for(let p=0;p<=1;p+=.003){for(const value of Object.values(openingFrame(p)))if(typeof value==='number')assert.ok(Number.isFinite(value));}
});
test('camera motion remains continuous at every transition boundary',()=>{
 for(const p of [.025,.055,.105,.16,.28,.30,.37,.425,.465,.57,.60,.73,.84,.91]){
  const a=openingFrame(p-.000001),b=openingFrame(p+.000001);
  for(const key of Object.keys(a))if(typeof a[key]==='number')assert.ok(Math.abs(a[key]-b[key])<.01,`${p}:${key}`);
 }
});
test('the framed memory grows to exactly fill portrait and landscape viewports',()=>{
 for(const [width,height]of [[320,568],[390,844],[844,390],[1440,900]]){
  const options={width,height,paperHeight:Math.min(height*.73,600)};
  const initial=portalBounds(.36,options),middle=portalBounds(.73,options),end=portalBounds(.9,options);
  assert.ok(initial.width<=154);assert.ok(initial.y>=0);assert.ok(middle.width>initial.width);
  assert.deepEqual(end,{x:0,y:0,width,height});
 }
});
