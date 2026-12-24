"""One constant registration for the native generated wall loop, not camera stabilization.
Preserve original user photo/logo pixels inside the existing frame apertures.
"""
from PIL import Image
import subprocess
W,H=720,1280
base=Image.open('/tmp/pastel300-wall-corrected.png').convert('RGBA')
insets=Image.open('/tmp/pastel300-wall-insets.png').convert('RGBA')
decoder=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i','/tmp/pastel300-family-wall-source.mp4','-r','24','-f','rawvideo','-pix_fmt','rgba','-'],stdout=subprocess.PIPE)
encoder=subprocess.Popen(['ffmpeg','-v','error','-y','-threads','2','-f','rawvideo','-pix_fmt','rgba','-s','720x1280','-r','24','-i','-','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart','/tmp/pastel300-family-wall-aligned.mp4'],stdin=subprocess.PIPE)
while True:
 data=decoder.stdout.read(W*H*4)
 if not data:break
 if len(data)!=W*H*4:raise RuntimeError('Incomplete decoded frame')
 image=Image.frombytes('RGBA',(W,H),data).transform((W,H),Image.Transform.AFFINE,(.9745,0,-3.5,0,.98,-.5),Image.Resampling.BICUBIC,fillcolor=(0,0,0,0))
 frame=base.copy();frame.alpha_composite(image);frame.alpha_composite(insets);encoder.stdin.write(frame.tobytes())
decoder.stdout.close();encoder.stdin.close()
if decoder.wait()!=0 or encoder.wait()!=0:raise RuntimeError('Wall-loop registration failed')
