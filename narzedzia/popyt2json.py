"""Róża kierunków: przygotowanie danych popytu.

1. strefy.geojson: granice stref popytu przepisane z obrazu mapy (piksele → współrzędne GPS).
   Kalibracja obrazu (zrzut mapy stref 896×1200 px, 30.11.2026, wersja z 4 strefami):
   - długość: 17.022° przy x = 478 px (środek strefy Centrum), 2504 px na stopień,
   - szerokość: 51.110° przy y = 650 px, 3981 px na stopień
     (z punktów: środek Centrum ↔ napis „Kobierzyce”; proporcja Mercatora dla Wrocławia ok. 1,59).
   Sprawdzenie: „Kobierzyce” (270, 1080) → 51,002 N 16,939 E (rzeczywiście 51,013 N 16,929 E);
   „Długołęka” (790, 378) → 51,178 N (rzeczywiście 51,178 N).
   Dokładność granic: ok. 1 km. Do poprawy po porównaniu na mapie w aplikacji.

2. popyt.json: harmonogram z pliku CSV (Strefa;Godzina;Pon;Wt;Śr;Czw;Pt;Sob;Nd, wartości 1–4)
   zamieniony na {strefa: {dzień 1–7: [24 wartości godzinowe]}} z datą aktualizacji.

Użycie: python popyt2json.py harmonogram.csv folder_strona [data_aktualizacji ISO]
"""
import csv, json, sys, datetime

def px(x, y):
    return [round(17.022 + (x - 478) / 2504, 5), round(51.110 - (y - 650) / 3981, 5)]

ZONES = {  # punkty obrysu w pikselach obrazu, zgodnie z kolejnością na granicy
    "Przedmieścia Zachodnie": [(80, 383), (432, 372), (432, 525), (380, 525), (360, 560), (350, 635),
                               (265, 632), (240, 665), (175, 660), (155, 655), (125, 625), (40, 612),
                               (18, 560), (18, 495)],
    "Przedmieścia Wschodnie": [(432, 372), (660, 355), (700, 368), (862, 465), (862, 610), (790, 755),
                               (735, 660), (605, 660), (560, 600), (545, 535), (535, 525), (432, 525)],
    "Wrocław Centrum": [(380, 525), (432, 525), (535, 525), (545, 535), (560, 600), (605, 660),
                        (570, 740), (520, 778), (410, 778), (395, 740), (375, 680), (350, 635), (360, 560)],
    "Przedmieścia Południowe": [(350, 635), (375, 680), (395, 740), (410, 778), (520, 778), (570, 740),
                                (605, 660), (735, 660), (830, 820), (715, 905), (225, 930), (155, 825),
                                (155, 660), (175, 660), (240, 665), (265, 632)],
}
LABELS = {  # krótka nazwa na mapie i punkt etykiety (piksele obrazu)
    "Przedmieścia Zachodnie": ("Zachód", (235, 500)),
    "Przedmieścia Wschodnie": ("Wschód", (700, 520)),
    "Wrocław Centrum": ("Centrum", (470, 655)),
    "Przedmieścia Południowe": ("Południe", (470, 862)),
}
DAYS = {"pon": 1, "wt": 2, "śr": 3, "sr": 3, "czw": 4, "pt": 5, "sob": 6, "nd": 7, "ndz": 7}

def strefy():
    feats = []
    for i, (name, pts) in enumerate(ZONES.items(), 1):
        ring = [px(x, y) for x, y in pts]
        ring.append(ring[0])
        feats.append({"type": "Feature", "properties": {"id": name, "nazwa": name, "skrot": LABELS[name][0],
                                                      "etykieta": px(*LABELS[name][1])},
                      "geometry": {"type": "Polygon", "coordinates": [ring]}})
    return {"type": "FeatureCollection", "features": feats}

def popyt(path, updated):
    table = {}
    with open(path, encoding="utf-8-sig") as f:
        rows = list(csv.reader(f, delimiter=";"))
    head = [h.strip().lower() for h in rows[0]]
    for r in rows[1:]:
        if len(r) < 9 or not r[0].strip():
            continue
        z, hour = r[0].strip(), int(r[1].split(":")[0])
        for col, name in enumerate(head[2:], 2):
            d = DAYS[name]
            v = int(r[col])
            assert 1 <= v <= 4, (z, hour, name, v)
            table.setdefault(z, {}).setdefault(str(d), [0] * 24)[hour] = v
    for z, days in table.items():
        assert len(days) == 7 and all(all(v for v in hrs) for hrs in days.values()), z
    return {"updated_at": updated, "zrodlo": path.split("/")[-1], "skala": 4, "strefy": table}

if __name__ == "__main__":
    src, out = sys.argv[1], sys.argv[2]
    updated = sys.argv[3] if len(sys.argv) > 3 else datetime.datetime.now().strftime("%Y-%m-%dT%H:%M")
    json.dump(strefy(), open(f"{out}/strefy.geojson", "w", encoding="utf-8"), ensure_ascii=False)
    p = popyt(src, updated)
    json.dump(p, open(f"{out}/popyt.json", "w", encoding="utf-8"), ensure_ascii=False)
    print("strefy:", len(ZONES), "· harmonogram:", ", ".join(f"{z} ({len(d)} dni)" for z, d in p["strefy"].items()))
