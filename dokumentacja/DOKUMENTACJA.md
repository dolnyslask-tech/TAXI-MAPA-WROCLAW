# Taxi Radar: dokumentacja

**Aktualna wersja: 1.13.5** · stan na 2026-12-01 (1.13.0 wgrana na Netlify ok. 17:51; 1.13.5 do wgrania)

> Aplikacja: **https://peppy-fox-ecfa2a.netlify.app** (Netlify, ręczne wgrywanie folderu `strona`). Repozytorium `dolnyslask-tech/TAXI-MAPA-WROCLAW` (pull request #6 z wersją 1.12.0 czeka na scalenie; 1.13.0 na gałęzi `wersja/1.13.0`); GitHub Pages bez tras, bo klucz Map jest ograniczony do Netlify. Firebase: projekt `roza-konta` (konto dolnyslask.tech, plan Spark). Kopia w repozytorium: bez adresów e-mail i danych prywatnych kont.

> Ten plik zawsze opisuje **aktualną** wersję narzędzia. Historia zmian jest w `CHANGELOG.md`.
> Dokumentacja jest prowadzona wyłącznie w plikach .md (od 2026-11-29). Większe pomysły i propozycje z researchem są w `POMYSLY.md`.

---

> **Przewodnik dla użytkowników i administratora:** `nawigacja.md` (szybki start, ekran, konto, panel administratora, koszty, wgrywanie na Netlify). Szkic regulaminu i polityki prywatności: `regulamin-i-prywatnosc-SZKIC.md`.

## 1. Do czego służy

**Taxi Radar** (do 1.11.0 „Róża kierunków”) to aplikacja na telefon dla kierowcy taxi i przewozu osób, np. Ubera, a także dla kierowców dostaw. Po naciśnięciu jednego przycisku pokazuje, ile minut zajmie dojazd w każdym z 8 kierunków (jak na róży wiatrów) i gdzie są korki; może też znaleźć najbliższe miejsca z Google Maps (np. warsztat) w każdym kierunku. Dzięki temu w 10 sekund na przyjęcie kursu kierowca wie, czy dany kierunek jest płynny.

Decyzję podejmuje się na podstawie **kafelków**. Mapa jest tylko poglądowa.

Narzędzie może też obsługiwać osoba z boku, np. dyspozytor: miejsce pomiaru można wpisać jako adres albo wskazać na mapie zamiast GPS.

### Zasada: narzędzie autonomiczne

- Aplikacja działa **samodzielnie**. Na co dzień korzysta tylko z usług na kontach administratora: Netlify (plik aplikacji), Google Maps Platform (trasy, adresy, mapa, wyszukiwanie miejsc), Firebase (konta i dane kont), a w planach Apps Script z Arkuszem Google (dziennik zużycia). Przy włączonej warstwie „Zamknięte rogatki” także z bezpłatnej, otwartej usługi bez klucza: Transitous (pociągi). Tory i przejazdy z OpenStreetMap są w pliku aplikacji.
- **Bez sztucznej inteligencji:** żaden element codziennego działania nie używa modelu AI ani Claude. Wszystkie obliczenia (kierunki, przycinanie tras, wybór najlepszych, osiedla, strefy popytu, rogatki, katalog utrudnień, orbita, porównania, koszty) wykonuje kod w telefonie.
- **Administrator** (właściciel) zarządza kluczami, limitami, kosztami i kontami (rola, klucz, stan konta, limity), ogłoszeniami i danymi popytu od kierowców w aplikacji.
- **Claude** służy wyłącznie do rozwoju: nowe wersje, poprawki, dokumentacja.
- **Jawność kosztów:** każdy koszt i każdy limit jest opisany w panelu „Koszty i zużycie” (sekcja 8).

## 2. Co widzi użytkownik

Ekran od góry do dołu (telefon; na szerokim ekranie mapa jest z boku).

| Element | Co pokazuje |
| --- | --- |
| Nagłówek | karta z napisem „Taxi Radar” i przyciskiem 👤 („Zaloguj” albo nazwa konta) |
| Komunikat „Zaloguj się” / „Dostęp wstrzymany” | nad kafelkami, gdy nikt nie jest zalogowany (przycisk otwiera logowanie) albo gdy administrator zawiesił lub zablokował konto (z powodem); przycisk pomiaru jest wtedy wyłączony, aplikacja nie wysyła zapytań |
| Przypomnienie administratora | tylko dla administratora, po zablokowaniu konta z przydzielonym kluczem: „🔔 Usuń klucz „kierowca-N” (…abcd)”, przycisk „Otwórz Dane logowania” i „Zrobione” |
| 8 kafelków (siatka 3×3) | kierunek z numerem 1–8, czas w minutach, osiedle (z granic 48 osiedli Wrocławia; poza Wrocławiem nazwa z Google) i ulica w punkcie docelowym, dystans; na dole oko (trasa na mapie), procent pozostałej trasy i średnia prędkość. W trybie miejsc zamiast osiedla nazwa i ulica znalezionego miejsca, a pusty kierunek ma „brak w tym kierunku” |
| Kolor kafelka | wg korków (zielony płynnie, żółty wolniej, czerwony korek) albo wg prędkości (zielony ≥ 45 km/h, pomarańczowy 30–45, czerwony < 30); wybór w Ustawieniach |
| ★ i złota ramka | najwyższa średnia prędkość; biała ramka = najlepsze kierunki bez korka (co najmniej 85% prędkości najszybszego) |
| Plakietki u góry kafelka | „korek +4′” (od +3 min; od +8 min ciemnoczerwona) i rogatki: czerwona „✕ rogatki +3′” (prawdopodobnie zamknięte przy dojeździe), żółta „✕ rogatki?”, szara „✕ przejazd” (przejazd na trasie bez pociągów w prognozie) |
| Pasek popytu (prawa krawędź kafelka) | prognoza z harmonogramu w bieżącej godzinie, 1–4 segmenty (czerwony niski … zielony bardzo wysoki) |
| Oko (lewy dolny róg kafelka) | chowa albo pokazuje tę jedną trasę i jej numer na mapie (0 zapytań) |
| Środek siatki | „Pomiar z”, źródło (GPS albo wybrany punkt), adres i godzina (po ponownym otwarciu „sprzed X min”); 🧭 kompas podświetla kafelek w kierunku, w który patrzy telefon. Stuknięcie: okienko „Skąd mierzyć?” na siatce (GPS, adres, punkt na mapie) |
| Orbita | kółka na obrzeżu siatki, w kierunku od miejsca pomiaru: kafelki od 9 (własne adresy) z liczbą minut w kolorze kafelka oraz Moje miejsca (ikona z kadru zdjęcia albo litera; pod ikoną minuty w kolorze filtra, jeśli miejsce jest zaznaczone do liczenia). Stuknięcie: kafelek adresu albo karta miejsca |
| Kafelki od 9 | własne adresy docelowe (do 15, trasa do samego adresu, ✕ usuwa) oraz tymczasowe warianty „Szczegółowych tras” (linia przerywana, ✕ usuwa) |
| Zielony przycisk „Sprawdź najszybszą trasę” | nowy pomiar według trybu „Co sprawdzać”; pod napisem liczba zapytań tego naciśnięcia i szacowany koszt („0 zł, w darmowej puli (zostało …)” albo cena na pomarańczowym tle). W trybie miejsc napis „Szukaj: …” |
| „💾 Zapisz pomiar w „Ostatnich trasach”” | zapis bieżącego pomiaru (po zapisie „✓ Pomiar zapisany”) |
| „Co sprawdzać” (rozwijana lista) | „Różne kierunki na określonym dystansie” (suwak 1–100 km) albo „Miejsca z Google Maps w różnych kierunkach” (słowo kluczowe, ocena od, promień, tylko otwarte teraz) |
| Komunikat pod przyciskiem | ostrzeżenia o puli (od 80%), brak internetu, błędy („Błąd aplikacji: …” do zgłoszenia) |
| Legenda | kolory kafelków, znaczenie ramek |
| „Wpisz punkt docelowy” | pole adresu, zielone „Dodaj” (kafelek od 9 otwiera się sam) i przyciski Google Maps / Waze do nawigacji bez dodawania |
| Stuknięcie kafelka | karta trasy: czas, dystans, prędkość, korek, przyciski Google Maps i Waze, katalog utrudnień (przejazdy od razu, „Sprawdź korki na odcinkach” na przycisk), „Szczegółowe trasy” (2 warianty ±22,5°) |
| Mapa | miejsce pomiaru, trasy z numerami, nazwy osiedli i ulic, przejazdy w kolorach stanu, Moje miejsca (ikona 32 px z nazwą i minutami), zgłoszenia kierowców (emoji z wiekiem) |
| Warstwy mapy | Trasy na mapie, Korki na ulicach, Strefy popytu, Nazwy osiedli, Nazwy ulic, Trasy rowerowe, Widok satelitarny, Tory i przejazdy, Pociągi na żywo, Zamknięte rogatki, Zgłoszenia kierowców, Popyt od kierowców, Moje miejsca. Domyślnie włączone: trasy, strefy popytu, osiedla, ulice, tory i przejazdy, zamknięte rogatki, zgłoszenia, Moje miejsca; wybór zapamiętuje konto |
| „🚧 Przejazdy kolejowe” (rozwijana sekcja pod mapą) | najbliższe szacowane zamknięcia: godziny, przejazd, „trasa N”, pociąg |
| Panele (otwarty jest jeden naraz) | 📣 Ogłoszenia · 🕘 Ostatnie trasy · ⚠ Zgłoszenia z drogi · 🚖 Popyt od kierowców · 📍 Moje miejsca · ⚙ Ustawienia · 🔑 Klucze API · 💰 Koszty i zużycie · 🧾 Zużycie użytkownika · 📈 Dane popytu |
| Stopka | „Taxi Radar · wersja X.Y.Z” |

**Numeracja kierunków** (zgodnie z ruchem wskazówek zegara od północy):

| Nr | Kierunek | Azymut | Kolor trasy |
| --- | --- | --- | --- |
| 1 | Północ | 0° | `#4fc3f7` jasnoniebieski |
| 2 | Pn-Wsch | 45° | `#ce93d8` fioletowy |
| 3 | Wschód | 90° | `#ff8a65` koralowy |
| 4 | Pd-Wsch | 135° | `#ffd54f` żółty |
| 5 | Południe | 180° | `#aed581` zielony |
| 6 | Pd-Zach | 225° | `#f48fb1` różowy |
| 7 | Zachód | 270° | `#4db6ac` morski |
| 8 | Pn-Zach | 315° | `#9fa8da` lawendowy |
| 9–23 | własne adresy | do adresu | 15 kolorów `DEST_COLORS` (pierwszy biały, potem pomarańczowy, cyjan …) |

Warianty szczegółowych tras mają kolejne wolne numery, kolor kafelka głównego i linię przerywaną.

## 3. Jak używać

0. **Instalacja (raz):** otwórz https://peppy-fox-ecfa2a.netlify.app w przeglądarce telefonu i dodaj do ekranu głównego (Android: ⋮ → „Zainstaluj aplikację”; iPhone, Safari: Udostępnij → „Do ekranu początk.”). Pod ikoną: „Taxi Radar”.
1. **Zaloguj się** (👤 albo przycisk w komunikacie): kontem Google albo e-mailem z hasłem. Konto działa od razu. Potrzebny jest klucz API: własny (🔑 Klucze API) albo przydzielony przez administratora.
2. Przy otwarciu aplikacja nie pobiera danych sama: pokazuje ostatni wynik z pamięci telefonu („sprzed X min”, do 12 h). Wyjątek: włączone odświeżanie automatyczne.
3. Na postoju naciśnij **„Sprawdź najszybszą trasę”** (koszt widać na przycisku). Po 2–5 s odczytaj kafelki; wynik jest aktualny ok. 5–10 min albo do odjechania ok. 1 km.
4. **Szczegóły:** stuknij kafelek: nawigacja Google Maps / Waze, katalog utrudnień, „Sprawdź korki na odcinkach” (droższe zapytanie z osobnej puli 1000), „Szczegółowe trasy”.
5. **Inne miejsce pomiaru:** stuknij środek siatki → „Skąd mierzyć?”: GPS, adres („Szukaj” od razu mierzy) albo punkt na mapie (pinezka → „Zapisz”). Poprzedni pomiar z innego miejsca zapisuje się sam w „Ostatnich trasach”.
6. **Miejsca z Google:** „Co sprawdzać” → „Miejsca z Google Maps w różnych kierunkach” → np. „mechanik”, filtry → „Szukaj: mechanik”. Na każdym kafelku kierunku najbliższe takie miejsce.
7. **Własny adres:** „Wpisz punkt docelowy” → „Dodaj”: kafelek od 9 (otwiera się sam) i kółko z minutami na orbicie.
8. **Ostatnie trasy:** „💾 Zapisz pomiar”; w panelu: nazwa, „▶ Odtwórz i porównaj z teraz”, „🗑 Usuń”.
9. **Moje miejsca:** panel 📍 → „+ Dodaj miejsce” (nazwa, kategoria, adres, opis, zdjęcie z kadrem ikony). Zaznacz miejsca, do których liczyć minuty (każde = 1 trasa na pomiar).
10. **Zgłoszenia:** panel ⚠ albo znak przejazdu na mapie → „Zamknięty teraz / Otwarty teraz”.
11. **Kompas:** 🧭 w środku siatki (iPhone pyta o zgodę na czujniki).

Zasada bezpieczeństwa: podczas jazdy nie bierz telefonu do ręki. Naciskaj przycisk tylko na postoju.

## 4. Architektura

Aplikacja nie ma własnego serwera. Cała logika działa w przeglądarce telefonu; dane kont są w Firebase.

```
 Telefon kierowcy (przeglądarka, plik index.html)
   ├─ GPS telefonu ─────────────────────────────> pozycja
   ├─ raz, przy otwarciu ───> Netlify (index.html i pliki danych)
   ├─ przy każdym „Sprawdź” ─> Google Maps Platform
   │                             ├─ Routes API ........ 8 tras z korkami (+ własne adresy, + zaznaczone Moje miejsca; +2 przy szczegółach, +1 z ruchem na odcinkach na przycisk)
   │                             ├─ Places API (New) .. tryb „Miejsca z Google Maps” (1 wyszukanie)
   │                             ├─ Geocoding API ..... adres pomiaru, ulice, osiedla, wyszukiwanie adresu
   │                             └─ Maps JavaScript API  mapa
   ├─ raz, przy otwarciu ───> Google Fonts (krój Oswald do nazw osiedli; wybrana czcionka aplikacji, jeśli nie systemowa)
   ├─ najwyżej co godzinę ──> Arkusz Google opublikowany jako CSV (harmonogram popytu, jeśli ustawiony)
   ├─ co 2 min (warstwy kolejowe) ─> Transitous (pociągi na żywo, bez klucza)
   ├─ po zalogowaniu (wymagane) ──> Firebase: Authentication i Firestore (profil, stan konta, klucz, ustawienia, liczniki, Ostatnie trasy, Moje miejsca, zgłoszenia, popyt, ogłoszenia)
   ├─ przy włączonych warstwach torów lub rogatek ─> przejazdy.json i tory-pociagi.json z hostingu
   └─ service worker ───────> kopia aplikacji w telefonie (działa jako PWA, ekran bez internetu)
 Google Cloud: klucz API, limity dzienne, alert budżetu
```

| Składnik | Rola | Gdzie |
| --- | --- | --- |
| `index.html` | cała aplikacja (HTML, CSS, JavaScript w jednym pliku) | Netlify + kopia na komputerze |
| Netlify | hosting strony pod adresem https | https://peppy-fox-ecfa2a.netlify.app (GitHub Pages z repozytorium: bez tras, klucz tylko dla Netlify) |
| Google Maps Platform | dane: trasy, czasy, korki, adresy, mapa | projekt Google Cloud „Roza kierunkow” |
| Pamięć przeglądarki (localStorage) | ustawienia, klucz API, liczniki zużycia i historia kosztów, tylko na danym urządzeniu (opis niżej) | telefon |
| Pamięć robocza (zmienne JavaScript) | ostatni pomiar i zapamiętane szczegółowe trasy, do zamknięcia lub odświeżenia aplikacji | telefon |
| Google Fonts | krój Oswald do nazw osiedli na mapie (bez klucza, bez kosztów) | fonts.googleapis.com |
| `osiedla.json` | nazwy i punkty podpisów 48 osiedli Wrocławia (z Geoportalu Wrocławia) | folder `strona`, obok `index.html` |
| `manifest.webmanifest`, ikony, `sw.js` | PWA: nazwa, ikona i instalacja aplikacji na ekranie głównym; kopia aplikacji na wypadek braku internetu | folder `strona` |
| `strefy.geojson` | granice 4 stref popytu (Wrocław Centrum, Przedmieścia Zachodnie, Wschodnie, Południowe) | folder `strona` |
| `popyt.json` | harmonogram popytu 1–4 dla każdej strefy, dnia i godziny oraz data aktualizacji | folder `strona` |
| `osiedla-granice.json` (od 1.9.0) | uproszczone granice 48 osiedli (ok. 50 KB, dokładność ok. 10 m) do nazwy osiedla na kafelkach | folder `strona` |
| Transitous | pociągi pasażerskie na żywo (rozkład + opóźnienia) | api.transitous.org, bez klucza |
| Firebase (od 1.11.0) | konta i dane kont (Authentication, Firestore w regionie UE; mapa danych niżej); biblioteka z `www.gstatic.com/firebasejs/13.4.0`, wczytywana tylko przy konfiguracji | osobny projekt Firebase administratora (plan Spark, bez płatności) |
| `firebase-config.json` (od 1.11.0) | konfiguracja projektu Firebase (dane publiczne: apiKey, projectId, appId); bez niej konta są wyłączone | folder `strona` (tworzy administrator) |
| `tory-pociagi.json` (od 1.12.0) | tory, po których jeżdżą pociągi osobowe (25 linii z Transitous, ok. 2,4 KB) | folder `strona` |
| `_redirects` (od 1.11.0) | Netlify: logowanie Google przez adres aplikacji (`/__/auth/`) | folder `strona` |
| `przejazdy.json` (od 1.9.0) | 63 przejazdy kolejowe na drogach dla aut i uproszczone tory we Wrocławiu (ok. 15 KB, z OpenStreetMap; odświeżany skryptem `przejazdy2json.py`) | folder `strona` |

### PWA: czym jest i jak działa (od 1.5.0)

PWA (Progressive Web App) to strona internetowa, którą telefon może zainstalować jak aplikację: dostaje ikonę na ekranie głównym, otwiera się na pełnym ekranie bez paska przeglądarki i ma zapisaną kopię w telefonie. Nie wymaga sklepu z aplikacjami ani opłat.

- `manifest.webmanifest`: nazwa i krótka nazwa „Taxi Radar” (od 1.12.0; wcześniej „Róża kierunków Taxi” / „Taxi”), kolory i ikony: róża 8 kierunków w kolorach tras z żółtym pasem „TAXI” (osobna wersja „maskable” z rysunkiem w bezpiecznym kole 80%).
- `sw.js` (service worker): mały program przeglądarki działający w tle strony. Zasada „najpierw sieć”: zawsze pobiera najnowszą wersję z Netlify, a kopię zapisuje w telefonie. Bez internetu otwiera ostatnią zapisaną wersję (trasy i mapa i tak wymagają internetu). Zapytań do Google nie zapisuje i nie zmienia.
- Aktualizacja: nowa wersja wgrana na hosting działa od następnego otwarcia aplikacji z internetem.
- iPhone bierze ikonę z `apple-touch-icon.png` w chwili dodawania do ekranu początkowego; zmiana ikony wymaga usunięcia i ponownego dodania aplikacji.

### Mapa danych 1.12.0: co, gdzie, jak długo i ile kosztuje

| Dane | W telefonie (localStorage) | W koncie (Firestore) | Kto widzi | Koszt |
| --- | --- | --- | --- | --- |
| Ostatni wynik (kafelki, trasy, minuty do Moich miejsc) | `lastResult`, 12 h | nie | tylko ten telefon | 0 zł |
| **Ostatnie trasy** (do 20 pomiarów: miejsce, adres, godzina, dla kafelka punkt końcowy, czas, czas bez korków, km, osiedle; bez przebiegu tras) | `routeHist` | `users/{uid}/data/history`, 1 dokument (ok. 2 KB na pomiar, do ok. 40 KB) | właściciel konta | zapis 1 przy „💾 Zapisz pomiar”, nazwie albo usunięciu (od 15:18 zapis tylko przyciskiem; automatycznie tylko poprzedni pomiar przed wyszukaniem miejsc), odczyt 1 przy logowaniu, oba w darmowym limicie Spark (0 zł); „Porównaj z teraz” = 1 trasa Google na kafelek (pula tras) |
| Moje miejsca (nazwa, kategoria, zaznaczenie minut, adres, opis, zdjęcie ok. 90 KB) | `myPlaces` (kopia, czyszczona przy wylogowaniu) | `users/{uid}/places/{id}` | właściciel | zapis 1 na zmianę, odczyt 1 na miejsce przy logowaniu; miejsce w bazie (limit 1 GiB) |
| Własne adresy docelowe (kafelki od 9) | `customDest` | nie | ten telefon | 0 zł (trasy przy pomiarze) |
| Znalezione miejsca z Google (tryb „Najbliższe miejsca”) | tylko w ostatnim wyniku | nie | ten telefon | 1 wyszukanie Places + trasy |
| Ustawienia (18) i klucz własny | tak | profil `users/{uid}` | właściciel (klucz także administrator) | zapis 3 s po zmianie |
| Liczniki zużycia | `usage`, `usageMonth`, `usageHist`, `fbDay` | `users/{uid}/devices/{id}` | właściciel i administrator | zapis najwyżej co 20 s |
| Stan konta, limity, zestawienia zużycia (`bills`) | nie | profil | właściciel (czyta), administrator (pisze) | zapis przy zmianie |
| Zgłoszenia z drogi | lista w pamięci | `reports/{id}` (wygasają: 15 min – 2 h) | zalogowani z aktywnym kontem, bez autora | zapis 1 na zgłoszenie; odczyt = liczba aktywnych zgłoszeń, najwyżej co 3 min |
| Potwierdzenia prognozy rogatek | nie | `xfeedback/{id}` | administrator | zapis 1 |
| Popyt od kierowców (komplet danych osiedli) | w pamięci | `live/demand` | zalogowani z aktywnym kontem; pisze administrator | odczyt 1 najwyżej co 3 min (warstwa lub panel) |
| Ogłoszenia | w pamięci | `announcements/{id}` | zalogowani; pisze administrator | odczyt = liczba ogłoszeń, najwyżej co 10 min |
| Powiadomienia administratora | nie | `adminTodo/{id}` | administrator | zapis 1 przy blokadzie, usunięcie przy „Zrobione” |

### Pamięć telefonu

Aplikacja **nie ma własnego serwera**. Bez logowania niczego nie wysyła poza zapytaniami do Google Maps (oraz, przy warstwach kolejowych, zapytaniami o pociągi dla obszaru Wrocławia); po zalogowaniu (od 1.11.0) zapisuje dane konta w Firebase (niżej). Na telefonie dane są w trzech miejscach:

| Miejsce | Co tam jest | Jak długo | Czego nie przetrwa |
| --- | --- | --- | --- |
| **Pamięć robocza** (zmienne JavaScript, np. `last`, `last.fans`) | wynik ostatniego „Sprawdź najszybszą trasę”, zapamiętane szczegółowe trasy kafelków | do zamknięcia karty lub odświeżenia strony; od 1.9.0 kopia w `lastResult` przywraca je po ponownym otwarciu (do 12 h) | nowego pomiaru (szczegóły są wtedy czyszczone celowo, bo dotyczą starego pomiaru) |
| **Pamięć przeglądarki** (localStorage) | ustawienia, klucz API, liczniki: doba (`usage`), miesiąc z przyczynami zużycia (`usageMonth`), historia miesięcy z kosztem (`usageHist`), kopia harmonogramu popytu (`demandCache`), od 1.9.0: ostatni wynik (`lastResult`), własne adresy (`customDest`) | na stałe, także po zamknięciu i restarcie telefonu | wyczyszczenia danych przeglądarki, zmiany przeglądarki lub telefonu, trybu prywatnego |
| **Pamięć service workera** (Cache Storage) | kopia plików aplikacji (PWA) | do następnej wersji | wyczyszczenia danych przeglądarki |

Wnioski:

