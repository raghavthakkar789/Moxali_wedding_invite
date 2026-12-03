import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { events, gallery, blessings } from '../content.mjs';
import { posterFor } from '../film-manifest.mjs';

test('the approved four functions have the exact fixed dates, venues and day periods', () => {
  assert.deepEqual(events.map(({ id, date, period, venue }) => ({ id, date, period, venue })), [
    { id: 'mandva', date: '25 January', period: 'સવાર', venue: 'SRK Resort' },
    { id: 'sangeet', date: '25 January', period: 'સાંજ', venue: 'SRK Resort' },
    { id: 'carnival', date: '26 January', period: 'સવાર', venue: 'Fern' },
    { id: 'wedding', date: '26 January', period: 'સાંજ', venue: 'SRK Resort' }
  ]);
});
test('event dress guidance includes the requested Patola, tuxedo and pastel looks', () => {
  assert.match(events[0].her, /પટોળા/); assert.match(events[0].him, /કોટી/);
  assert.equal(events[1].him, 'ટક્સીડો');
  assert.match(events[2].her, /પેસ્ટલ/); assert.match(events[2].him, /ઓમ્બ્રે/);
  assert.match(events[3].her, /પરંપરાગત/); assert.match(events[3].him, /બંધગળા/);
});
test('the demo has Gujarati text, English names, sample blessings and no guest collection services', async () => {
  const html = await readFile('index.html', 'utf8'); const app = await readFile('app.mjs', 'utf8');
  assert.match(html, /<html lang="gu"/); assert.match(html, /Moxali/); assert.match(html, /Meet/);
  assert.doesNotMatch(html, /RSVP|guest-count|dietary|dashboard/i);
  assert.doesNotMatch(app, /fetch\s*\(|localStorage|sessionStorage|XMLHttpRequest|sendBeacon/);
  assert.equal(blessings.length, 3); assert.equal(gallery.length, 6);
});
test('all event and gallery artwork exists locally', async () => {
  await Promise.all(events.map(({image})=>access(posterFor(image))));
  await Promise.all(gallery.map(({file})=>access(file)));
});
