"""Zamienia granice osiedli Wrocławia (Shapefile z Geoportalu) na osiedla.json: [{"n": nazwa, "p": [lat, lng]}]."""
import sys, zipfile, io, json, shapefile
from pyproj import CRS, Transformer
from shapely.geometry import shape
from shapely.ops import polylabel, transform
z=zipfile.ZipFile(sys.argv[1]); names=z.namelist()
base=[n[:-4] for n in names if n.lower().endswith('.shp')][0]
get=lambda ext: io.BytesIO(z.read(next(n for n in names if n.lower()==(base+ext).lower())))
prj=next((n for n in names if n.lower()==(base+'.prj').lower()),None)
src=CRS.from_wkt(z.read(prj).decode('utf-8','ignore')) if prj else CRS.from_epsg(2177)
r=shapefile.Reader(shp=get('.shp'),dbf=get('.dbf'),shx=get('.shx'),encoding=sys.argv[3] if len(sys.argv)>3 else 'utf-8')
fields=[f[0] for f in r.fields[1:]]; print('układ:',src.name,'| pola:',fields, file=sys.stderr)
name_field=next((f for f in fields if f.upper() in('NAZWA','NAZWAOSIED','NAZWAOSIEDLA','NAZWA_OSIEDLA','OSIEDLE','NAME')),fields[0])
tr=Transformer.from_crs(src,CRS.from_epsg(4326),always_xy=True).transform
out=[]
for sr in r.iterShapeRecords():
    g=transform(tr,shape(sr.shape.__geo_interface__))
    if g.geom_type=='MultiPolygon': g=max(g.geoms,key=lambda x:x.area)
    pt=polylabel(g,tolerance=0.0002)
    out.append({"n":str(sr.record[name_field]).strip(),"p":[round(pt.y,5),round(pt.x,5)]})
out.sort(key=lambda o:o["n"])
json.dump(out,open(sys.argv[2],'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print(len(out),'osiedli, przykład:',out[:2],file=sys.stderr)
