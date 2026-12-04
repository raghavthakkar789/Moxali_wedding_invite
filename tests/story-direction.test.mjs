import test from 'node:test';import assert from 'node:assert/strict';
import {directedChapters,storyFrame,chapterPosition}from'../story-direction.mjs';
test('the existing story and function order are preserved',()=>{assert.deepEqual(directedChapters.map(c=>c.id),['journeys','memories','forever','mandva','sangeet','carnival','wedding']);});
test('anchors identify the corresponding cinematic chapter',()=>{for(const c of directedChapters){const f=storyFrame(chapterPosition(c.id,.4));assert.equal(f.index,c.index);assert.ok(Math.abs(f.progress-.4)<1e-10);}});
test('persistent subject motion reverses and remains continuous across scenery boundaries',()=>{const a=storyFrame(.4);storyFrame(.8);const b=storyFrame(.4);for(const key of ['castX','castY','castTurn','castScale'])assert.equal(a[key],b[key]);for(const c of directedChapters.slice(1)){const p=chapterPosition(c.id,0),before=storyFrame(p-1e-8),after=storyFrame(p+1e-8);for(const key of ['castX','castY','castTurn','castScale'])assert.ok(Math.abs(before[key]-after[key])<.001,`${c.id}:${key}`);}});
test('generated Haldi powder is used without an additional pasted overlay',()=>{for(const id of ['carnival','wedding'])for(const p of [0,.3,.8,.99])assert.equal(storyFrame(chapterPosition(id,p)).splash,0);});
test('Haldi powder lingers before the wedding dissolve and remains reversible',()=>{
 const at=p=>storyFrame(chapterPosition('carnival',p));
 assert.equal(at(.9).blend,0);
 assert.ok(at(.97).blend>0&&at(.97).blend<1);
 assert.ok(at(.6).mediaProgress<at(.8).mediaProgress);
 assert.equal(at(.9).mediaProgress,1);
 const before=at(.8).mediaProgress;at(.99);assert.equal(at(.8).mediaProgress,before);
 const early=storyFrame(chapterPosition('sangeet',.4));
 assert.ok(Math.abs(early.mediaProgress-(.12+.88*(.4/.86)))<1e-10);
});
