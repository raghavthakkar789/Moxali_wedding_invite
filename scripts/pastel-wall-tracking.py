from PIL import Image
import numpy as np
anchors=[(8.3,[290,565,340,635],[375,565,423,635]),(8.6,[278,550,330,630],[376,550,429,630]),(9,[246,500,316,616],[380,500,456,616]),(9.5,[212,428,316,584],[404,428,508,584]),(10,[166,321,299,522],[418,322,551,521]),(10.5,[149,264,294,486],[425,264,571,487]),(11,[130,174,287,416],[430,176,585,417]),(11.5,[86,-9,276,278],[446,-7,634,278]),(11.75,[52,-170,266,154],[462,-165,671,154]),(11.9,[20,-300,257,52],[478,-285,700,52]),(12,[-2,-430,247,-50],[480,-430,720,-50])]
def guess(t,side):return np.array([np.interp(t,[a[0] for a in anchors],[a[1+side][i] for a in anchors]) for i in range(4)])
def detect(im,t,side):
 x0,y0,x1,y1=guess(t,side);padx=max(7,(x1-x0)*.15);pady=max(7,(y1-y0)*.12)
 ax=max(0,int(x0-padx));ay=max(0,int(y0-pady));bx=min(720,int(x1+padx));by=min(1280,int(y1+pady))
 if by<=ay or bx<=ax:return guess(t,side)
 a=np.asarray(im)[ay:by,ax:bx,:3].astype(np.int16);sat=a.max(2)-a.min(2);lum=a.mean(2);mask=((a[:,:,0]-a[:,:,1])>1)&((a[:,:,0]-a[:,:,1])<25)&((a[:,:,1]-a[:,:,2])>=0)&((a[:,:,1]-a[:,:,2])<20)&(sat<40)&(lum>8)&(lum<246)
 def run(values,centre):
  active=values>.42;active=np.convolve(active.astype(int),[1,1,1],mode='same')>=2
  edges=np.diff(np.r_[False,active,False].astype(int));starts=np.where(edges==1)[0];ends=np.where(edges==-1)[0]
  ranges=[(a,b) for a,b in zip(starts,ends) if b-a>6]
  if not ranges:return None
  return max(ranges,key=lambda r:(r[1]-r[0])/(1+max(r[0]-centre,centre-r[1],0)*.1))
 cols=run(mask.mean(0),(x0+x1)/2-ax)
 if cols is None:return guess(t,side)
 rows=run(mask[:,max(0,cols[0]+2):max(cols[0]+3,cols[1]-2)].mean(1),max(0,(y0+y1)/2-ay))
 if rows is None:return guess(t,side)
 result=np.array([ax+cols[0],ay+rows[0],ax+cols[1],ay+rows[1]],dtype=float)
 if result[1]<3:result[1]=result[3]-(result[2]-result[0])*(1.51 if side==0 else 1.5)
 return result

if __name__=='__main__':
 for t in [8.6,9,9.5,10,10.5,11,11.5]:
  im=Image.open(f'/tmp/pastel-wall-{t}.png');print(t,[detect(im,t,k).tolist() for k in [0,1]])
