"""Locally reframe existing images for phones. No generation service or credits used."""
from pathlib import Path
import sys
from PIL import Image,ImageFilter,ImageEnhance
from concurrent.futures import ThreadPoolExecutor
ROOT=Path(__file__).resolve().parents[1]/'assets'/'cinematic'
# Normalized source-image focal centres, not object-position percentages.
FOCUS={
 'opening':[(0,.5),(.60,.5),(.72,.63),(.82,.70),(1,.70)],
 'journeys':[(0,.66),(1,.66)],
 'forever':[(0,.68),(1,.69)],
 'mandva':[(0,.65),(.60,.65),(.83,.78),(1,.86)],
 'sangeet':[(0,.59),(.5,.60),(1,.59)],
 'carnival':[(0,.65),(.65,.65),(1,.63)],
 'wedding':[(0,.77),(1,.73)],
 'overview':[(0,.5),(.18,.5),(.19,.61),(.29,.61),(.30,.60),(.37,.60),(.38,.61),(.49,.61),(.50,.54),(.59,.54),(.60,.60),(.68,.60),(.69,.56),(.88,.56),(.89,.5),(1,.5)]
}
def interpolate(points,p):
 for (a,x),(b,y) in zip(points,points[1:]):
  if p<=b:
   t=max(0,min(1,(p-a)/(b-a)));t=t*t*(3-2*t)
   return x+(y-x)*t
 return points[-1][1]
def convert(item):
 src,centre=item
 with Image.open(src) as im:
  w,h=im.size;cw=round(h*9/16);left=round(max(0,min(w-cw,w*centre-cw/2)))
  crop=im.crop((left,0,left+cw,h)).resize((720,1280),Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(28))
  crop=ImageEnhance.Brightness(crop).enhance(.58)
  # A wider sharp upper composition keeps both faces; soft scene-derived depth fills the phone.
  wide=round(max(cw,w*.54));x=round(max(0,min(w-wide,w*centre-wide/2)))
  foreground=im.crop((x,0,x+wide,h)).resize((720,round(h*720/wide)),Image.Resampling.LANCZOS)
  alpha=Image.new('L',foreground.size,255)
  height=foreground.height
  for y in range(height):
   opacity=int(255*min(1,y/45,max(0,(height-y)/110)))
   alpha.paste(opacity,(0,y,720,y+1))
  crop.paste(foreground,(0,55),alpha)
  target=src.parent/'mobile'/src.name;target.parent.mkdir(exist_ok=True)
  crop.save(target,quality=72,method=4)
items=[]
for name,points in FOCUS.items():
 if len(sys.argv)>1 and name not in sys.argv[1:]:continue
 files=sorted((ROOT/name).glob('frame-*.webp'))
 for i,src in enumerate(files):
  target=src.parent/'mobile'/src.name
  if target.exists() and target.stat().st_mtime>=src.stat().st_mtime:continue
  items.append((src,interpolate(points,i/max(1,len(files)-1))))
with ThreadPoolExecutor(max_workers=4) as pool:list(pool.map(convert,items))
print(f'Prepared {len(items)} portrait mobile frames at 720 × 1280.')