- **Zestawienie kosztów nie resetuje się po restarcie aplikacji** i nie jest pobierane z Google. Każde zapytanie do Google zwiększa licznik zapisany w pamięci przeglądarki.
- Liczniki dotyczą **urządzenia i przeglądarki**, nie osoby. Dwie osoby na dwóch telefonach mają osobne liczniki, ale aplikacja nie wie, kim są, i nie widzi ich razem.
- Ostatni wynik i jego szczegółowe trasy są ważne tylko dla tamtego pomiaru (korki szybko się zmieniają), dlatego po przywróceniu mają dopisek „sprzed X min”, a kafelki starsze niż 10 min są lekko przygaszone. Nowe „Sprawdź najszybszą trasę” je zastępuje.
- Klucz API i liczniki nie znikają po odświeżeniu strony. Znikają tylko po wyczyszczeniu danych przeglądarki albo w trybie prywatnym (incognito), który niczego nie zapamiętuje.
- Od 1.11.0 po zalogowaniu dochodzi **Firestore** (Firebase): profil, rola, przydzielony klucz, ustawienia (`settings`) i liczniki każdego urządzenia w bieżącym miesiącu (`users/{uid}/devices/{urządzenie}`). Bez logowania wszystko zostaje tylko w telefonie, jak wcześniej. Lokalizacja, adresy i trasy nie trafiają do Firebase.

## 5. Konfiguracja infrastruktury (stan 01.12.2026)

### Google Cloud

| Ustawienie | Wartość |
| --- | --- |
| Konto | prywatne konto Google (nie konto organizacji) |
| Projekt | „Roza kierunkow” (ID `roza-kierunkow`) |
| Konto rozliczeniowe | osoba prywatna, przedpłata 120 zł zapisana jako saldo (zwracana przy zamknięciu konta) |
| Włączone usługi | Maps JavaScript API, Routes API, Geocoding API, Places API (New) (od 01.12.2026, tryb „Miejsca z Google Maps”) |
| Klucz API „google mapsy”: ograniczenie stron | tylko `https://peppy-fox-ecfa2a.netlify.app/*` (decyzja 01.12.2026; GitHub Pages bez tras) |
| Klucz API: ograniczenie usług | 4 usługi powyżej |
| Limit Routes API | „Directions - ComputeRoutes per request quota per day” = **400** (od 2026-11-28, podniesiony na potrzeby pracy). **Granica darmowa: 160** (5000 ÷ 31, sekcja 8); zmiana: https://console.cloud.google.com/apis/api/routes.googleapis.com/quotas?project=roza-kierunkow |
| Limit Geocoding API | „v3 requests per day” = **500** (od 2026-11-28, wcześniej 360; do 9 adresów na sprawdzenie, część z pamięci). **Granica darmowa: 320** (10 000 ÷ 31, sekcja 8); zmiana: https://console.cloud.google.com/apis/api/geocoding-backend.googleapis.com/quotas?project=roza-kierunkow |
| Budżet | „Roza limit”, 10 zł miesięcznie, alerty mailowe przy 50%, 80%, 100% (tylko powiadamia, nie blokuje) |

Klucz API nie jest zapisany w tej dokumentacji ani w pliku `index.html`. Przechowuj go w menedżerze haseł.

### Netlify

| Ustawienie | Wartość |
| --- | --- |
| Projekt | `peppy-fox-ecfa2a` |
| Adres | https://peppy-fox-ecfa2a.netlify.app |
| Widoczność | publiczna (w pliku nie ma klucza, więc to bezpieczne) |
| Wdrażanie | „Drop new files”, przeciągnięcie folderu `roza-kierunkow\strona` (tylko on, nigdy cały `roza-kierunkow`) |
| Plan | Free; konta założone od 4.09.2025 rozliczają się kredytami (300 miesięcznie), starsze mają stary model (100 GB transferu); typ konta widać w panelu Netlify (sekcja 8) |

### Firebase: konta (od 1.11.0; projekt `roza-konta` założony 01.12.2026)

Projekt założony 01.12.2026 (decyzja F1-A: osobny projekt **bez płatności**, plan Spark, 0 zł gwarantowane technicznie). Kroki na wypadek zakładania od nowa (ok. 15 min, konto Google administratora):

1. https://console.firebase.google.com → „Utwórz projekt”, np. `roza-konta`. **Nie** wybieraj projektu Google Cloud z kluczami Map (ma płatności, więc Firebase przeszedłby na płatny plan Blaze). Google Analytics: niepotrzebne.
2. Authentication → „Rozpocznij” → Sign-in method: włącz **Google** i **E-mail/hasło**. Settings → Authorized domains: dopisz `peppy-fox-ecfa2a.netlify.app` i `dolnyslask-tech.github.io`.
3. Firestore Database → „Utwórz bazę danych” → tryb produkcyjny, lokalizacja **europe-central2 (Warszawa)**. Rules: wklej treść pliku `dokumentacja\firestore.rules` → Publish.
4. Ustawienia projektu (koło zębate) → Twoje aplikacje → ikona `</>` (aplikacja internetowa), nazwa np. „Taxi Radar”, bez Hostingu. Skopiuj `firebaseConfig`.
5. Zapisz go jako `strona\firebase-config.json` (wzór: `dokumentacja\firebase-config.przyklad.json`) i wgraj folder `strona`. Do szybkiego testu bez wgrywania: 👤 → wklej konfigurację → „Zapisz konfigurację” (działa tylko na tym telefonie).
6. Zaloguj się w aplikacji swoim kontem. W konsoli: Firestore → `users` → Twój dokument → pole `role` zmień z `user` na `admin`. Od teraz w 👤 widzisz panel „Użytkownicy”.
7. Dla każdego kierowcy: w Google Cloud (projekt z kluczami Map) utwórz osobny klucz (np. „kierowca-1”, te same ograniczenia co główny), a w panelu „Użytkownicy” wklej go przy jego koncie i naciśnij „Zapisz”.

| Ustawienie | Wartość |
| --- | --- |
| Projekt | `roza-konta` (numer 428860723114), konto Google organizacji `dolnyslask.tech` (rodzic: organizacja dolnyslask.tech), plan Spark (0 USD/mies.), bez konta rozliczeniowego, bez Google Analytics i Gemini |
| Aplikacja internetowa | „Taxi Radar”, App ID `1:428860723114:web:b6a409702979b3a928a5d3` |
| Nazwa publiczna i e-mail pomocy | „Taxi Radar” (widać na ekranie logowania Google), konto administratora w domenie dolnyslask.tech |
| Dozwolone domeny | localhost, roza-konta.firebaseapp.com, roza-konta.web.app, peppy-fox-ecfa2a.netlify.app, dolnyslask-tech.github.io |
| Logowanie Google na Netlify | przez adres aplikacji: plik `strona/_redirects` przekazuje `/__/auth/*` i `/__/firebase/*` do `roza-konta.firebaseapp.com`, a aplikacja na `*.netlify.app` ustawia `authDomain` na własny adres. Powód: przeglądarki (i panel przeglądarki Claude) blokują okno logowania albo dane z domeny firebaseapp.com, więc Google wracało do aplikacji niezalogowane (test 01.12.2026). W Google Cloud projektu `roza-konta` → Dane logowania → „Web client (auto created by Google Service)” dopisane: źródło `https://peppy-fox-ecfa2a.netlify.app` i przekierowanie `https://peppy-fox-ecfa2a.netlify.app/__/auth/handler` (zmiana działa po 5 min do kilku godzin). Na GitHub Pages zostaje firebaseapp.com (tylko okno logowania) |
| Logowanie | Google, e-mail z hasłem (Apple wymaga płatnego konta deweloperskiego, odłożone) |
| Baza | Firestore (default), wersja Standard, europe-central2 (Warszawa), tryb produkcyjny, zasady z `firestore.rules` (wersja 1.12.0, ostatnio opublikowane 01.12.2026 ok. 15:55); kopie zapasowe wyłączone (wymagają planu Blaze) |
| Konfiguracja w aplikacji | `strona\firebase-config.json` (dane publiczne; bezpieczeństwo zapewniają zasady Firestore i lista domen) |

## 6. Jak działa obliczanie (algorytm)

1. **Miejsce pomiaru:** GPS telefonu (wysoka dokładność, limit 15 s, akceptowana pozycja sprzed max. 20 s) albo punkt wybrany ręcznie (adres lub stuknięcie mapy).
2. **Punkty docelowe:** dla każdego z 8 azymutów aplikacja wyznacza punkt w odległości z suwaka (1–100 km w linii prostej), wzorem na punkt na kuli ziemskiej (promień 6371 km).
3. **Trasy:** 8 zapytań do Routes API (`Route.computeRoutes`), wysyłanych co 250 ms, z ruchem samochodowym (`DRIVING`) i uwzględnieniem korków (`TRAFFIC_AWARE`). Google zwraca dla każdej trasy: `durationMillis` (czas z obecnymi korkami), `staticDurationMillis` (czas tej samej trasy przy typowym ruchu, bez korków), `distanceMeters` i `path` (przebieg trasy).
4. **Przycinanie trasy:** patrz niżej.
    - Chwilowy błąd Google jest ponawiany do 3 razy (przerwy ok. 0,7 s, 1,4 s, 2,1 s). Wyczerpanego limitu dziennego aplikacja nie ponawia: pokazuje komunikat „Wyczerpany dzienny limit tras…”, a na kafelkach, których nie zdążyła sprawdzić, napis „limit dzienny”.
5. **Ulice i osiedla:** Geocoding (wersja v3, przez Maps JavaScript API) dla punktu końcowego każdej trasy (ulica) i dla miejsca pomiaru (ulica, numer, miasto). Wyniki są zapamiętywane dla miejsc w promieniu ok. 100 m, żeby nie płacić dwa razy. **Osiedle** (od 1.9.0) telefon odczytuje sam z granic 48 osiedli (`osiedla-granice.json`, ten sam „rzut promienia” co przy strefach popytu): np. punkt na Muchoborze Wielkim to „Muchobór Wielki”, a nie ogólna „Fabryczna” z Google. Poza granicami Wrocławia zostaje dzielnica albo miejscowość z Google. 0 zapytań, 0 zł.
6. **Korek:** czas z korkami minus czas bez korków, w pełnych minutach. Przykład: Google liczy 22 min przy obecnym ruchu i 18 min przy typowym, więc kafelek pokazuje plakietkę „korek +4′” u góry (od +3 min, stała `JAM_MIN`; od +8 min ciemnoczerwoną). Korek 1–2 min jest dopisany przy dystansie („+2 korek”).
7. **Kolor wg korków** (stała `Q_GOOD`, `Q_MID`): wskaźnik q = czas bez korków ÷ czas z korkami. q ≥ 0,85 zielony (korek dokłada do ok. 18% czasu), 0,65–0,85 żółty, < 0,65 czerwony (korek dokłada ponad ok. 54%). Przykład: 18 ÷ 22 = 0,82, czyli żółty.
8. **Kolor wg prędkości** (stała `V_GOOD`, `V_MID`): ≥ 45 km/h zielony, 30–45 km/h pomarańczowy, < 30 km/h czerwony.
9. **Średnia prędkość:** dystans [km] ÷ czas z korkami [h], zaokrąglona do 1 km/h.
10. **Najlepsze kierunki** (biała ramka, stała `BEST_SHARE`):
    - kandydaci: kierunki płynne (q ≥ 0,85, czyli bez korka albo z bardzo małym); gdy żaden nie jest płynny, kandydatami są wszystkie kierunki,
    - spośród kandydatów najlepsze są te, których średnia prędkość wynosi co najmniej 85% prędkości najszybszego kandydata; może ich być kilka,
    - gwiazdka ★ (od 1.9.0, decyzja D3): kierunek z najwyższą średnią prędkością spośród wszystkich 8, także gdy ma korek,
    - przykład: płynne kierunki jadą 58, 54 i 31 km/h, a kierunek z korkiem 61 km/h; próg ramki to 0,85 × 58 = 49 km/h, więc ramkę dostają 58 i 54, a ★ dostaje kierunek 61 km/h (bez ramki, bo ma korek),
    - własne adresy (kafelki 9–11) nie biorą udziału w ramkach i gwiazdce,
    - zasada działa tak samo w obu trybach koloru.

### Przycinanie trasy

Problem: punkt docelowy wyznaczony w linii prostej może wypaść przy bocznej uliczce. Google prowadzi wtedy dobrą drogą w danym kierunku, a na końcu skręca w bok, żeby do tego punktu dojechać.

Rozwiązanie, bez dodatkowych zapytań:

1. Aplikacja patrzy na trasę jak na linię i dla każdego jej punktu liczy, jak daleko jest od miejsca pomiaru **w danym kierunku** (np. ile metrów na północ dla kierunku 1).
2. Wybiera punkt, w którym trasa była najdalej w tym kierunku, i tam ją kończy. Dalsza część (skręt w bok albo powrót) zostaje obcięta.
3. Limit (stała `TRIM_MIN_KEEP`): zostaje **co najmniej 70% trasy**. Jeśli najdalszy punkt wypada wcześniej, trasa jest obcinana dokładnie w 70%.
4. Trasa nie jest obcinana, gdy obcinany fragment ma mniej niż 300 m (stała `TRIM_MIN_TAIL`).
5. **Wpływ na kafelek:** dystans, czas, korek i prędkość dotyczą trasy po przycięciu, czyli do punktu widocznego na mapie. Udział u = długość trasy do punktu przycięcia ÷ długość całej trasy (liczone z narysowanej linii trasy). Ten sam udział mnoży **wszystkie** wartości: dystans = dystans Google × u, czas z korkami = czas × u, czas bez korków = czas × u. Przykład: u = 0,80, trasa 10 km w 20 min, w tym 4 min korka → 8 km, 16 min, 3,2 min korka. Średnia prędkość się nie zmienia (8 km w 16 min = 10 km w 20 min = 30 km/h).
6. Procent na dole kafelka po lewej (np. „83%”) mówi, ile trasy zostało po przycięciu. „100%” oznacza trasę bez przycięcia.
7. Przy przyciętej trasie czas jest szacunkiem. Google podaje czas tylko dla całej trasy, a obcięty koniec to zwykle wolne boczne uliczki, więc rzeczywisty czas do punktu bywa o 1–2 min krótszy od pokazanego.

### Szczegółowe trasy

Po stuknięciu kafelka i „Szczegółowe trasy” aplikacja obraca wybrany kierunek (przy własnym adresie: kierunek do adresu i jego odległość) wokół miejsca pomiaru o 22,5° w lewo i 22,5° w prawo (stała `FAN_DEG`, od 1.3.0; wcześniej 15°) i wyznacza w tych kierunkach 2 dodatkowe punkty w tej samej odległości. Kierunki róży są co 45°, więc dodatkowe punkty leżą w połowie drogi do sąsiednich kierunków. Przykład dla kierunku 2 (45°): dodatkowe kierunki 22,5° i 67,5°. Każdy jest liczony dokładnie tak jak punkt główny: trasa z korkami, przycinanie według własnego kierunku (zasada 70% i 300 m), proporcjonalne przeliczenie dystansu i czasu, procent pozostałej trasy, ulica i osiedle. Panel pokazuje 3 warianty z czasem, dystansem, prędkością, korkiem i procentem trasy, a najszybszy dostaje ★. Na mapie warianty są liniami przerywanymi w kolorze kierunku, z kolejnymi wolnymi numerami tras (od 1.9.0; np. przy 8 kierunkach 9 i 10, przy jednym własnym adresie 10 i 11). Stuknięcie wiersza w panelu pogrubia trasę na mapie (bez przesuwania widoku). Te same numery są w „Nawiguj”. Od 1.10.0 warianty są też tymczasowymi kafelkami pod siatką kierunków (`last.temp`, decyzja E1): bez nowych zapytań, do następnego „Sprawdź najszybszą trasę” albo szczegółów innego kafelka; na mapie nadal linia przerywana. Wynik jest zapisany w pamięci (`last.fans`) do następnego pomiaru; zmiana nakładki kolorów przelicza kolory bez nowych zapytań. Jeśli w trakcie pobierania szczegółów wykonano nowy pomiar, stare szczegóły są odrzucane.

### Własne adresy docelowe (od 1.9.0)

1. Pole pod kafelkami (od 1.11.0 tylko tam). Wyszukiwanie (tu i w „Miejscu pomiaru”) domyślnie we Wrocławiu (od 1.11.0): obszar miasta jest podpowiedzią dla Google (`bounds`, stała `SEARCH_BOUNDS`), tylko w Polsce; „Legnicka 50” znajdzie ulicę we Wrocławiu, a wpisane inne miasto („Rynek 1, Oława”) znajdzie tamto miasto. Przyciski Google Maps / Waze pod polem przekazują tekst bez zmian (te aplikacje same podpowiadają okolicę). „Dodaj” wyszukuje adres (1 zapytanie Geocoding) i zapisuje go w telefonie (`customDest`, do 15 adresów od 1.11.0, stała `DEST_MAX`; 15 kolorów tras w `DEST_COLORS`). Uwaga na koszty: każdy adres to 1 trasa więcej przy każdym „Sprawdź najszybszą trasę”, więc przy 15 adresach jedno sprawdzenie zużywa 23 trasy zamiast 8.
2. Jeśli jest już pomiar, aplikacja od razu liczy trasę z miejsca pomiaru do adresu (1 trasa). Potem każdy „Sprawdź najszybszą trasę” liczy 8 kierunków + po 1 trasie na adres.
3. Trasa do własnego adresu nie jest przycinana (procent = 100%); osiedle, ulica, popyt, plakietki korka i rogatek liczone jak przy kierunkach. Kafelek ma numer od 9 i własny kolor.
4. ✕ na kafelku usuwa adres (bez zapytań). Przyciski Google Maps i Waze pod polem otwierają nawigację do wpisanego tekstu bez dodawania kafelka (zwykłe linki, 0 zł).
5. **Dyktowanie (🎤): usunięte w 1.11.0** (decyzja właściciela). Wcześniej: rozpoznawanie mowy przeglądarki (`SpeechRecognition`, język polski). Działa w Chrome na Androidzie. Na iPhonie w teście 1.9.0 przycisk był, zgoda została udzielona, ale wynik nie przyszedł (ograniczenie Safari w aplikacji z ekranu głównego). Od 1.10.0 (decyzja E4, próba naprawy): jeden końcowy wynik zamiast wyników pośrednich, koniec po 9 s, komunikat z kodem przyczyny i otwarcie klawiatury, której mikrofon działa zawsze.

### Kompas (od 1.9.0)

Przycisk 🧭 w środku siatki kierunków włącza czujnik kierunku telefonu (`deviceorientation`; iPhone: `webkitCompassHeading` po zgodzie na „Ruch i orientację”). Strzałka w środku siatki kierunków obraca się w stronę, w którą skierowana jest góra telefonu, a kafelek kierunku najbliższego temu azymutowi dostaje białą poświatę. Bez internetu i bez kosztów. W aucie kompas bywa niedokładny o 10–30° (metal, uchwyt z magnesem).

### Nawiguj (od 1.6.0)

Przyciski są w barwach aplikacji (Google Maps niebieski `#1A73E8`, Waze błękitny `#33CCFF`) z prostymi, własnymi ikonami (pinezka, strzałka nawigacji, kompas). Oryginalnych logo aplikacji nie używamy.

Od 1.11.0 przyciski są w karcie każdej trasy (głównej i wariantów), bez osobnego bloku „Nawiguj” i bez opisów drobnym drukiem. Przyciski **Google Maps** (`https://www.google.com/maps/dir/?api=1&destination=SZER,DŁ&travelmode=driving`) i **Waze** (`https://waze.com/ul?ll=SZER%2CDŁ&navigate=yes`) z punktem docelowym tej trasy (koniec trasy Google, `r.to`). Stuknięcie przycisku nie zmienia wybranej trasy. Na Androidzie jest też „Inna aplikacja” (link `geo:`), który pokazuje systemowy wybór nawigacji. To zwykłe linki: aplikacja nie wysyła żadnych zapytań do Google Maps Platform, a trasę liczy już wybrana nawigacja, więc może się różnić od trasy w Róży.

### Katalog utrudnień na trasie (od 1.11.0)

1. **Gdzie:** w karcie wybranej trasy w szczegółach kafelka (trasa główna, wariant ze „Szczegółowych tras”, własny adres). Pozycje w kolejności jazdy, z odległością od miejsca pomiaru.
2. **Przejazdy kolejowe:** każdy przejazd z `przejazdy.json` (i Awicenny), do którego trasa zbliża się na 30 m (`XING_ROUTE_NEAR`). Czas dojazdu = teraz + część trasy × czas trasy. Stan przy dojeździe z pociągów Transitous (sekcja niżej), krótko i zawsze z godzinami: „**zamknięty** przy dojeździe (16:46): rogatki 16:44–16:48, czekanie ok. 2 min · KD D6”, „**może być zamknięty**: rogatki 16:47–16:51, dojazd 16:46”, „otwarty przy dojeździe (16:46): brak pociągów osobowych”, „dojazd 16:50, poza prognozą (30 min)”, „brak danych” albo „włącz warstwę Tory i przejazdy”. Działa niezależnie od warstwy „Zamknięte rogatki”, jeśli pociągi są pobierane (domyślnie robi to warstwa „Tory i przejazdy”). Dopisek: prognoza dotyczy tylko zarejestrowanych pociągów osobowych (rozkład i opóźnienia), bez towarowych i manewrów. Słowo „otwarty” dotyczy tej prognozy, a nie gwarancji (decyzja właściciela 01.12.2026; wcześniej aplikacja nie używała tego słowa).
3. **Korki na odcinkach:** tylko po naciśnięciu przycisku „Sprawdź korki na odcinkach” w karcie trasy (decyzja właściciela 01.12.2026: osobna, ograniczona pula) aplikacja raz pyta Google o tę trasę (z miejsca pomiaru do końca trasy na mapie) z ruchem na każdym odcinku: `extraComputations: ["TRAFFIC_ON_POLYLINE"]`, pole `speedPaths` (odcinki NORMAL, SLOW, TRAFFIC_JAM). Kolejne odcinki tego samego rodzaju z przerwą płynnego ruchu krótszą niż 150 m są łączone (`JAM_GAP_M`), odcinki krótsze niż 80 m pomijane (`JAM_MIN_M`), najwyżej 6 pozycji (`JAM_MAX`). Nazwa ulicy z Geocoding dla środka odcinka (z pamięcią ok. 100 m). Na mapie odcinki są pogrubione: korek czerwony, zwolnienie pomarańczowe.
4. **Koszt:** zapytanie z ruchem na odcinkach Google rozlicza w taryfie **Compute Routes Enterprise**: 1000 miesięcznie gratis (osobna pula, niezależna od 5000 tras Pro), potem 15 USD za 1000. Jedno naciśnięcie przycisku = 1 zapytanie (+ do 6 adresów ulic). Otwarcie kafelka i wybór wariantu nic nie kosztują. Na przycisku widać, ile zostało z 1000 darmowych w tym miesiącu (po wyczerpaniu: cena za zapytanie, przycisk szary). Wynik zapamiętany do następnego „Sprawdź najszybszą trasę” (klucz: czas pomiaru + koniec trasy). Zużycie monitoruje pozycja 4 w „Koszty i zużycie” (przyczyna „korki na odcinkach”, procent puli, ostrzeżenie od 80%), a po zalogowaniu także liczniki konta i panel administratora. Główne 8 tras zostaje w taryfie Pro.
5. **Ograniczenia:** trasa w zapytaniu o odcinki prowadzi do końca trasy na mapie i zwykle jest identyczna z trasą kafelka, ale Google może ją poprowadzić nieco inaczej. Długość korka i jego nazwa to przybliżenie; Google nie podaje minut korka dla odcinka (łączny korek trasy jest w nagłówku katalogu).

### Konta użytkowników (od 1.11.0)

