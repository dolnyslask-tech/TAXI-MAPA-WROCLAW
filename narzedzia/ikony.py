# Ikony aplikacji: róża 8 kierunków w kolorach tras na ciemnym tle.
import math, sys
from PIL import Image, ImageDraw
DIRS=[(0,"#4fc3f7"),(45,"#ce93d8"),(90,"#ff8a65"),(135,"#ffd54f"),(180,"#aed581"),(225,"#f48fb1"),(270,"#4db6ac"),(315,"#9fa8da")]
def icon(size, maskable=False, path="x.png"):
    S=size*4  # rysujemy większy obraz i zmniejszamy (gładkie krawędzie)
    im=Image.new("RGB",(S,S),"#0f1417"); d=ImageDraw.Draw(im)
    c=S/2; R=S*(0.36 if maskable else 0.44)   # maskable: rysunek w bezpiecznym kole 80%
    for b,col in sorted(DIRS,key=lambda x:x[0]%90==0):   # najpierw ukośne, na wierzchu główne
        long_=b%90==0; r=R if long_ else R*0.68; w=R*(0.15 if long_ else 0.12)
        a=math.radians(b); ux,uy=math.sin(a),-math.cos(a); px,py=-uy,ux
        tip=(c+r*ux,c+r*uy)
        d.polygon([tip,(c+w*px,c+w*py),(c-w*px,c-w*py)],fill=col)
    d.ellipse([c-R*0.13,c-R*0.13,c+R*0.13,c+R*0.13],fill="#ffffff",outline="#4fb3d9",width=max(2,S//64))
    im.resize((size,size),Image.LANCZOS).save(path)
out=sys.argv[1]
icon(192,False,f"{out}/icon-192.png"); icon(512,False,f"{out}/icon-512.png")
icon(512,True,f"{out}/icon-maskable-512.png"); icon(180,False,f"{out}/apple-touch-icon.png")
print("ok")
