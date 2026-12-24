import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
const manifest=JSON.parse(readFileSync(process.argv[2],'utf8'));
const startFrame=manifest.startFrame??282,replacedFrames=manifest.replacedFrames??120,endTime=(startFrame+replacedFrames)/24,backup=manifest.backup??'design/backups/pre-sangeet-glam';
function run(command,args){const r=spawnSync(command,args,{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr);return r.stdout;}
function probe(file){return JSON.parse(run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height,nb_frames,duration','-of','json',file])).streams[0];}
const encode=['-an','-c:v','libx264','-preset','fast','-crf','21','-r','24','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart'];
const report=[];
for(const suffix of ['mobile','desktop']){
 const original=`${backup}/master-${suffix}.mp4`,p=probe(original),frames=Number(p.nb_frames),prefix=`/tmp/sangeet-${suffix}`;
 const common=['-v','error','-y','-threads','2','-filter_threads','1'];
 // Normalize the configured Sangeet interval only; stream-copy all surrounding frames.
 if(manifest.blendEdges){
  const weight=`min(min(1,max(0,(N-12)/6)),min(1,max(0,(${replacedFrames}-N)/12)))`;
  run('ffmpeg',[...common,'-i',original,'-i',manifest[suffix].walk,'-filter_complex',`[0:v]trim=start=${startFrame/24}:end=${endTime},setpts=PTS-STARTPTS,fps=24,setsar=1[old];[1:v]scale=${p.width}:${p.height},setsar=1,fps=24,tpad=stop_mode=clone:stop_duration=1[new];[old][new]blend=all_expr='A*(1-${weight})+B*${weight}':shortest=1[edited]`,'-map','[edited]','-frames:v',String(replacedFrames),...encode,`${prefix}-edit.mp4`]);
 }else run('ffmpeg',[...common,'-i',manifest[suffix].walk,'-vf',`scale=${p.width}:${p.height},setsar=1,fps=24,tpad=stop_mode=clone:stop_duration=1`,'-frames:v',String(replacedFrames),...encode,`${prefix}-edit.mp4`]);
 run('ffmpeg',[...common,'-i',original,'-frames:v',String(startFrame),'-c','copy',`${prefix}-pre.mp4`]);
 run('ffmpeg',[...common,'-ss',String(endTime),'-i',original,'-c','copy',`${prefix}-post.mp4`]);
 writeFileSync(`${prefix}-concat.txt`,['pre','edit','post'].map(s=>`file '${prefix}-${s}.mp4'`).join('\n')+'\n');
 const out=`assets/illustrated-invite/master-${suffix}.mp4`;
 run('ffmpeg',[...common,'-f','concat','-safe','0','-i',`${prefix}-concat.txt`,'-c','copy','-movflags','+faststart',out]);
 const final=probe(out);if(Number(final.nb_frames)!==frames)throw Error(`Master frame count changed: ${suffix}: ${frames} -> ${final.nb_frames}`);
 const loopOriginal=probe(`${backup}/sangeet-${suffix}.mp4`);
 run('ffmpeg',[...common,'-i',manifest[suffix].loop,'-vf',`scale=${loopOriginal.width}:${loopOriginal.height},setsar=1,fps=24,tpad=stop_mode=clone:stop_duration=1`,'-frames:v',String(loopOriginal.nb_frames),...encode,`assets/illustrated-invite/sangeet-${suffix}.mp4`]);
 run('ffmpeg',[...common,'-ss','14','-i',out,'-frames:v','1',`assets/illustrated-invite/poster-sangeet-${suffix}.webp`]);
 report.push({suffix,original_frames:frames,final_frames:Number(final.nb_frames),start_frame:startFrame,replaced_frames:replacedFrames,loop_frames:Number(loopOriginal.nb_frames)});
}
writeFileSync(manifest.report??'design/SANGEET-COSTUME-TIMING.json',JSON.stringify(report,null,2)+'\n');
