import {spawnSync} from 'node:child_process';
import {readFileSync,mkdirSync} from 'node:fs';
const manifest=JSON.parse(readFileSync(process.argv[2],'utf8'));
mkdirSync('assets/illustrated-invite',{recursive:true});
function run(args){const r=spawnSync('ffmpeg',['-v','error','-y','-threads','2','-filter_threads','1',...args],{encoding:'utf8'});if(r.status)throw Error(r.stderr);}
for(const item of manifest.media){
 const out=`assets/illustrated-invite/${item.name}.mp4`;
 run(['-i',item.source,'-an','-r','24','-c:v','libx264','-preset','fast','-crf','21','-g',item.name.startsWith('master')?'3':'24','-keyint_min',item.name.startsWith('master')?'3':'24','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',out]);
 if(item.name.startsWith('master')){const suffix=item.name.slice('master-'.length);for(const [id,time] of Object.entries(manifest.posterTimes[suffix]))run(['-ss',String(time),'-i',item.source,'-frames:v','1',`assets/illustrated-invite/poster-${id}-${suffix}.webp`]);}
}
