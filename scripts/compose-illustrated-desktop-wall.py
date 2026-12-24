from PIL import Image,ImageOps,ImageDraw
import subprocess,numpy as np
src='/tmp/illustrated-master-desktop.mp4';w,h=1280,720;fps=24;start=8.5;end=12
raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(start),'-i',src,'-t',str(end-start),'-r','24','-f','rawvideo','-pix_fmt','rgb24','-'])
frames=np.frombuffer(raw,np.uint8).reshape(-1,h,w,3)
anchors=[(8.5,[266,148,294,185],[345,148,373,185]),(9,[237,139,284,201],[359,139,406,201]),(9.5,[208,132,270,216],[371,132,433,216]),(10,[179,124,254,225],[382,124,457,225]),(10.5,[157,115,245,235],[393,115,481,235]),(11,[145,111,240,239],[398,111,493,239]),(11.5,[143,111,239,239],[399,111,495,239]),(12,[143,111,239,239],[399,111,495,239])]
photo=Image.open('assets/pastel-300/couple-wall.jpg').convert('RGB');logo=Image.open('assets/official-wedding-logo.jpg').convert('RGB')
p=subprocess.Popen(['ffmpeg','-v','error','-y','-threads','2','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-an','-c:v','libx264','-preset','fast','-crf','19','-g','3','-bf','0','-threads','2','/tmp/illustrated-desktop-wall.mp4'],stdin=subprocess.PIPE)
for i,arr in enumerate(frames):
 t=start+i/fps;im=Image.fromarray(arr.copy())
 for side,pic in enumerate([photo,logo]):
  rect=[round(2*np.interp(t,[a[0] for a in anchors],[a[1+side][c] for a in anchors])) for c in range(4)];x0,y0,x1,y1=rect;size=(x1-x0,y1-y0)
  crop=ImageOps.fit(pic,size,centering=(.5,.52)) if side==0 else ImageOps.pad(pic,size,color='#fff7ec')
  im.paste(crop,(x0,y0));ImageDraw.Draw(im).rectangle((x0-2,y0-2,x1+1,y1+1),outline='#ad8e65',width=2)
 if i==36:im.save('/tmp/illustrated-desktop-wall-authentic.jpg')
 p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
enc=['-an','-c:v','libx264','-preset','fast','-crf','19','-g','3','-bf','0','-threads','2']
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-t',str(start),*enc,'/tmp/illustrated-desktop-pre.mp4'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-ss',str(end),'-i',src,*enc,'/tmp/illustrated-desktop-post.mp4'],check=True)
open('/tmp/illustrated-desktop-concat.txt','w').write("file '/tmp/illustrated-desktop-pre.mp4'\nfile '/tmp/illustrated-desktop-wall.mp4'\nfile '/tmp/illustrated-desktop-post.mp4'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/illustrated-desktop-concat.txt','-c','copy','-movflags','+faststart','/tmp/illustrated-desktop-corrected.mp4'],check=True)
