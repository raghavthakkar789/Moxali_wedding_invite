"""Attach the authentic couple photo and logo to existing generated frame openings.
Local rebuild requires Pillow and numpy; serving does not. No footage is generated.
"""
from pathlib import Path
from PIL import Image,ImageOps
import numpy as np
import subprocess,importlib.util,json
spec=importlib.util.spec_from_file_location('tracking',Path(__file__).with_name('pastel-wall-tracking.py'));tracking=importlib.util.module_from_spec(spec);spec.loader.exec_module(tracking)
SOURCE='/tmp/pastel300-master-source.mp4';START=200;COUNT=88;FPS=24;W=720;H=1280
raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(START/FPS),'-i',SOURCE,'-frames:v',str(COUNT),'-f','rawvideo','-pix_fmt','rgb24','-'])
frames=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)
boxes=np.array([[tracking.detect(Image.fromarray(frame),START/FPS+i/FPS,side) for side in (0,1)] for i,frame in enumerate(frames)])
# Smooth only the attachment coordinates; never warp, stabilize or reverse the camera image.
for i in range(len(boxes)):
 lo=max(0,i-3);hi=min(len(boxes),i+4);times=np.arange(lo,hi)-i
 for side in (0,1):
  for c in range(4):boxes[i,side,c]=np.polyval(np.polyfit(times,boxes[lo:hi,side,c],2),0)
photo=Image.open('assets/pastel-300/couple-wall.jpg').convert('RGB');logo=Image.open('assets/official-wedding-logo.jpg').convert('RGB')
def attach(frame,rect,image,contain=False):
 x0,y0,x1,y1=map(lambda v:int(round(v)),rect);x0+=1;x1-=1
 if x1<=x0 or y1<=y0:return
 size=(x1-x0,y1-y0)
 if size[0]>2000 or size[1]>3000:return
 im=ImageOps.pad(image,size,color='#f8eddf') if contain else ImageOps.fit(image,size,centering=(.5,.52))
 frame.paste(im,(x0,y0))
args=['ffmpeg','-v','error','-y','-threads','2','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','fast','-crf','18','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','2','/tmp/pastel300-wall-travel.mp4']
p=subprocess.Popen(args,stdin=subprocess.PIPE)
for i,array in enumerate(frames):
 frame=Image.fromarray(array.copy());attach(frame,boxes[i,0],photo);attach(frame,boxes[i,1],logo,True)
 if i==40:frame.save('/tmp/pastel300-master-wall-corrected.png')
 p.stdin.write(frame.tobytes())
p.stdin.close()
if p.wait()!=0:raise RuntimeError('Wall encoding failed')
enc=['-an','-c:v','libx264','-preset','fast','-crf','18','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','2']
subprocess.run(['ffmpeg','-v','error','-y','-threads','2','-i',SOURCE,'-frames:v',str(START),*enc,'/tmp/pastel300-pre-wall.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-threads','2','-ss',str((START+len(frames))/FPS),'-i',SOURCE,*enc,'/tmp/pastel300-post-wall.mp4'],check=True)
Path('/tmp/pastel300-concat.txt').write_text("file '/tmp/pastel300-pre-wall.mp4'\nfile '/tmp/pastel300-wall-travel.mp4'\nfile '/tmp/pastel300-post-wall.mp4'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/pastel300-concat.txt','-c','copy','-movflags','+faststart','/tmp/pastel300-master-corrected.mp4'],check=True)
Path('assets/pastel-300/wall-placement.json').write_text(json.dumps({'source_size':[720,1280],'photo':'assets/pastel-300/couple-wall.jpg','logo':'assets/official-wedding-logo.jpg','photo_rect':[166,321,299,522],'logo_rect':[418,322,551,521],'master_patch_start':START/FPS,'master_patch_frames':len(frames)},indent=2)+'\n')
print('Corrected the existing physical picture-frame contents throughout the camera approach.')
