import {spawnSync} from 'node:child_process';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const [source,segmentsFile]=process.argv.slice(2);
if(!source)throw new Error('Supply the completed continuous walkthrough video and optional inspected ceremony-segment JSON.');
const segments=segmentsFile?JSON.parse(readFileSync(segmentsFile,'utf8')):[];
function run(args){const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-threads','2','-filter_threads','1','-filter_complex_threads','1',...args],{encoding:'utf8',maxBuffer:2**22,env:{...process.env,OMP_NUM_THREADS:'2'}});if(result.status!==0)throw new Error(result.stderr||result.error?.message);}
for(const [suffix,width]of [['-mobile',720],['-desktop',1080]]){
 if(!process.argv.includes('--loops-only'))run(['-i',source,'-an','-vf',`scale=${width}:-2`,'-r','24','-c:v','libx264','-preset','fast','-crf','23','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','4','-movflags','+faststart',`assets/story-film/integrated-walk${suffix}.mp4`]);
 for(const segment of segments){
  if(!/^[a-z-]+$/.test(segment.id)||!Number.isFinite(segment.start)||!Number.isFinite(segment.end)||segment.start<0||segment.end<=segment.start)throw new Error('Invalid inspected ceremony segment');
  const work=mkdtempSync(join(tmpdir(),'wedding-stable-')),transforms=join(work,'motion.trf'),trim=['-ss',String(segment.start),'-t',String(segment.end-segment.start),'-i',source];
  const base=`fps=24,scale=${width}:-2`;
  // Match each held room's first frame, then compensate camera drift while preserving native people motion.
  try{
   run([...trim,'-an','-vf',`${base},vidstabdetect=tripod=1:shakiness=3:accuracy=12:fileformat=ascii:result=${transforms}`,'-f','null','-']);
   const stable=join(work,'stable.mp4');
   run([...trim,'-an','-vf',`${base},vidstabtransform=input=${transforms}:tripod=1:optzoom=0:crop=keep,setpts=PTS-STARTPTS`,'-c:v','libx264','-preset','fast','-crf','18','-threads','2',stable]);
   run(['-i',stable,'-i',stable,'-filter_complex','[1:v]reverse[r];[0:v][r]concat=n=2:v=1:a=0,setsar=1[v]','-map','[v]','-r','24','-c:v','libx264','-preset','fast','-crf','23','-g','24','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',`assets/story-film/integrated-${segment.id}${suffix==='-mobile'?'-mobile':''}.mp4`]);
  }finally{rmSync(work,{recursive:true,force:true});}
 }
}
run(['-i',source,'-frames:v','1','-vf','scale=720:-2','assets/story-film/integrated-walk-poster.webp']);
console.log('Encoded the single continuous camera film and any inspected native ceremony segments.');