1. **Logowanie:** Firebase Authentication: kontem Google (okno logowania, przy blokadzie przekierowanie) albo e-mailem z hasłem (zakładanie konta z linkiem potwierdzającym, reset hasła). Komunikaty błędów po polsku.
2. **Profil** (`users/{uid}` w Firestore): e-mail, nazwa, rola (`user` albo `admin`), przydzielony klucz (`key`, `keyLabel`), ustawienia (`settings`, `settingsAt`), czas założenia i ostatniej wizyty. Nowe konto zawsze dostaje rolę `user` i nie może nadać sobie klucza ani roli (zasady Firestore).
3. **Klucz w koncie:** dwa pola w profilu. `ownKey` = własny klucz użytkownika: zapisywany z panelu „🔑 Klucze API” (po zalogowaniu „Zapisz klucz” zapisuje go w telefonie i w koncie), a klucz wpisany wcześniej tylko w telefonie trafia do konta przy logowaniu; na innym urządzeniu pojawia się sam. `key` = klucz przydzielony przez administratora (używany, gdy nie ma własnego, `keyFrom = acct`). Kolejność: własny, potem przydzielony. Zmiana roli albo klucza przez administratora działa po otwarciu 👤 (odświeżenie profilu, 1 odczyt), bez ponownego logowania. „Wyloguj” usuwa z telefonu klucz od administratora (własny zostaje).
4. **Ustawienia:** wszystkie ustawienia (odległość, kolory, odświeżanie, czcionka, kolor stref, warstwy, tryb wyszukiwania i jego filtry, orbita) zapisują się w koncie 3 s po zmianie; przy logowaniu wygrywa nowsza wersja (z konta albo z telefonu). Własne adresy docelowe i dane popytu z panelu „Dane popytu” zostają w telefonie.
5. **Liczniki:** każde urządzenie zapisuje swoje zużycie w bieżącym miesiącu (`users/{uid}/devices/{id}`: trasy, korki na odcinkach, adresy, mapa, otwarcia, przyczyny, 3 poprzednie miesiące) najwyżej co 20 s po zmianie. Panel „Koszty i zużycie” pokazuje sumę wszystkich urządzeń konta i jej wartość według cennika.
6. **Panel administratora** (rola `admin`, w 👤): tabela użytkowników ze zużyciem w miesiącu, wartością wg cennika i **udziałem w rzeczywistym koszcie** (koszt po wspólnej darmowej puli dzielony proporcjonalnie do wartości zużycia; przelicznik zaakceptowany 30.11.2026); szczegóły w „Panel Konto i panel administratora”.
7. **Koszt:** 0 zł (plan Spark). Każda operacja na bazie jest liczona w „Koszty i zużycie” z przyczyną (odczyty, zapisy, usunięcia) oraz e-maile z konta. Logowanie to kilka odczytów (profil, Ostatnie trasy, Moje miejsca, ogłoszenia, suma konta).
8. **Pola tylko dla administratora:** rola, klucz przydzielony, stan konta (`status`, `statusWhy`), limity (`limit_r`, `limit_re`, `limit_g`), zestawienia zużycia (`bills`).

### Dostęp, stan konta i limity (od 1.12.0)

1. **Bez logowania aplikacja nie działa:** komunikat nad kafelkami, wyłączony przycisk pomiaru, zero zapytań (także odświeżanie automatyczne i mapa ostatniego wyniku). „Pokaż demo” działa (0 zapytań). Wyjątek techniczny: kopia aplikacji bez `firebase-config.json` działa bez kont.
2. **Bez zatwierdzania kont:** konto działa od razu po rejestracji; do pracy potrzebny jest działający klucz API (własny albo przydzielony).
3. **Stan konta** (`status`, tylko administrator): `active` (domyślnie, brak pola), `suspended` (brak dostępu, klucz zostaje), `blocked` (brak dostępu, przydzielony klucz odebrany w bazie i usuwany z telefonu, administrator dostaje przypomnienie `adminTodo` z nazwą klucza i linkiem do Danych logowania w projekcie „Roza kierunkow”, bo kopia klucza działałaby dalej). Powód (`statusWhy`) widzi użytkownik. Profil odświeża się przy otwarciu 👤 i co 15 min (1 odczyt). Administrator nie zawiesi własnego konta.
4. **Limity na osobę** (miesiąc, wszystkie urządzenia konta): domyślnie 2000 tras, 150 sprawdzeń korków na odcinkach, 3000 adresów (`limit_r`, `limit_re`, `limit_g`; puste = domyślne) oraz 300 tras dziennie na urządzenie. Jedna osoba nie zużyje sama darmowej puli tras (5000 dla wszystkich), a ok. 8 pomiarów dziennie się mieści. Administratorów limit nie dotyczy. Zużycie innych urządzeń pochodzi z ostatniego odczytu sumy konta, tego urządzenia na bieżąco.
5. **Koszt przed kliknięciem:** pod napisem przycisku pomiaru liczba zapytań i szacowany koszt: (zużycie konta + zapytania − pula, tylko część ponad pulę) ÷ 1000 × cena. Darmowa pula Google jest wspólna dla projektu, więc to szacunek dolny. Ten sam koszt jest przy „▶ Odtwórz i porównaj”.

### Panel Konto i panel administratora (od 1.12.0)

- **Konto:** karta z e-mailem i etykietami (rola, stan konta, klucz: końcówka i źródło), „Wyloguj”, czas synchronizacji; przy niepotwierdzonym e-mailu link „wyślij link ponownie”.
- **Administrator:** tabela „Użytkownicy” (e-mail z rolą i kluczem, stan, trasy w miesiącu / limit). ⏸ zawiesza, ▶ odwiesza od razu; ✎ otwiera pod wierszem edycję: rola, nazwa klucza, klucz przydzielony, stan i powód, limity, „Zapisz”. Pod tabelą zwinięte „Narzędzia administratora”: „Zapisz zużycie w kontach” (każdy widzi swoje w „🧾 Zużycie użytkownika”), „Pobierz CSV”, „Zgodność prognozy rogatek” (ile zgłoszeń kierowców potwierdziło prognozę), „Usuń wygasłe zgłoszenia” (porządki w bazie).
- **Logowanie Google:** na komputerze okno; na iPhonie, iPadzie i w aplikacji z ekranu głównego od razu przekierowanie na stronę Google i powrót przez `/__/auth/` na adresie aplikacji (plik `_redirects`).

### Tryby wyszukiwania (od 1.12.0)

1. **Różne kierunki na określonym dystansie** (domyślnie): 8 kierunków + własne adresy; suwak dystansu = ustawienie „Odległość” w Ustawieniach.
2. **Miejsca z Google Maps w różnych kierunkach:** 1 zapytanie Google Places API (New) „Text Search” (do 20 miejsc; pola: nazwa, adres, położenie = taryfa Text Search Pro, 5000 gratis w miesiącu, potem 32 USD za 1000). Filtry `minRating` i `isOpenNow` liczy Google bez dopłaty; ocen ani godzin nie pobieramy (pola taryfy Enterprise, 1000 gratis). Dla każdego z 8 kierunków (oktant azymutu) aplikacja wybiera najbliższe miejsce w linii prostej i liczy do niego trasę (do 8 tras). Wynik zastępuje pomiar na kafelkach kierunków (nazwa i ulica miejsca), pusty kierunek: „brak w tym kierunku”. Poprzedni niezapisany pomiar trafia sam do „Ostatnich tras”. Wymaga Places API (New) przy kluczu (włączone 01.12.2026).

### Ostatnie trasy (od 1.12.0)

Zapis przyciskiem „💾 Zapisz pomiar” (automatycznie tylko poprzedni pomiar przy nowym miejscu pomiaru dalej niż 300 m albo przed wyszukaniem miejsc). Zapis: miejsce, adres, godzina, tryb i dla każdego kafelka punkt końcowy, czas, czas bez korków, km, osiedle (bez przebiegu trasy). Do 20 w telefonie (`routeHist`) i w koncie (`users/{uid}/data/history`, 1 dokument). W panelu: nazwa („Zapisz nazwę”), „▶ Odtwórz i porównaj z teraz” (trasy z tego samego miejsca do tych samych punktów, 1 trasa na kafelek; karta z paskami wtedy/teraz, różnicą minut, średnią, najszybszym kierunkiem), „Pokaż na mapie”, „🗑 Usuń”. Czas „wtedy” przyciętych tras jest proporcjonalnym szacunkiem, więc ±1 min to granica błędu.

### Moje miejsca (od 1.12.0)

Do 30 punktów odniesienia w koncie (`users/{uid}/places/{id}`: nazwa, kategoria `cat`, adres, punkt, opis, zdjęcie ok. 90 KB, ikona `icon` 160×160 px ok. 10 KB, zaznaczenie `on`). Adres wyszukuje Google (1 zapytanie) albo bierze się obecne miejsce pomiaru (0). Zdjęcie zmniejsza telefon i zapisuje w dokumencie (Firebase Storage wymaga planu Blaze). Po wybraniu zdjęcia **kadr ikony**: przesuwanie palcem i suwak „Przybliżenie” w kółku; „Zmień kadr ikony” przy edycji. Panel grupuje miejsca w kategorie z polem zaznaczenia przy kategorii i przy miejscu: **zaznaczone dostają minuty dojazdu przy każdym pomiarze (1 trasa na miejsce, w koszcie na przycisku)**, odznaczone są tylko punktem odniesienia (orbita, mapa). Na górze panelu ostrzeżenie o dodatkowych zapytaniach. Minuty w kolorze wg filtra kafelków pod ikoną na orbicie, przy znaczniku na mapie i w karcie miejsca. Wylogowanie czyści kopię z telefonu.

### Zgłoszenia z drogi i potwierdzanie prognozy rogatek (od 1.12.0)

Zgłoszenie (`reports`): rogatki zamknięte (15 min), wypadek albo korek (30 min), blokada albo roboty (2 h), rogatki otwarte (10 min); punkt z GPS, czas, wygaśnięcie `exp`, autor tylko dla zasad dostępu (niepokazywany). Rogatki przypinają się do przejazdu z listy w promieniu 150 m. Najwyżej 1 zgłoszenie na minutę z urządzenia. Odczyt tylko aktywnych, najwyżej co 3 min przy włączonej warstwie lub otwartym panelu. W dymku przejazdu: ostatnie zgłoszenia i „Zamknięty teraz / Otwarty teraz”; każde takie zgłoszenie zapisuje też potwierdzenie prognozy (`xfeedback`), widoczne w „Zgodność prognozy rogatek”.

### Popyt od kierowców (od 1.12.0)

Liczą się wyłącznie dane wgrane przez administratora: komplet „osiedle → poziom 1–4” w `live/demand`. Administrator w panelu 🚖 wkleja dane albo wczytuje CSV (`Osiedle;Poziom`; nazwy jak na mapie, wielkość liter i ogonki bez znaczenia; puste albo 0 = brak danych) i „Opublikuj dla wszystkich” (1 zapis, zastępuje poprzedni komplet; błędna nazwa albo poziom zatrzymują publikację). Telefony pobierają dane po zalogowaniu i najwyżej co 3 min (1 odczyt). Widok: lista osiedli od najwyższego poziomu, data danych (ostrzeżenie po 3 h), warstwa „Popyt od kierowców”. Inna skala niż prognoza z harmonogramu (pasek na kafelku). Bez AI.

### Ogłoszenia i zużycie użytkownika (od 1.12.0)

- **Ogłoszenia** (`announcements`): administrator publikuje kafelek z tytułem, treścią i zdjęciem (ok. 140 KB); pobierane po zalogowaniu i przy otwarciu panelu (najwyżej co 10 min); nowe oznacza kropka. Od 1.13.4 zdjęcie w ramce, do 150 px wysokości, i wybór wielkości tekstu (mała, zwykła, duża; pole `fs`).
- **Zużycie użytkownika:** zużycie konta w miesiącu, wartość wg cennika, limity i ile zostało, zestawienia zapisane przez administratora (`bills`). Monitorowanie zużycia, nie rachunek: aplikacja nie pobiera opłat (płatne usługi stowarzyszenia wymagałyby uchwały, statut §7 i §28).

#### Jak liczy się zużycie i dlaczego to bezpieczne (od 1.13.4, prośba właściciela 01.12.2026)

- **Skąd liczby:** każdy telefon liczy własne zapytania (trasy, korki na odcinkach, adresy, mapa, wyszukiwanie miejsc, odczyty i zapisy bazy) z przyczyną i zapisuje sumy miesiąca w `users/{uid}/devices/{urządzenie}` (1 zapis najwyżej co 20 s po zmianie). Zużycie konta = suma urządzeń tego konta; inne urządzenia odczytywane po zalogowaniu, przy otwarciu kosztów i co 10 min przy otwartej aplikacji.
- **Jeden licznik na przyciskach (od 1.13.2):** „Sprawdź najszybszą trasę”, „Sprawdź korki” i „▶ Odtwórz” pokazują „zostało X z Y” z tego samego źródła: zużycie konta i osobisty limit miesięczny (domyślnie 2000 tras, 150 korków, 3000 adresów). Administrator nie ma limitu: widzi wspólną darmową pulę Google.
- **Kto co może:** użytkownik zapisuje tylko liczniki swoich urządzeń i czyta tylko swoje konto. Limity, stan konta, klucz od administratora i zestawienia miesięczne (`bills`) zmienia wyłącznie administrator (zasady Firestore, pola tylko dla administratora). Użytkownik nie może podnieść sobie limitu ani zmienić rozliczenia.
- **Bez pieniędzy w aplikacji:** liczby to szacunek według cennika Google, nie faktura. Prawdziwe koszty nalicza tylko Google Cloud na koncie z kluczami Map (alert budżetu i limity dzienne: 400 tras, 500 adresów, 300 wyszukań miejsc). Baza Firebase jest na planie Spark bez karty: po przekroczeniu dziennego limitu staje do ok. 9:00, rachunek nie powstaje.
- **Hamulce:** osobisty limit miesięczny zatrzymuje pomiar przed wysłaniem zapytań; 300 tras dziennie na urządzenie chroni przed pomyłką (np. odświeżanie co chwilę); limity dzienne w Google Cloud są ostatnią granicą dla całego projektu.
- **Lokalizacja (od 1.13.4 w „Koszty i zużycie”):** „udostępnianie lokalizacji dziś: X z 1600 wysyłek”; 0 zł, liczy się do dziennego limitu zapisów bazy.
- **Ograniczenie:** licznik innych urządzeń może być spóźniony do 10 min, więc przy kilku telefonach naraz konto może przekroczyć limit o kilka zapytań. Telefon z wyczyszczonymi danymi przeglądarki zaczyna własny licznik od zera, ale suma konta zostaje w bazie.

### Moja lokalizacja, znajomi, plemiona i czat (od 1.13.0)

Decyzje właściciela 01.12.2026 (N1–N4). Bez serwera i bez AI, w tej samej bazie Firestore (plan Spark: 0 zł, po przekroczeniu dziennego limitu baza staje do ok. 9:00).

- **„🔄 Odśwież z mojej lokalizacji” (wszyscy zalogowani):** przycisk pod „Sprawdź najszybszą trasę”: pomiar z bieżącego GPS według obecnych ustawień; jeśli wybrany był adres albo punkt na mapie, miejscem pomiaru staje się GPS. Zapytania jak przy „Sprawdź” (przyczyna w kosztach: „Odśwież z mojej lokalizacji”).
- **Moja lokalizacja (wszyscy zalogowani):** niebieska pulsująca kropka z GPS telefonu, tylko przy otwartej aplikacji; nie trafia do bazy ani do Google. Warstwa „Moja lokalizacja” (domyślnie włączona), przycisk „◎ Do mnie” nad warstwami.
- **Kto ma dostęp:** panel „👥 Ekipa” widzi każdy zalogowany (od 1.13.3; bez flagi tylko wyjaśnienie i „Sprawdź ponownie”), a znajomi, warstwa „Znajomi”, plemię, czat i udostępnianie działają tylko dla kont z polem `tester` (ustawia administrator w tabeli użytkowników) i dla administratora. Decyzja: do czasu regulaminu i polityki prywatności tylko testerzy.
- **Znajomi:** dokument `friends/{uidA_uidB}` (osoby, status, kto zaprosił, nazwy, kto komu udostępnia, ostatnia wiadomość). Dodanie: e-mail (`invites/f_{uid}_{e-mail}`; aplikacja nie wysyła e-maili, adresat widzi zaproszenie po zalogowaniu), kod lub link (`codes/{KOD}`, 7 dni; kto użyje kodu, od razu jest znajomym właściciela), „+ Znajomy” przy członku plemienia (czeka na akceptację).
- **Udostępnianie lokalizacji:** główny przełącznik i wybór osób (przy każdym znajomym). Dokument `locs/{uid}`: pozycja, dokładność, czas i lista osób, które mogą go czytać. Wysyłka co 15 s w jeździe (przesunięcie > 30 m), na postoju co 10 min, po 1600 wysyłkach w dobie Google co 60 s. Odbiór: jedno nasłuchiwanie na żywo, tylko przy otwartej aplikacji. Wyłączenie tylko ręczne (decyzja właściciela); po 8 h pasek pyta „Nadal udostępniać?”. Wyłączenie i wylogowanie usuwają dokument z pozycją.
- **Tło:** strona (PWA) nie ma GPS przy zablokowanym ekranie ani w tle. Aplikacja trzyma ekran włączony, gdy jest otwarta; po zamknięciu znajomi widzą ostatnią pozycję z wiekiem (kółko ciemnieje do 30 min). Praca w tle wymagałaby aplikacji ze sklepu (`POMYSLY.md`, punkt 9).
- **Plemiona:** `tribes/{id}` (nazwa, znak 160 px z kadru, administratorzy, członkowie do 50, nazwy, widoczność na liście, ostatnia wiadomość), prośby `tribes/{id}/req/{uid}`, zaproszenia `invites/t_{plemię}_{e-mail albo uid}`. Jedna osoba = jedno plemię. Administrator plemienia: nazwa i znak, przyjmowanie próśb, zaproszenia, role, usuwanie członków; ostatni członek usuwa plemię.
- **Czat:** `fchats/{uidA_uidB}/msgs` i `tchats/{plemię}/msgs` (tekst do 500 znaków, zdjęcie do ok. 120 KB, `exp` = +30 dni). Na żywo 50 ostatnich; licznik nowych na panelu z pola `last` znajomości albo plemienia (bez czytania wiadomości). Usuwa autor, w czacie plemienia administrator plemienia, zawsze administrator aplikacji. „Zgłoś” zapisuje kopię w `abuse` dla administratora. Wiadomości po 30 dniach usuwa przycisk „Usuń wygasłe wpisy” (plan Spark nie ma automatów po stronie serwera).
- **Koszt w bazie (szacunek):** wiadomość = 2 zapisy (wiadomość i znacznik) + 1 odczyt u każdego, kto ma czat otwarty; zasady sprawdzają uprawnienia dodatkowymi odczytami (`get`) przy wiadomościach, zaproszeniach i plemieniu, ale nie przy wysyłce lokalizacji. Administrator widzi sumę dzisiejszych odczytów i zapisów z liczników urządzeń (ostrzeżenie od 80%); dokładne liczby: konsola Firebase → Usage.

### Orbita, trasy na mapie i tory (od 1.12.0)

- **Orbita:** kółka na obrzeżu siatki w kierunku (azymucie) od miejsca pomiaru; bliższe niż 32 px są rozsuwane o 7°. Kafelki od 9: liczba minut w kolorze kafelka; Moje miejsca: ikona i minuty.
- **Trasy na mapie:** warstwa „Trasy na mapie” i oko na kafelku (`lyrRoutes`, `routesOff`). Mapa rysuje tylko najnowszy wynik (licznik `drawGen`).
- **Tory:** `tory-pociagi.json` = 25 linii (ok. 145 km) z przebiegów pociągów osobowych Transitous z 18 godzin (01.12.2026), uproszczenie 4 m, rysowane jako wyraźny tor z podkładami; tory z OpenStreetMap (`przejazdy.json`) zostają cienkim tłem (także linie towarowe). Odświeżenie pliku: Claude wylicza go ponownie z Transitous (np. po zmianie rozkładu).

### Zamknięte rogatki (od 1.6.0 pilotaż na ul. Ibn Siny Awicenny, od 1.9.0 cały Wrocław)

1. **Włączanie:** dwie warstwy na tych samych danych: „Pociągi na żywo” (same pociągi na mapie) i „Zamknięte rogatki” (prognoza zamknięć, panel, plakietki; do 1.8.0 „Pociągi i rogatki Awicenny”, wtedy razem z pociągami). Obie domyślnie wyłączone, wybór jest zapamiętany (decyzja D16). Przy samych rogatkach na mapie widać tylko pociągi zbliżające się do przejazdów. W nocy (zwykle ok. 1:00–4:30) Transitous nie ma pociągów pasażerskich: panel pokazuje wtedy komunikat, a pociągi i zamknięcia pojawiają się same, gdy ruszą (sprawdzone 01.12.2026 o 1:27: 0 pociągów). Każde włączenie od razu pobiera pociągi; potem co 2 min (stała `TRAIN_REFRESH`), tylko gdy aplikacja jest na ekranie. Po wyłączeniu nic nie jest pobierane.
2. **Źródło:** Transitous (`api.transitous.org/api/v1/map/trips`), otwarte API bez klucza, które łączy rozkłady pociągów z opóźnieniami (dane PKP Polskie Linie Kolejowe S.A. ze zbioru Polish Trains, CC BY 4.0). Zapytanie obejmuje Wrocław i okolice (`TRAIN_BBOX`), od 2 min wstecz do 30 min naprzód (`TRAIN_AHEAD_MIN`), poziom szczegółów 8 (`TRAIN_ZOOM`): Transitous zwraca wtedy tylko pociągi i autokary, a aplikacja odrzuca autokary. Ok. 0,5 MB na pobranie (bez kompresji).
3. **Pozycje pociągów:** Transitous podaje odcinki kursów (geometria, odjazd i przyjazd z opóźnieniem). Telefon co 5 s wylicza pozycję proporcjonalnie do czasu. To nie GPS: pociąg na mapie może się różnić od rzeczywistego o kilkaset metrów. Etykieta: skrót przewoźnika (od 1.9.0: KD = Koleje Dolnośląskie, IC = PKP Intercity, PR = POLREGIO; z danych Transitous albo z numeru linii, bez logo firm), numer linii (np. D6) i strzałka ▲ obrócona w kierunku jazdy; ramka przerywana = kurs bez danych na żywo (sam rozkład).
4. **Przejazdy:** od 1.9.0 stałe miejsca przejazdów są w pliku aplikacji `przejazdy.json`: 63 przejazdy kolejowe na **drogach dla aut** (bez dróg polnych, ścieżek, dróg prywatnych i wojskowych) leżące na **głównych torach** (bez bocznic i przejazdów tramwajowych), z nazwami ulic (55 z 63), oraz uproszczone tory. Plik powstał z OpenStreetMap (stan danych z 01.06.2026); odświeża go skrypt `przejazdy2json.py` na komputerze administratora raz na kilka miesięcy (Overpass API od 2026 r. odrzuca zapytania z przeglądarek, błąd 406). Przejazd na ul. Ibn Siny Awicenny (51,090774 N, 16,950911 E, przy stacji Wrocław Zachodni) jest opisany ręcznie z odcinkiem ulicy (`CROSSINGS_MANUAL`) i ma pierwszeństwo. Zamknięcia liczą się **na żywo** z pociągów Transitous. Dane: © autorzy OpenStreetMap, ODbL.
5. **Kiedy pociąg jest na przejeździe:** przy Awicenny aplikacja sprawdza, czy tor kursu przecina odcinek ulicy; przy przejazdach z OpenStreetMap, czy tor kursu przechodzi bliżej niż 40 m od punktu przejazdu (`XING_TRACK_NEAR`; na prawdziwym rozkładzie 01.12.2026, 7:00–8:00, tory pociągów mijały punkty przejazdów o 0–6 m, pociągi przejeżdżały przez 59 z 78 badanych przejazdów). Chwila przejazdu jest liczona proporcjonalnie do czasu odcinka. Pociągi z Mokronosu stają na stacji przed Awicenny, więc liczy się dopiero ich odjazd w stronę Grabiszyna.
6. **Okno zamknięcia (szacunek):** od 2,5 min przed przejazdem pociągu (przepisy: rogatki zamyka się 2 min przed pociągiem, +30 s zapasu; `XING_LEAD`) do 1 min po (`XING_TRAIL`). Okna bliższe niż 2 min łączymy w jedno (`XING_MERGE`), bo dróżnik nie podniesie rogatek między pociągami.
7. **Stany:** „prawdopodobnie zamknięty”, „możliwe zamknięcie” (do 5 min) i „brak pociągów pasażerskich w prognozie”. Na mapie i w panelu aplikacja nie pisze „otwarty”, bo pociągów towarowych nie ma w danych; w katalogu utrudnień (od 1.11.0) „otwarty” zawsze idzie z dopiskiem „brak pociągów osobowych w prognozie”.
8. **Kolory znaków przejazdów** (od 1.10.0, decyzja E2): zielony = w ciągu 30 min brak pociągów pasażerskich, żółty = pociąg w ciągu 30 min, czerwony = zamknięcie trwa albo zacznie się w ciągu 5 min, szary = brak danych o pociągach. Dlatego warstwa „Tory i przejazdy” sama pobiera pociągi z Transitous co 2 min (jak rogatki). Zielony **nie gwarantuje** otwartych rogatek: pociągów towarowych nie ma w danych (dopisek w legendzie).
8c. **Sekcja „Przejazdy” pod mapą (od 1.11.0, zastępuje wcześniejszy panel):** rozwijana (domyślnie zwinięta, stan zostaje przy odświeżaniu co 5 s), widoczna, gdy pobierane są pociągi (warstwa „Tory i przejazdy”, „Pociągi na żywo” albo „Zamknięte rogatki”). Nagłówek: „teraz zamknięty Awicenny (+1 w 30 min)”, „16:44 zamknięcie Awicenny (+2 w 30 min)” albo „bez zamknięć w ciągu 30 min”. Po rozwinięciu wiersze w kolejności godzin (do 10): **godziny rogatek** (czerwone = teraz zamknięty, żółte = za ≤5 min), nazwa przejazdu, plakietka „trasa 1, 3” dla tras kafelków przez przejazd, „teraz zamknięty, do ok. …” albo „za X min” i pociąg (przewoźnik, linia, opóźnienie). Pod spodem jedno zdanie wyjaśnienia (godziny = szacowane zamknięcie od ok. 2,5 min przed pociągiem do 1 min po; tylko zarejestrowane pociągi osobowe), czas danych i źródła.
8d. **Przejazdy na trasach (od 1.11.0):** na każdym przejeździe leżącym na narysowanej trasie kafelka (do 30 m) jest znak w kolorze stanu przy dojeździe tą trasą: czerwony = zamknięty, żółty = może być zamknięty, zielony = otwarty (brak pociągów osobowych), szary = brak prognozy; przy czerwonym i żółtym godziny rogatek. Przy kilku trasach przez ten sam przejazd liczy się najgorszy stan. Stuknięcie otwiera dymek (niżej). Działa niezależnie od warstwy „Zamknięte rogatki”, bez kosztów.
8b. **Dymek przejazdu (od 1.11.0):** stuknięcie znaku przejazdu na mapie otwiera dymek: nazwa, stan teraz („Teraz prawdopodobnie zamknięty, do ok. 16:48 (KD D6)”) i szacowane zamknięcia w najbliższych 30 min z godzinami, za ile minut i pociągami (do 4), czas danych i dopisek, że to szacunek tylko dla zarejestrowanych pociągów osobowych; bez pociągów: „zamknięcia nie przewiduję”. ✕ albo stuknięcie mapy zamyka dymek. Bez zapytań i bez kosztów.
8a. **Na mapie:** warstwa **„Tory i rogatki”** (od 1.13.1 jeden przełącznik razem z zamkniętymi rogatkami; wcześniej „Tory i przejazdy”, osobny przełącznik, domyślnie włączona, bez internetu poza samym plikiem): tory kolejowe (cienkie szaroniebieskie linie z poprzecznymi kreskami) i znaki przejazdów (mały biały znak z czerwonym ✕, od przybliżenia 12; nazwa ulicy od przybliżenia 15). Warstwa „Zamknięte rogatki” dodaje przejazdy prawdopodobnie zamknięte (czerwony ✕) albo możliwie zamknięte (żółty ✕) z godzinami, i pociągi w ruchu. Pod mapą panel: tylko przejazdy, przez które w ciągu 30 min przejedzie pociąg (najbliższe 6), zbliżające się pociągi, liczba przejazdów, czas danych, transfer, źródła i zastrzeżenie.
9a. **Czekanie doliczane do czasu trasy (od 1.13.5, decyzja właściciela 01.12.2026 19:46):** czas na kafelku i w karcie trasy = czas Google z korkami + suma czekania na rogatkach. Przejazdy liczone po kolei (czekanie przesuwa dojazd do następnych). Zamknięty przy dojeździe: do końca okna. Może być zamknięty: doliczony, gdy zamknięcie zaczyna się najpóźniej 2 min po dojeździe (`XING_MAYBE_MS`). Zgłoszenie kierowcy „Rogatki zamknięte” (15 min): co najmniej 3 min. Kolory, prędkość, ★ i ramki liczą się z czasu z rogatkami. Zgłoszenia „wypadek/korek” i „blokada” na trasie: plakietka „⚠ zgłoszenie”, bez minut. 0 zł.
9. **Kafelki:** jeśli trasa kafelka przechodzi w odległości do 30 m od przejazdu (`XING_ROUTE_NEAR`), aplikacja liczy czas dojazdu do przejazdu przy wyjeździe teraz (część trasy × czas trasy) i sprawdza, czy przejazd będzie wtedy zamknięty. Plakietka u góry kafelka pokazuje wynik i możliwe czekanie; przy kilku przejazdach na trasie najważniejszy (zamknięty przed możliwym, potem najbliższy). Kafelki bez przejazdu na trasie nie mają plakietki. Czas trasy i kolejność kafelków się nie zmieniają (zasada bez mnożników).
10. **Pociąg zbliżający się do przejazdu:** gdy pociąg jedzie już odcinkiem prowadzącym przez przejazd (jest na mapie przed przejazdem), aplikacja liczy z jego pozycji na mapie odległość po torze do przejazdu i szacowaną godzinę przejazdu. Do 1.10.0 panel pokazywał np. „Zbliża się: KD D6 → Jelenia Góra: 1,8 km do przejazdu Awicenny, przejazd ok. 16:47 (za 2 min), rogatki ok. 16:44–16:48” (do 4 pociągów). Ten pociąg jest na mapie wyróżniony na żółto, a przy znaku przejazdu widać godziny zamknięcia. Ręcznych pomiarów nie robimy (usunięte 30.11.2026).
11. **Koszt:** 0 zł. Transitous jest bezpłatny do użytku niekomercyjnego i „lekkiego”, wymaga widocznego linku do źródeł (jest w panelu). Plik przejazdów jest częścią aplikacji (OpenStreetMap wymaga podania źródła: jest w panelu). Kosztem jest transfer danych komórkowych: do ok. 15 MB na godzinę przy włączonych „Zamkniętych rogatkach”. Zestawienie kosztów liczy pobrania i megabajty.
12. **Później:** oficjalne API PKP PLK (klucz na wniosek, bezpłatne) może zastąpić Transitous jako pewniejsze źródło (`POMYSLY.md`, punkt 10).

