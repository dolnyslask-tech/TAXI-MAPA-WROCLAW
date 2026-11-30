# Ikony aplikacji: róża 8 kierunków w kolorach tras na ciemnym tle i żółty pas z napisem TAXI.
# Użycie: python ikony.py folder_strona [plik_czcionki_pogrubionej]
import math, sys
from PIL import Image, ImageDraw, ImageFont
DIRS=[(0,"#4fc3f7"),(45,"#ce93d8"),(90,"#ff8a65"),(135,"#ffd54f"),(180,"#aed581"),(225,"#f48fb1"),(270,"#4db6ac"),(315,"#9fa8da")]
FONT=sys.argv[2] if len(sys.argv)>2 else "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
def icon(size, maskable=False, path="x.png"):
    S=size*4  # rysujemy większy obraz i zmniejszamy (gładkie krawędzie)
    im=Image.new("RGB",(S,S),"#0f1417"); d=ImageDraw.Draw(im)
    c=S/2; R=S*(0.36 if maskable else 0.44)   # maskable: wszystko w bezpiecznym kole 80%
    for b,col in sorted(DIRS,key=lambda x:x[0]%90==0):   # najpierw ukośne, na wierzchu główne
        long_=b%90==0; r=R if long_ else R*0.68; w=R*(0.15 if long_ else 0.12)
        a=math.radians(b); ux,uy=math.sin(a),-math.cos(a); px,py=-uy,ux
        d.polygon([(c+r*ux,c+r*uy),(c+w*px,c+w*py),(c-w*px,c-w*py)],fill=col)
    # żółty pas TAXI na środku (czarne litery: najwyższy kontrast, skojarzenie z taxi)
    bw,bh=R*1.5,R*0.46
    d.rounded_rectangle([c-bw/2,c-bh/2,c+bw/2,c+bh/2],radius=bh*0.22,fill="#FFD21F",outline="#0f1417",width=max(2,S//90))
    f=ImageFont.truetype(FONT,int(bh*0.78))
    tw=d.textlength("TAXI",font=f); box=d.textbbox((0,0),"TAXI",font=f)
    d.text((c-(box[0]+box[2])/2,c-(box[1]+box[3])/2),"TAXI",font=f,fill="#111111")
    im.resize((size,size),Image.LANCZOS).save(path)
out=sys.argv[1]
icon(192,False,f"{out}/icon-192.png"); icon(512,False,f"{out}/icon-512.png")
icon(512,True,f"{out}/icon-maskable-512.png"); icon(180,False,f"{out}/apple-touch-icon.png")
print("ok")
