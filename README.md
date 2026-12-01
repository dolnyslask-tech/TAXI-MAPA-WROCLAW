![Róża kierunków](grafiki/baner.png)

# Róża kierunków

Aplikacja na telefon dla kierowców przewozu osób we Wrocławiu. Jedno naciśnięcie przycisku pokazuje, ile minut zajmie dojazd w każdym z 8 kierunków (jak na róży wiatrów) i gdzie są korki. Kierowca w kilka sekund wie, który kierunek jest płynny, zanim przyjmie kurs.

Projekt w repozytorium Dolnośląskiego Laboratorium Nowych Technologii.

**Wersja:** 1.10.0 · **Stan:** działający prototyp, testy w trasie · **Licencja:** do ustalenia

| Kafelki kierunków | Ustawienia | Zestawienie kosztów |
| :---: | :---: | :---: |
| ![Kafelki 8 kierunków z czasem dojazdu i korkami](grafiki/ekran-kafelki.png) | ![Ustawienia aplikacji](grafiki/ekran-ustawienia.png) | ![Zestawienie kosztów usług Google](grafiki/ekran-koszty.png) |

<sub>Zrzuty z trybu demo (dane przykładowe, bez klucza i bez lokalizacji).</sub>

## Co potrafi

- **8 kafelków:** czas dojazdu w minutach, osiedle (z granic 48 osiedli Wrocławia) i ulica w punkcie docelowym, dystans, plakietka korka i średnia prędkość. Biała ramka oznacza najlepsze kierunki, gwiazdka i złota ramka najszybszy.
- **Własne adresy docelowe** (do 3 kafelków), dyktowanie adresu, kompas w środku róży i ostatni wynik po ponownym otwarciu.
- **Pomiar z GPS, adresu albo punktu na mapie**, więc aplikację może obsługiwać też dyspozytor.
- **Mapa poglądowa** z trasami i przełączanymi warstwami: korki Google, strefy popytu, nazwy osiedli, trasy rowerowe, widok satelitarny, tory i przejazdy kolejowe, pociągi na żywo i zamknięte rogatki.
- **Szczegółowe trasy na żądanie:** dodatkowe punkty w połowie drogi do sąsiednich kierunków, jako tymczasowe kafelki.
- **Zestawienie kosztów:** każda usługa z limitem darmowej puli, zużyciem i wyjaśnieniem, kto i za co płaci.
- **Prognoza popytu** w 4 strefach Wrocławia: skala 1–4 dla każdej godziny i dnia tygodnia, pasek na kafelkach i kolor stref na mapie.
- **Nawigacja z kafelka:** jedno dotknięcie otwiera trasę w Google Maps albo Waze.
- **Tory, przejazdy i rogatki:** 63 przejazdy kolejowe na drogach Wrocławia (OpenStreetMap) w kolorach stanu, pociągi na żywo z Transitous i prognoza zamknięć rogatek z ostrzeżeniem na kafelkach.
- **Instalacja jak aplikacja (PWA)** na Androidzie i iPhonie, bez sklepu.
- **Tryb demo** do pokazów i testów bez klucza.

## Jak to działa

```
telefon (strona/index.html)
  ├─ GPS / adres / punkt na mapie
  ├─ Google Routes API      → czasy przejazdu z korkami do 8 punktów
  ├─ Google Geocoding API   → nazwy ulic i adres pomiaru
  ├─ Google Maps JavaScript → mapa i warstwy (korki, rowery, satelita)
  ├─ strefy.geojson, popyt.json → prognoza popytu liczona w telefonie
  ├─ osiedla-granice.json, przejazdy.json → osiedla i przejazdy liczone w telefonie
  ├─ Transitous (bez klucza) → pociągi na żywo, tylko przy włączonych warstwach kolejowych
  └─ pamięć przeglądarki    → ustawienia, klucz API, liczniki zużycia
```

