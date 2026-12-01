"""Tworzy strona/przejazdy.json: stałe miejsca przejazdów kolejowych i tory we Wrocławiu z OpenStreetMap.

Użycie (na komputerze, raz na kilka miesięcy):  python przejazdy2json.py ..\\strona\\przejazdy.json
Potrzebny tylko Python 3 (bez dodatkowych bibliotek). Pobieranie trwa zwykle 1–5 minut.

Co robi:
- pyta Overpass API (bezpłatne, bez klucza) o tory kolejowe (railway=rail) i przejazdy drogowe (railway=level_crossing)
  w obszarze Wrocławia, razem z nazwami ulic,
- zostawia przejazdy na drogach dla aut (bez dróg polnych, ścieżek, dróg prywatnych i wojskowych) i na głównych torach
  (bez bocznic i przejazdów tramwajowych), bez duplikatów (dwa tory = jeden przejazd),
- upraszcza tory (tylko obszar Wrocławia, bez równoległych duplikatów), plik ma ok. 16 KB.
Zamknięcia rogatek aplikacja liczy na żywo z pociągów Transitous; ten plik zawiera tylko stałe miejsca.
Dane: © autorzy OpenStreetMap, licencja ODbL.

Overpass od 2026 r. odrzuca zapytania bez opisowego nagłówka User-Agent (błąd 406), dlatego skrypt się przedstawia.
Gdy główny serwer nie odpowiada, skrypt próbuje serwera zapasowego.
"""
import sys, json, math, urllib.request, urllib.parse

BBOX = (51.04, 16.84, 51.18, 17.18)          # obszar zapytania (płd., zach., płn., wsch.)
CLIP = (51.035, 16.83, 51.185, 17.19)        # obszar, do którego przycinamy tory
MANUAL = [(51.090774, 16.950911)]            # przejazdy opisane ręcznie w aplikacji (Awicenny): pomijamy
SERVERS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"]
UA = "RozaKierunkow/1.9 (aplikacja dla kierowcow, Wroclaw; przejazdy2json.py)"

def dist(a, b):
    k = 111320; dx = (a[1] - b[1]) * k * math.cos((a[0] + b[0]) / 2 * math.pi / 180); dy = (a[0] - b[0]) * k
    return math.hypot(dx, dy)

def seg_dist(a, b, p):
    k = 111320; c = math.cos(a[0] * math.pi / 180)
    bx, by = (b[1] - a[1]) * k * c, (b[0] - a[0]) * k
    px, py = (p[1] - a[1]) * k * c, (p[0] - a[0]) * k
    L2 = bx * bx + by * by; u = max(0, min(1, (px * bx + py * by) / L2)) if L2 else 0
    return math.hypot(px - u * bx, py - u * by)

