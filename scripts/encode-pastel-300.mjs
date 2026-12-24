import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
const manifestPath=process.argv[2];if(!manifestPath)throw new Error('Supply the inspected pastel media manifest');
const manifest=JSON.parse(readFileSync(manifestPath,'utf8'));
function run(args){const r=spawnSync('ffmpeg',['-v','error','-y','-threads','2','-filter_threads','1',...args],{encoding:'utf8',env:{...process.env,OMP_NUM_THREADS:'2'}});if(r.status!==0)throw new Error(r.stderr||'Encoding failed');}
for(const item of manifest.media){
 const probe=spawnSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width','-of','csv=p=0',item.source],{encoding:'utf8'});const nativeWidth=Number(probe.stdout.trim());if(!nativeWidth)throw new Error('Could not read source dimensions');
 for(const [suffix,targetWidth]of [['-mobile',720],['-desktop',1080]]){const width=Math.min(nativeWidth,targetWidth);run(['-i',item.source,'-an','-vf',`scale=${width}:-2,setsar=1`,'-r','24','-c:v','libx264','-preset','fast','-crf','22','-g',item.id==='master'?'3':'24','-keyint_min',item.id==='master'?'3':'24','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',`assets/pastel-300/${item.id}${suffix}.mp4`]);}
 if(item.id==='master')run(['-i',item.source,'-frames:v','1','assets/pastel-300/cover.webp']);
}
console.log('Encoded inspected pastel master and native fixed-camera loops without software stabilization or reversed motion.');