### Prognoza popytu (pasek na kafelku i strefy na mapie, od 1.5.0, skala 1–4 od 1.6.0)

1. **Strefy:** plik `strefy.geojson` w folderze `strona`: 4 wielokąty z nazwami Wrocław Centrum, Przedmieścia Zachodnie, Przedmieścia Wschodnie, Przedmieścia Południowe. Przerysowane ze zrzutu mapy stref (30.11.2026) skryptem `popyt2json.py`: piksele obrazu przeliczone na współrzędne GPS według punktów kontrolnych. **Dokładność granic: ok. 1 km**; punkty blisko granicy mogą trafić do sąsiedniej strefy. Kontrola: Rynek, pl. Grunwaldzki, Nadodrze → Centrum; Psie Pole, Sołtysowice, Swojczyce → Wschodnie; Kozanów, Leśnica → Zachodnie; Krzyki, Fabryczna, Biskupin, Jagodno, Brochów → Południowe.
2. **Harmonogram:** plik `popyt.json` z polami `updated_at` (data aktualizacji), `zrodlo`, `skala` (4) i `strefy` (dla każdej strefy 7 dni × 24 godziny, wartości 1–4). Powstaje skryptem `popyt2json.py` z pliku CSV w układzie `Strefa;Godzina;Pon;Wt;Śr;Czw;Pt;Sob;Nd`. Aktualny: `harmonogram_popytu_gotowy.csv`, dane z 30.11.2026, 14:52.
3. **Inne źródło (opcjonalnie):** w panelu „Dane popytu” można wgrać plik z tabelą (sekcja 3, punkt 7; plik wgrany na telefonie wygrywa, gdy jest nowszy niż dane aplikacji) albo podać inny adres harmonogramu: plik JSON jak `popyt.json` albo CSV (np. z Arkusza Google opublikowanego jako CSV) w układzie powyżej lub `strefa,dzien,h0…h23`.
4. **Kto przypisuje strefę:** sam telefon, czyli kod aplikacji w przeglądarce. Nie Google i nie Claude. Algorytm „rzutu promienia”: z punktu docelowego kafelka prowadzi się w myślach linię w prawo i liczy, ile razy przecina granicę strefy. Nieparzysta liczba przecięć oznacza, że punkt leży w strefie. 0 zapytań, 0 zł.
5. **Godzina:** dzień tygodnia i godzina zawsze w czasie polskim (`Europe/Warsaw`). Co minutę aplikacja sprawdza, czy zmieniła się godzina, i wtedy odświeża paski, kolory stref i opis pod warstwami, bez zapytań. Harmonogram pobiera się ponownie najwyżej raz na godzinę (przycisk „Odśwież popyt” z 1.8.0 usunięto w 1.9.0).
6. **Pasek na kafelku:** 4 segmenty od dołu; liczba wypełnionych = poziom popytu, kolor: 1 czerwony, 2 pomarańczowy, 3 żółty, 4 zielony. Puste obrysy = punkt poza strefami albo brak danych. Pełna nazwa „Prognozowany popyt” i skala są w legendzie pod kafelkami, data danych pod warstwami mapy.
7. **Strefy na mapie:** warstwa „Strefy popytu” (domyślnie włączona). Kolor do wyboru w Ustawieniach (od 1.9.0, `ZONE_COLORS`): fiolet `#8E7CFF` (domyślny), turkus `#2EC4B6`, błękit `#5B8DEF`, bursztyn `#FFB020`; żaden nie myli się z kolorami korków. Wypełnienie według popytu w bieżącej godzinie: 1 → 6%, 2 → 15%, 3 → 26%, 4 → 40% (stała `DEMAND_ZONE_OPACITY`), obrys tym wyraźniejszy, im wyższy popyt (`DEMAND_ZONE_STROKE`). W każdej strefie plakietka z krótką nazwą (Centrum, Zachód, Wschód, Południe) i 4 kreskami popytu, widoczna przy powiększeniu 10–14. Przy przełączniku miniaturowa skala 4 odcieni. Strefy leżą pod trasami i nie reagują na dotyk. Mapa właściciela z 30.11.2026 była prototypem kształtów, kolory są projektem aplikacji.
8. **Data danych:** „dane popytu z: 30.11.2026, 14:52” pod warstwami mapy, razem z bieżącym przedziałem godzin („popyt: wtorek, 17:00–18:00 (czas polski)”; od 1.9.0 tu, a nie w legendzie i nie przy przycisku „Odśwież popyt”, który usunięto); przy danych starszych niż 8 dni (stała `DEMAND_STALE_DAYS`) dopisek „starsze niż 8 dni”. Data pochodzi z pola `updated_at`, czyli z chwili przygotowania harmonogramu, a nie z chwili pobrania.
9. **Pobieranie:** najwyżej raz na godzinę (stała `DEMAND_TTL`), kopia w pamięci telefonu na wypadek braku internetu. Błędny plik jest odrzucany, a aplikacja zostaje przy poprzedniej wersji.
10. **Bez mnożników:** popyt tylko informuje. Nie zmienia kolorów kafelków ani wyboru najlepszych kierunków.
11. **Aktualizacja harmonogramu:** obecnie przez Claude przy rozwoju (zdjęcia albo CSV → `popyt2json.py` → nowe `popyt.json`, wgranie na Netlify). Automatyczna aktualizacja ze zdjęć: `POMYSLY.md`, punkt 7.

### Mapa

- Mapa jest tworzona **raz** po otwarciu aplikacji (jedno płatne wczytanie; od 1.9.0 także przy przywróceniu ostatniego wyniku). Warstwy (korki, rowery, strefy popytu, nazwy osiedli, tory) są włączane i wyłączane na tej samej mapie (`setMap`), a widok satelitarny to zmiana typu tej samej mapy (`setMapTypeId('hybrid')`), więc nic nie tworzy nowych wczytań. Warstwę komunikacji miejskiej usunięto w 1.9.0: ciemny styl mapy ukrywał jej linie.
- Widok satelitarny nie ma ciemnego stylu; po jego wyłączeniu ciemny styl wraca.
- Błąd dodatkowej warstwy nigdy nie blokuje rysowania mapy i tras.
- Ciemny, uproszczony styl: bez nazw ulic, numerów dróg, punktów usług i komunikacji. Zostają nazwy miejscowości i osiedli z map Google (osiedla w kolorze `#cdb88e`).
- **Nazwy osiedli na mapie:** subtelne napisy w miejscach, których dotyczą: krój Oswald, wielkie litery, rozstrzelone, kolor szampański `#f3d9a4`, przezroczystość 50%. Leżą w najniższej warstwie mapy (`mapPane`), więc nigdy nie zasłaniają tras ani znaczników. Widoczne od przybliżenia 11, z rozmiarem rosnącym przy przybliżaniu (9–15 px). Długie nazwy są łamane w miejscu łącznika.
- **Źródło nazw osiedli:** plik `osiedla.json` obok `index.html` (folder `strona`), z nazwą i punktem podpisu każdego z 48 osiedli Wrocławia. Plik powstaje jednorazowo z oficjalnych granic osiedli z Geoportalu Wrocławia (uchwała XX/419/16, warunki: bez ograniczeń): https://geoportal.wroclaw.pl/www/pliki/osiedla/granice-osiedli.zip . Punkt podpisu to „biegun niedostępności” wielokąta osiedla (punkt najdalej od granic), więc napis leży w środku terenu osiedla. Gdy pliku brak, mapa pokazuje nazwy osiedli z Google w przygaszonym kolorze `#a8987a`. Gdy plik jest, nazwy osiedli Google są ukryte, a poza Wrocławiem widać tylko nazwy miejscowości.
- **Odtworzenie lub rozszerzenie pliku:** w folderze `dokumentacja` jest skrypt `osiedla2json.py`. Zamienia archiwum z granicami (Shapefile w ZIP) na `osiedla.json`, czyli przelicza układ współrzędnych na GPS i wyznacza punkt podpisu każdego osiedla. Nazwy kolejnych miast można dodać tym samym sposobem.
- Każda trasa ma swój kolor i numer na końcu (znacznik HTML z numerem); trasy najlepszych kierunków są grubsze.
- **Wiązka tras:** na wspólnych odcinkach trasy biegną obok siebie jako cienkie, równoległe linie, w kolejności numerów. Od 1.9.0 wiązka ma stałą szerokość ok. 14 px (`ROUTE_MAXW`, mniej więcej szerokość ulicy): odstęp to najwyżej 5,5 px, a przy wielu trasach 14 px ÷ liczba tras; grubość linii maleje tak samo (1,2–3 px), odcinek po odcinku. Zagęszczenie trasy co 15 m, siatka wykrywania wspólnych odcinków 22 m, wygładzanie przejść ±4 punkty. Wiązka przerysowuje się przy zmianie przybliżenia.
- **Korki pod trasami:** przy włączonej warstwie „Korki na ulicach” trasy są cienkie (do 2 px), półprzezroczyste i bez ciemnego obrysu, żeby było widać kolory ruchu (decyzja D7).
- **Nazwy osiedli** można wyłączyć warstwą „Nazwy osiedli”; wtedy znikają też nazwy osiedli z Google. Od 1.10.0 (decyzja E3) napisy idą w kolejności powierzchni osiedla: przy przybliżeniu 11 najwyżej 8, przy 12 najwyżej 16, przy 13 najwyżej 30, dalej wszystkie; napis nachodzący na już pokazany jest pomijany.
- Widok dopasowuje się automatycznie do wszystkich tras albo, przy szczegółach, do wybranego kierunku.

## 7. Ustawienia aplikacji

Wszystkie ustawienia zapisują się w przeglądarce danego urządzenia (localStorage); po zalogowaniu (od 1.11.0) także w koncie Firebase. Nic nie trafia na Netlify.

Zmiany zapisuje przycisk **Zapisz**, a pod nim pojawia się komunikat „Zapisano. Kolor kafelków, czcionka i kolor stref zmieniają się od razu, odległość działa przy najbliższym „Sprawdź najszybszą trasę””. Wybór czcionki i koloru stref z listy od razu pokazuje podgląd. Numer wersji jest od 1.9.0 na samym dole strony. Zapis **nie** pobiera danych i nie zużywa zapytań: nowa odległość działa przy najbliższym „Sprawdź najszybszą trasę”, a nowy kolor kafelków od razu przemalowuje ostatni wynik. Jedyne automatyczne zapytania wykonuje odświeżanie automatyczne, jeśli je włączysz.

**Odświeżanie automatyczne:** do wyboru co 30 minut, co godzinę, co 3, 6, 12 albo 24 godziny. Aplikacja co minutę sprawdza, czy od ostatniego pomiaru minął wybrany czas, i wtedy pobiera dane. Działa tylko przy otwartej aplikacji: przy zablokowanym ekranie albo zamkniętej aplikacji nic się nie pobiera, a po powrocie zaległe odświeżenie wykonuje się od razu. Każde odświeżenie zużywa 8 zapytań, tak jak „Sprawdź najszybszą trasę”.

| Klucz w pamięci | Znaczenie | Domyślnie |
| --- | --- | --- |
| `key` | klucz API Google Maps | brak |
| `radius` | odległość punktu docelowego w km, suwak 1–100; zapisywana przyciskiem „Zapisz” | 5 |
| `trafficLayer` | warstwa korków Google na mapie: `1` włączona, `0` wyłączona (od 1.4.0) | `0` |
| `colormode` | kolor kafelków: `traffic` (wg korków) albo `speed` (wg prędkości); po „Zapisz” przemalowuje ostatni wynik bez nowego sprawdzenia | `traffic` |
| `auto` | odświeżanie automatyczne w minutach: 0 = wyłączone (tylko przycisk), 30, 60, 180, 360, 720, 1440 (co 30 min, 1 h, 3 h, 6 h, 12 h, 24 h) | 0 |
| `lastCheck` | czas ostatniego pomiaru, potrzebny do odświeżania automatycznego | — |
| `streets` | pokazywanie ulic, osiedli i adresu pomiaru (1/0) | 1 |
| `font` | czcionka aplikacji: `system` (systemowa, bez łączenia z Google), `atkinson` (Atkinson Hyperlegible, bardzo czytelna), `inter`, `roboto`; czcionki Google są wczytywane tylko po wybraniu, bez opłat | `system` |
| `demandUrl` | inny adres harmonogramu popytu (JSON albo CSV); puste = plik `popyt.json` aplikacji | brak |
| `lyrDemand`, `lyrOs`, `lyrStreets`, `lyrBike`, `lyrSat`, `lyrTrain`, `lyrRoutes`, `lyrReports`, `lyrLive`, `lyrPlaces` | warstwy mapy (1/0): strefy popytu, nazwy osiedli, nazwy ulic, trasy rowerowe, satelita, zamknięte rogatki (domyślnie 1 od 1.12.0), trasy na mapie, zgłoszenia, popyt od kierowców, Moje miejsca | `1`, `1`, `0`, `0`, `0` |
| `zoneColor` | kolor stref popytu: `violet`, `teal`, `blue`, `amber` (od 1.9.0) | `violet` |
| `customDest` | własne adresy docelowe (do 15): nazwa i punkt | brak |
| `lastResult` | ostatni pomiar z trasami i szczegółami, przywracany po otwarciu (do 12 h; od 1.9.0) | — |
| `lyrRail` | warstwa „Tory i rogatki” (1/0, od 1.9.0; od 1.13.1 steruje też `lyrTrain`) | `1` |
| `keyFrom` | skąd jest klucz: `acct` (z konta), `own` (wpisany ręcznie) (od 1.11.0) | — |
| `settingsAt` | czas ostatniej zmiany ustawień (do porównania z kontem, od 1.11.0) | — |
| `devId` | losowy identyfikator tego urządzenia w koncie (od 1.11.0) | — |
| `fbConfig` | konfiguracja Firebase wklejona w panelu Konto (tylko ten telefon, do testu, od 1.11.0) | brak |
| `lyrTrains` | warstwa „Pociągi na żywo” (1/0, od 1.9.0) | `0` |
| `demandLocal` | harmonogram wgrany w panelu „Dane popytu” (tylko ten telefon), z datą zmiany pliku | — |
| `demandCache` | ostatni poprawnie pobrany harmonogram, jego data aktualizacji i czas pobrania | — |
| `usage` | zużycie z bieżącej doby Google: trasy `r`, adresy `g`, wczytania mapy `map`, otwarcia aplikacji `open` | — |
| `usageMonth` | zużycie w bieżącym miesiącu (`mo`), data początku liczenia (`since`) i przyczyny zużycia (`by`, od 1.5.0) | od pierwszego uruchomienia 1.2.0 |
| `usageHist` | poprzednie miesiące z szacowanym kosztem w USD (do 12) | — |
| `searchMode`, `plKw`, `plRating`, `plRadius`, `plOpen` | tryb „Co sprawdzać” i filtry wyszukiwania miejsc (od 1.12.0) | `dirs` |
| `routesOff` | trasy ukryte okiem na kafelku (od 1.12.0) | brak |
| `placesOrbit` | Moje miejsca na orbicie (1/0, od 1.12.0) | `1` |
| `lyrMe`, `lyrFriends` | warstwy „Moja lokalizacja” i „Znajomi” (1/0, od 1.13.0) | `1` |
| `shareOn`, `shareStart`, `shareAsked`, `shareDay` | udostępnianie lokalizacji: włączone, od kiedy (pytanie po 8 h), liczba wysyłek w dobie Google (od 1.13.0) | `0` |
| `friendRecv`, `chatSeen`, `myCode` | znajomi ukryci na mapie, ostatnie odczytanie czatów, mój kod znajomego (od 1.13.0) | — |
| `routeHist`, `myPlaces` | kopie Ostatnich tras i Moich miejsc z konta (od 1.12.0) | — |
| `repAt`, `annSeen` | czas ostatniego zgłoszenia (odstęp 1 min) i ostatniego otwarcia ogłoszeń (od 1.12.0) | — |

Wybrane ręcznie miejsce pomiaru **nie** jest zapisywane jako ustawienie: po zamknięciu aplikacji kolejne „Sprawdź najszybszą trasę” liczy z GPS (przywrócony ostatni wynik pokazuje jednak, skąd był pomiar). To celowe, żeby kierowca nie liczył tras z nieaktualnego miejsca.

Wyczyszczenie danych przeglądarki usuwa ustawienia. Wtedy trzeba ponownie wkleić klucz.

## 8. Koszty i limity

| Usługa | Zużycie | Darmowa pula miesięcznie | Cena ponad pulę |
| --- | --- | --- | --- |
| Routes API, z korkami (taryfa Pro) | 8 na pomiar (+1 na każdy własny adres, +1 na każde zaznaczone Moje miejsce), w trybie miejsc do 8; +2 na „Szczegółowe trasy”, +1 przy dodaniu adresu, 1 na kafelek przy „Odtwórz i porównaj” | 5000 | 10 USD za 1000 |
| Geocoding API | do 9 zapytań na sprawdzenie, do 2 na szczegóły, 1 na wyszukanie adresu (mniej dzięki pamięci) | 10 000 | 5 USD za 1000 |
| Maps JavaScript API (mapa) | 1 wczytanie przy otwarciu aplikacji (przy pierwszym pomiarze albo przy przywróceniu ostatniego wyniku) | 10 000 | 7 USD za 1000 |
| Routes API, ruch na odcinkach (taryfa Enterprise, od 1.11.0) | 1 zapytanie na naciśnięcie przycisku w szczegółach kafelka (zapamiętane do następnego pomiaru) | 1000 | 15 USD za 1000 |
| Places API (New), Text Search Pro (od 1.12.0) | 1 na wyszukanie w trybie „Miejsca z Google Maps” | 5000 | 32 USD za 1000 |
| Google Fonts | krój do nazw osiedli | bez limitu | 0 |

### Granica darmowej puli (zapamiętaj)

Darmowa pula Google jest **miesięczna**: liczy się od 1. do ostatniego dnia miesiąca kalendarzowego i sumuje użycie wszystkich projektów na tym samym koncie rozliczeniowym. Płatność zaczyna się od **5001. trasy w danym miesiącu**, a nie po przekroczeniu jakiegoś dnia. Limit dzienny w Google Cloud to tylko hamulec, który sami ustawiamy.

| Usługa | Darmowo w miesiącu | W sprawdzeniach | **Granica darmowa na dzień** (pula ÷ 31) | Limit ustawiony teraz |
| --- | --- | --- | --- | --- |
| Routes API (trasy) | 5000 tras | ok. 625 sprawdzeń (po 8 tras) | **160 tras = 20 sprawdzeń** | 400 tras = 50 sprawdzeń |
| Geocoding API (adresy) | 10 000 adresów | ok. 1100 sprawdzeń (po maks. 9) | **320 adresów** | 500 |
| Maps JavaScript API (mapa) | 10 000 wczytań | — | 320 otwarć aplikacji | brak limitu dziennego |

**160 to liczba graniczna.** Przy dziennym limicie 160 tras nawet w 31-dniowym miesiącu nie da się przekroczyć 5000 tras, więc koszt wynosi zawsze 0 zł. Tak było ustawione do 2026-11-28. Limit podniesiono do 400 na potrzeby pracy (20 sprawdzeń dziennie bywało za mało). Od tej pory 0 zł nie jest gwarantowane, a pilnowanie kosztów zależy od miesięcznej sumy tras.

