import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {entranceFrame} from '../palace-invitation.mjs';
test('entrance ends with a reading hold at Welcome inside, before the story',()=>{let last=-1;for(let i=0;i<=1000;i++){const f=entranceFrame(i/1000);assert.ok(f.time>=last&&f.time<=10);last=f.time;}assert.equal(entranceFrame(.82).time,10);assert.equal(entranceFrame(1).time,10);assert.equal(entranceFrame(1).welcome,true);});
test('replacement retains guest tools and puts the story after the entrance',()=>{const source=readFileSync('palace-invitation.mjs','utf8');assert.match(source,/main\.replaceChildren\(cover,entrance,story,invitation,celebrations,gallerySection,studio,letters,venues,closing\)/);for(const id of ['wish-name','wish-relation','wish-message','open-booth','booth-entry-upload','gallery-grid'])assert.ok(source.includes(id));assert.doesNotMatch(source,/<footer/);for(const file of ['cover-mobile.webp','entrance-mobile.mp4','entrance.mp4','rooms-mobile.mp4','rooms.mp4'])assert.ok(existsSync('assets/story-film/'+file));});
