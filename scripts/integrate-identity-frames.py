"""Restore edited shots to existing scroll frame counts without moving scene boundaries."""
import argparse,json,subprocess,shutil
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('manifest');args=p.parse_args()
root=Path(__file__).resolve().parents[1]
manifest=json.loads(Path(args.manifest).read_text())
for clip in manifest:
 cache=Path(clip['cache']);cache.mkdir(parents=True,exist_ok=True)
 existing=len(list(cache.glob('frame-*.webp')))
 if existing<clip['expected']:
  subprocess.run(['ffmpeg','-y','-loglevel','error','-threads','2','-ss',str(existing/24),'-i',clip['source'],'-vf','scale=1280:720','-fps_mode','passthrough','-c:v','libwebp','-quality','80','-compression_level','1','-start_number',str(existing+1),'-threads','2',str(cache/'frame-%04d.webp')],check=True)
 files=sorted(cache.glob('frame-*.webp'))
 if len(files)!=clip['expected']:raise ValueError(f"Unexpected output frame count {len(files)}")
 for target in clip['targets']:
  frames=files[target['start']:target['end']]
  out=root/'assets/cinematic'/target['id'];out.mkdir(parents=True,exist_ok=True)
  count=target['count'];offset=target.get('offset',0)
  for i in range(count):
   index=round(i*(len(frames)-1)/max(1,count-1))
   shutil.copyfile(frames[index],out/f'frame-{offset+i+1:04d}.webp')
  print(target['id'],len(frames),'->',count,'offset',offset,flush=True)
