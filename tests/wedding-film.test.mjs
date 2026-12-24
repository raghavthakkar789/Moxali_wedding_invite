import test from 'node:test';
import assert from 'node:assert/strict';
import {scrollFilmFrame,storyProgress} from '../scroll-film-math.mjs';
import {createScrollDecoder} from '../wedding-film.mjs';
test('native scroll maps monotonically to footage and reverses to the same frames',()=>{let previous=-1;for(let n=0;n<=1000;n++){const frame=scrollFilmFrame(n/1000);assert.ok(frame.time>=previous);assert.ok(frame.time<30);previous=frame.time;}assert.equal(scrollFilmFrame(0).time,0);assert.equal(scrollFilmFrame(1).time,29.95);assert.equal(scrollFilmFrame(.5).time,scrollFilmFrame(.5).time);assert.equal(storyProgress(100,8000,900),0);assert.equal(storyProgress(-7100,8000,900),1);});
test('reading holds preserve exact shot junctions without overlapping sections',()=>{assert.equal(scrollFilmFrame(.34).time,10);assert.equal(scrollFilmFrame(.38).time,10);assert.equal(scrollFilmFrame(.61).time,20);assert.equal(scrollFilmFrame(.67).time,20);});
test('decoder coalesces rapid scroll seeks and follows the newest target in either direction',()=>{
 const listeners=new Map();let current=0;const seeks=[];
 const video={duration:30,readyState:2,seeking:false,addEventListener(name,cb){listeners.set(name,cb);},removeEventListener(name){listeners.delete(name);},get currentTime(){return current;},set currentTime(t){current=t;this.seeking=true;seeks.push(t);}};
 const decoder=createScrollDecoder(video);decoder.seek(5);decoder.seek(12);decoder.seek(24);assert.deepEqual(seeks,[5]);video.seeking=false;listeners.get('seeked')();assert.deepEqual(seeks,[5,24]);decoder.seek(3);video.seeking=false;listeners.get('seeked')();assert.deepEqual(seeks,[5,24,3]);decoder.dispose();assert.equal(listeners.size,0);
});
