import test from 'node:test';
import assert from 'node:assert/strict';
import {createScrollDecoder} from '../scroll-video.mjs';
test('decoder coalesces rapid scroll seeks and follows the newest target in either direction',()=>{
 const listeners=new Map();let current=0;const seeks=[];
 const video={duration:30,readyState:2,seeking:false,addEventListener(name,cb){listeners.set(name,cb);},removeEventListener(name){listeners.delete(name);},get currentTime(){return current;},set currentTime(t){current=t;this.seeking=true;seeks.push(t);}};
 const decoder=createScrollDecoder(video);decoder.seek(5);decoder.seek(12);decoder.seek(24);assert.deepEqual(seeks,[5]);video.seeking=false;listeners.get('seeked')();assert.deepEqual(seeks,[5,24]);decoder.seek(3);video.seeking=false;listeners.get('seeked')();assert.deepEqual(seeks,[5,24,3]);decoder.dispose();assert.equal(listeners.size,0);
});
