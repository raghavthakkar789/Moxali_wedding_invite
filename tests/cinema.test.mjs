import test from 'node:test';
import assert from 'node:assert/strict';
import { chapterFrame, cardFrame, chapterDuration } from '../cinema-math.mjs';

test('a chapter has an entrance, readable hold, and a crossfade into the next shot', () => {
  assert.equal(chapterFrame(0).copyOpacity, 0);
  assert.equal(chapterFrame(0.25).copyOpacity, 1);
  assert.equal(chapterFrame(0.6).copyOpacity, 1);
  assert.equal(chapterFrame(1).copyOpacity, 0);
  assert.equal(chapterFrame(0.75).nextOpacity, 0);
  assert.ok(chapterFrame(0.91).nextOpacity > 0 && chapterFrame(0.91).nextOpacity < 1);
  assert.equal(chapterFrame(1).nextOpacity, 1);
});
test('last chapter remains readable rather than fading to an empty screen', () => {
  assert.equal(chapterFrame(1,{last:true}).copyOpacity,1);
  assert.equal(chapterFrame(1,{last:true}).nextOpacity,0);
});
test('camera and chapter frames reverse exactly and clamp outside the timeline', () => {
  assert.deepEqual(chapterFrame(-3),chapterFrame(0));
  assert.deepEqual(chapterFrame(3),chapterFrame(1));
  const frame=chapterFrame(.4); chapterFrame(.8);
  assert.deepEqual(chapterFrame(.4),frame);
  assert.ok(chapterFrame(.8).cameraScale>chapterFrame(.2).cameraScale);
});
test('mobile card sequence exposes each of three memories in order', () => {
  assert.equal(cardFrame(.12,3).index,0);
  assert.equal(cardFrame(.5,3).index,1);
  assert.equal(cardFrame(.83,3).index,2);
  assert.equal(cardFrame(1,1).index,0);
});
test('the full story has longer chapters than the first parallax draft', () => {
  assert.equal(chapterDuration('invitation'),100);
  assert.ok(chapterDuration('sangeet')>=350);
  assert.ok(chapterDuration('gallery')>chapterDuration('couple'));
});

test('the closing animation reaches its last frame at the bottom of the page', async()=>{
 const {chapterProgress}=await import('../cinema-math.mjs');
 assert.equal(chapterProgress({top:-2200,height:3200,viewport:1000,last:true}),1);
 assert.equal(chapterProgress({top:-1600,height:3200,viewport:1000,last:false}),.5);
});
