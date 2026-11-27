import sys
from PIL import Image, ImageDraw
names=sys.argv[2].split(','); W=640;H=360;cols=3;rows=(len(names)+2)//3
S=Image.new('RGB',(cols*W,rows*(H+4)),(60,60,60));d=ImageDraw.Draw(S)
for i,n in enumerate(names):
  im=Image.open(f'review/{n}.jpg').resize((W,H)); x=(i%cols)*W; y=(i//cols)*(H+4); S.paste(im,(x,y)); d.text((x+6,y+6),n,fill=(255,255,0))
S.save(sys.argv[1],quality=88)
