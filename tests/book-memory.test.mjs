import assert from 'node:assert/strict';
import {bookQuad} from '../book-memory.mjs';
import {projectCard,quadMatrix} from '../card-projection.mjs';
assert.equal(bookQuad(189),null);assert.equal(bookQuad(289),null);
for(let frame=190;frame<=288;frame++){
 const q=bookQuad(frame);assert.equal(q.length,4);
 for(const mobile of [false,true])assert.ok(quadMatrix(projectCard(q,{width:390,height:790,mobile,frame})).every(Number.isFinite));
}
const before=bookQuad(250);bookQuad(280);assert.deepEqual(bookQuad(250),before);
console.log('Book photograph follows its registered plane in both directions');
