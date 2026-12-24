from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageFilter
import numpy as np,subprocess,json
W,H,FPS=1280,720,24
RAW='/tmp/illustrated-master-desktop.mp4'
BACKUP='design/backups/pre-picture-wall-fix/master-desktop.mp4'
START,COUNT=204,84
anchors=[(8.5,[266,148,294,185],[345,148,373,185]),(9,[237,139,284,201],[359,139,406,201]),(9.5,[208,132,270,216],[371,132,433,216]),(10,[179,124,254,225],[382,124,457,225]),(10.5,[157,115,245,235],[393,115,481,235]),(11,[145,111,240,239],[398,111,493,239]),(11.5,[143,111,239,239],[399,111,495,239]),(12,[143,111,239,239],[399,111,495,239])]
photo=Image.open('assets/pastel-300/couple-wall.jpg').convert('RGB')
logo=Image.open('assets/official-wedding-logo.jpg').convert('RGB').crop((180,270,1080,980))
a=np.asarray(logo,dtype=float);paper=np.percentile(a.reshape(-1,3),90,axis=0);alpha=np.clip((np.max(np.abs(a-paper),axis=2)-14)/28,0,1)
logo=logo.convert('RGBA');logo.putalpha(Image.fromarray((alpha*255).astype(np.uint8)))
# A scalloped arch follows the actual inner niche, leaving its illustrated frame visible.
profile=[(0,1),(0,.42),(.035,.36),(.035,.30),(.105,.27),(.105,.22),(.19,.19),(.23,.14),(.35,.12),(.40,.075),(.46,.055),(.5,0),(.54,.055),(.60,.075),(.65,.12),(.77,.14),(.81,.19),(.895,.22),(.895,.27),(.965,.30),(.965,.36),(1,.42),(1,1)]
def render(array,t,clean=None):
 im=Image.fromarray(array.copy())
 for side in (0,1):
  r=np.array([2*np.interp(t,[a[0] for a in anchors],[a[side+1][i] for a in anchors]) for i in range(4)])
  x0,y0,x1,y1=r;y0-=(y1-y0)*.105
  x0,y0,x1,y1=map(round,(x0,y0,x1,y1));w,h=x1-x0,y1-y0
  if clean is not None:
   box=(max(0,x0-5),max(0,y0-5),min(W,x1+5),min(H,y1+5))
   im.paste(Image.fromarray(clean).crop(box),(box[0],box[1]))
  mask=Image.new('L',(w*3,h*3));ImageDraw.Draw(mask).polygon([(round(x*w*3),round(y*h*3)) for x,y in profile],fill=255)
  mask=mask.resize((w,h),Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(.35))
  if side==0:im.paste(ImageOps.fit(photo,(w,h),centering=(.5,.52)),(x0,y0),mask)
  else:
   # Print the original logo ink onto the existing niche texture, without a paper rectangle.
   paper=Image.blend(im.crop((x0,y0,x1,y1)),Image.new('RGB',(w,h),'#f7ecdc'),.86)
   im.paste(paper,(x0,y0),mask)
   art=ImageOps.contain(logo,(round(w*.88),round(h*.78)),Image.Resampling.LANCZOS)
   layer=Image.new('RGBA',(w,h));layer.alpha_composite(art,((w-art.width)//2,round(h*.17)+(round(h*.78)-art.height)//2))
   aa=np.asarray(layer.getchannel('A'),dtype=np.uint16)*np.asarray(mask,dtype=np.uint16)//255
   layer.putalpha(Image.fromarray(aa.astype(np.uint8)));im.paste(layer,(x0,y0),layer)
 return im
raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(START/FPS),'-i',RAW,'-frames:v',str(COUNT),'-f','rawvideo','-pix_fmt','rgb24','-'])
clean_frames=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)
base_raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(START/FPS),'-i',BACKUP,'-frames:v',str(COUNT),'-f','rawvideo','-pix_fmt','rgb24','-'])
frames=np.frombuffer(base_raw,np.uint8).reshape(-1,H,W,3)
if '--preview' in __import__('sys').argv:
 render(frames[36],10,clean_frames[36]).save('/tmp/picture-wall-arch-preview.jpg');raise SystemExit()
enc=['-an','-r','24','-c:v','libx264','-preset','fast','-crf','21','-g','3','-keyint_min','3','-sc_threshold','0','-bf','0','-pix_fmt','yuv420p','-threads','2']
p=subprocess.Popen(['ffmpeg','-v','error','-y','-threads','2','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-',*enc,'/tmp/picture-wall-fixed.mp4'],stdin=subprocess.PIPE)
for i,arr in enumerate(frames):
 im=render(arr,(START+i)/FPS,clean_frames[i])
 if i==36:im.save('/tmp/picture-wall-arch-preview.jpg')
 p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
subprocess.run(['ffmpeg','-v','error','-y','-i',BACKUP,'-frames:v',str(START),'-c','copy','/tmp/picture-wall-pre.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-ss',str((START+COUNT)/FPS),'-i',BACKUP,'-c','copy','/tmp/picture-wall-post.mp4'],check=True)
Path('/tmp/picture-wall-concat.txt').write_text("file '/tmp/picture-wall-pre.mp4'\nfile '/tmp/picture-wall-fixed.mp4'\nfile '/tmp/picture-wall-post.mp4'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/picture-wall-concat.txt','-c','copy','-movflags','+faststart','assets/illustrated-invite/master-desktop.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-ss','10','-i','assets/illustrated-invite/master-desktop.mp4','-frames:v','1','assets/illustrated-invite/poster-home-memories-desktop.webp'],check=True)
