from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage
from scipy.signal import savgol_filter
import json
root=Path('assets/cinematic/opening');records=[];box=None
for frame in range(49,192):
 a=np.array(Image.open(root/f'frame-{frame:04d}.webp').convert('RGB')).astype(float)
 if box is None:sx,sy=632,400
 else:
  l,t,r,b=box;sx=int((l+r)/2);sy=int(max(25,min(600,t+(b-t)*.3)))
 sx=max(10,min(1270,sx));sy=max(10,min(710,sy))
 seed=np.median(a[sy-2:sy+3,sx-2:sx+3],axis=(0,1));mask=np.max(abs(a-seed),axis=2)<13
 labels,n=ndimage.label(mask);label=labels[sy,sx]
 ys,xs=np.where(labels==label) if label else ([],[])
 if len(xs)<100:raise ValueError((frame,seed,len(xs)))
 l,r,t,b=int(min(xs)),int(max(xs)),int(min(ys)),int(max(ys))
 if r-l>1000 or b-t>710:print('Paper continues beyond frame:',frame,l,t,r,b)
 if t<3:
  aspect=np.median([(v[2]-v[0])/(v[3]-v[1]) for _,v in records[:90]])
  t=b-(r-l)/aspect
 box=[l,t,r,b];records.append((frame,box))
values=np.array([v for _,v in records]);values=savgol_filter(values,7,2,axis=0)
data=[{'frame':frame-1,'quad':[[round(l,2),round(t,2)],[round(r,2),round(t,2)],[round(r,2),round(b,2)],[round(l,2),round(b,2)]]}for (frame,_),(l,t,r,b) in zip(records,values)]
Path('card-tracking.mjs').write_text('/** Pixel measurements of the existing 1280 × 720 opening frames. No new media generated. */\nexport const cardTracking='+json.dumps(data,separators=(',',':'))+';\n')
out=Image.new('RGB',(1400,500),'#12382b');d=ImageDraw.Draw(out)
for i,n in enumerate([49,73,97,121,145,157,169,181]):
 im=Image.open(root/f'frame-{n:04d}.webp').convert('RGB');dr=ImageDraw.Draw(im);quad=data[n-49]['quad'];dr.line([tuple(p) for p in quad]+[tuple(quad[0])],fill='red',width=3);im.thumbnail((350,240));out.paste(im,((i%4)*350,(i//4)*250));d.text(((i%4)*350+10,(i//4)*250+205),str(n),fill='white')
Path('../output/motion-test').mkdir(parents=True,exist_ok=True)
out.save('../output/motion-test/card-tracking-debug.jpg')
print([(r['frame'],r['quad']) for r in data[::24]])
