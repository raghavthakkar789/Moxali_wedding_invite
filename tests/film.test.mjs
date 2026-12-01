import test from 'node:test';
import assert from 'node:assert/strict';
import { reelFrame,smoothScrollPosition,splashFrame,videoTime } from '../film-math.mjs';
import { filmShots,filmOrder } from '../film-manifest.mjs';
test('film follows the approved story and fixed event order',()=>{
 assert.equal(filmOrder.length,16);
 assert.deepEqual(filmOrder.slice(8,12),['mandva','sangeet','carnival','wedding']);
 assert.equal(filmShots.mandva.transition,'object-zoom');assert.equal(filmShots.carnival.transition,'haldi-splash');
});
test('camera push follows scroll reversibly and zooms into the Mandvo object',()=>{
 const a=reelFrame(.4);reelFrame(.8);assert.deepEqual(reelFrame(.4),a);
 assert.ok(reelFrame(.98,{transition:'object-zoom'}).scale>4);
 assert.equal(reelFrame(.8,{reduced:true}).scale,1);
});
test('haldi fills the lens then clears continuously into the wedding',()=>{
 assert.equal(splashFrame(10,1),1);assert.equal(splashFrame(11,0),1);assert.equal(splashFrame(11,.3),0);
 assert.equal(splashFrame(9,.9),0);
});
test('scroll smoothing catches up without overshoot and reduced motion stays native',()=>{
 const a=smoothScrollPosition(0,1000,16);assert.ok(a>0&&a<1000);
 assert.ok(smoothScrollPosition(a,1000,16)>a);assert.equal(smoothScrollPosition(0,1000,16,{reduced:true}),1000);
});
test('paused video seeking is bounded by the clip duration',()=>{
 assert.equal(videoTime(.5,10),5);assert.equal(videoTime(3,10),10);assert.equal(videoTime(-1,10),0);
});
