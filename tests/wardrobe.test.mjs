import test from 'node:test';
import assert from 'node:assert/strict';
import {wardrobePlan} from '../wardrobe-plan.mjs';
import {stat} from 'node:fs/promises';
test('date and outfit labels keep every approved occasion',()=>{assert.deepEqual(Object.keys(wardrobePlan),['mandva','sangeet','carnival','wedding']);assert.deepEqual(wardrobePlan.mandva.women.map(x=>x.en),['Bandhani saree','Silk saree','Patola saree']);assert.equal(wardrobePlan.sangeet.theme,'Glitz & Glam');assert.equal(wardrobePlan.sangeet.men[0].en,'Tuxedo');assert.deepEqual(wardrobePlan.wedding.men.map(x=>x.en),['Bandhgala','Indo-western']);for(const [id,p] of Object.entries(wardrobePlan)){assert.equal(p.date,(id==='mandva'||id==='sangeet'?'25':'26')+' January 2027');assert.ok([...p.women,...p.men].every(x=>x.en));}});
test('the existing locally supplied wedding music is retained',async()=>{const song=await stat('assets/music/ishq-hai.mp3');assert.ok(song.size>100000&&song.size<25*1024*1024);});