Kiedy zaczyna się płacenie przy obecnym limicie:

- Średnio do **160 tras (20 sprawdzeń) dziennie** w miesiącu = 0 zł.
- Przy pełnym wykorzystaniu 400 tras dziennie darmowa pula kończy się po ok. **12,5 dnia** (5000 ÷ 400), np. ok. 13. dnia miesiąca.
- Każde sprawdzenie ponad pulę kosztuje ok. 0,08 USD za trasy (ok. 30 groszy) plus ewentualne adresy ponad ich pulę. Najpierw pokrywa to saldo 120 zł z przedpłaty, potem karta.
- Przykłady: 30 sprawdzeń dziennie przez 22 dni = 5280 tras, czyli ok. 2,80 USD ponad pulę; maksimum przy 400 trasach przez 31 dni = 12 400 tras, czyli ok. 74 USD.
- Alert budżetu (10 zł) wyśle mail przy pierwszych kosztach.
- Panel **Koszty i zużycie** pokazuje sumę miesięczną i szacowany koszt (opis niżej). Liczy tylko to urządzenie, więc pełną sumę sprawdzisz w Google Cloud (Interfejsy API i usługi → Routes API → Wskaźniki, a koszty w Płatnościach).
- Aby wrócić do pewnych 0 zł, ustaw w Google Cloud limit tras **160** i adresów **320**.

Każde „Szczegółowe trasy” zużywa 2 trasy (5 szczegółów = 10 tras, czyli o ok. 1 sprawdzenie mniej). Odległość z suwaka nie zmienia liczby zapytań ani ceny. Kwota ponad pulę za jedno sprawdzenie jest podana wyżej (ok. 0,08 USD za trasy); gdyby skończyła się też pula adresów, doszłoby do ok. 0,045 USD.

