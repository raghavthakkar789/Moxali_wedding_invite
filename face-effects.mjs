/** Optional local inference. No camera frames or guest photographs leave the device. */
let loading;
export function loadFaceTracker(){
 return loading??=(async()=>{try{const {FilesetResolver,FaceLandmarker}=await import('./assets/vendor/face/vision_bundle.mjs');const files=await FilesetResolver.forVisionTasks('./assets/vendor/face/wasm');return await FaceLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'./assets/vendor/face/face_landmarker.task',delegate:'CPU'},runningMode:'VIDEO',numFaces:2,minFaceDetectionConfidence:.45,minTrackingConfidence:.5});}catch(error){loading=null;throw error;}})();
}
export function drawFaceEffects(ctx,faces,{map,filter,color,strength}){
 ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=4;ctx.globalAlpha=strength;
 for(const face of faces){const left=map(face[33]),right=map(face[263]),top=map(face[10]);const size=Math.hypot(right.x-left.x,right.y-left.y);let angle=Math.atan2(right.y-left.y,right.x-left.x);if(angle>Math.PI/2)angle-=Math.PI;if(angle<-Math.PI/2)angle+=Math.PI;ctx.save();
 if(filter==='sangeet'){ctx.translate((left.x+right.x)/2,(left.y+right.y)/2);ctx.rotate(angle);ctx.lineWidth=4;for(const x of[-size*.29,size*.29]){ctx.beginPath();ctx.roundRect(x-size*.23,-size*.16,size*.46,size*.32,10);ctx.stroke();}ctx.beginPath();ctx.moveTo(-size*.06,0);ctx.lineTo(size*.06,0);ctx.stroke();}
 else if(filter==='haldi'){ctx.globalAlpha=strength*.65;for(const index of[234,454]){const cheek=map(face[index]);ctx.beginPath();ctx.ellipse(cheek.x,cheek.y,size*.14,size*.055,angle+.3,0,Math.PI*2);ctx.fillStyle='#efba36';ctx.fill();}}
 else{ctx.translate(top.x,top.y-size*.05);ctx.rotate(angle);if(filter==='wedding'){ctx.beginPath();ctx.moveTo(-size*.35,-size*.08);ctx.quadraticCurveTo(0,size*.08,size*.35,-size*.08);ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,size*.2);ctx.stroke();ctx.beginPath();ctx.ellipse(0,size*.24,size*.055,size*.08,0,0,Math.PI*2);ctx.fill();}else{for(let i=-2;i<=2;i++){ctx.save();ctx.translate(i*size*.18,Math.abs(i)*size*.035);ctx.rotate(i*.3);ctx.beginPath();ctx.ellipse(0,0,size*.065,size*.035,.6,0,Math.PI*2);ctx.fill();ctx.restore();}}}
 ctx.restore();}ctx.restore();
}
