import test from 'node:test';import assert from 'node:assert/strict';
import {frameIndex}from'../scroll-frames.mjs';
import {translations}from'../translations.mjs';
test('scroll reaches exact first, middle and last frames and reverses deterministically',()=>{assert.equal(frameIndex(0,101),0);assert.equal(frameIndex(.5,101),50);assert.equal(frameIndex(1,101),100);assert.equal(frameIndex(4,101),100);assert.equal(frameIndex(-1,101),0);const before=frameIndex(.36,101);frameIndex(.9,101);assert.equal(frameIndex(.36,101),before);});
test('event names and functional controls have English translations',()=>{for(const key of ['માંડવો અને ગણેશ સ્થાપના','સંગીત સંધ્યા','હલદી અને કાર્નિવલ','લગ્ન સમારોહ','શુભેચ્છા લખો','કૅલેન્ડરમાં ઉમેરો','આમંત્રણ ખોલો'])assert.ok(translations[key]);});

test('full-scene fitting keeps every edge inside phone and landscape viewports',async()=>{const{frameDrawing}=await import('../scroll-frames.mjs');for(const[width,height]of[[320,180],[358,202],[390,790],[768,432]]){const r=frameDrawing({width,height,imageWidth:1280,imageHeight:720,fit:'contain'});assert.ok(r.x>=-1e-8&&r.y>=-1e-8);assert.ok(r.x+r.width<=width+1e-8&&r.y+r.height<=height+1e-8);assert.ok(Math.abs(r.width/r.height-1280/720)<1e-8);}const cover=frameDrawing({width:390,height:790,imageWidth:720,imageHeight:1280});assert.ok(cover.width>=390&&cover.height>=790);});
