import test from 'node:test';
import assert from 'node:assert/strict';
import {weddingConfig,mapsUrl} from '../event-config.mjs';
test('venue links remain the confirmed map pins',()=>{assert.equal(weddingConfig.year,2027);assert.match(mapsUrl('Fern'),/nwezNiYcrc28zr8K8/);assert.match(mapsUrl('SRK Resort'),/qE7Zah4aeAvM6wj66/);assert.match(mapsUrl('Another venue'),/query=Another%20venue/);});
