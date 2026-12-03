import test from 'node:test';
import assert from 'node:assert/strict';
import {trackedCard,projectCard,quadMatrix} from '../card-projection.mjs';
const apply=(m,[x,y])=>{const d=m[3]*x+m[7]*y+1;return[(m[0]*x+m[4]*y+m[12])/d,(m[1]*x+m[5]*y+m[13])/d];};
test('the printed plane maps exactly to all four paper corners, including perspective',()=>{
 for(const points of [[[10,20],[220,25],[240,330],[5,310]],trackedCard(144)]){const m=quadMatrix(points);[[0,0],[400,0],[400,540],[0,540]].forEach((p,i)=>{const actual=apply(m,p);assert.ok(Math.abs(actual[0]-points[i][0])<1e-8);assert.ok(Math.abs(actual[1]-points[i][1])<1e-8);});}
});
test('tracking is tied to source frames and reverses without drift',()=>{const before=trackedCard(144);trackedCard(170);assert.deepEqual(trackedCard(144),before);assert.equal(trackedCard(0),null);assert.equal(trackedCard(250),null);for(let n=48;n<=190;n++){const q=trackedCard(n);assert.equal(q.length,4);assert.ok(q.flat().every(Number.isFinite));assert.ok(q[1][0]>q[0][0]);}});
test('portrait registration matches the authored foreground crop and landscape uses the original image',()=>{const q=[[640,360],[650,360],[650,370],[640,370]];assert.deepEqual(projectCard(q,{width:1280,height:720}),q);const p=projectCard(q,{width:720,height:1280,mobile:true,frame:144});assert.ok(Math.abs(p[0][0]-(640-294)*720/691)<1e-8);assert.equal(p[0][1],430);});
