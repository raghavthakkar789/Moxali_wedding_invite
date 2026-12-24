import {spawnSync} from 'node:child_process';
import {writeFile,mkdtemp,rm} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {tmpdir} from 'node:os';
// Usage: node scripts/encode-story.mjs <directory with the three Higgsfield source clips>
const dir=resolve(process.argv[2]||'assets/story-film/source');
const clips=['01-haveli.mp4','02-entry.mp4','03-courtyard.mp4'].map(name=>join(dir,name));
function run(command,args){const result=spawnSync(command,args,{encoding:'utf8',maxBuffer:2**22});if(result.status!==0)throw new Error(result.stderr||result.error?.message||command+' failed');return result.stdout;}
for(const clip of clips){const info=JSON.parse(run('ffprobe',['-v','error','-show_entries','format=duration','-of','json',clip]));if(Math.abs(Number(info.format.duration)-10)>.15)throw new Error('Expected a ten-second shot: '+clip);}
const temp=await mkdtemp(join(tmpdir(),'wedding-encode-'));
try{
 const manifest=join(temp,'concat.txt');await writeFile(manifest,clips.map(path=>`file '${path.replace(/'/g,"'\\''")}'`).join('\n'));
 for(const [name,width]of [['journey',1440],['journey-mobile',960]]){
  run('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',manifest,'-an','-vf',`scale=${width}:-2:flags=lanczos`,'-r','30','-c:v','libx264','-preset','fast','-crf','23','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','4','-movflags','+faststart',`assets/story-film/${name}.mp4`]);
 }
 console.log('Encoded a continuous 30-second scroll film, with frequent seek frames and mobile delivery.');
}finally{await rm(temp,{recursive:true,force:true});}
