"""Granice osiedli Wrocławia (Shapefile w ZIP z Geoportalu) -> pliki aplikacji.

Użycie: python osiedla2json.py granice-osiedli.zip osiedla.json [osiedla-granice.json] [kodowanie]
- osiedla.json: punkty podpisów [{"n": nazwa, "p": [lat, lng]}] (warstwa nazw na mapie),
- osiedla-granice.json (od 1.9.0): uproszczone granice [{"n": nazwa, "r": [[[lng, lat], ...], ...]}]
  do przypisania punktu docelowego kafelka do osiedla w telefonie (dokładność ok. 10 m).
"""
import sys, zipfile, io, json, shapefile
from pyproj import CRS, Transformer
from shapely.geometry import shape, Polygon, MultiPolygon
from shapely.ops import polylabel, transform
z=zipfile.ZipFile(sys.argv[1]); names=z.namelist()
base=[n[:-4] for n in names if n.lower().endswith('.shp')][0]
get=lambda ext: io.BytesIO(z.read(next(n for n in names if n.lower()==(base+ext).lower())))
prj=next((n for n in names if n.lower()==(base+'.prj').lower()),None)
src=CRS.from_wkt(z.read(prj).decode('utf-8','ignore')) if prj else CRS.from_epsg(2177)
enc=sys.argv[4] if len(sys.argv)>4 else (sys.argv[3] if len(sys.argv)==4 and not sys.argv[3].endswith('.json') else 'utf-8')
r=shapefile.Reader(shp=get('.shp'),dbf=get('.dbf'),shx=get('.shx'),encoding=enc)
fields=[f[0] for f in r.fields[1:]]; print('układ:',src.name,'| pola:',fields, file=sys.stderr)
name_field=next((f for f in fields if f.upper() in('NAZWA','NAZWAOSIED','NAZWAOSIEDLA','NAZWA_OSIEDLA','OSIEDLE','NAME')),fields[0])
tr=Transformer.from_crs(src,CRS.from_epsg(4326),always_xy=True).transform
labels=[]; bounds=[]
for sr in r.iterShapeRecords():
    g=transform(tr,shape(sr.shape.__geo_interface__)); n=str(sr.record[name_field]).strip()
    main=max(g.geoms,key=lambda x:x.area) if g.geom_type=='MultiPolygon' else g
    pt=polylabel(main,tolerance=0.0002)
    labels.append({"n":n,"p":[round(pt.y,5),round(pt.x,5)]})
    polys=list(g.geoms) if isinstance(g,MultiPolygon) else [g]
    rings=[]
    for p in polys:
        s=p.simplify(0.0001,preserve_topology=True)  # ok. 7-11 m
        rings.append([[round(x,5),round(y,5)] for x,y in s.exterior.coords])
    bounds.append({"n":n,"r":rings})
labels.sort(key=lambda o:o["n"]); bounds.sort(key=lambda o:o["n"])
json.dump(labels,open(sys.argv[2],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
if len(sys.argv)>3 and sys.argv[3].endswith('.json'):
    json.dump(bounds,open(sys.argv[3],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(labels),'osiedli, przykład:',labels[:2],file=sys.stderr)