def simplify(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        i, j = st.pop(); md, mi = 0, -1
        for k in range(i + 1, j):
            d = seg_dist(pts[i], pts[j], pts[k])
            if d > md: md, mi = d, k
        if md > tol and mi > 0:
            keep[mi] = True; st += [(i, mi), (mi, j)]
    return [p for p, k in zip(pts, keep) if k]

class Grid:
    def __init__(self, size): self.s = size; self.g = {}
    def cell(self, p): return (math.floor(p[0] / self.s), math.floor(p[1] / self.s))
    def add(self, a, b):
        for c in {self.cell(a), self.cell(b)}: self.g.setdefault(c, []).append((a, b))
    def near(self, p, tol):
        cx, cy = self.cell(p)
        for i in (-1, 0, 1):
            for k in (-1, 0, 1):
                for a, b in self.g.get((cx + i, cy + k), []):
                    if seg_dist(a, b, p) <= tol: return True
        return False

def fetch():
    b = ",".join(str(x) for x in BBOX)
    q = (f'[out:json][timeout:240];way["railway"="rail"]({b});out geom qt;'
         f'node["railway"="level_crossing"]({b})->.x;.x out qt;way(bn.x)["highway"];out body qt;')
    last = None
    for url in SERVERS:
        try:
            print("Pytam", url, "(to może potrwać kilka minut)…", file=sys.stderr)
            req = urllib.request.Request(url, data=urllib.parse.urlencode({"data": q}).encode(),
                                         headers={"User-Agent": UA, "Referer": "https://peppy-fox-ecfa2a.netlify.app/", "Accept": "*/*"})
            with urllib.request.urlopen(req, timeout=400) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:
            last = e; print("  nie udało się:", e, file=sys.stderr)
    raise SystemExit(f"Żaden serwer Overpass nie odpowiedział ({last}). Spróbuj później.")

def main():
    out_path = sys.argv[1] if len(sys.argv) > 1 else "przejazdy.json"
    j = fetch()
    els = j.get("elements", [])
    ways = [e for e in els if e["type"] == "way" and e.get("tags", {}).get("railway") == "rail" and "geometry" in e]
    main_ways = [[(g["lat"], g["lon"]) for g in w["geometry"]] for w in ways if "service" not in w["tags"]]
    nodes = [e for e in els if e["type"] == "node" and e.get("tags", {}).get("railway") == "level_crossing"]
    # drogi przez przejazd: nazwa ulicy i czy auto może nią jechać (bez dróg polnych, ścieżek, dróg prywatnych i wojskowych)
    CAR = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "service", "road"}
    def car_ok(t):
        hw = t.get("highway", "").replace("_link", "")
        return (hw in CAR and t.get("access") not in ("no", "private", "permit", "military")
                and t.get("service") not in ("driveway", "military"))
    name_of, car_node = {}, set()
    for w in els:
        if w["type"] == "way" and "highway" in w.get("tags", {}) and "nodes" in w:
            if w["tags"].get("name"):
                for nid in w["nodes"]: name_of.setdefault(nid, w["tags"]["name"])
            if car_ok(w["tags"]): car_node.update(w["nodes"])
    grid = Grid(0.002)
    for pts in main_ways:
        for a, b in zip(pts, pts[1:]): grid.add(a, b)
    # Przejazdy bez nazwy drogi w OpenStreetMap: nazwa najbliższej ulicy (Google Geocoding, 01.12.2026).
    # Aplikacja pokazuje je jako „Przejazd przy ul. …”. Nowy przejazd bez nazwy: dopisz tu jego numer węzła OSM.
    NAZWY_RECZNE = {"273489522": "Rdestowa", "4612153917": "Błękitna", "3648845047": "Ignacego Mościckiego", "3648845082": "Kozielska",
                    "2511319932": "Wiaduktowa", "2425742757": "Opolska", "2425742808": "Opolska", "3648841438": "Kolejowa"}
    xings = []
    for n in nodes:
        p = (round(n["lat"], 5), round(n["lon"], 5))
        if n["id"] not in car_node: continue                            # tylko przejazdy na drogach dla aut
        if not grid.near(p, 15): continue                              # tylko na głównym torze kolejowym
        if any(dist(m, p) < 80 for m in MANUAL): continue
        if any(dist(x["p"], p) < 25 for x in xings): continue          # dwa tory = jeden przejazd
        u = name_of.get(n["id"], "")
        x = {"i": str(n["id"]), "p": list(p), "u": u}
        if not u and str(n["id"]) in NAZWY_RECZNE:                    # brak nazwy w OSM: najbliższa ulica (od 1.11.0)
            x["u"], x["b"] = NAZWY_RECZNE[str(n["id"])], 1
        xings.append(x)
    # tory: przycięte do obszaru, uproszczone, bez równoległych duplikatów
    inside = lambda p: CLIP[0] <= p[0] <= CLIP[2] and CLIP[1] <= p[1] <= CLIP[3]
    parts = []
    for pts in main_ways:
        cur = []
        for p in pts:
            if inside(p): cur.append(p)
            else:
                if len(cur) > 1: parts.append(cur)
                cur = []
        if len(cur) > 1: parts.append(cur)
    parts = [[(round(a, 4), round(b, 4)) for a, b in simplify(p, 12)] for p in parts]
    parts.sort(key=len, reverse=True)
    kept, tg = [], Grid(0.003)
    for p in parts:
        if sum(dist(a, b) for a, b in zip(p, p[1:])) < 150: continue
        samp = []
        for a, b in zip(p, p[1:]):
            n = max(1, math.ceil(dist(a, b) / 40))
            samp += [(a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n) for s in range(n + 1)]
        if all(tg.near(s, 30) for s in samp): continue
        kept.append([list(q) for q in p])
        for a, b in zip(p, p[1:]): tg.add(a, b)
    data = {"zrodlo": "OpenStreetMap (© autorzy OpenStreetMap, ODbL) przez Overpass API",
            "dane_osm_z": j.get("osm3s", {}).get("timestamp_osm_base", ""), "obszar": list(BBOX),
            "przejazdy": xings, "tory": kept}
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Zapisano {out_path}: {len(xings)} przejazdów ({sum(1 for x in xings if x['u'])} z nazwą ulicy), {len(kept)} odcinków torów.", file=sys.stderr)

if __name__ == "__main__":
    main()
