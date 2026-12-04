import test from 'node:test';
import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {frameSequences} from '../frame-sequences.mjs';
test('all seven cinematic scenes ship complete desktop and mobile sequences',()=>{
 for(const id of ['opening','journeys','forever','mandva','sangeet','carnival','wedding']){
  const shot=frameSequences[id];assert.ok(shot.frames.length>=192,id+' is incomplete');assert.equal(shot.frames.length,shot.mobileFrames.length);
  for(const path of [...shot.frames,...shot.mobileFrames])assert.ok(statSync(new URL('../'+path,import.meta.url)).size>100,path+' is missing or empty');
 }
});

test('existing user footage is included in overview and closing without missing assets',()=>{
 for(const id of ['celebrations','closing']){
  const shot=frameSequences[id];assert.ok(shot.frames.length>1,id);assert.equal(shot.frames.length,shot.mobileFrames.length);
  for(const file of [...shot.frames,...shot.mobileFrames])assert.ok(statSync(new URL('../'+file,import.meta.url)).size>100,file);
 }
});

test('the chai moment uses approved original artwork instead of the incorrect montage character',()=>{assert.equal(frameSequences.memories.status,'original-chai-artwork');assert.equal(frameSequences.memories.frames.length,0);assert.ok(statSync(new URL('../assets/film/memories.webp',import.meta.url)).size>100);});