- Cała aplikacja to jeden plik `strona/index.html` (HTML, CSS, JavaScript), bez serwera i bez budowania.
- **Bez sztucznej inteligencji w działaniu:** wszystkie obliczenia (kierunki, przycinanie tras, wybór najlepszych, strefy, koszty) wykonuje kod w telefonie.
- Nazwy osiedli pochodzą z otwartych danych Geoportalu Wrocławia (`strona/osiedla.json`), a pociągi z otwartego projektu Transitous.
- Przy zwykłym użyciu koszt wynosi 0 zł: darmowa pula Google to 5000 tras miesięcznie, a dzienne limity i alert budżetu pilnują kosztów. Szczegóły: [dokumentacja, sekcja 8](dokumentacja/DOKUMENTACJA.md).

## Uruchomienie

1. **Klucz API Google Maps Platform** z włączonymi usługami Maps JavaScript API, Routes API i Geocoding API. Ogranicz go do adresu aplikacji i tych 3 usług oraz ustaw dzienne limity (dokumentacja, sekcja 5).
2. **Hosting:** GitHub Pages publikuje folder `strona` automatycznie po każdym scaleniu do `main`: https://dolnyslask-tech.github.io/taxi-mapa-wroclaw/ . Ręcznie można też wgrać sam folder `strona` na inny hosting stron statycznych (np. Netlify). Adres hostingu musi być dopisany do ograniczeń klucza API.
3. **Telefon:** otwórz adres aplikacji, dodaj ją do ekranu głównego i wklej klucz w Ustawieniach.

Podgląd bez klucza: otwórz `strona/index.html` w przeglądarce i wybierz w Ustawieniach „Pokaż demo”.

## Bezpieczeństwo

- **W repozytorium nie ma kluczy API ani haseł.** Klucz wkleja użytkownik w Ustawieniach i jest zapisany tylko w pamięci przeglądarki jego telefonu.
- Klucz Map jest widoczny dla przeglądarki (tak działa Google Maps), dlatego chronią go ograniczenie do adresu aplikacji, ograniczenie do 3 usług i dzienne limity.
- Lokalizacja nie jest nigdzie zapisywana. Trafia tylko do Google w zapytaniach o trasy i adresy. Warstwa pociągów wysyła do Transitous tylko obszar Wrocławia, nie lokalizację użytkownika.
- `.gitignore` blokuje `.env` i podobne pliki. Sekretów administratora (np. adresów skryptów Apps Script) nie zapisujemy w repozytorium.

## Struktura

```
strona/          aplikacja: tylko ten folder trafia na hosting
dokumentacja/    DOKUMENTACJA.md (stan aktualnej wersji), CHANGELOG.md, POMYSLY.md
narzedzia/       skrypty Pythona: popyt (strefy i harmonogram), ikony aplikacji, osiedla z Geoportalu
grafiki/         zrzuty ekranu i baner do tego pliku
```

## Jak pracujemy

1. Nowy branch od `main` dla każdej zmiany, np. `funkcja/parkingi` albo `poprawka/licznik`.
2. Zmiana w kodzie, nowy numer w `APP_VERSION`, wpis w `CHANGELOG.md` i aktualizacja `DOKUMENTACJA.md`.
3. Pull request według szablonu, recenzja i scalenie do `main`.
4. Wdrożenie folderu `strona` z `main` i tag wersji, np. `v1.6.0`.

Numeracja wersji: `GŁÓWNA.FUNKCJE.POPRAWKI` (dokumentacja, sekcja 14). Pomysły i ich stan: [`dokumentacja/POMYSLY.md`](dokumentacja/POMYSLY.md).

## Dokumentacja

- [`DOKUMENTACJA.md`](dokumentacja/DOKUMENTACJA.md): pełny opis aktualnej wersji, koszty, limity, rozwiązywanie problemów, testy.
- [`CHANGELOG.md`](dokumentacja/CHANGELOG.md): historia zmian.
- [`POMYSLY.md`](dokumentacja/POMYSLY.md): propozycje rozwoju z researchem (konta użytkowników, warstwy mapy, parkingi, spotkania, sklepy z aplikacjami). Propozycja nie jest decyzją.

---

Dolnośląskie Laboratorium Nowych Technologii · Wrocław / Dolny Śląsk · [dolnyslask.tech](https://dolnyslask.tech)