Ceny i darmowe pule według cennika Google Maps Platform (https://developers.google.com/maps/billing-and-pricing/pricing), sprawdzone 2026-11-30. Mogą się zmienić.

### Zestawienie kosztów w aplikacji (panel „Koszty i zużycie”)

**Kto to liczy:** sama aplikacja na telefonie, zwykłym rachunkiem: liczba zapytań × cena z cennika. Bez żadnego API i bez modelu AI, więc liczenie nic nie kosztuje. Okresy jak w Google: **doba i miesiąc w czasie pacyficznym** (doba zaczyna się ok. 9:00 czasu polskiego, miesiąc 1. dnia ok. 9:00).

Co pokazuje panel (od 1.5.0):

1. **Nagłówek:** miesiąc, od kiedy liczy to urządzenie, końcówka używanego klucza (np. „klucz …abcd”), dopisek „szacunek”.
2. **Google Maps Platform (płaci administrator):** pozycje 1–5: trasy z korkami, adresy, wczytania mapy, korki na odcinkach (Compute Routes Enterprise), wyszukiwanie miejsc (Places Text Search Pro, od 1.12.0). Przy każdej: usługa i taryfa, zużycie, darmowa pula, procent puli z paskiem (zielony; pomarańczowy od 80%; czerwony ponad pulę), ilość płatna × cena, koszt pozycji oraz **„Na co”**: przyczyny zużycia, np. „Sprawdź teraz 120 · odświeżanie automatyczne 40 · szczegółowe trasy 10”.
3. **Konta, zapis danych, automaty i hosting (bez opłat w darmowych limitach):** pozycje 5–16 z limitami do pilnowania:
    - 5. Konta: logowanie (Firebase Authentication, projekt `roza-konta`, plan Spark 0 USD): do 50 000 aktywnych użytkowników miesięcznie, e-maile z linkami w cenie, SMS niewłączone; licznik logowań tego urządzenia; administrator widzi link do listy użytkowników w konsoli,
    - 5b. Konta: zapis danych (Firestore, Warszawa, plan Spark): dziennie 50 000 odczytów, 20 000 zapisów, 20 000 usunięć, 1 GiB miejsca, 10 GiB transferu miesięcznie; liczniki tego urządzenia dziś (wobec dziennych limitów projektu) i w miesiącu; administrator widzi link do zużycia projektu w konsoli,
    - 5a. Dziennik zużycia kluczy (Apps Script + Arkusz Google, zaplanowany),
    - 6. Licznik Google (Cloud Monitoring, zaplanowany),
    - 7. Hosting aplikacji (Netlify): zużycia nie da się zmierzyć w aplikacji, więc pozycja opisuje limity i pokazuje szacunek dla tego urządzenia (otwarcia aplikacji × ok. 60 KB),
    - 8. Prognoza popytu i strefy na mapie (od 1.6.0): 0 zł; pliki `popyt.json` i `strefy.geojson` (ok. 4,5 KB) pobierane z Netlify najwyżej raz na godzinę, wliczone w hosting; strefę i kolory liczy telefon, strefy nie zwiększają liczby wczytań mapy,
    - 9. Pociągi na żywo i zamknięte rogatki (Transitous, od 1.6.0): 0 zł, bez klucza; licznik pobrań i megabajtów danych komórkowych na tym urządzeniu,
    - 10. Osiedla na kafelkach, kompas, orbita, porównania i skala popytu (liczy telefon): plik `osiedla-granice.json` i czujniki telefonu, 0 zł,
    - 11. Tory i przejazdy (OpenStreetMap, od 1.9.0): plik aplikacji `przejazdy.json`, 0 zł, bez zapytań z telefonu,
    - 12. Nawigacja z kafelka i do własnego adresu (od 1.6.0): zwykłe linki do Google Maps i Waze, 0 zł, bez zapytań z klucza aplikacji,
    - 13. Czcionki (Google Fonts, wybrana czcionka),
    - 14. Liczenie zużycia i kosztów (w aplikacji).
4. **Chmurka „Co to za koszt?”** przy każdej pozycji: rozwijany, drobny opis, kto dostarcza usługę, za co się płaci, ile jest gratis i ile kosztuje ponad pulę. Zbudowana na zwykłym elemencie rozwijanym (`details`), więc działa dotykiem na telefonie i z czytnikiem ekranu.
5. **Razem w tym miesiącu** w USD i w przybliżeniu w złotych, **prognoza** na koniec miesiąca (zużycie ÷ dni liczenia × dni do końca), zużycie z bieżącej doby z granicą darmową 160 tras, historia 3 ostatnich miesięcy, link do Płatności w Google Cloud.
6. **„Jak działa ta aplikacja i kto za co płaci”:** rozwijany opis silnika narzędzia: Netlify → telefon → Google Maps Platform → Firebase (konta) → (wkrótce) Arkusz, oraz zasady: bez AI, bez reklam, bez sprzedaży danych, jawne koszty.

**Przyczyny zużycia** (zapisywane przy każdym zapytaniu): korki na odcinkach: „korki na odcinkach”; adresy ulic korków: „ulice korków na trasie”; trasy: „Sprawdź najszybszą trasę”, „odświeżanie automatyczne”, „szczegółowe trasy”, „pomiar z wyszukanego adresu”, „pomiar z punktu na mapie”, „własny adres docelowy”; adresy: „adres miejsca pomiaru”, „ulice i osiedla na kafelkach”, „wyszukanie adresu”; mapa: „otwarcie mapy”; otwarcia aplikacji: „otwarcie aplikacji”.

**Ostrzeżenia** na ekranie głównym, po każdym sprawdzeniu i szczegółowych trasach:

- od 80% darmowej puli: „Uwaga: zużyto 82% darmowej puli na listopad (trasy: 4100 z 5000). To ok. 112 sprawdzeń bez kosztów.”,
- ponad pulę: „Darmowa pula na listopad wyczerpana (trasy: 5280 z 5000). Każde kolejne zapytanie jest płatne. Szacowany koszt w tym miesiącu: …”.

Parametry w kodzie: `SERVICES` (pule, ceny, opisy), `OTHER_ITEMS` (pozycje bez opłat i ich limity), `WARN_SHARE` = 0,80, `FREE_ROUTES_DAY` = 160, `USD_PLN` = 3,7 (kurs przybliżony, do okresowej aktualizacji), `PAGE_KB` = 60. Liczniki dotyczą jednego urządzenia i są szacunkiem; rozstrzygają dane w Google Cloud.

### Usługi bez opłat: limity i co się dzieje po ich przekroczeniu

| Usługa | Darmowy limit | Po przekroczeniu | Uwagi |
| --- | --- | --- | --- |
| Netlify (plan Free, model kredytowy) | 300 kredytów miesięcznie: wgranie nowej wersji 15, 1 GB pobrań 20, 10 000 żądań 2 | wszystkie strony konta **pauzują do końca miesiąca**; rachunku nie ma, na planie Free nie da się dokupić kredytów | aplikacja waży ok. 60 KB, więc 1 GB to ok. 17 000 otwarć; realne ryzyko to dopiero ok. 20 wgrań w miesiącu. Netlify przestaje być darmowy tylko wtedy, gdy samodzielnie wybierzesz płatny plan (Personal 9 USD miesięcznie) |
| Firebase (plan Spark, od 1.11.0 po założeniu projektu) | dziennie 50 000 odczytów, 20 000 zapisów, 20 000 usunięć; 1 GiB; logowanie 50 000 aktywnych użytkowników miesięcznie; e-maile: 1000 weryfikacji i 150 resetów hasła dziennie | usługa zwraca błąd do następnego dnia (np. `RESOURCE_EXHAUSTED`); **rachunku nie ma**, dopóki projekt nie ma podpiętej płatności | dopiero po przejściu na plan Blaze: odczyty ok. 0,03–0,06 USD za 100 000, zapisy ok. 0,09–0,18 USD za 100 000, miejsce ok. 0,15–0,18 USD za GiB miesięcznie |
| Apps Script (zaplanowany dziennik zużycia) | 90 minut pracy automatów dziennie, 20 000 pobrań adresów dziennie, 6 minut na jedno uruchomienie, 20 automatów na skrypt | automat czeka do resetu (24 h od pierwszego użycia) | „90 minut” to łączny czas pracy wszystkich automatów administratora w dobie, a nie czas przetwarzania jednego zadania; dziennik zużyje ok. 1–12 minut |
| Cloud Monitoring (zaplanowany) | 1 mln odczytanych szeregów miesięcznie | 0,50 USD za milion | dziennik zużyje kilka tysięcy, czyli praktycznie nigdy nie przekroczymy limitu |
| Google Fonts | bez limitu | — | czcionka systemowa w ogóle nie łączy się z Google |

## 9. Czas działania

Wynik pojawia się zwykle 2–5 s po naciśnięciu przycisku (szacunek): GPS 1–3 s (do 15 s przy słabym sygnale), wczytanie Google Maps 1–2 s tylko przy pierwszym sprawdzeniu, trasy 1–2 s, adresy po trasach ok. 0,5 s, rysowanie poniżej 1 s.

## 10. Bezpieczeństwo i prywatność

- Klucz API jest tylko w pamięci przeglądarki telefonu i w menedżerze haseł. Nie wklejaj go na czat, do dokumentów ani do plików.
- Klucz Map działa tylko na adresie aplikacji na Netlify i tylko dla 4 usług. Dzienne limity blokują koszty.
- Aplikacja nie śledzi lokalizacji w tle. Lokalizacja trafia do Google w zapytaniach o trasy i adresy; w koncie zapisuje się tylko to, co użytkownik sam zapisze (niżej).
- Czcionka systemowa (domyślna) sprawia, że przy otwarciu aplikacji telefon nie łączy się z Google Fonts w sprawie czcionki aplikacji (nazwy osiedli na mapie nadal używają kroju Oswald z Google Fonts).
- Konta: w Firebase są e-mail, rola, stan konta, klucz, ustawienia i liczby zapytań każdego urządzenia. Klucz z konta widzi tylko jego właściciel i administrator (zasady Firestore). Konfiguracja Firebase w `firebase-config.json` jest publiczna z założenia (tak działa każda aplikacja Firebase); dostęp chronią zasady Firestore i lista dozwolonych domen. Przed udostępnieniem aplikacji szerszemu gronu potrzebna będzie polityka prywatności (`POMYSLY.md`, punkt 9).
- Warstwa „Zamknięte rogatki” (gdy włączona) łączy się z Transitous: serwer widzi adres IP telefonu i obszar Wrocławia, ale nie lokalizację użytkownika ani trasy. Tory i przejazdy są w pliku aplikacji.
- Własne adresy docelowe i ostatni wynik są zapisane tylko w pamięci tego telefonu.
- Od 1.12.0 w koncie są też dane, które użytkownik sam zapisuje: Ostatnie trasy (miejsce pomiaru i punkty końcowe), Moje miejsca (adresy, opisy, zdjęcia), zgłoszenia z drogi (punkt i czas, widoczne dla innych bez autora) i oceny popytu (tylko osiedle). Aplikacja nie śledzi lokalizacji w tle. To dane osobowe w rozumieniu RODO (zwłaszcza adres domu): **przed zaproszeniem kierowców potrzebne są regulamin i polityka prywatności** (sekcja 17).
- Klucz przeglądarkowy Firebase działa tylko z adresów `peppy-fox-ecfa2a.netlify.app`, `dolnyslask-tech.github.io` i `roza-konta.firebaseapp.com` (od 01.12.2026).
- **Projekt stowarzyszenia** (decyzja właściciela 01.12.2026): Taxi Radar jest traktowany jako narzędzie Dolnośląskiego Laboratorium Nowych Technologii (kompetencje cyfrowe, dane i wdrożenia dla lokalnej społeczności, cel statutowy). Projekt Firebase jest na koncie organizacji. Do formalnego potwierdzenia: uchwała Zarządu, sprawdzenie konfliktu interesów (§27 statutu, bo pomysłodawca jest członkiem stowarzyszenia i sam korzysta z narzędzia) i ewentualne przeniesienie kluczy Map oraz Netlify z konta prywatnego (sekcja 17).

## 11. Znane ograniczenia

- Punkt docelowy to przybliżenie „okolicy w danym kierunku”, a nie cel kursu.
- Przy przyciętej trasie czas jest szacunkiem proporcjonalnym, zwykle zawyżonym o 1–2 min.
- Kolor wg korków oznacza korek względem normy, a nie prędkość. Trasa przez centrum może być zielona i wolna. Prędkość pokazuje liczba km/h albo tryb koloru wg prędkości.
- Trasy jadące równoległymi jezdniami mogą zostać połączone w jedną wiązkę.
- Ulica na kafelku pochodzi z Google (czasem jej brak). Osiedle we Wrocławiu liczy telefon z granic 48 osiedli; poza Wrocławiem jest nazwa z Google (dzielnica albo miejscowość).
- Własne nazwy osiedli na mapie obejmują tylko Wrocław (48 osiedli). Poza Wrocławiem widać nazwy z Google.
- Przy dużych odległościach (powyżej ok. 30 km) trasy prowadzą głównie drogami szybkiego ruchu, a „kierunek” staje się bardzo ogólny.
- Przy limicie 400 tras dziennie aplikacja przestaje pobierać trasy po 50 sprawdzeniach (mniej, jeśli używasz szczegółów), do resetu limitu. Powyżej średnio 20 sprawdzeń dziennie w miesiącu mogą pojawić się koszty (sekcja 8).
- Liczniki zużycia i koszty w aplikacji są szacunkiem z jednego urządzenia. Nie widzą zapytań z innych telefonów ani przeglądarek z tym samym kluczem, ani zużycia sprzed wersji 1.2.0 (w listopadzie 2026 liczone od 28.11). Wyczyszczenie danych przeglądarki je zeruje.
- Kwoty w złotych są przeliczane stałym, przybliżonym kursem (`USD_PLN` = 3,7). Google rozlicza w swojej walucie i kursie.
- Zużycia Netlify nie da się zmierzyć w aplikacji; panel pokazuje tylko szacunek dla jednego urządzenia.
- Prognoza popytu (pasek na kafelku) to średnia z harmonogramu; popyt na żywo pokazuje warstwa „Popyt od kierowców”, ale tylko tak świeży, jak ostatnie dane administratora.
- Koszt na przycisku to szacunek dolny: darmowa pula Google jest wspólna dla całego projektu, a aplikacja zna zużycie tylko tego konta.
- Tryb „Miejsca z Google Maps” bierze najbliższe miejsce w linii prostej w danym kierunku, nie najszybsze; minuty dojazdu są już prawdziwe.
- Rogatki to szacunek: bez pociągów towarowych i manewrów, z dokładnością kilku minut. Przy przejazdach z OpenStreetMap przejazd pociągu jest wykrywany po odległości toru od przejazdu (40 m), więc przy węzłach kolejowych możliwe są fałszywe alerty. Jakość zależy od danych OSM (nazwy ulic, brakujące przejazdy) i od tego, jak świeży jest plik `przejazdy.json`. Transitous to usługa społecznościowa bez gwarancji dostępności. Pozycje pociągów na mapie są wyliczone, nie z GPS. Przewoźnik jest ustalany z danych albo z numeru linii i może być pusty.
- Kompas w aucie bywa niedokładny (metal, uchwyt z magnesem); na iPhonie wymaga zgody na czujniki ruchu.
- Osiedle na kafelku pochodzi z uproszczonych granic (ok. 10 m): punkt tuż przy granicy może trafić do sąsiedniego osiedla.
- Korki na odcinkach (od 1.11.0) pochodzą z osobnego zapytania do Google, więc mogą minimalnie różnić się od trasy kafelka; nazwy ulic odcinków to przybliżenie (środek odcinka).
- Na iPhonie logowanie Google idzie przekierowaniem (bez okna); gdyby nie wróciło zalogowane, działa logowanie e-mailem.
- Liczniki konta sumują urządzenia tylko od chwili zalogowania na każdym z nich; zużycia z niezalogowanych przeglądarek konto nie widzi.
- Przełączanie się z aplikacji Uber zajmuje część z 10 sekund. Dlatego lepiej sprawdzać z wyprzedzeniem albo używać podzielonego ekranu (Android).

## 12. Rozwiązywanie problemów

| Objaw | Przyczyna | Co zrobić |
| --- | --- | --- |
| „Google odrzucił klucz” | błędny klucz, wyłączona usługa, zły adres w ograniczeniu, świeżo zmienione ograniczenie | wklej sam klucz (od `AIza`), odczekaj 5 min; w konsoli przeglądarki (F12, Console) sprawdź nazwę błędu `…MapError` |
| „Wyczerpany dzienny limit tras…” albo kafelek „limit dzienny” | zużyty dzienny limit tras ustawiony w Google Cloud (obecnie 400) | poczekaj do resetu ok. 9:00 czasu polskiego albo podnieś limit w Google Cloud (pamiętając o kosztach) |
| Kafelek „!” i „błąd Google, sprawdź ponownie” | chwilowy błąd po 3 próbach | naciśnij „Sprawdź najszybszą trasę” ponownie |
| „Google nie zwrócił tras” | wyłączone Routes API | sprawdź usługę w Google Cloud |
| Brak własnych nazw osiedli na mapie (widać tylko nazwy z Google) | na Netlify nie ma pliku `osiedla.json` | na Netlify przeciągnij **cały folder** `strona` (oba pliki), a nie sam `index.html` |
| „Brak zgody na lokalizację” | przeglądarka zablokowała lokalizację | zezwól stronie na lokalizację w ustawieniach przeglądarki |
| Kafelek ✕ „brak drogi” | punkt bez dojazdu | zmień odległość w Ustawieniach |
| Kafelek „brak w tym kierunku” | tryb miejsc: Google nie znalazł takiego miejsca w tym kierunku w promieniu | zwiększ promień albo zmień filtry |
| „Wyszukiwanie miejsc wymaga włączenia „Places API (New)”…” | API wyłączone albo niedopisane do klucza | Google Cloud → projekt „Roza kierunkow” → włącz Places API (New) i dopisz je do klucza (nawigacja 11.3) |
| „Osiągnięty miesięczny limit … na Twoje konto” | limit konta | administrator zmienia limit w tabeli użytkowników (✎) |
| „Konto zawieszone / zablokowane” | decyzja administratora | kontakt z administratorem |
| Brak nazw ulic | Geocoding wyłączony albo wyczerpany limit | sprawdź usługę i limit „v3 requests per day” |
| „…mapy nie udało się narysować (…)” | błąd rysowania mapy | przepisz tekst z nawiasu i zgłoś przy aktualizacji |
| „Uwaga: zużyto …% darmowej puli” | w tym miesiącu zużyto ponad 80% darmowej puli | ogranicz sprawdzenia albo przyjmij niewielki koszt; zajrzyj do panelu „Koszty i zużycie” |
| „Darmowa pula … wyczerpana” | każde kolejne zapytanie w tym miesiącu jest płatne | sprawdź szacowany koszt w panelu; aby zatrzymać koszty, ustaw w Google Cloud limit tras 160 (sekcja 8) |
| Liczniki w aplikacji różnią się od Google Cloud | używasz klucza na kilku urządzeniach albo liczniki zaczęły liczyć w trakcie miesiąca | rozstrzygają dane w Google Cloud |
| Mail z alertem budżetu | pojawił się koszt | sprawdź w Płatnościach, która usługa, i czy limity są zapisane |
| „Nie znalazłem tego adresu” | Google nie rozpoznał wpisanego adresu | dopisz miasto, np. „Legnicka 50, Wrocław” |
| Stuknięcie mapy nic nie robi | tryb wskazywania nie jest włączony | stuknij środek siatki kierunków, potem „Wskaż punkt na mapie” (mapa dostaje niebieską ramkę); po stuknięciu potwierdź adres przyciskiem „Zapisz” |
| Klucz API „znika” po odświeżeniu | tryb prywatny (incognito) albo wyczyszczone dane przeglądarki; zwykłe odświeżenie klucza nie usuwa | otwórz aplikację w zwykłym trybie, najlepiej z ikony PWA, i wklej klucz ponownie |
| Brak paska popytu na kafelkach | brak plików `strefy.geojson` lub `popyt.json` na Netlify albo błędny adres w panelu „Dane popytu” | wgraj cały folder `strona`; w panelu „Dane popytu” zostaw puste pole adresu harmonogramu |
| Na kafelku ogólna nazwa (np. „Fabryczna”) zamiast osiedla | brak pliku `osiedla-granice.json` na serwerze albo punkt poza Wrocławiem | wgraj cały folder `strona` |
| Ikona na ekranie głównym to litera „R” | ikonę dodano jako zwykły skrót albo przed wersją z ikonami (iPhone zapamiętuje ikonę przy dodaniu) | usuń ikonę i dodaj aplikację ponownie (Android: ⋮ → „Zainstaluj aplikację”; iPhone: Udostępnij → „Do ekranu początk.”) |
| Kompas nie reaguje albo pokazuje zły kierunek | brak zgody na czujniki (iPhone), brak czujnika albo zakłócenia w aucie | iPhone: Ustawienia → Safari → Ruch i orientacja; skalibruj kompas ruchem „ósemki”; sprawdzaj poza autem |
| Panel rogatek: „Brak pliku przejazdy.json…” | plik nie trafił na serwer | wgraj cały folder `strona`; do tego czasu działa przejazd Awicenny |
| Brak przejazdu, który znam, albo stary przejazd na mapie | plik `przejazdy.json` z nieaktualnych danych OSM | uruchom `python przejazdy2json.py ..\strona\przejazdy.json` w folderze `dokumentacja` i wgraj folder `strona` |
| Znaki przejazdów szare | brak danych o pociągach (Transitous nie odpowiada albo brak internetu) | poczekaj 2 min albo sprawdź internet |
| Po otwarciu widać stary wynik | to celowe (od 1.9.0): ostatni pomiar z godziną „sprzed X min” | naciśnij „Sprawdź najszybszą trasę”, żeby pobrać świeże dane |
| „dane popytu z: … (starsze niż 8 dni)” | harmonogram nie był aktualizowany od ponad tygodnia | prześlij nowe zdjęcia lub CSV harmonogramu do aktualizacji |
| Kafelek ma inny popyt, niż się spodziewasz | punkt docelowy leży blisko granicy stref (granice z dokładnością ok. 1 km) | włącz warstwę „Strefy popytu” i sprawdź, gdzie leży koniec trasy; granice można poprawić w `popyt2json.py` |
| Na satelicie trasy i strefy słabiej widać | zdjęcia są jasne i kolorowe | wyłącz „Widok satelitarny”, gdy nie jest potrzebny |
| „Transitous nie odpowiada” w panelu pociągów | przerwa w bezpłatnej usłudze albo brak internetu | poczekaj; aplikacja spróbuje ponownie za 2 min, reszta działa |
| Rogatki były zamknięte, a aplikacja nic nie pokazała | pociąg towarowy albo manewry (brak w danych) lub opóźnienie nieznane w chwili pobrania | to ograniczenie szacunku: aplikacja widzi tylko pociągi pasażerskie |
| „Błędy: …” po wgraniu pliku popytu | inna nazwa strefy, brak godzin albo wartość spoza 1–4 | popraw tabelę (nazwy stref jak na mapie, 24 godziny × 7 dni) i wgraj ponownie |
| Plakietki „✕ rogatki” nie ma na kafelku | warstwa „Zamknięte rogatki” wyłączona albo trasa nie przechodzi przez przejazd | włącz „Zamknięte rogatki” |
| Pasek popytu pusty (same obrysy) | punkt docelowy poza strefami albo brak wartości dla tej godziny | rozszerz strefy albo uzupełnij harmonogram (wartości 1–4) |
| Zmiany w harmonogramie nie widać | aplikacja pobiera harmonogram najwyżej raz na godzinę | poczekaj albo zamknij i otwórz aplikację po godzinie |
| Strona na Netlify przestała działać („site paused”) | wyczerpane 300 kredytów planu Free w tym miesiącu (np. wiele wgrań nowych wersji) | poczekaj do nowego miesiąca; ogranicz wgrania, łącząc zmiany w jedną wersję; sprawdź zużycie w panelu Netlify (Usage) |
| Firebase: błąd zapisu lub logowania, `RESOURCE_EXHAUSTED` (po wdrożeniu kont) | przekroczony dzienny limit planu Spark | poczekaj do następnego dnia (reset ok. 9:00 czasu polskiego); rachunku nie ma |
| Firebase nagle na planie Blaze, możliwe opłaty (po wdrożeniu kont) | do projektu Firebase podpięto konto rozliczeniowe (np. ten sam projekt co klucze Map) | Firebase trzymaj w **osobnym projekcie bez płatności**; odłącz płatności od projektu Firebase w Google Cloud |
| Dziennik zużycia nie dopisuje wierszy (po wdrożeniu) | wyczerpany limit Apps Script (90 min automatów dziennie, wspólny dla wszystkich skryptów konta) albo błąd skryptu | sprawdź „Wykonania” w Apps Script; limit odnawia się 24 h po pierwszym użyciu |
| Katalog: „Korki na odcinkach: nie udało się pobrać” | wyczerpany limit dzienny tras, chwilowy błąd albo brak internetu | „Spróbuj ponownie” później; limit dzienny dotyczy też tych zapytań |
| Katalog: „brak prognozy: włącz warstwę Tory i przejazdy” | wyłączone wszystkie warstwy kolejowe, więc pociągi nie są pobierane | włącz „Tory i przejazdy” |
| 👤: „Konta nie są jeszcze włączone” | brak `firebase-config.json` na serwerze | załóż projekt Firebase (sekcja 5) i wgraj plik w folderze `strona` |
| „Ten adres aplikacji nie jest dopisany w Firebase” | domena nie jest na liście Authorized domains | Firebase → Authentication → Settings → Authorized domains: dopisz adres Netlify i `dolnyslask-tech.github.io` |
| „Ta metoda logowania jest wyłączona w Firebase” | nie włączono Google albo E-mail/hasło | Firebase → Authentication → Sign-in method |
| „brak uprawnień (sprawdź zasady Firestore…)” | nie wklejono `firestore.rules` albo konto nie ma roli `admin` (panel użytkowników) | wklej zasady i opublikuj; rolę ustaw w Firestore → `users` → dokument → `role` |
| Logowanie Google na iPhonie nie wraca zalogowane | przekierowanie przerwane albo blokada danych witryny | zaloguj się e-mailem; sprawdź, czy w Safari nie jest włączone „Blokuj wszystkie pliki cookie” |
| Po wgraniu nowej wersji telefon pokazuje starą | aplikacja była otwarta bez internetu albo nie zamknięta | zamknij aplikację całkowicie i otwórz ponownie z internetem |

## 13. Pliki projektu i ich stałe miejsce

Wszystkie pliki projektu są **zawsze** w jednym folderze na komputerze:

```
Pulpit\roza-kierunkow\
├─ strona\                ← tylko ten folder wrzucasz na Netlify
│  ├─ index.html           aplikacja (wersja w stałej APP_VERSION)
│  ├─ osiedla.json         nazwy i punkty podpisów osiedli Wrocławia
│  ├─ osiedla-granice.json granice 48 osiedli (nazwa osiedla na kafelkach, od 1.9.0)
│  ├─ przejazdy.json       przejazdy kolejowe na drogach i tory (od 1.9.0)
│  ├─ tory-pociagi.json    tory, po których jeżdżą pociągi osobowe (z Transitous, od 1.12.0)
│  ├─ _redirects           Netlify: logowanie Google przez adres aplikacji (od 1.11.0)
│  ├─ manifest.webmanifest PWA: nazwa i ikony aplikacji
│  ├─ sw.js                PWA: kopia aplikacji w telefonie
│  ├─ icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png   ikony
│  ├─ strefy.geojson       granice 4 stref popytu
│  ├─ popyt.json           harmonogram popytu 1–4 z datą aktualizacji
│  └─ firebase-config.json konfiguracja kont Firebase (od 1.11.0, tworzy administrator)
├─ granice-osiedli.zip     źródło: granice osiedli z Geoportalu Wrocławia
└─ dokumentacja\          ← zostaje tylko na komputerze, nigdy na Netlify
   ├─ DOKUMENTACJA.md      ta dokumentacja, zawsze aktualna
   ├─ CHANGELOG.md         historia wszystkich zmian
   ├─ POMYSLY.md           większe pomysły i propozycje z researchem
   ├─ nawigacja.md         przewodnik dla użytkowników i administratora
   ├─ firestore.rules      zasady dostępu do bazy (wklejane w konsoli Firebase)
   ├─ regulamin-i-prywatnosc-SZKIC.md  szkic regulaminu i polityki prywatności
   ├─ popyt2json.py        skrypt: strefy i harmonogram popytu
   ├─ ikony.py             skrypt: ikony aplikacji
   ├─ osiedla2json.py      skrypt: granice osiedli → osiedla.json i osiedla-granice.json
   ├─ przejazdy2json.py    skrypt: OpenStreetMap → przejazdy.json (raz na kilka miesięcy)
   ├─ firestore.rules      zasady dostępu do danych kont (wklejane w konsoli Firebase, od 1.11.0)
   ├─ firebase-config.przyklad.json  wzór pliku konfiguracji Firebase
   └─ testy\              pliki testowe popytu (poprawny i błędny CSV)
```

| Plik | Opis | Stałe miejsce |
| --- | --- | --- |
| `index.html` | aplikacja | `roza-kierunkow\strona\` |
| `osiedla.json` | nazwy osiedli na mapie (publiczne dane miasta, można publikować) | `roza-kierunkow\strona\` |
| `manifest.webmanifest`, `sw.js`, ikony PNG | PWA (od 1.5.0); ikony można odtworzyć skryptem `ikony.py` | `roza-kierunkow\strona\` |
| `strefy.geojson`, `popyt.json` | strefy i harmonogram popytu | `roza-kierunkow\strona\` |
| `popyt2json.py` | skrypt: punkty stref i CSV harmonogramu → `strefy.geojson` i `popyt.json` | `roza-kierunkow\dokumentacja\` |
| `ikony.py` | skrypt: ikony aplikacji z napisem TAXI | `roza-kierunkow\dokumentacja\` |
| `DOKUMENTACJA.md` | dokumentacja aktualnej wersji | `roza-kierunkow\dokumentacja\` |
| `CHANGELOG.md` | historia zmian | `roza-kierunkow\dokumentacja\` |
| `POMYSLY.md` | większe pomysły i propozycje architektur z researchem (dane użytkowników, koszty z Google Cloud, warstwy mapy, korki, paliwa, parkingi, popyt, spotkania) | `roza-kierunkow\dokumentacja\` |
| `osiedla2json.py` | skrypt tworzący `osiedla.json` i `osiedla-granice.json`: `python osiedla2json.py granice-osiedli.zip osiedla.json osiedla-granice.json` | `roza-kierunkow\dokumentacja\` |
| `osiedla-granice.json` | granice 48 osiedli do nazw na kafelkach (publiczne dane miasta) | `roza-kierunkow\strona\` |
| `przejazdy2json.py` | skrypt tworzący `przejazdy.json`: `python przejazdy2json.py ..\strona\przejazdy.json` (Python 3, bez dodatkowych bibliotek, 1–5 min) | `roza-kierunkow\dokumentacja\` |
| `przejazdy.json` | przejazdy kolejowe na drogach i tory (publiczne dane OpenStreetMap, ODbL) | `roza-kierunkow\strona\` |
| `testy\popyt_test_*.csv` | pliki do testu wgrywania popytu (lista kontrolna, punkty 31–32) | `roza-kierunkow\dokumentacja\testy\` |
| `granice-osiedli.zip` | dane źródłowe osiedli Wrocławia | `roza-kierunkow\` |
| `nawigacja.md` | przewodnik dla użytkowników i administratora: szybki start, mapa ekranu, kafelek, konto, panel administratora, koszty, nawyki | `roza-kierunkow\dokumentacja\` |
| `strona/_redirects` | reguły Netlify: logowanie Google przez adres aplikacji (od 1.11.0) | `roza-kierunkow\strona\` |
| `firestore.rules` | zasady Firestore dla kont: kto czyta i zmienia profil, klucz i liczniki (od 1.11.0) | `roza-kierunkow\dokumentacja\` |
| `firebase-config.json` | konfiguracja projektu Firebase (publiczna); wzór `firebase-config.przyklad.json` | `roza-kierunkow\strona\` |

Zasady:

- Na Netlify przeciągasz **tylko** folder `strona` (cały, ze wszystkimi plikami: aplikacja, osiedla i ich granice, PWA, strefy i popyt). Na GitHub Pages te same pliki trafiają przez repozytorium (strona aktualizuje się po scaleniu do `main`). Wgrywaj po zakończeniu pakietu zmian (każde wgranie to 15 z 300 darmowych kredytów miesięcznie). Wszystko w nim staje się publiczne, dlatego dokumentacja leży obok, a nie w środku.
- Nowe wersje plików zawsze zastępują stare w tych samych miejscach. Nie twórz kopii typu `index (2).html`.
- Claude, mając dostęp do folderu `roza-kierunkow`, zapisuje każdą aktualizację bezpośrednio w tych miejscach.
- Kopię zapasową zrób, kopiując cały folder `roza-kierunkow`, np. na dysk w chmurze.

## 14. Jak aktualizować narzędzie

Każda zmiana przechodzi przez te kroki:

1. **Numer wersji** według schematu `GŁÓWNA.FUNKCJE.POPRAWKI`:
    - poprawka błędu bez nowych funkcji: 1.0.0 → 1.0.1,
    - nowa funkcja albo zmiana działania: 1.0.0 → 1.1.0,
    - przebudowa, np. nowy dostawca danych albo serwer: 1.0.0 → 2.0.0.
2. **Kod:** zmiana w `strona\index.html` i nowy numer w stałej `APP_VERSION`.
3. **CHANGELOG.md:** nowy wpis na górze z datą, numerem wersji i listą zmian (dodano, zmieniono, poprawiono, usunięto).
4. **DOKUMENTACJA.md:** aktualizacja wszystkich sekcji, których dotyczy zmiana, oraz numeru wersji i daty w nagłówku.
5. **POMYSLY.md:** aktualizacja, jeśli zmiana dotyczy pomysłu (np. wdrożenie albo nowa decyzja).
6. **Wdrożenie:** na Netlify „Drop new files” i przeciągnięcie folderu `roza-kierunkow\strona` (krok po kroku: `nawigacja.md`, rozdział 11); na GitHub Pages przez repozytorium `dolnyslask-tech/TAXI-MAPA-WROCLAW`.
7. **Test:** na telefonie zamknij i otwórz aplikację, w Ustawieniach sprawdź numer wersji i naciśnij „Sprawdź najszybszą trasę”.

Przy zleceniu zmiany Claude'owi napisz: „Aktualizacja Taxi Radar: [opis]. Zaktualizuj kod, wersję, CHANGELOG i dokumentację”. Claude zapisze wszystkie pliki w ich stałych miejscach (sekcja 13). Jeśli nie ma dostępu do folderu, dołącz pliki `index.html`, `DOKUMENTACJA.md` i `CHANGELOG.md`.

## 15. Pomysły i ich stan

Wszystkie pomysły, które padły podczas tworzenia narzędzia (do wersji 1.13.0). Szczegóły i research większych pomysłów: `POMYSLY.md`.

| Pomysł | Stan | Uwagi |
| --- | --- | --- |
| Czas dojazdu w 8 kierunkach z jednego przycisku | wdrożone (0.2) | podstawa narzędzia |
| Dane z Google Maps zamiast TomTom | wdrożone (0.3) | lepsza zgodność z mapą znaną kierowcom |
| Ulica i osiedle w punkcie docelowym | wdrożone (0.3) | Geocoding |
| Adres pomiaru i mapa z trasami | wdrożone (0.4) | |
| Kolor i numer dla każdej trasy, uproszczona mapa | wdrożone (0.5) | |
| Wiązka równoległych linii na wspólnych odcinkach | wdrożone (1.0) | |
| Średnia prędkość na kafelku | wdrożone (1.0) | |
| Przycinanie końcowych skrętów trasy, limit 70% | wdrożone (0.6, zmienione w 1.1) | |
| Procent pozostałej trasy na kafelku | wdrożone (1.1) | |
| Metoda „najlepsze kierunki” (ramka i ★) | wdrożone (1.1) | |
| Nakładka koloru wg prędkości | wdrożone (1.1) | |
| Suwak odległości 1–100 km | wdrożone (1.1) | |
| Szczegółowe trasy (±15°) | wdrożone (1.1), zmienione w 1.3.0 | 2 zapytania na użycie |
| Szczegółowe trasy w połowie drogi do sąsiednich kierunków (±22,5°) i zapamiętanie wyniku | wdrożone (1.3.0) | ponowne otwarcie kafelka bez nowych zapytań |
| Zestawienie kosztów jako lista pozycji (na co, ile, za ile) | wdrożone (1.3.0) | liczone w aplikacji, bez API i bez modelu AI |
| Wybór miejsca pomiaru (adres, mapa) | wdrożone (1.1) | otwiera użycie przez dyspozytora (logistyka) |
| Nazwy osiedli jako warstwa mapy | wdrożone (1.1.1) | tylko Wrocław; inne miasta skryptem `osiedla2json.py` |
| Rzadkie odświeżanie (30 min – 24 h) | wdrożone (1.1.1) | tylko przy otwartej aplikacji |
| Wachlarz 3 punktów dla wszystkich kierunków przy każdym sprawdzeniu | odrzucone | ok. 3× więcej zapytań; zastąpione szczegółowymi trasami na żądanie |
| Punkty docelowe na głównych ulicach (OpenStreetMap) | odłożone | serwer OpenStreetMap odpowiadał niestabilnie; zastąpione przycinaniem |
| Alert „strefa zrobiła się zielona” | kandydat na 2.0.0 | analiza niżej |
| Serwer ukrywający klucz (aplikacja dla wielu kierowców) | kandydat na 2.0.0 | koszt i utrzymanie serwera; przy wielu użytkownikach tańszy dostawca, np. TomTom |
| Zapasowy dostawca TomTom | pomysł | działa bez karty i przedpłaty, około 10× taniej, inne dane o korkach |
| Miesięczne liczniki wszystkich płatnych zasobów, ostrzeżenia przy 80% i 100% darmowej puli, bieżące koszty za okres | wdrożone (1.2.0) | liczone na jednym urządzeniu, szacunek |
| Konta użytkowników (Firebase: logowanie Google i e-mail, panel administratora), osobne klucze API, dziennik zużycia każdego klucza w Arkuszu Google (z pomiarem czasu pracy automatów) | wdrożone w kodzie (1.11.0): logowanie Google i e-mail, profil z rolą, klucz od administratora, ustawienia i liczniki urządzeń, panel administratora; projekt Firebase do założenia (sekcja 5); dziennik w Arkuszu: później | 0 zł; Firebase w osobnym projekcie bez płatności (F1-A); `POMYSLY.md`, punkt 1 |
| Przyczyny zużycia, chmurki „Co to za koszt?”, opis działania aplikacji, pozycja „Zapis danych” i limity usług bez opłat | wdrożone (1.5.0) | jawność kosztów |
| Wybór czcionki aplikacji | wdrożone (1.5.0) | czcionka systemowa bez łączenia z Google |
| PWA (instalacja na ekranie głównym, ikona, kopia offline) | wdrożone (1.5.0) | 0 zł |
| Google Play (opakowanie PWA) i App Store | odłożone | `POMYSLY.md`, punkt 9 |
| BigQuery: prawdziwe pozycje rachunku | propozycja: później (D4) | 0 zł; potrzebne dopiero przy realnych kosztach; `POMYSLY.md`, punkt 2 |
| Zestawienie kosztów w czasie: wybór miesiąca, wykres dzienny, porównanie | propozycja (D5) | `POMYSLY.md`, punkt 3 |
| Warstwa „Korki na ulicach” (Google), z zielonymi odcinkami | wdrożone (1.4.0) | bez dodatkowych kosztów; ukrycie zielonych odcinków niemożliwe w tej warstwie; Waze for Cities niedostępny |
| Same korki (pomarańczowe i czerwone) na naszych trasach | wdrożone na przycisk (1.11.0): w szczegółach kafelka, 1 zapytanie Enterprise na naciśnięcie (1000 gratis); na głównych 8 trasach nadal nie | wymaga droższego wariantu tras Google (Compute Routes Enterprise: 1000 darmowych zapytań miesięcznie, potem 15 USD za 1000); `POMYSLY.md`, punkt 4 |
| Parkingi w legendzie: oficjalne (dane miasta) i polecane przez moderatorów, znak białe „P” w niebieskim kółku | odłożone (decyzja 01.12.2026) | `POMYSLY.md`, punkt 5 |
| Fotoradary CANARD | odłożone | plik CSV z dane.gov.pl, aktualizacja co pół roku |
| Dodatkowe warstwy mapy: komunikacja miejska, trasy rowerowe, widok satelitarny | wdrożone (1.6.0) | bez dodatkowych kosztów |
| Nazwa „Taxi Radar” w aplikacji i dokumentacji | wdrożone (1.12.0) | wcześniej „Róża kierunków”, „Róża Taxi” |
| Ceny paliw | odłożone | brak darmowego, legalnego źródła cen na stacjach; `POMYSLY.md`, punkt 6 |
| Prognoza popytu: pasek 1–4 na kafelku, 4 strefy, harmonogram z datą | wdrożone (1.5.0 mechanizm, 1.6.0 dane i skala 1–4) | 0 zł |
| Strefy popytu na mapie, przezroczystość wg popytu, plakietki stref | wdrożone (1.6.0) | 0 zł; granice do sprawdzenia na mapie Google po wgraniu |
| Aktualizacja popytu ze zdjęć przez AI, na przycisk administratora | odłożone (decyzja 01.12.2026; ustalenia G1 zostają) | `POMYSLY.md`, punkt 7 |
| Rogatki: szacowane zamknięcia przejazdu ul. Ibn Siny Awicenny (pilotaż), pociągi na żywo na mapie | wdrożone (1.6.0) na danych Transitous; pomiary w terenie usunięte w 1.7.0 (zastąpione szacunkiem z pozycji pociągu); klucz PKP PLK jako przyszłe, oficjalne źródło | 0 zł; `POMYSLY.md`, punkt 10 |
| Zamknięte rogatki dla całego Wrocławia, warstwa „Tory i przejazdy” (63 przejazdy na drogach), strzałka kierunku i przewoźnik na pociągach | wdrożone (1.9.0) | 0 zł; decyzje D11, D12, D15 |
| Przyciski „Nawiguj”: Google Maps, Waze, na Androidzie „Inna aplikacja” | wdrożone (1.6.0) | 0 zł; Yanosik nadal jako pomysł (`POMYSLY.md`, punkt 11) |
| Pozycje autobusów i tramwajów MPK na żywo | odłożone | otwarte dane Wrocławia, wymaga pośrednika |
| Warstwa „Komunikacja miejska” (Google) | usunięta (1.9.0) | ciemny styl mapy ukrywał linie; decyzja D9 |
| Znajomi obok i spotkania (akceptacje 0/2 → 2/2, czat, grupy) | znajomi, lokalizacja, plemiona i czat wdrożone w 1.13.0 (N2–N4, tylko testerzy); spotkania przez link: pomysł na później | praca w tle wymaga aplikacji natywnej; `POMYSLY.md`, punkt 8 |
| Moja lokalizacja na żywo (niebieska kropka, „Do mnie”) | wdrożone (1.13.0) | N1, 0 zł |
| Wspólny licznik dla kilku urządzeń | wdrożone (1.11.0) | suma urządzeń konta |
| Układ na pół ekranu (Android, podzielony ekran z Uberem) | pomysł | dopasowanie kafelków do połowy wysokości ekranu |
| Ostatni wynik po ponownym otwarciu (z godziną, bez zapytań) | wdrożone (1.9.0) | D1 |
| Własne adresy docelowe (do 15 kafelków od 1.11.0), nawigacja do wpisanego adresu | wdrożone (1.9.0); dyktowanie usunięte w 1.11.0 | D5, D6 |
| Osiedla na kafelkach z naszych granic, warstwa „Nazwy osiedli” | wdrożone (1.9.0) | 0 zł |
| Kompas w środku siatki kierunków | wdrożone (1.9.0) | D13 |
| Plakietka korka, ★ przy najwyższej prędkości, „min”, białe napisy, numer wersji na dole | wdrożone (1.9.0) | D3, D4 |
| Stała szerokość wiązki tras, przygaszone trasy przy korkach | wdrożone (1.9.0) | D7, D8 |
| Wybór koloru stref popytu | wdrożone (1.9.0) | D14 |
| Wybór środka transportu: auto albo rower (trasy rowerowe Google) | odłożone (D10) | `POMYSLY.md` |
| Ostatnie trasy: zapis pomiaru, nazwa, odtworzenie z porównaniem | wdrożone (1.12.0) | K1 |
| Dostęp po zalogowaniu, stan konta, limity, powiadomienie po blokadzie | wdrożone (1.12.0) | K2, K3 |
| Zgłoszenia z drogi, potwierdzanie prognozy rogatek | wdrożone (1.12.0) | K4, K5 |
| Popyt od kierowców (dane administratora) | wdrożone (1.12.0) | K6 |
| Moje miejsca: kategorie, orbita, minuty do zaznaczonych, kadr ikony | wdrożone (1.12.0) | K7 |
| Ogłoszenia, zużycie użytkownika | wdrożone (1.12.0) | K9, K10 |
| Tryb „Miejsca z Google Maps w różnych kierunkach”, koszt na przycisku | wdrożone (1.12.0) | Places API (New) |
| Statystyki najlepszych kierunków o danej godzinie z Ostatnich tras | pomysł | K8 |
| Przyciski nawigacji przy każdej trasie w szczegółach (bez osobnego bloku i opisów) | wdrożone (1.11.0) | decyzja 01.12.2026 |
| Katalog utrudnień: przejazdy z prognozą i korki na odcinkach w kolejności jazdy | wdrożone (1.11.0) | decyzja 01.12.2026 |
| Historia płynności ruchu (zapis pomiarów do arkusza, wnioski: kierunek × godzina × dzień tygodnia) | pomysł | pierwotna idea; Google Apps Script i Arkusz Google, analiza BI |
| Mapa płynności ruchu Wrocławia jako projekt organizacji pozarządowej | pomysł, niezatwierdzony (Taxi Radar ma być projektem stowarzyszenia, uchwała do podjęcia) | wymagałby decyzji zarządu organizacji, osobnego konta i celu statutowego; Google for Nonprofits oferuje kredyty na mapy |

### Analiza pomysłu: alert „strefa zielona” (niewdrożone)

- **Jak by działało:** w osobnej zakładce wybierasz kierunek do obserwowania (np. 3 Wschód, zakorkowany). Co kilka minut sprawdzana jest tylko ta jedna trasa. Gdy korek zniknie i kafelek zrobi się zielony, telefon dostaje powiadomienie, nawet przy zamkniętej aplikacji.
- **Przeszkoda techniczna:** strona w przeglądarce nie może sama działać w tle przy zablokowanym ekranie, szczególnie na iPhonie. Potrzebny jest mały serwer z harmonogramem (np. funkcje Netlify uruchamiane co 5 min) i powiadomienia push. Na iPhonie push działa dla stron dodanych do ekranu początkowego (iOS 16.4 i nowsze).
- **Koszt:** obserwowanie 1 kierunku co 5 min przez 8 godzin to 96 zapytań o trasy dziennie. Przy limicie 400 zostawia ok. 38 zwykłych sprawdzeń. Obserwowanie wszystkich 8 kierunków (768 zapytań dziennie) byłoby płatne.
- **Rekomendacja:** robić jako wersję 2.0.0 (serwer), obserwując 1 kierunek i z odstępem co najmniej 5–10 min.

## 16. Kluczowe decyzje i ich powody

| Decyzja | Powód |
| --- | --- |
| Prywatne konto Google dla kluczy Map i Netlify (stan na 01.12.2026, do przeniesienia przy decyzji Zarządu) | narzędzie służy prywatnemu zarobkowi; kredyty organizacji pozarządowych są przeznaczone na cele statutowe, a zobowiązania organizacji wymagają decyzji zarządu |
| Google Maps zamiast TomTom | dane z mapy znanej kierowcom; darmowa pula wystarcza na ok. 625 sprawdzeń miesięcznie |
| Przedpłata 120 zł w Google Cloud | wymóg Google dla tej metody płatności; kwota leży na koncie jako saldo i wraca przy zamknięciu konta |
| Dzienne limity: najpierw 160 tras (granica darmowa, gwarancja 0 zł za trasy) i 360 adresów, od 2026-11-28 400 tras i 500 adresów | w pracy 20 sprawdzeń dziennie bywało za mało; większa swoboda kosztem możliwych opłat ponad darmową pulę, o których powiadamia alert budżetu. Granice darmowe (160 tras, 320 adresów) są zapisane w sekcji 8, żeby w każdej chwili można było do nich wrócić. Uwaga: dawne 360 adresów było nieco ponad granicą 320, ale dzięki pamięci adresów realne zużycie było niższe |
| Brak własnego serwera | koszt 0 zł i brak utrzymania; minus: brak pracy w tle i klucz w telefonie |
| Brak automatycznych zapytań przy otwarciu i zapisie | oszczędzanie darmowej puli |
| Przycinanie zamiast punktów na głównych ulicach | działa bez dodatkowych zapytań i zewnętrznych usług |
| Szczegółowe trasy tylko na żądanie | wachlarz przy każdym sprawdzeniu potroiłby zużycie |
| Dokumentacja poza folderem `strona` | wszystko w `strona` jest publiczne |
| Koszty liczone w aplikacji, a nie pobierane z Google Cloud | pobranie prawdziwych kosztów wymaga logowania Google albo serwera; szacunek z cennika wystarcza do pilnowania darmowej puli |
| Narzędzie autonomiczne: codzienne działanie bez Claude i bez modeli AI | właściciel jest administratorem; działanie opiera się tylko na Netlify, Google Maps Platform, a w planach Firebase i Apps Script; Claude służy wyłącznie do rozwoju (decyzja 2026-11-30) |
| Mapa tworzona raz, warstwy przełączane na tej samej mapie | każde utworzenie mapy to płatne wczytanie; warstwy są w jego cenie |
| PWA przed sklepami z aplikacjami | 0 zł i bez recenzji; Google Play (25 USD jednorazowo) i App Store (99 USD rocznie) odłożone |
| Harmonogram i strefy popytu w plikach aplikacji (`popyt.json`, `strefy.geojson`) | właściciel nie chce niczego wpisywać ręcznie: dostarcza zdjęcia lub CSV, a dane przygotowuje Claude przy rozwoju albo (w planie) automat z AI; przypisanie strefy liczy telefon, bez kosztów |
| Firebase w osobnym projekcie bez płatności (F1-A) | 0 zł zagwarantowane technicznie |
| Wgrywanie na Netlify tylko po zakończeniu pakietu zmian | każde wgranie to 15 z 300 darmowych kredytów miesięcznie |
| Doba i miesiąc liczników w czasie pacyficznym | tak liczy Google: limity dzienne i darmowe pule; liczniki zgadzają się z konsolą |
| Osiedla liczone w telefonie z granic miasta, a nie z Google | nazwy zgodne z mapą i bez kosztów; Google zwraca ogólne dzielnice (decyzja 30.11.2026) |
| Stałe miejsca przejazdów w pliku aplikacji, zamknięcia na żywo | Overpass odrzuca zapytania z przeglądarek (406) albo odpowiada minutami; plik działa od razu i bez internetu; zamknięcia i tak zależą tylko od pociągów (Transitous) |
| Przewoźnik na pociągach jako skrót, bez logo | logo firm wymagają zgody właścicieli (D15) |
| Ostatni wynik wraca bez automatycznego sprawdzenia | 0 zł; świeże dane na przycisk (D1) |
| Kolory przejazdów zawsze, z pociągami pobieranymi przez warstwę „Tory i przejazdy” | właściciel woli od razu widzieć stan przejazdów; kosztem jest tylko transfer danych (E2) |
| Warianty szczegółów jako tymczasowe kafelki, a nie stałe | 0 zapytań więcej i bez zaśmiecania listy własnych adresów (E1) |
| Korki na odcinkach tylko na przycisk w kafelku, z pamięcią do następnego pomiaru i stanem puli na przycisku | taryfa Enterprise ma tylko 1000 zapytań gratis (osobna pozycja w kosztach); automatyczne pobieranie przy otwarciu kafelka odrzucone przez właściciela 01.12.2026; gdyby objęła 8 głównych tras, darmowa pula skończyłaby się po ok. 125 sprawdzeniach (01.12.2026) |
| Projekt Firebase na koncie organizacji dolnyslask.tech, a nie na prywatnym | decyzja właściciela 01.12.2026 (zmiana względem „prywatne konto” dla Google Cloud z kluczami Map, który zostaje prywatny) |
| Konfiguracja Firebase w publicznym pliku `firebase-config.json` | tak działa każda aplikacja Firebase; dostęp chronią zasady Firestore i lista domen, a projekt nie ma płatności (F1-A) |
| Własny klucz użytkownika synchronizowany z kontem (`ownKey`), osobno od klucza przydzielanego (`key`) | właściciel chce wpisywać klucz w Ustawieniach jak dotąd i mieć go na wszystkich urządzeniach (01.12.2026); zasady Firestore pozwalają użytkownikowi zmieniać tylko `ownKey`, `key` i rolę nadal tylko administrator; zasady opublikowane ponownie 01.12.2026 ok. 12:40 |
| Taxi Radar jako projekt stowarzyszenia (01.12.2026) | decyzja właściciela; Firebase już na koncie organizacji. Wymaga uchwały Zarządu i sprawdzenia konfliktu interesów (§27); do tego czasu to plan, nie formalny projekt organizacji |
| Bez logowania aplikacja nie działa; konta bez zatwierdzania; zawieszenie i blokada przez administratora (1.12.0) | decyzja właściciela 01.12.2026: kontrola, kto zużywa klucze, bez ręcznej pracy przy każdej rejestracji |
| Limity domyślne 2000 tras / 150 korków / 3000 adresów miesięcznie na osobę i 300 tras dziennie na urządzenie | „taki, jaki uważasz za bezpieczny” (właściciel): jedna osoba nie zużyje sama darmowej puli, zwykła praca się mieści; administrator zmienia limit każdej osobie |
| Zdjęcia w dokumentach Firestore, a nie w Storage | Storage wymaga planu Blaze (karta); zdjęcia zmniejszane w telefonie do ok. 90–140 KB |
| Popyt od kierowców = jeden komplet danych od administratora (zmiana 01.12.2026 ok. 13:45) | właściciel: liczą się tylko dane wgrane odgórnie, nie oceny pojedynczych kierowców; bez AI |
| Wyszukiwanie miejsc bez pobierania ocen | filtry ocena i „otwarte teraz” są w taryfie Pro (5000 gratis); pobranie oceny przenosi zapytanie do taryfy Enterprise (1000 gratis) |
| Tory z przebiegów pociągów zamiast samego OSM | serwery Overpass są niedostępne z narzędzi Claude i zwracają 406 w przeglądarce; przebiegi z Transitous są dokładne i pokazują, gdzie naprawdę jeżdżą pociągi |
| Klucz API przydziela administrator, użytkownik nie może go sobie nadać | zasady Firestore; wariant B z `POMYSLY.md` (osobne klucze z projektu administratora) |

## 17. Stan testów (wersja 1.12.0)

Wyniki testów wersji 1.7.0 i 1.8.0 są w dokumentacji w repozytorium. Ta kopia zawiera testy do 1.6.0, przegląd 1.8.0 z właścicielem i test 1.9.0.

Test wersji 1.1.1 na wdrożonej stronie (2026-11-28, ok. 22:00, przeglądarka w aplikacji Claude na komputerze, widok telefonu 375×812, prawdziwy klucz):

| Obszar | Wynik |
| --- | --- |
| Numer wersji w Ustawieniach | OK („Wersja 1.1.1”) |
| Otwarcie aplikacji bez zużycia zapytań | OK (licznik 0) |
| „Zapisz”: komunikat i brak zapytań | OK (komunikat widoczny, licznik bez zmian) |
| Odświeżanie: 7 opcji (wyłączone, 30 min – 24 h) | OK |
| Wybór miejsca pomiaru przez adres („Rynek 1, Wrocław”) | OK (adres znaleziony, źródło „wybrany punkt”) |
| Pobieranie tras | **błąd znaleziony**: wyczerpany dzienny limit 160 tras (komunikat Google `RESOURCE_EXHAUSTED … per day`); 4 z 8 kierunków sprawdzone, pozostałe mylnie opisane jako „brak drogi” → poprawione w 1.1.2 |
| Kafelki: ulica, osiedle, procent trasy, km/h, ramka i ★ | OK na 4 sprawdzonych kierunkach |
| Nakładka wg prędkości po „Zapisz” | OK (centrum ok. 22–23 km/h → czerwone, legenda w km/h) |
| Mapa: trasy (wiązka), numery, kropka pomiaru | OK (mapa narysowana, 4 trasy, 5 znaczników) |
| Panel szczegółów kierunku | OK (otwiera się, przycisk „Szczegółowe trasy” obecny) |
| Panel miejsca pomiaru | OK |
| Warstwa osiedli | w 1.1.1 brak pliku `osiedla.json` na serwerze (404), działały zapasowe nazwy z Google. Po ponownym wdrożeniu (1.1.2): **OK**, plik na serwerze, 48 nazw na mapie, krój Oswald, najniższa warstwa mapy, wszystkie widoczne przy przybliżeniu 13 |
| Tryb „Wskaż punkt na mapie” | OK (mapa otwiera się bez zapytań o trasy, komunikat „Stuknij na mapie…”; samo stuknięcie nie testowane z powodu limitu) |
| Szczegółowe trasy na prawdziwych danych, stuknięcie punktu na mapie, pełne 8 kierunków | sprawdzone w teście 1.1.3 (niżej): **OK** |
| Test w trasie przy prawdziwych kursach | do zrobienia |

Wniosek o limicie: dzienny limit 160 tras (granica darmowej puli, sekcja 8) zadziałał zgodnie z planem i zablokował zapytania bez kosztów. Zużyły go dzisiejsze testy, w tym automatyczne sprawdzanie przy każdym otwarciu i zapisie w wersjach do 1.1.0, które w 1.1.1 zostało wyłączone.

### Test wersji 1.1.3 na prawdziwych danych (2026-11-28, ok. 23:15)

Wdrożona strona, przeglądarka w aplikacji Claude na komputerze, widok telefonu 375×812, prawdziwy klucz. Miejsce pomiaru: adres „Legnicka 50, Wrocław”, potem punkt wskazany na mapie (ok. Trwała, Wrocław). Odległość 5 km. Test zużył 34 trasy i 25 adresów.

- [x] W Ustawieniach widać „Wersja 1.1.3”.
- [ ] W Google Cloud limit tras wynosi 400, a limit adresów (v3) 500. **Nie sprawdzone**: konsola Google Cloud wymaga zalogowania hasłem, sprawdź samodzielnie (linki w sekcji 5).
- [x] Po otwarciu aplikacja czeka na „Sprawdź teraz” i nie zużywa zapytań.
- [x] „Sprawdź teraz” wypełnia wszystkie 8 kafelków (czasy 13–17 min, 6,4–9,8 km, ulica i osiedle na każdym). Limit 400 działa: dziś wcześniej zużyto 160 tras, a zapytania dalej przechodzą.
- [x] Kafelki pokazują procent trasy (91–100%) i km/h (24–41 km/h). Ramka i ★ zgodne z regułą 85%: najszybszy 41 km/h (★), próg ok. 35 km/h, ramki: 41, 37 i 35 km/h.
- [x] Nakładka „wg prędkości” po „Zapisz” od razu przemalowuje kafelki (pomarańczowy 33–41 km/h, czerwony 24–27 km/h), legenda w km/h, bez zużycia zapytań.
- [x] „Szczegółowe trasy” (kierunek 2) pokazują 3 warianty z ★ i linie 2L i 2P na mapie; zużycie 2 trasy.
- [x] Wyszukanie adresu i wskazanie punktu na mapie działają (nowy adres w środku siatki kierunków, nowe trasy).
- [x] Warstwa osiedli: 48 nazw, krój Oswald, kolor szampański, przezroczystość 50%, przy przybliżeniu 12 wszystkie widoczne.
- [x] Odświeżanie automatyczne „co 30 minut”: przy zaległym czasie wykonało pomiar (8 tras).
- [ ] Test w trasie przy prawdziwych kursach (GPS w telefonie, aplikacja Uber obok): do zrobienia.

Drobne uwagi z testu (bez wpływu na działanie, do ewentualnej poprawki):

- Komunikat po „Zapisz” mówił, że ustawienia zadziałają przy najbliższym sprawdzeniu, a zmiana koloru kafelków działa od razu → poprawione w 1.2.0.
- Licznik zapytań zerował się o północy, a limit Google o ok. 9:00 → od 1.2.0 doba i miesiąc liczone w czasie pacyficznym, jak w Google.

### Test wersji 1.2.0 przed wdrożeniem (2026-11-28, ok. 23:45)

Symulowana przeglądarka (jsdom) z podstawionym Google, bez prawdziwych zapytań:

| Obszar | Wynik |
| --- | --- |
| Przejście z 1.1.3: dzisiejszy licznik (34 trasy, 25 adresów) staje się początkiem miesiąca, napis „liczone od 28.11” | OK |
| Pełne „Sprawdź teraz”: +8 tras, +8 adresów, +1 wczytanie mapy w dobie i w miesiącu | OK |
| Ostrzeżenie przy 82% puli tras („ok. 112 sprawdzeń bez kosztów”) | OK |
| Koszt ponad pulę: 5280 tras i 10 500 adresów → 2,80 + 2,50 = 5,30 USD | OK |
| Nowy miesiąc: listopad trafia do historii z kosztem, grudzień liczony od zera | OK |
| Doba Google: 8:30 czasu polskiego to jeszcze poprzedni dzień, 9:30 już nowy | OK |
| Prognoza: 400 tras w 10 dni → 1200 tras na koniec listopada | OK |

### Test wersji 1.3.0 przed wdrożeniem (2026-11-29)

Symulowana przeglądarka z podstawionym Google, bez prawdziwych zapytań (testy 1.2.0 powtórzone: OK).

| Obszar | Wynik |
| --- | --- |
| Szczegółowe trasy kierunku 8 (315°): punkty 292,5° i 337,5° | OK |
| Zamknięcie i ponowne otwarcie kafelka: szczegóły widoczne, 0 nowych zapytań | OK |
| Po nowym „Sprawdź teraz” szczegóły od nowa (przycisk wraca) | OK |

### Test wersji 1.4.0 przed wdrożeniem (2026-11-30)

| Obszar | Wynik |
| --- | --- |
| Przełącznik „Korki na ulicach” widoczny pod mapą, domyślnie wyłączony | OK |
| Włączony przed pierwszym pomiarem: zapamiętany, warstwa pojawia się razem z mapą | OK |
| Wyłączanie i włączanie bez nowych wczytań mapy i bez zapytań o trasy | OK |

### Test wersji 1.5.0 przed wdrożeniem (2026-11-30)

Symulowana przeglądarka z podstawionym Google i Chrome bez prawdziwych zapytań (wszystkie wcześniejsze testy powtórzone: OK).

| Obszar | Wynik |
| --- | --- |
| Przypisanie punktu do strefy (w tym punkt poza strefami) | OK |
| Harmonogram z CSV: strefy × 7 dni × 24 h; błędny plik odrzucony | OK |
| Pasek popytu: niski = 1 czerwony, wysoki = 3 zielone; opis dla czytnika ekranu; legenda | OK |
| Pasek nie zasłania czasu ani ulicy na kafelku (zrzut ekranu 390 px) | OK |
| Przyczyny zużycia: „Sprawdź teraz” 8, „szczegółowe trasy” 2, „odświeżanie automatyczne” 8, mapa, adresy, otwarcia | OK |
| Zestawienie: 9 pozycji, końcówka klucza, chmurka przy każdej pozycji, opis działania aplikacji | OK |
| Czcionka: podgląd wczytuje tylko wybraną, zapis przyciskiem | OK |

### Test wersji 1.6.0 przed wdrożeniem (2026-11-30)

Symulowana przeglądarka z podstawionym Google i Chrome (zrzuty ekranu), bez prawdziwych zapytań; wszystkie wcześniejsze testy powtórzone: OK.

| Obszar | Wynik |
| --- | --- |
| `popyt.json` i `strefy.geojson` wczytane domyślnie: 4 strefy, 7 dni × 24 h | OK |
| CSV właściciela („Strefa;Godzina;Pon…Nd”, wartości 1–4) odczytany poprawnie | OK |
| 13 punktów kontrolnych przypisanych do właściwych stref | OK |
| Data danych „dane popytu z: 30.11.2026, 14:52” w legendzie | OK |
| Pasek 4-segmentowy na 8 kafelkach, nie zasłania tekstu | OK |
| 4 strefy na mapie, przezroczystość zgodna z popytem, wyłączanie i włączanie | OK |
| Komunikacja, rowery, satelita: niezależne przełączniki, bez nowych wczytań mapy | OK |
| „Nawiguj”: linki Google Maps i Waze z punktem docelowym, bez zapytań do Google; przyciski w barwach aplikacji z ikonami | OK |
| Pociągi: warstwa domyślnie wyłączona (0 pobrań); włączenie = jedno pobranie Transitous dla Wrocławia; tramwaje i autokary odrzucone | OK |
| Rogatki: okna zamknięcia, stan „prawdopodobnie zamknięty”, plakietki na kafelkach przez przejazd, pociągi i znak na mapie | OK |
| Zbliżający się pociąg: odległość po torze i godzina przejazdu w panelu, wyróżnienie na mapie, godziny zamknięcia przy znaku przejazdu; awaria Transitous nie psuje aplikacji; wyłączenie zatrzymuje pobieranie | OK |
| Panele: 4 osobne (Ustawienia, Klucze API, Koszty i zużycie, Dane popytu), akordeon, stan w nagłówkach | OK |
| Dane popytu: plik CSV sprawdzony i użyty (data z pliku w czasie polskim), błędny plik odrzucony | OK |
| Prawdziwe dane Transitous (30.11.2026, z adresu aplikacji na Netlify): CORS działa, 96% kursów z danymi na żywo, prognoza zamknięć Awicenny zgodna z rozkładem D6, D60 i KD | OK |
| Błąd dodatkowej warstwy nie przerywa rysowania mapy | OK |
| Manifest „Róża Taxi”, ikona TAXI czytelna w rozmiarze 48 px | OK |

### Przegląd wersji 1.8.0 z właścicielem (30.11.2026, ok. 22:50 – 01.12.2026, ok. 0:30)

Telefon właściciela (iPhone), wdrożona strona. Pełne wyniki z uwagami: arkusz „Róża kierunków 1.8.0: lista kontrolna” w Claude (zakładki: Lista kontrolna, Rozbieżności w dokumentacji, Decyzje i zmiany).

| Obszar | Wynik |
| --- | --- |
| Wersja, aktualizacja, GitHub Pages (klucz działa) | OK |
| Ikona PWA | **błąd**: litera „R” zamiast róży TAXI (prawdopodobnie skrót sprzed ikon; do ponownej instalacji) |
| Kafelki, kolory, „wg prędkości”, „Zapisz” bez zapytań | OK; uwagi: „min”, osiedle przed ulicą, pełne nazwy, osiedla z naszej mapy, białe napisy → 1.9.0 |
| Gwiazdka ★ | **błąd**: często niewidoczna → 1.9.0 (D3, większa) |
| Szczegółowe trasy, Nawiguj | częściowo: numeracja 9/10, pogrubianie, własny adres → 1.9.0 |
| Miejsce pomiaru (adres, punkt na mapie, GPS) | OK; uwaga: potwierdzenie pinezką → 1.9.0 |
| Panele, klucz, odświeżanie, czcionka | OK |
| Warstwy | częściowo: komunikacja nic nie pokazywała (usunięta), korki pod trasami, za gruba wiązka, przycisk „Odśwież popyt” zbędny → 1.9.0 |
| Strefy popytu, granice stref | OK |
| Pociągi i rogatki | częściowo: brak torów i przejazdów jako punktu odniesienia, kierunek jazdy → 1.9.0 (cały Wrocław) |
| Wgrywanie popytu: błędny CSV, pobranie `popyt.json` | sprawdzone w kodzie: OK; pobieranie na iPhonie → 1.9.0 przez „Udostępnij” |
| Koszty: licznik po „Sprawdź teraz”, pozycja pociągów | OK |
| Nie sprawdzone | test CSV na telefonie (odłożony), panel kosztów w całości, tryb samolotowy, Yanosik (iPhone, nie dotyczy), konsola Google Cloud, nowy miesiąc, test w trasie |

### Test wersji 1.9.0 przed wdrożeniem (2026-12-01)

Symulowana przeglądarka (jsdom) z podstawionym Google i Transitous, bez prawdziwych zapytań, oraz zrzuty ekranu (Chromium, 390 px). 57 z 57 sprawdzeń OK. Dodatkowo w przeglądarce w aplikacji Claude: Overpass (główny serwer: błąd 406; zapasowy: pełne dane w ok. 5 min) i prawdziwy rozkład Transitous na 7:00–8:00 (pociągi przez 59 z 78 przejazdów, odchyłka 0–6 m). M.in.:

| Obszar | Wynik |
| --- | --- |
| Wersja na dole strony, otwarcie bez zapytań, nowe nazwy warstw, brak komunikacji i „Odśwież popyt”, opis popytu pod warstwami | OK |
| „Sprawdź teraz”: 8 tras, czas „min”, osiedla z granic (np. Muchobór Mały, Księże) zamiast „Fabryczna”, osiedle przed ulicą, długie nazwy mniejszą czcionką | OK |
| ★ przy najwyższej prędkości, plakietka korka od +3 min | OK |
| Ostatni wynik po ponownym otwarciu: bez zapytań, „przed chwilą”, z kafelkiem własnego adresu i szczegółami | OK |
| Własny adres: nawigacja do wpisanego adresu, „Dodaj” = 1 trasa i kafelek 9, bez ★ i ramki, usuwanie ✕ | OK |
| Szczegóły: warianty 10 i 11 (przy jednym własnym adresie), „Nawiguj” z numerami, osiedla, wyróżnianie wariantu, pole adresu | OK |
| Wskazanie punktu: podpowiedź, pinezka i adres bez tras, Anuluj zostawia tryb wskazywania, Zapisz liczy 8 tras | OK |
| Tory i przejazdy: znaki i tory bez pobierania pociągów, wyłączanie; prawdziwy plik: 63 przejazdy + Awicenny, 199 odcinków torów | OK |
| Zamknięte rogatki: przejazd z pliku z nazwą ulicy, pociąg „KD D6 ▲”, panel, plakietka tylko na kafelku z przejazdem, pozycja w kosztach | OK |
| Nazwy osiedli wł./wył., kolor stref (podgląd i zapis), trasy przygaszone przy korkach, wiązka o zmiennej grubości | OK |
| Kompas (podświetla właściwy kafelek, nie otwiera panelu pomiaru), dyktowanie (z obsługą i bez), demo, brak błędów skryptu | OK |

### Wdrożenie wersji 1.9.0 na Netlify (01.12.2026, ok. 1:15)

Sprawdzone przez Claude w przeglądarce w aplikacji Claude zaraz po wgraniu:

| Obszar | Wynik |
| --- | --- |
| `index.html` z `APP_VERSION` 1.9.0, `sw.js` z pamięcią `roza-v1.9.0` | OK |
| Na serwerze: `osiedla-granice.json` (50 KB), `przejazdy.json` (15 KB), `osiedla.json`, `popyt.json`, `strefy.geojson`, manifest i ikony (w tym `apple-touch-icon.png`) | OK (wszystkie 200) |
| Stopka „Róża kierunków · wersja 1.9.0” na dole strony | OK |
| Nowa wersja nie łączy się z Overpass API | OK |
| Stara ikona „R” na iPhonie | usunięta przez właściciela; nowa ikona do dodania z adresu Netlify (lista kontrolna, punkt 2) |

### Test wersji 1.9.0 na telefonie właściciela (01.12.2026, ok. 1:30–2:10)

iPhone, aplikacja z ekranu głównego. Pełne wyniki z komentarzami: arkusz w Claude, zakładka „Lista kontrolna 1.9.0”.

| Obszar | Wynik |
| --- | --- |
| Wersja na dole, nowa ikona (nazwę skrótu właściciel zmienił na „Taxi”) | OK |
| Kafelki: „min”, osiedle, ulica, pełne nazwy, białe napisy, ★, plakietka korka | OK („wszystko super”) |
| Ostatni wynik po ponownym otwarciu | OK |
| Własne adresy: kafelek 9, szczegóły, „Nawiguj”, ✕, nawigacja do wpisanego adresu | OK; pomysł: stuknięcie trasy na mapie otwiera kafelek → 1.10.0 |
| Dyktowanie 🎤 | **błąd**: zgoda udzielona, brak wyniku → 1.10.0 (próba naprawy) |
| Szczegółowe trasy: numery, pogrubianie | częściowo: warianty mają być kafelkami → 1.10.0 |
| Wskazanie punktu z pinezką, kompas, korki pod trasami, wiązka, kolor stref, koszty | OK (kompas: „super opcja”; prośba o złotą ramkę najszybszego → 1.10.0) |
| Nazwy osiedli wł./wył. | częściowo: z daleka za dużo napisów → 1.10.0 |
| Tory i przejazdy | OK, prośba o kolory wg stanu → 1.10.0 |
| Pociągi i rogatki | nie sprawdzone: o 1:27 brak pociągów pasażerskich w Transitous (noc) |
| Tryb samolotowy | częściowo: aplikacja się otwiera, komunikat lokalizacji mylący → 1.10.0 |
| Nowy miesiąc w kosztach, konsola Google Cloud, test w trasie | nie sprawdzone |

### Test wersji 1.10.0 przed wdrożeniem (2026-12-01, ok. 2:30)

Symulowana przeglądarka (jsdom) z podstawionym Google i Transitous oraz zrzuty ekranu (Chromium, 390 px): 67 z 67 sprawdzeń OK, w tym nowe: kafelki wariantów 10 i 11 (przy jednym własnym adresie) i ich szczegóły, znikanie po nowym pomiarze, stuknięcie trasy na mapie otwiera kafelek, złota ramka najszybszego, kolory znaków (czerwony/żółty przy pociągu, zielony bez pociągów) i legenda, najwyżej 16 nazw osiedli przy przybliżeniu 12 bez nakładania, komunikat bez internetu z godziną ostatniego wyniku, warstwa „Pociągi na żywo” osobno od rogatek, komunikat nocny.

### Test wersji 1.12.0 przed wdrożeniem (2026-12-01)

Symulowana przeglądarka (jsdom) z podstawionym Google, Transitous i Firebase (baza w pamięci): **81 z 81** sprawdzeń 1.12.0 i **85 z 85** sprawdzeń z 1.11.0 OK (stan 01.12.2026 ok. 16:00; testy w repozytorium: `narzedzia/testy/`). Wygląd sprawdzony zrzutami (Chromium, ekran 390 px): logowanie, orbita z minutami, okienko miejsca pomiaru, Ostatnie trasy, tabela administratora, kadr ikony, popyt, zgłoszenia, ogłoszenia. Na wersji z Netlify (komputer, przeglądarka testowa): logowanie e-mailem i Google, wyszukiwanie miejsc (Places API), jeden zestaw tras po zmianie miejsca pomiaru.

| Obszar | Wynik |
| --- | --- |
| Niezalogowany: komunikat, wyłączony przycisk, 0 zapytań; przycisk otwiera logowanie; nowe konto działa od razu | OK |
| Ostatnie trasy: zapis przyciskiem, zapis w koncie, nazwa, odtworzenie z porównaniem (8 tras do tych samych punktów, koszt), usuwanie | OK |
| Moje miejsca: zapis w koncie, adres w kosztach, kółko na obrzeżu siatki we właściwym kierunku, karta po stuknięciu | OK |
| Zgłoszenia: zapis z wygaśnięciem, lista, odstęp 1 min, wygasłe niepobierane, przyciski w dymku przejazdu, przypisanie do przejazdu, potwierdzenie prognozy | OK |
| Popyt od kierowców: tylko dane administratora (publikacja, błędna nazwa zatrzymuje, komplet zastępuje poprzedni), lista, warstwa | OK |
| Tryb miejsc: filtry ocena i otwarte (bez pola oceny), najbliższe miejsce w kierunku na kafelku, „brak w tym kierunku”, bez kafelków 10+, koszt na przycisku | OK |
| Moje miejsca: minuty do zaznaczonych, odznaczenie i kategoria zapamiętane w koncie, koszt na przycisku; okienko „Skąd mierzyć?” | OK |
| Administrator: ogłoszenie, stan konta i limity, zawieszenie zostawia klucz, brak samoblokady, rozliczenia w kontach | OK |
| Zawieszony: komunikat z powodem, 0 zapytań, widzi rozliczenie; odwieszenie po odświeżeniu profilu; limit miesięczny zatrzymuje pomiar; blokada usuwa klucz od administratora | OK |
| Koszty: odczyty, zapisy i usunięcia bazy z przyczynami | OK |
| Zasady Firestore opublikowane w konsoli 01.12.2026 (sprawdzone po przeładowaniu) | OK |

Nie testowano na prawdziwym telefonie: kadrowanie zdjęcia palcem, GPS w zgłoszeniach, zasady Firestore na żywej bazie dla nowych zbiorów (lista kontrolna).

### Lista kontrolna po wdrożeniu wersji 1.12.0 (do nowej rozmowy)

Jak wgrać: `nawigacja.md`, rozdział 11. Zaznaczaj [x] i dopisuj uwagi przy punkcie.

**A. Start i konto**
- [ ] A1. Na dole „Taxi Radar · wersja 1.12.0” (jeśli stara: zamknij aplikację całkowicie i otwórz ponownie).
- [ ] A2. Wylogowany: komunikat „Zaloguj się”, przycisk pomiaru wyłączony, przycisk w komunikacie otwiera logowanie z kursorem w polu e-mail.
- [ ] A3. iPhone, aplikacja z ekranu głównego: „Zaloguj kontem Google” przechodzi na stronę Google i wraca zalogowany. Logowanie e-mailem działa.
- [ ] A4. Panel Konto: karta z e-mailem i etykietami (rola, stan, klucz), bez długich opisów.

**B. Ekran główny i pomiar**
- [ ] B1. Nagłówek wyraźny, bez godziny; brak napisów „Powered by Google”, „pasek po prawej…”, „wszystkie warstwy…”, „Biała kropka…”.
- [ ] B2. Zielony „Sprawdź najszybszą trasę”, pod napisem liczba tras i „0 zł, w darmowej puli (zostało …)”.
- [ ] B3. „Co sprawdzać” → różne kierunki, suwak dystansu; pomiar działa.
- [ ] B4. Środkowy kafelek → okienko „Skąd mierzyć?” na siatce: GPS, adres, punkt na mapie; stuknięcie obok zamyka.
- [ ] B5. Nowy adres pomiaru: kafelki zastępują poprzedni wynik (bez drugiej „róży”), poprzedni pomiar jest w „Ostatnich trasach”.
- [ ] B6. „Wpisz punkt docelowy” → „Dodaj”: kafelek 9 otwiera się sam, na orbicie kółko z minutami w kolorze kafelka.
- [ ] B7. Oko na kafelku chowa i pokazuje trasę; warstwa „Trasy na mapie” chowa wszystkie.

**C. Miejsca z Google**
- [ ] C1. „Co sprawdzać” → „Miejsca z Google Maps…” → „mechanik”, ocena od 4,0: na przycisku „Szukaj: mechanik” i koszt (1 wyszukanie + do 8 tras).
- [ ] C2. Po kliknięciu: na kafelkach kierunków nazwy i ulice warsztatów, puste kierunki „brak w tym kierunku”, bez kafelków 10, 11 …
- [ ] C3. „Koszty i zużycie”: pozycja „Wyszukiwanie miejsc” = 1.

**D. Funkcje konta**
- [ ] D1. „💾 Zapisz pomiar” → „🕘 Ostatnie trasy”: nadaj nazwę, „▶ Odtwórz i porównaj z teraz” (koszt na przycisku), karta z różnicami, „🗑 Usuń”.
- [ ] D2. „📍 Moje miejsca”: dodaj miejsce z kategorią i zdjęciem z aparatu; kadr ikony palcem i suwakiem działa; ikona na orbicie i na mapie (32 px, nazwa).
- [ ] D3. Zaznacz miejsce do liczenia: pod ikoną minuty w kolorze, koszt na przycisku +1 trasa; odznacz kategorię: minuty i koszt znikają; po ponownym otwarciu aplikacji zaznaczenia zostają.
- [ ] D4. „Zmień kadr ikony” przy istniejącym miejscu.
- [ ] D5. „⚠ Zgłoszenia z drogi”: zgłoś blokadę (GPS), widać na mapie; usuń. Znak przejazdu → „Zamknięty teraz”.
- [ ] D6. „🧾 Zużycie użytkownika”: zużycie i limit.

**E. Administrator**
- [ ] E1. Tabela użytkowników: ⏸ zawieś konto testowe → komunikat na drugim telefonie (najpóźniej po otwarciu 👤 albo 15 min) → ▶ odwieś.
- [ ] E2. ✎ edycja: limit tras, nazwa klucza, „Zapisz”.
- [ ] E3. Zablokuj konto testowe z testowym kluczem → u góry „🔔 Usuń klucz …” z linkiem → „Zrobione”.
- [ ] E4. „🚖 Popyt od kierowców”: wpisz 2–3 osiedla z poziomem → „Opublikuj dla wszystkich”; warstwa „Popyt od kierowców” koloruje osiedla.
- [ ] E5. „📣 Ogłoszenia”: opublikuj ogłoszenie ze zdjęciem; na drugim telefonie kropka przy panelu.
- [ ] E6. „Narzędzia administratora”: „Zapisz zużycie w kontach”, „Pobierz CSV”, „Zgodność prognozy rogatek”.

**F. Mapa, koszty, instalacja**
- [ ] F1. Warstwa „Tory i przejazdy”: wyraźne tory zgodne z mapą, pociągi jadą po nich; „Zamknięte rogatki” włączone domyślnie.
- [ ] F2. „💰 Koszty i zużycie”: przy bazie „Odczyty / Zapisy na co”.
- [ ] F3. Ikona: usuń i dodaj aplikację ponownie, pod ikoną „Taxi Radar”.

### Punkty kontrolne: sprawy otwarte (stan 01.12.2026, 16:00)

**Do decyzji i formalności**
- [ ] Uchwała Zarządu o projekcie Taxi Radar (dwóch członków Zarządu) i sprawdzenie konfliktu interesów (§27); decyzja o przeniesieniu kluczy Map i Netlify z konta prywatnego (zadanie na później).
- [ ] Regulamin i polityka prywatności: szkic `regulamin-i-prywatnosc-SZKIC.md`; uzupełnić KRS, adres, kontakt, skonsultować RODO, przyjąć uchwałą, potem link w aplikacji. Do tego czasu bez zapraszania kierowców spoza testów.
- [ ] Repozytorium: scalić pull request #6 (1.12.0), zamknąć #5; zdecydować o #3 i #4. GitHub Pages bez tras (klucz Map tylko dla Netlify, decyzja 01.12.2026).

**Do sprawdzenia w terenie**
- [ ] Prognoza rogatek a rzeczywistość (zgłoszenia „Zamknięty / Otwarty teraz” i „Zgodność prognozy”).
- [ ] Korki na odcinkach w godzinach szczytu.
- [ ] Rejestracja kierowcy na jego telefonie i przydział klucza (`nawigacja.md`, 6.1 i 7.2).

**Bezpieczeństwo i koszty**
- [ ] Limity dzienne kluczy Map w Google Cloud (trasy 400, adresy 500) oraz dzienny limit Places API (New) Text Search (np. 150).
- [ ] Osobne klucze dla kierowców z limitami.
- [ ] Brak kopii zapasowych Firestore (plan Spark): raz w miesiącu CSV z „Narzędzi administratora”.
- [ ] Netlify: łączyć zmiany w paczki (każde wgranie 15 z 300 kredytów).

**Zaplanowane**
- [ ] Dziennik zużycia kluczy w Arkuszu (Apps Script + Cloud Monitoring), `POMYSLY.md` punkt 1.
- [ ] Klucz API PKP PLK (oficjalne rozkłady), `POMYSLY.md` punkt 4.
- [ ] Parkingi i popyt ze zdjęć (odłożone 01.12.2026).
- [ ] **Następny etap (zaakceptowany 01.12.2026 ok. 16:00, `POMYSLY.md`, „Następny etap”):** N1 moja lokalizacja na żywo (niebieska pulsująca kropka), N2 znajomi z udostępnianiem lokalizacji (profil znajomego, przełączniki, znajomi na orbicie), N3 plemiona (zakładanie, członkowie, zaproszenia do znajomych), N4 czat znajomych i czat plemienny.
- [ ] Kolejne tryby wyszukiwania (kategorie Google, zapamiętane wyszukiwania), statystyki z Ostatnich tras (K8).

### Test wersji 1.11.0 przed wdrożeniem (2026-12-01, ok. 3:00)

Symulowana przeglądarka (jsdom) z podstawionym Google, Transitous i Firebase (baza w pamięci), bez prawdziwych zapytań: 55 z 55 sprawdzeń OK (po zmianie na przycisk). Zrzuty ekranu panelu (Chromium, 390 px) bez błędów skryptu.

| Obszar | Wynik |
| --- | --- |
| Wersja 1.11.0, przycisk 👤 u góry, bez konfiguracji Firebase: wyjaśnienie i pole konfiguracji, biblioteka Firebase się nie wczytuje | OK |
| Główne 8 tras bez zapytań Enterprise | OK |
| Karta trasy: przyciski Google Maps i Waze w karcie, brak bloku „Nawiguj”, brak opisów nad „Szczegółowymi trasami” | OK |
| Katalog: korek i zwolnienie z ulicami, przejazd Awicenny z prognozą zamknięcia (pociąg KD D6), dopisek o pociągach osobowych, kolejność wg km | OK |
| Korki na odcinkach: otwarcie kafelka i wybór wariantu bez zapytania; przycisk z pulą („zostało 1000 z 1000”, potem 999), „sprawdzam…”, 1 zapytanie `TRAFFIC_ON_POLYLINE`, przycisk znika, pozycja w kosztach („zużyto 2 z 1000”), czerwony odcinek na mapie, ponowne otwarcie bez zapytania | OK |
| Szczegółowe trasy: 3 karty z własnymi przyciskami, katalog przy wybranej, przycisk nawigacji nie zmienia wyboru | OK |
| Konto: założenie (rola user, ustawienia z telefonu, bez klucza), liczniki urządzenia w Firestore, przypomnienie o potwierdzeniu e-maila, złe hasło po polsku (wpisany e-mail zostaje) | OK |
| Administrator: lista użytkowników ze zużyciem, przydział klucza i nazwy | OK |
| Nowy telefon kierowcy: klucz od administratora i ustawienia z konta po zalogowaniu, suma urządzeń w kosztach, wylogowanie usuwa klucz z konta | OK |
| Konfiguracja wklejona jako fragment z konsoli Firebase | OK |
| Poprawki po przeglądzie (ok. 3:20): sekcja „Przejazdy” rozwijana i zwinięta, krótki nagłówek, wiersz z godzinami rogatek, przejazdem, „trasa N” i pociągiem, stan zostaje przy odświeżaniu, czerwony znak z godzinami na trasie, katalog z godziną dojazdu, wyszukiwanie adresu z obszarem Wrocławia | OK (razem 75 z 75) |
| Poprawki po przeglądzie (ok. 3:10): napis „Taxi Radar”, brak mikrofonu, pole adresu tylko pod kafelkami, ✕ na kafelkach wariantów (usuwa jeden, bez zapytań, pozostały działa), 4 adresy (limit 15), dymek przejazdu z szacowanym zamknięciem i dopiskiem, ✕ zamyka | OK (razem 68 z 68) |

### Test wersji 1.13.0 przed wdrożeniem (2026-12-01, ok. 17:20)

Symulowana przeglądarka (jsdom), dwa telefony na wspólnej bazie Firestore w pamięci z nasłuchiwaniem na żywo: **76 z 76** sprawdzeń `test113.js`, a także 81 z 81 (`test112.js`) i 85 z 85 (`test111.js`). Wygląd panelu i czatu sprawdzony zrzutami (Chrome, 390 px). Sprawdzone m.in.: konto bez flagi tester nie widzi panelu; kropka i „Do mnie”; flaga tester z tabeli administratora; kod znajomego, zaproszenie e-mailem, usuwanie; wysyłka lokalizacji (15 s w jeździe, nic na postoju poniżej 30 m, sygnał po 10 min, po 1600 wysyłkach co 60 s), odbiór na mapie i orbicie, ukrywanie znajomego, pytanie po 8 h; czat (licznik nowych, odczytanie, „Zgłoś”, usuwanie); plemię (założenie, zaproszenie e-mailem, role, usunięcie, prośba z listy, czat plemienia, jedno plemię na osobę); zgłoszenia i sprzątanie u administratora, stan limitu bazy z ostrzeżeniem od 80%; zatrzymanie nasłuchiwania i GPS w tle; wyłączenie i wylogowanie usuwają pozycję.

**Nie sprawdzone:** zasady Firestore (emulator niedostępny w środowisku Claude) i prawdziwe telefony (GPS, kilka urządzeń naraz).

### Lista kontrolna po wdrożeniu wersji 1.13.0

Najpierw: Firebase → Firestore → Rules → wklej `firestore.rules` → Publish. Potem wgranie folderu `strona` (`nawigacja.md`, rozdział 11).
- [ ] G1. Stopka „wersja 1.13.0”; kropka lokalizacji po pomiarze, „◎ Do mnie”; „🔄 Odśwież z mojej lokalizacji” po wybraniu innego adresu mierzy z GPS.
- [ ] G2. Administrator: ✎ przy koncie testera → „Tester” → Zapisz; tester po otwarciu 👤 widzi „👥 Ekipa”.
- [ ] G3. Kod: „Mój kod i link” → „Wyślij link” na drugi telefon → otwarcie linku dodaje znajomego.
- [ ] G4. Udostępnianie: zaznacz „Udostępniaj moją lokalizację” → pasek 📡 na górze; na drugim telefonie kółko w kolorze znajomego na mapie i orbicie, wiek pozycji (kółko ciemnieje, gdy pozycja się starzeje); „Wyłącz” → kółko znika.
- [ ] G5. Czat znajomych: wiadomość, zdjęcie, licznik 💬 na drugim telefonie, „Zgłoś”, „Usuń”.
- [ ] G6. Plemię: założenie ze znakiem, zaproszenie e-mailem, przyjęcie, rola administratora, prośba z listy plemion, czat plemienia.
- [ ] G7. Administrator: „Zgłoszenia z czatu”, „Usuń wygasłe wpisy”, linia „Baza dziś”.
- [ ] G8. Konsola Firebase → Firestore → Usage po dniu testów: odczyty i zapisy w limicie.

### Wyniki listy kontrolnej (01.12.2026 ok. 19:07, telefon właściciela i konto testowe, wersja 1.13.0 na Netlify)

| Punkt | Wynik | Uwagi i co zrobiono |
| --- | --- | --- |
| C2, C3 | OK | miejsca we wszystkich kierunkach; koszty 0,00 USD, 4/5000 |
| D1 | OK | prośba: mały „▶ Odtwórz” z małym zużyciem i limitem → 1.13.4 |
| D2, D6 | OK | D6: opis bezpieczeństwa liczenia zużycia → sekcja „Jak liczy się zużycie” |
| E1, E2, E3, E5 | OK | E5: mniejsze zdjęcie w ramce i wielkość tekstu → 1.13.4 |
| F2, G1 | OK | G1: licznik wysyłek lokalizacji w kosztach → 1.13.4 |
| G3 | błąd zgłoszony | konto testowe bez flagi „Tester” nie widziało Ekipy → 1.13.3 (panel z wyjaśnieniem, „Sprawdź ponownie”); flagę ustawia administrator |
| G5, G6 | OK / częściowo | wiadomość wysłana, plemię założone; dołączenie po nadaniu flagi „Tester” |
| G7 | uwaga | „nic się nie dzieje”: sprzątanie pokazuje teraz wyraźny wynik, zapytanie wiadomości bez osobnego indeksu Firestore → 1.13.4 |
| D3–D5, E4, E6, F1, F3, G2, G4, G8 | nie sprawdzone | do następnego przejścia |

### Lista kontrolna: założenie Firebase (01.12.2026)

Szczegóły każdego kroku: sekcja 5, „Firebase: konta”. Kroki 1–8 wykonał Claude w przeglądarce właściciela ok. 10:35–10:45 (regulamin Firebase zaakceptowany po zgodzie właściciela).

- [x] 1. Projekt `roza-konta` (nowy, osobny; konto dolnyslask.tech), bez Google Analytics, Gemini i Google Developer Program.
- [x] 2. Plan **Spark** (konsola: „No-cost ($0/month)”).
- [x] 3. Logowanie: E-mail/hasło i Google włączone.
- [x] 4. Dozwolone domeny: `peppy-fox-ecfa2a.netlify.app` i `dolnyslask-tech.github.io` dodane.
- [x] 5. Firestore: Standard, **europe-central2 (Warszawa)**, tryb produkcyjny.
- [x] 6. Zasady z `firestore.rules` opublikowane.
- [x] 7. Aplikacja internetowa „Taxi Radar” zarejestrowana (bez Hostingu).
- [x] 8. `strona\firebase-config.json` zapisany.
- [x] 8a. Test na żywej stronie (konfiguracja wklejona tylko w przeglądarce testowej): rejestracja i logowanie e-mailem działają, zwykły użytkownik nie może nadać sobie roli, klucza ani czytać listy użytkowników (permission-denied). Logowanie Google wracało niezalogowane → naprawa przez adres aplikacji (`_redirects`, sekcja 5). Konto testowe `test.taxiradar@example.com` do usunięcia po nadaniu roli admin.
- [x] 8b. Po wgraniu (01.12.2026 ok. 12:19): logowanie Google na telefonie kontem konto administratora w domenie dolnyslask.tech działa (przez adres aplikacji); rola `admin` ustawiona w Firestore ok. 12:22; konto testowe usunięte (dokument w bazie z licznikami i konto logowania).
- [x] 9. Folder `strona` wgrany na Netlify (01.12.2026 ok. 12:15).
- [x] 10. Konto administratora założone przez Google.
- [x] 11. Rola `admin` dla konto administratora w domenie dolnyslask.tech.
- [ ] 12. Dla kierowcy: osobny klucz w Google Cloud (projekt „Roza kierunkow”, te same ograniczenia), wklejony przy jego koncie w panelu „Użytkownicy”.


## 18. Kontynuacja pracy w nowej rozmowie

Na początku nowej rozmowy z Claude:

1. Udostępnij folder `roza-kierunkow` (albo dołącz `DOKUMENTACJA.md`, `CHANGELOG.md`, `nawigacja.md`, przy zmianach w kodzie także `strona\index.html`).
2. Napisz: „Kontynuujemy Taxi Radar 1.12.0, wgrane na Netlify, przechodzimy listę kontrolną (sekcja 17), potem nowe zmiany: [opis]”.
3. Po zmianach wgraj folder `strona` na Netlify (`nawigacja.md`, rozdział 11) i sprawdź wersję w stopce.

**Stan 01.12.2026 ok. 17:30:** wersja 1.13.0 (N1–N4) gotowa na gałęzi `wersja/1.13.0` w środowisku Claude i w paczce .zip; testy 76 + 81 + 85 OK. Przed wgraniem: lista kontrolna 1.12.0, przegląd zmian przez właściciela, publikacja nowych zasad Firestore. Decyzje: `claude/DECYZJE-2026-12-01.md` (projekt Claude).

**Stan na zamknięcie rozmowy 01.12.2026 ok. 16:00:** wersja 1.12.0 gotowa w folderze `strona` (testy 81 + 85 OK), zasady Firestore opublikowane (z polami `cat`, `on`, `icon` dla Moich miejsc), Places API (New) włączone i dopisane do klucza „google mapsy”, klucz przeglądarkowy Firebase ograniczony do adresów aplikacji, pull request #6 w repozytorium. Otwarte sprawy: sekcja 17, „Punkty kontrolne”. Następne funkcje: `POMYSLY.md`, „Następny etap” (N1–N4).
