import test from 'node:test';
import assert from 'node:assert/strict';
import { sceneProgress, motionFrame } from '../motion-math.mjs';

test('a pinned chapter follows scroll from its first frame to its last, in both directions', () => {
  const frame = top => sceneProgress({ top, height: 1800, viewport: 1000, pinned: true });
  assert.equal(frame(100), 0);
  assert.equal(frame(0), 0);
  assert.equal(frame(-400), 0.5);
  assert.equal(frame(-800), 1);
  assert.equal(frame(-900), 1);
  assert.equal(frame(-400), 0.5);
});
test('natural mobile scrolling spans entry, centre and exit without a pinned viewport', () => {
  const frame = top => sceneProgress({ top, height: 1200, viewport: 800, pinned: false });
  assert.equal(frame(800), 0);
  assert.equal(frame(-200), 0.5);
  assert.equal(frame(-1200), 1);
});
test('foreground characters and scenery move independently and remain bounded', () => {
  const start = motionFrame(0);
  const end = motionFrame(1);
  assert.ok(start.backgroundY < end.backgroundY);
  assert.ok(start.characterY > end.characterY);
  assert.ok(Math.abs(end.foregroundY - start.foregroundY) > Math.abs(end.characterY - start.characterY));
  assert.ok(end.characterScale > start.characterScale);
  assert.deepEqual(motionFrame(-10), start);
  assert.deepEqual(motionFrame(10), end);
  assert.ok(Object.values(motionFrame(0.5)).every(Number.isFinite));
});
test('mobile motion uses a smaller range and reduced motion has no movement', () => {
  assert.ok(Math.abs(motionFrame(0,{mobile:true}).characterY) < Math.abs(motionFrame(0).characterY));
  const reduced = motionFrame(1,{reduced:true});
  assert.equal(reduced.characterY,0); assert.equal(reduced.backgroundY,0);
  assert.equal(reduced.characterScale,1); assert.equal(reduced.foregroundY,0);
});
