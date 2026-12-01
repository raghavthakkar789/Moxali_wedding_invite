const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const vertex=`
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec4 aSeed;
uniform float uPhase;
uniform float uAspect;
uniform vec2 uPointer;
varying vec3 vNormal;
varying vec2 vLocal;
varying float vSeed;
varying float vDepth;
mat3 spin(float a,float b){float c=cos(a),s=sin(a),d=cos(b),t=sin(b);return mat3(c,s,0.,-s*d,c*d,t,s*t,-c*t,d);}
void main(){
 float phase=uPhase*(.28+aSeed.w*.35);
 mat3 rotation=spin(phase*1.3+aSeed.x*9.,phase*.7+aSeed.y*7.);
 float size=.065+aSeed.w*.13;
 vec3 p=rotation*aPosition*size;
 float x=(aSeed.x-.5)*12.*uAspect+sin(phase+aSeed.y*8.)*.65;
 float y=mod(aSeed.y*14.-phase*1.6+70.,14.)-7.;
 float z=(aSeed.z-.5)*5.;
 p+=vec3(x+uPointer.x*.12,y+uPointer.y*.10,z);
 float distance=8.-p.z;
 gl_Position=vec4(p.x*1.9/uAspect,p.y*1.9,(distance-1.)*.12,distance);
 vNormal=rotation*aNormal;vLocal=aPosition.xy;vSeed=aSeed.w;vDepth=distance;
}`;
const fragment=`
precision mediump float;
varying vec3 vNormal;
varying vec2 vLocal;
varying float vSeed;
varying float vDepth;
uniform vec3 uColor;
uniform float uStrength;
void main(){
 vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
 vec3 light=normalize(vec3(-.5,.9,1.));
 float diffuse=.38+.62*max(0.,dot(n,light));
 float rim=pow(1.-abs(n.z),3.);
 float sheen=pow(max(0.,dot(reflect(-light,n),vec3(0.,0.,1.))),20.);
 float veins=.94+.06*sin(vLocal.y*52.+abs(vLocal.x)*30.);
 vec3 pigment=mix(uColor,vec3(.93,.68,.32),step(.72,vSeed));
 vec3 color=pigment*diffuse*veins+vec3(1.,.74,.39)*(rim*.32+sheen*.42);
 float alpha=uStrength*(.45+.35*clamp((10.-vDepth)/6.,0.,1.));
 gl_FragColor=vec4(color,alpha);
}`;
const screenVertex=`attribute vec2 aPosition;varying vec2 vUv;void main(){vUv=aPosition*.5+.5;gl_Position=vec4(aPosition,0.,1.);}`;
const lightFragment=`
precision mediump float;
varying vec2 vUv;
uniform float uPhase;
uniform float uStrength;
uniform vec2 uPointer;
void main(){
 vec2 source=vec2(.78+uPointer.x*.025,1.15);
 vec2 delta=vUv-source;
 float a=atan(delta.x,-delta.y);
 float rays=pow(max(0.,sin(a*24.+sin(uPhase*.16)*.4)),12.);
 float shaft=rays*pow(max(0.,1.-length(delta)*.65),2.)*.085;
 float glow=exp(-dot(delta,delta)*9.)*.15;
 float flare=exp(-length((vUv-vec2(.77,.80))*vec2(1.,1.8))*24.)*.13;
 float streak=exp(-abs(vUv.y-.80)*180.)*exp(-abs(vUv.x-.77)*6.)*.035;
 gl_FragColor=vec4(1.,.79,.47,(shaft+glow+flare+streak)*uStrength);
}`;
function compile(gl,type,source){const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);return null;}return shader;}
function program(gl,vs,fs){const a=compile(gl,gl.VERTEX_SHADER,vs),b=compile(gl,gl.FRAGMENT_SHADER,fs);if(!a||!b)return null;const p=gl.createProgram();gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);gl.deleteShader(a);gl.deleteShader(b);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){gl.deleteProgram(p);return null;}return p;}
function petalMesh(count){
 const data=[];const seed=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 function point(u,v){const width=Math.pow(Math.sin(Math.PI*v),.72)*.60;const x=(u*2.-1.)*width,y=(v-.5)*2.,z=.35*x*x+.18*Math.sin(v*Math.PI);return[x,y,z];}
 for(let i=0;i<count;i++)for(let y=0;y<7;y++)for(let x=0;x<4;x++){
  const corners=[[x/4,y/7],[(x+1)/4,y/7],[x/4,(y+1)/7],[(x+1)/4,(y+1)/7]];
  for(const k of [0,1,2,2,1,3]){const [u,v]=corners[k],p=point(u,v),normal=[-p[0]*.7,-Math.cos(v*Math.PI)*.18,1];data.push(...p,...normal,seed(i*4+1),seed(i*4+2),seed(i*4+3),seed(i*4+4));}
 }
 return new Float32Array(data);
}
/** True GPU-rendered curved geometry, perspective, surface lighting and an optical atmosphere pass. */
export function createCinematicEffects({reduced}){
 const canvas=document.createElement('canvas');canvas.className='cinematic-fx';canvas.setAttribute('aria-hidden','true');canvas.inert=true;
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power'});
 if(!gl)return{render(){},available:false};
 const petals=program(gl,vertex,fragment),light=program(gl,screenVertex,lightFragment);
 if(!petals||!light){gl.getExtension('WEBGL_lose_context')?.loseContext();return{render(){},available:false};}
 document.body.append(canvas);let lost=false;canvas.dataset.renderer='webgl';
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();lost=true;canvas.hidden=true;});
 // Keep the photographic fallback after context loss; never interrupt the invitation with a reload.
 const mesh=petalMesh(matchMedia('(max-width:700px)').matches?36:68),buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
 const uniforms=(p,names)=>Object.fromEntries(names.map(n=>[n,gl.getUniformLocation(p,n)]));
 const pu=uniforms(petals,['uPhase','uAspect','uPointer','uColor','uStrength']),lu=uniforms(light,['uPhase','uPointer','uStrength']);
 const attributes=['aPosition','aNormal','aSeed'].map(n=>gl.getAttribLocation(petals,n)),screen=gl.getAttribLocation(light,'aPosition');
 gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 function render(frames,{phase=0,pointer={x:0,y:0}}={}){
  if(lost)return;
  canvas.hidden=reduced.matches||document.hidden||document.body.classList.contains('dialog-open');
  if(canvas.hidden)return;
  const dpr=Math.min(devicePixelRatio||1,1.5),width=Math.round(innerWidth*dpr),height=Math.round(innerHeight*dpr);
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
  gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);
  for(const {rect,id}of frames){
   if(rect.width<1||rect.height<1||rect.bottom<0||rect.top>innerHeight)continue;
   const left=Math.round(rect.left*dpr),bottom=Math.round((innerHeight-rect.bottom)*dpr),w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
   const x0=Math.max(0,left),y0=Math.max(0,bottom),x1=Math.min(width,left+w),y1=Math.min(height,bottom+h);
   gl.viewport(left,bottom,w,h);gl.scissor(x0,y0,Math.max(0,x1-x0),Math.max(0,y1-y0));
   const celebration=['mandva','sangeet','carnival','wedding'].includes(id),color=id==='carnival'?[.98,.64,.15]:[.73,.17,.30];
   gl.useProgram(light);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(screen);gl.vertexAttribPointer(screen,2,gl.FLOAT,false,0,0);gl.uniform1f(lu.uPhase,phase);gl.uniform2f(lu.uPointer,pointer.x,pointer.y);gl.uniform1f(lu.uStrength,id==='sangeet'?1.3:.75);gl.drawArrays(gl.TRIANGLES,0,6);gl.disableVertexAttribArray(screen);
   gl.useProgram(petals);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);attributes.forEach((a,i)=>{gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,i===2?4:3,gl.FLOAT,false,40,i===0?0:i===1?12:24);});
   gl.uniform1f(pu.uPhase,phase);gl.uniform1f(pu.uAspect,rect.width/rect.height);gl.uniform2f(pu.uPointer,pointer.x,pointer.y);gl.uniform3f(pu.uColor,...color);gl.uniform1f(pu.uStrength,celebration?.88:.40);gl.drawArrays(gl.TRIANGLES,0,mesh.length/10);attributes.forEach(a=>gl.disableVertexAttribArray(a));
  }
  canvas.dataset.phase=phase.toFixed(5);canvas.dataset.scenes=String(frames.length);
 }
 return{render,available:true};
}
