# Mapa Dijkstry

Osobna strona aplikacji Róża kierunków: `strona/dijkstra.html`. Pokazuje na ciemnej mapie Wrocławia, jak algorytm Dijkstry szuka trasy między dwoma punktami. Niebieskie linie to ulice, które algorytm sprawdza po kolei (fala od startu), zielona linia to znaleziona trasa, zielona kropka to start, czerwona to cel.

Projekt Dolnośląskiego Laboratorium Nowych Technologii. Stan: prototyp na branchu `funkcja/mapa-dijkstra`, przed recenzją.

## Jak używać

1. W Róży kierunków kliknij link „Mapa Dijkstry” pod legendą albo otwórz `dijkstra.html`.
2. Wpisz start i cel (adresy we Wrocławiu i okolicy) albo dotknij mapy: pierwsze dotknięcie to start, drugie cel. Przycisk ⌖ przy polu pozwala wskazać na mapie konkretny punkt.
3. Wybierz „najszybszej trasy” (waga: czas przy dozwolonej prędkości) albo „najkrótszej trasy” (waga: metry) i tempo animacji.
4. Naciśnij „Uruchom Dijkstrę”. Po animacji panel pokazuje długość trasy, szacunkowy czas bez korków, liczbę sprawdzonych punktów i czas obliczeń.

Na telefonie panel po uruchomieniu zwija się do nagłówka i wyników, żeby było widać mapę. Strzałka ▾ rozwija go z powrotem.

## Jak to działa

```
dijkstra.html (telefon)
  ├─ Nominatim (OpenStreetMap)  → adres na współrzędne, tylko po naciśnięciu Enter lub „Uruchom”, maks. 1 zapytanie na sekundę
  ├─ Overpass API (OpenStreetMap) → ulice dla samochodów w prostokącie wokół startu i celu (zapas min. ok. 1,3 km)
  ├─ graf w pamięci telefonu    → wierzchołki: punkty ulic, krawędzie: odcinki z wagą (metry i sekundy)
  ├─ Dijkstra z kopcem binarnym → zatrzymuje się, gdy dotrze do celu
  └─ CARTO dark_all + Leaflet   → ciemna mapa; animacja rysowana na dwóch warstwach canvas nad mapą
```

- **Graf:** drogi `motorway`, `trunk`, `primary`, `secondary`, `tertiary` (z łącznikami), `unclassified`, `residential`, `living_street`, `road`. Pomijane: drogi z zakazem wjazdu (`access` lub `motor_vehicle` = `no` / `private`), drogi wewnętrzne (`service`), ścieżki i chodniki.
- **Jednokierunkowe:** `oneway=yes/-1`, ronda i autostrady działają tylko w jedną stronę.
- **Czas przejazdu:** długość odcinka podzielona przez `maxspeed` z OpenStreetMap, a gdy go brak: autostrada 120, ekspresowa 90, główna i zbiorcza 50, lokalna 40, osiedlowa 30, strefa zamieszkania 20 km/h. To szacunek bez korków, świateł i skrętów.
- **Start i cel** przyklejają się do najbliższego punktu ulicy. Gdy punkt leży dalej niż 150 m od ulicy, panel o tym informuje.
- **Animacja:** kolejność, w jakiej Dijkstra zamyka wierzchołki, i krawędź do poprzednika każdego z nich. Tempo 1–5 to ok. 12, 7, 4, 2,5 i 1,2 sekundy fali, potem rysowanie zielonej trasy. Przy ustawieniu systemu „ogranicz ruch” wynik pojawia się od razu.
- **Pamięć:** pobrany graf zostaje w pamięci strony. Kolejne trasy wewnątrz tego samego obszaru nie pobierają danych ponownie.
- **Limit:** start i cel do 30 km od siebie w linii prostej.

## Koszty i limity

- **0 zł, bez klucza API.** Nie korzysta z Google, więc nie zużywa puli tras Róży kierunków.
- Overpass API i Nominatim to bezpłatne usługi społeczności OpenStreetMap z zasadami uczciwego użycia: Nominatim maks. 1 zapytanie na sekundę i bez podpowiedzi przy pisaniu (strona tego pilnuje). Gdy główny serwer Overpass nie odpowiada, strona próbuje dwóch zapasowych.
- Kafelki mapy CARTO: bezpłatne przy umiarkowanym ruchu, z wymaganym podpisem © OpenStreetMap © CARTO (jest w rogu mapy).
- Dane: cały Wrocław to kilka do kilkunastu MB z Overpass. Krótka trasa w mieście to zwykle 1–3 MB.

## Prywatność

Adresy wpisane w polach trafiają do Nominatim, a prostokąt obszaru do Overpass. Strona nie używa GPS i niczego nie zapisuje w pamięci przeglądarki.

## Pliki

```
strona/dijkstra.html       strona: HTML, CSS i JavaScript w jednym pliku
strona/lib/leaflet/        Leaflet 1.9.4 (licencja BSD-2, plik LICENSE), wgrany do repozytorium zamiast CDN
strona/index.html          link do Mapy Dijkstry pod legendą
```

`sw.js` nie wymaga zmian: zasada „najpierw sieć” zapisuje `dijkstra.html` i Leaflet w telefonie przy pierwszym otwarciu. Mapa, ulice i adresy i tak wymagają internetu.

## Test (2026-11-30)

- Przeglądarka Chromium (Playwright), ekran 1280×800 i telefon 390×800, z podstawionymi odpowiedziami Overpass i Nominatim (siatka ok. 10 tys. punktów z rzeką, mostami i ulicami jednokierunkowymi).
- Wynik zgodny co do sekundy z niezależną implementacją Dijkstry w Pythonie na tym samym grafie, każda para punktów trasy połączona krawędzią.
- Sprawdzone: adresy, punkty z mapy, zamiana start/cel, oba tryby, przesuwanie i przybliżanie mapy w trakcie i po animacji, komunikaty błędów (brak adresu, nieznany adres, Overpass niedostępny), brak błędów JavaScript.
- **Do sprawdzenia na prawdziwych danych:** czas pobierania z Overpass na telefonie w sieci komórkowej i płynność animacji dla tras przez całe miasto.

## Wersja

Numer wersji (`APP_VERSION`, pamięć w `sw.js`) i wpis w `CHANGELOG.md` dopisujemy przy scaleniu do `main`, jako kolejny numer po wersji, która będzie wtedy w `main` (dziś 1.7.0, więc np. 1.8.0). Dzięki temu równoległe poprawki nie wchodzą sobie w drogę.
