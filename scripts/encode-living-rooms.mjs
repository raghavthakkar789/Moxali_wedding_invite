import {spawnSync} from 'node:child_process';
import {livingEvents} from '../living-event-math.mjs';
import {dirname,join} from 'node:path';
const source=process.argv[2];if(!source)throw new Error('Supply the downloaded Higgsfield room journey');
function run(args){const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{encoding:'utf8',maxBuffer:2**22});if(result.status!==0)throw new Error(result.stderr||result.error?.message);}
for(const [suffix,width]of [['-mobile',720],['-desktop',1080]]){
 if(!process.argv.includes('--loops-only'))run(['-i',source,'-an','-vf',`scale=${width}:-2`,'-r','24','-c:v','libx264','-preset','fast','-crf','23','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-threads','4','-movflags','+faststart',`assets/story-film/living-rooms${suffix}.mp4`]);
 for(const event of livingEvents){run(['-i',join(dirname(source),'live-'+event.id+'-source.mp4'),'-an','-vf',`scale=${width}:-2`,'-r','24','-c:v','libx264','-preset','fast','-crf','22','-g','24','-pix_fmt','yuv420p','-threads','4','-movflags','+faststart',`assets/story-film/live-${event.id}${suffix==='-mobile'?'-mobile':''}.mp4`]);}
}
run(['-i',source,'-frames:v','1','-vf','scale=720:-2','assets/story-film/living-rooms-poster.webp']);
console.log('Encoded room-to-room camera travel and four independently animated ceremony holds.');
