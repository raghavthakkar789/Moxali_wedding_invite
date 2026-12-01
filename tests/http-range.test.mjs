import test from 'node:test';
import assert from 'node:assert/strict';
import { byteRange } from '../scripts/http-range.mjs';
test('video decoders can request starting, trailing and bounded chunks',()=>{
 assert.deepEqual(byteRange('bytes=0-99',1000),{start:0,end:99,length:100});
 assert.deepEqual(byteRange('bytes=900-',1000),{start:900,end:999,length:100});
 assert.deepEqual(byteRange('bytes=-100',1000),{start:900,end:999,length:100});
 assert.deepEqual(byteRange('bytes=900-2000',1000),{start:900,end:999,length:100});
});
test('invalid and unsatisfiable requests cannot read outside a file',()=>{
 assert.equal(byteRange(undefined,1000),null);
 for(const range of ['bytes=1000-','bytes=99-0','bytes=-0','bytes=-','bytes=0-1,5-6','nonsense'])assert.equal(byteRange(range,1000).invalid,true);
});
