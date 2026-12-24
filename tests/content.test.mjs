import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {events,gallery,blessings} from '../content.mjs';
test('wedding dates, venues and periods retain the approved details',()=>{assert.deepEqual(events.map(({id,date,period,venue})=>({id,date,period,venue})),[{id:'mandva',date:'25 January',period:'સવાર',venue:'SRK Resort'},{id:'sangeet',date:'25 January',period:'સાંજ',venue:'SRK Resort'},{id:'carnival',date:'26 January',period:'સવાર',venue:'Fern'},{id:'wedding',date:'26 January',period:'સાંજ',venue:'SRK Resort'}]);});
test('requested outfit guidance and real photographs remain available',async()=>{assert.match(events[0].her,/પટોળા/);assert.equal(events[1].him,'ટક્સીડો');assert.match(events[2].her,/પેસ્ટલ/);assert.match(events[3].her,/પરંપરાગત/);assert.equal(gallery.length,6);assert.equal(blessings.length,3);await Promise.all(gallery.map(({file})=>access(file)));});
test('English document shell has no collection or storage service',async()=>{const html=await readFile('index.html','utf8'),app=await readFile('app.mjs','utf8');assert.match(html,/<html lang="en"/);assert.match(html,/Moxali/);assert.match(html,/Meet/);assert.doesNotMatch(html,/RSVP|guest-count|dietary|dashboard/i);assert.doesNotMatch(app,/fetch\s*\(|localStorage|sessionStorage|XMLHttpRequest|sendBeacon/);});
