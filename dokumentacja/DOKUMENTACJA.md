# Róża kierunków: dokumentacja

**Aktualna wersja: 1.10.0** · stan na 2026-12-01

> Ten plik zawsze opisuje **aktualną** wersję narzędzia. Historia zmian jest w `CHANGELOG.md`.
> Dokumentacja jest prowadzona wyłącznie w plikach .md (od 2026-11-29), od 2026-11-30 w repozytorium Dolnośląskiego Laboratorium Nowych Technologii na GitHubie. Większe pomysły i propozycje z researchem są w `POMYSLY.md`.

---

## 1. Do czego służy

Róża kierunków (na telefonie „Taxi”, od 1.10.0; wcześniej „Róża Taxi”) to aplikacja na telefon dla kierowcy taxi i przewozu osób, np. Ubera, a także dla kierowców dostaw. Po naciśnięciu jednego przycisku pokazuje, ile minut zajmie dojazd w każdym z 8 kierunków (jak na róży wiatrów) i gdzie są korki. Dzięki temu w 10 sekund na przyjęcie kursu kierowca wie, czy dany kierunek jest płynny.

Decyzję podejmuje się na podstawie **kafelków**. Mapa jest tylko poglądowa.

Narzędzie może też obsługiwać osoba z boku, np. dyspozytor: miejsce pomiaru można wpisać jako adres albo wskazać na mapie zamiast GPS.

### Zasada: narzędzie autonomiczne

- Aplikacja działa **samodzielnie**. Na co dzień korzysta tylko z usług na kontach administratora: Netlify albo GitHub Pages (plik aplikacji), Google Maps Platform (trasy, adresy, mapa), a w planach Firebase (konta i zapis danych) oraz Apps Script z Arkuszem Google (dziennik zużycia). Przy włączonej warstwie „Zamknięte rogatki” także z bezpłatnej, otwartej usługi bez klucza: Transitous (pociągi). Tory i przejazdy z OpenStreetMap są w pliku aplikacji.
- **Bez sztucznej inteligencji:** żaden element codziennego działania nie używa modelu AI ani Claude. Wszystkie obliczenia (kierunki, przycinanie tras, wybór najlepszych, osiedla, strefy popytu, rogatki, koszty) wykonuje kod w telefonie.
- **Administrator** (właściciel) zarządza kluczami, limitami, kosztami i w przyszłości kontami użytkowników.
- **Claude** służy wyłącznie do rozwoju: nowe wersje, poprawki, dokumentacja.
- **Jawność kosztów:** każdy koszt i każdy limit jest opisany w panelu „Koszty i zużycie” (sekcja 8).

## 2. Co widzi użytkownik

| Element | Co pokazuje |
| --- | --- |
| 8 kafelków (siatka 3×3) | kierunek z numerem 1–8, czas dojazdu z dopiskiem „min”, **najpierw osiedle** (z naszych granic 48 osiedli Wrocławia; poza Wrocławiem nazwa z Google), **pod nim ulica** w punkcie docelowym, pełne nazwy w dwóch liniach, dystans; na dole po lewej procent pozostałej trasy, po prawej średnia prędkość w km/h. Wszystkie napisy białe z cieniem (od 1.9.0) |
| Kolor kafelka | do wyboru w Ustawieniach: **wg korków** (zielony = płynnie, żółty = wolniej, czerwony = korek, względem normalnego ruchu) albo **wg prędkości** (zielony ≥ 45 km/h, pomarańczowy 30–45 km/h, czerwony < 30 km/h) |
| Gwiazdka ★ i złota ramka | kierunek z **najwyższą średnią prędkością**, także gdy ma korek (od 1.9.0); od 1.10.0 ten kafelek ma też złotą ramkę, żeby nie mylił się z białym podświetleniem kompasu |
| Biała ramka | najlepsze kierunki: bez korka i co najmniej 85% prędkości najszybszego z nich (może być kilka) |
| Plakietki u góry kafelka | **„korek +4′”** od +3 min korka (pomarańczowa, od +8 min ciemnoczerwona) oraz plakietka rogatek (niżej); czasu i kolejności kafelków nie zmieniają |
| Stuknięcie w kafelek | panel szczegółów kierunku z przyciskiem „Szczegółowe trasy” (2 dodatkowe punkty po obu stronach, numerowane kolejnymi wolnymi numerami, np. 9 i 10); stuknięcie wiersza pogrubia jego trasę na mapie; pobrane szczegóły są zapamiętane do następnego „Sprawdź teraz”; blok **„Nawiguj”** z numerami tras: przyciski Google Maps i Waze (na Androidzie także „Inna aplikacja”); pole **własnego adresu** (jak pod kafelkami) |
| Środek róży | „Pomiar z”, źródło (GPS albo wybrany punkt), adres i godzina pomiaru; po ponownym otwarciu aplikacji „sprzed X min”. Przycisk **🧭 kompas** (od 1.9.0): strzałka pokazuje, w którą stronę patrzy telefon, a kafelek w tym kierunku się podświetla |
| Stuknięcie w środek | panel „Miejsce pomiaru”: GPS, wyszukanie adresu albo wskazanie punktu na mapie (z potwierdzeniem: pinezka, adres, Zapisz / Anuluj) |
| Przycisk „Sprawdź teraz” | pobiera aktualne dane dla miejsca pomiaru (8 kierunków + własne adresy) |
| Kafelki wariantów (od 1.10.0) | po „Szczegółowych trasach” pod różą (za własnymi adresami) 2 tymczasowe kafelki wariantów z numerami jak na mapie, w kolorze kafelka głównego; stuknięcie pokazuje szczegóły wariantu i pogrubia go na mapie; znikają przy następnym „Sprawdź teraz” albo po szczegółach innego kafelka |
| Kafelki 9–11 pod różą (od 1.9.0) | **własne adresy docelowe** (do 3): trasa do samego adresu (bez przycinania), kolor, popyt, plakietki, szczegóły i „Nawiguj” jak przy kierunkach; ✕ usuwa adres. Nie biorą udziału w ★ i ramkach |
| Pole „Własny adres docelowy” (pod kafelkami) | wpisz albo podyktuj (🎤) adres: „Dodaj” tworzy kafelek, a przyciski Google Maps i Waze od razu otwierają nawigację do wpisanego adresu (bez kosztów) |
| Pasek popytu na kafelku (po prawej) | prognozowany popyt w punkcie docelowym w bieżącej godzinie, skala 1–4: 1 segment czerwony = niski, 2 pomarańczowe = umiarkowany, 3 żółte = wysoki, 4 zielone = bardzo wysoki, puste = brak prognozy |
| Mapa | miejsce pomiaru (mała biała kropka), trasy w swoich kolorach z numerami na końcu (wiązka o stałej szerokości na wspólnych odcinkach; stuknięcie trasy otwiera jej kafelek, od 1.10.0), subtelne nazwy osiedli w miejscach, których dotyczą (pod trasami; z daleka tylko największe osiedla, od 1.10.0) |
| Warstwy mapy (pod mapą) | przełączniki: **Korki na ulicach** (kolory ruchu na wszystkich ulicach, odświeżane przez Google; trasy robią się wtedy cienkie i przygaszone), **Strefy popytu** (4 strefy, im wyższy popyt w tej godzinie, tym mniej przezroczysta; kolor do wyboru w Ustawieniach, domyślnie fiolet; domyślnie włączone), **Nazwy osiedli** (domyślnie włączone), **Trasy rowerowe**, **Widok satelitarny**, **Tory i przejazdy** (tory i znaki 63 przejazdów kolejowych na drogach, od 1.10.0 w kolorach stanu: zielony / żółty / czerwony / szary, z legendą; domyślnie włączone), **Pociągi na żywo** (pociągi pasażerskie ze strzałką kierunku i skrótem przewoźnika), **Zamknięte rogatki** (prognoza zamknięć, panel i plakietki na kafelkach; sekcja 6). Gdy w nocy nie jeżdżą pociągi, panel pod mapą to wyjaśnia. Pod przełącznikami opis popytu: bieżący przedział godzin i data danych („popyt: wtorek, 17:00–18:00 (czas polski) · dane popytu z: …”). Wybory są zapamiętane; warstwy Google są w cenie jednego wczytania mapy |
| Plakietka rogatek na kafelku (u góry) | gdy warstwa „Zamknięte rogatki” jest włączona, a trasa kafelka przechodzi przez przejazd: czerwona „✕ rogatki +3′” = przy dojeździe przejazd prawdopodobnie zamknięty (możliwe czekanie ok. 3 min), żółta „✕ rogatki?” = możliwe zamknięcie, szara „✕ przejazd” = przejazd na trasie bez pociągów w prognozie; przy kilku przejazdach najważniejszy |
| Panele pod mapą (od 1.7.0) | 4 osobne, zwijane panele; otwarcie jednego zamyka pozostałe. W nagłówku każdego krótki stan. **⚙ Ustawienia**: suwak odległości 1–100 km, kolor kafelków, odświeżanie, ulice i adres pomiaru, czcionka, kolor stref popytu, „Zapisz”, „Pokaż demo”. **🔑 Klucze API**: klucz Google Maps (pokaż / ukryj, „Zapisz klucz”), końcówka klucza w nagłówku, link do kluczy w Google Cloud. **💰 Koszty i zużycie**: zestawienie kosztów (sekcja 8), w nagłówku kwota miesiąca i % puli tras. **📈 Dane popytu**: obecne dane i ich data, wgrywanie pliku z tabelą (CSV), pobranie nowego `popyt.json`, zdjęcia (odczyt przez AI wkrótce), inny adres harmonogramu |
| Stopka (na samym dole) | „Róża kierunków · wersja 1.9.0” (od 1.9.0 tu, a nie w Ustawieniach) |
| Komunikat pod przyciskiem | ostrzeżenie, gdy zużycie w miesiącu przekroczy 80% darmowej puli, i informacja o koszcie, gdy pula się skończy; bez internetu (od 1.10.0): „Brak internetu… Na ekranie ostatni wynik z …” |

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
| 9–11 | własne adresy | do adresu | `#f5f5f5` biały, `#ffab40` pomarańczowy, `#18ffff` cyjan |

Warianty szczegółowych tras mają kolejne wolne numery (8 kierunków + liczba własnych adresów + 1 i + 2), w kolorze kafelka, linią przerywaną.

## 3. Jak używać

0. **Instalacja (raz):** otwórz adres aplikacji (GitHub Pages: https://dolnyslask-tech.github.io/TAXI-MAPA-WROCLAW/, wielkimi literami; adres Netlify podaje administrator) w przeglądarce telefonu i dodaj aplikację do ekranu głównego. Android (Chrome): menu ⋮ → „Zainstaluj aplikację” albo „Dodaj do ekranu głównego”. iPhone (Safari): przycisk Udostępnij → „Do ekranu początk.”. Aplikacja otwiera się wtedy jak zwykła aplikacja, na pełnym ekranie, z ikoną róży z napisem TAXI i nazwą „Róża Taxi”. Jeśli na ekranie jest sama litera „R”, ikonę dodano przed wersją z ikonami albo jako zwykły skrót: usuń ją i dodaj aplikację ponownie.
1. Otwórz aplikację z ikony na ekranie głównym telefonu. Przy otwarciu aplikacja **nie pobiera** danych sama, żeby nie zużywać zapytań, ale od 1.9.0 pokazuje **ostatni wynik** z pamięci telefonu (kafelki, mapa i szczegóły, z dopiskiem „sprzed X min”, do 12 h). Wyjątek: włączone odświeżanie automatyczne, gdy od ostatniego pomiaru minął wybrany czas.
2. Na postoju albo po zakończeniu kursu naciśnij **Sprawdź teraz**.
3. Po 2–5 sekundach odczytaj kafelki. Przy nowym zleceniu spójrz na kafelek w kierunku kursu.
4. Wynik jest aktualny przez około 5–10 minut albo do momentu, gdy odjedziesz ponad kilometr. Godzina w środku róży mówi, jak świeży jest wynik.
5. **Szczegóły kierunku:** stuknij kafelek, a potem „Szczegółowe trasy”. Pod różą pojawią się 3 warianty: główny kierunek oraz punkty w połowie drogi do sąsiednich kierunków róży (obrót o 22,5° w lewo i w prawo), z kolejnymi wolnymi numerami tras (np. 9 i 10), a na mapie ich trasy. Pozostałe trasy zostaną przygaszone. Stuknięcie wiersza pogrubia jego trasę na mapie. Ponowne stuknięcie kafelka albo „Zamknij” chowa szczegóły. Szczegóły są zapamiętane: ponowne otwarcie kafelka pokazuje je bez nowych zapytań, aż do następnego „Sprawdź teraz”.
6. **Inne miejsce pomiaru:** stuknij środek róży. Wpisz adres i naciśnij „Szukaj” (aplikacja od razu policzy trasy) albo wybierz „Wskaż punkt na mapie”: przesuń mapę, stuknij miejsce, sprawdź adres przy pinezce i naciśnij „Zapisz” (albo „Anuluj” i wskaż inny punkt). Wybór obowiązuje do zamknięcia aplikacji, a „Moja lokalizacja (GPS)” przywraca GPS.
7. **Własny adres docelowy:** pod kafelkami (albo w szczegółach kierunku) wpisz lub podyktuj (🎤) adres i naciśnij „Dodaj”. Powstaje kafelek 9 (do 3 adresów: 9–11) z trasą do adresu; działa jak inne kafelki (szczegóły, „Nawiguj”). ✕ na kafelku usuwa adres. Same przyciski Google Maps i Waze pod polem otwierają nawigację do wpisanego adresu bez dodawania kafelka.
8. **Kompas:** stuknij 🧭 w środku róży (iPhone zapyta o zgodę na czujniki ruchu). Strzałka pokazuje, w którą stronę patrzy góra telefonu, a kafelek w tym kierunku świeci. Najdokładniej poza autem albo na postoju.
9. **Nowe dane popytu:** otwórz panel „Dane popytu”, wybierz plik CSV z tabelą (z Excela: „Zapisz jako” → CSV). Aplikacja sprawdzi strefy, dni, godziny i wartości 1–4. „Użyj na tym telefonie” działa od razu na tym telefonie. „Pobierz popyt.json” daje plik do podmiany w folderze `strona`; po wgraniu na Netlify nowe dane zobaczą wszyscy.

Zasada bezpieczeństwa: podczas jazdy nie bierz telefonu do ręki. Naciskaj przycisk tylko na postoju.

## 4. Architektura

Aplikacja nie ma własnego serwera ani bazy danych. Cała logika działa w przeglądarce telefonu.

```
 Telefon kierowcy (przeglądarka, plik index.html)
   ├─ GPS telefonu ─────────────────────────────> pozycja
   ├─ raz, przy otwarciu ───> Netlify albo GitHub Pages (index.html i pliki danych)
   ├─ przy każdym „Sprawdź” ─> Google Maps Platform
   │                             ├─ Routes API ........ 8 tras z korkami (+2 przy szczegółach)
   │                             ├─ Geocoding API ..... adres pomiaru, ulice, osiedla, wyszukiwanie adresu
   │                             └─ Maps JavaScript API  mapa
   ├─ raz, przy otwarciu ───> Google Fonts (krój Oswald do nazw osiedli; wybrana czcionka aplikacji, jeśli nie systemowa)
   ├─ najwyżej co godzinę ──> Arkusz Google opublikowany jako CSV (harmonogram popytu, jeśli ustawiony)
   ├─ co 2 min (warstwa rogatek) ─> Transitous (pociągi na żywo, bez klucza)
   ├─ przy włączonych warstwach torów lub rogatek ─> przejazdy.json z hostingu (stałe miejsca przejazdów i tory z OpenStreetMap)
   └─ service worker ───────> kopia aplikacji w telefonie (działa jako PWA, ekran bez internetu)
 Google Cloud: klucz API, limity dzienne, alert budżetu
```

| Składnik | Rola | Gdzie |
| --- | --- | --- |
| `index.html` | cała aplikacja (HTML, CSS, JavaScript w jednym pliku) | Netlify + kopia na komputerze |
| Netlify / GitHub Pages | hosting strony pod adresem https | adres Netlify (podaje administrator) · https://dolnyslask-tech.github.io/TAXI-MAPA-WROCLAW/ |
| Google Maps Platform | dane: trasy, czasy, korki, adresy, mapa | projekt Google Cloud administratora |
| Pamięć przeglądarki (localStorage) | ustawienia, klucz API, liczniki zużycia i historia kosztów, tylko na danym urządzeniu (opis niżej) | telefon |
| Pamięć robocza (zmienne JavaScript) | ostatni pomiar i zapamiętane szczegółowe trasy, do zamknięcia lub odświeżenia aplikacji | telefon |
| Google Fonts | krój Oswald do nazw osiedli na mapie (bez klucza, bez kosztów) | fonts.googleapis.com |
| `osiedla.json` | nazwy i punkty podpisów 48 osiedli Wrocławia (z Geoportalu Wrocławia) | folder `strona`, obok `index.html` |
| `manifest.webmanifest`, ikony, `sw.js` | PWA: nazwa, ikona i instalacja aplikacji na ekranie głównym; kopia aplikacji na wypadek braku internetu | folder `strona` |
| `strefy.geojson` | granice 4 stref popytu (Wrocław Centrum, Przedmieścia Zachodnie, Wschodnie, Południowe) | folder `strona` |
| `popyt.json` | harmonogram popytu 1–4 dla każdej strefy, dnia i godziny oraz data aktualizacji | folder `strona` |
| `osiedla-granice.json` (od 1.9.0) | uproszczone granice 48 osiedli (ok. 50 KB, dokładność ok. 10 m) do nazwy osiedla na kafelkach | folder `strona` |
| Transitous | pociągi pasażerskie na żywo (rozkład + opóźnienia) | api.transitous.org, bez klucza |
| `przejazdy.json` (od 1.9.0) | 63 przejazdy kolejowe na drogach dla aut i uproszczone tory we Wrocławiu (ok. 15 KB, z OpenStreetMap; odświeżany skryptem `przejazdy2json.py`) | folder `strona` |

### PWA: czym jest i jak działa (od 1.5.0)

PWA (Progressive Web App) to strona internetowa, którą telefon może zainstalować jak aplikację: dostaje ikonę na ekranie głównym, otwiera się na pełnym ekranie bez paska przeglądarki i ma zapisaną kopię w telefonie. Nie wymaga sklepu z aplikacjami ani opłat.

- `manifest.webmanifest`: nazwa „Róża kierunków Taxi”, krótka nazwa „Róża Taxi”, kolory i ikony: róża 8 kierunków w kolorach tras z żółtym pasem „TAXI” (osobna wersja „maskable” z rysunkiem w bezpiecznym kole 80%).
- `sw.js` (service worker): mały program przeglądarki działający w tle strony. Zasada „najpierw sieć”: zawsze pobiera najnowszą wersję z Netlify, a kopię zapisuje w telefonie. Bez internetu otwiera ostatnią zapisaną wersję (trasy i mapa i tak wymagają internetu). Zapytań do Google nie zapisuje i nie zmienia.
- Aktualizacja: nowa wersja wgrana na hosting działa od następnego otwarcia aplikacji z internetem.
- iPhone bierze ikonę z `apple-touch-icon.png` w chwili dodawania do ekranu początkowego; zmiana ikony wymaga usunięcia i ponownego dodania aplikacji.

### Gdzie aplikacja przechowuje dane (stan 1.9.0)

Aplikacja **nie ma serwera ani bazy danych** i niczego nie wysyła poza zapytaniami do Google Maps (oraz, przy włączonej warstwie rogatek, zapytaniami o pociągi i tory dla obszaru Wrocławia). Dane trzyma w dwóch miejscach na telefonie:

| Miejsce | Co tam jest | Jak długo | Czego nie przetrwa |
| --- | --- | --- | --- |
| **Pamięć robocza** (zmienne JavaScript, np. `last`, `last.fans`) | wynik ostatniego „Sprawdź teraz”, zapamiętane szczegółowe trasy kafelków | do zamknięcia karty lub odświeżenia strony; od 1.9.0 kopia w `lastResult` przywraca je po ponownym otwarciu (do 12 h) | nowego pomiaru (szczegóły są wtedy czyszczone celowo, bo dotyczą starego pomiaru) |
| **Pamięć przeglądarki** (localStorage) | ustawienia, klucz API, liczniki: doba (`usage`), miesiąc z przyczynami zużycia (`usageMonth`), historia miesięcy z kosztem (`usageHist`), kopia harmonogramu popytu (`demandCache`), od 1.9.0: ostatni wynik (`lastResult`), własne adresy (`customDest`) | na stałe, także po zamknięciu i restarcie telefonu | wyczyszczenia danych przeglądarki, zmiany przeglądarki lub telefonu, trybu prywatnego |
| **Pamięć service workera** (Cache Storage) | kopia plików aplikacji (PWA) | do następnej wersji | wyczyszczenia danych przeglądarki |

Wnioski:

- **Zestawienie kosztów nie resetuje się po restarcie aplikacji** i nie jest pobierane z Google. Każde zapytanie do Google zwiększa licznik zapisany w pamięci przeglądarki.
- Liczniki dotyczą **urządzenia i przeglądarki**, nie osoby. Dwie osoby na dwóch telefonach mają osobne liczniki, ale aplikacja nie wie, kim są, i nie widzi ich razem.
- Ostatni wynik i jego szczegółowe trasy są ważne tylko dla tamtego pomiaru (korki szybko się zmieniają), dlatego po przywróceniu mają dopisek „sprzed X min”, a kafelki starsze niż 10 min są lekko przygaszone. Nowe „Sprawdź teraz” je zastępuje.
- Klucz API i liczniki nie znikają po odświeżeniu strony. Znikają tylko po wyczyszczeniu danych przeglądarki albo w trybie prywatnym (incognito), który niczego nie zapamiętuje.
- Konta użytkowników z zapisem danych na wielu urządzeniach (Firebase) są zaakceptowane i zaplanowane: `POMYSLY.md`, punkt 1.

## 5. Konfiguracja infrastruktury (stan dla wersji 1.10.0)

### Google Cloud

| Ustawienie | Wartość |
| --- | --- |
| Konto | konto administratora; **do przeniesienia na konto organizacji (dolnyslask.tech) po decyzji Zarządu** |
| Projekt | projekt Google Cloud aplikacji (identyfikator zna administrator) |
| Konto rozliczeniowe | do ustalenia przy przeniesieniu (decyzja Zarządu) |
| Włączone usługi | Maps JavaScript API, Routes API, Geocoding API |
| Klucz API: ograniczenie stron | adres aplikacji z `/*` na końcu, np. `https://<adres-aplikacji>/*`. **Po zmianie hostingu dopisz nowy adres**, inaczej Google odrzuci klucz |
| Klucz API: ograniczenie usług | tylko 3 usługi powyżej |
| Limit Routes API | „Directions - ComputeRoutes per request quota per day” = **400** (od 2026-11-28, podniesiony na potrzeby pracy). **Granica darmowa: 160** (5000 ÷ 31, sekcja 8); zmiana: https://console.cloud.google.com/apis/api/routes.googleapis.com/quotas?project=roza-kierunkow |
| Limit Geocoding API | „v3 requests per day” = **500** (od 2026-11-28, wcześniej 360; do 9 adresów na sprawdzenie, część z pamięci). **Granica darmowa: 320** (10 000 ÷ 31, sekcja 8); zmiana: https://console.cloud.google.com/apis/api/geocoding-backend.googleapis.com/quotas?project=roza-kierunkow |
| Budżet | „Roza limit”, 10 zł miesięcznie, alerty mailowe przy 50%, 80%, 100% (tylko powiadamia, nie blokuje) |

Klucz API nie jest zapisany w tej dokumentacji ani w pliku `index.html`. Przechowuj go w menedżerze haseł.

### GitHub Pages (od 1.7.0)

| Ustawienie | Wartość |
| --- | --- |
| Adres | https://dolnyslask-tech.github.io/taxi-mapa-wroclaw/ |
| Wdrażanie | automatyczne: workflow `.github/workflows/pages.yml` publikuje folder `strona` po każdej zmianie w nim na `main` (ok. 1 minuty); można też uruchomić ręcznie w zakładce Actions |
| Koszt i limity | bez opłat dla publicznego repozytorium; miękki limit ok. 100 GB transferu miesięcznie, strona do 1 GB |
| Klucz Google Maps | **dopisz `https://dolnyslask-tech.github.io/*` do ograniczeń klucza** (Google Cloud → Dane logowania → klucz → Ograniczenia stron), inaczej mapa i trasy nie zadziałają; tryb demo i pociągi (Transitous) działają bez klucza |

### Netlify

| Ustawienie | Wartość |
| --- | --- |
| Projekt i adres | znane administratorowi; do przeniesienia na konto organizacji |
| Widoczność | publiczna (w pliku nie ma klucza, więc to bezpieczne) |
| Wdrażanie | „Drop new files”, przeciągnięcie folderu `strona` z repozytorium (tylko on, nigdy całe repozytorium) |
| Plan | Free; konta założone od 4.09.2025 rozliczają się kredytami (300 miesięcznie), starsze mają stary model (100 GB transferu); typ konta widać w panelu Netlify (sekcja 8) |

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

Po stuknięciu kafelka i „Szczegółowe trasy” aplikacja obraca wybrany kierunek (przy własnym adresie: kierunek do adresu i jego odległość) wokół miejsca pomiaru o 22,5° w lewo i 22,5° w prawo (stała `FAN_DEG`, od 1.3.0; wcześniej 15°) i wyznacza w tych kierunkach 2 dodatkowe punkty w tej samej odległości. Kierunki róży są co 45°, więc dodatkowe punkty leżą w połowie drogi do sąsiednich kierunków. Przykład dla kierunku 2 (45°): dodatkowe kierunki 22,5° i 67,5°. Każdy jest liczony dokładnie tak jak punkt główny: trasa z korkami, przycinanie według własnego kierunku (zasada 70% i 300 m), proporcjonalne przeliczenie dystansu i czasu, procent pozostałej trasy, ulica i osiedle. Panel pokazuje 3 warianty z czasem, dystansem, prędkością, korkiem i procentem trasy, a najszybszy dostaje ★. Na mapie warianty są liniami przerywanymi w kolorze kierunku, z kolejnymi wolnymi numerami tras (od 1.9.0; np. przy 8 kierunkach 9 i 10, przy jednym własnym adresie 10 i 11). Stuknięcie wiersza w panelu pogrubia trasę na mapie (bez przesuwania widoku). Te same numery są w „Nawiguj”. Od 1.10.0 warianty są też tymczasowymi kafelkami pod różą (`last.temp`, decyzja E1): bez nowych zapytań, do następnego „Sprawdź teraz” albo szczegółów innego kafelka; na mapie nadal linia przerywana. Wynik jest zapisany w pamięci (`last.fans`) do następnego pomiaru; zmiana nakładki kolorów przelicza kolory bez nowych zapytań. Jeśli w trakcie pobierania szczegółów wykonano nowy pomiar, stare szczegóły są odrzucane.

### Własne adresy docelowe (od 1.9.0)

1. Pole pod kafelkami i w szczegółach kierunku. „Dodaj” wyszukuje adres (1 zapytanie Geocoding) i zapisuje go w telefonie (`customDest`, do 3 adresów, stała `DEST_MAX`).
2. Jeśli jest już pomiar, aplikacja od razu liczy trasę z miejsca pomiaru do adresu (1 trasa). Potem każdy „Sprawdź teraz” liczy 8 kierunków + po 1 trasie na adres.
3. Trasa do własnego adresu nie jest przycinana (procent = 100%); osiedle, ulica, popyt, plakietki korka i rogatek liczone jak przy kierunkach. Kafelek ma numer 9–11 i własny kolor.
4. ✕ na kafelku usuwa adres (bez zapytań). Przyciski Google Maps i Waze pod polem otwierają nawigację do wpisanego tekstu bez dodawania kafelka (zwykłe linki, 0 zł).
5. **Dyktowanie (🎤):** rozpoznawanie mowy przeglądarki (`SpeechRecognition`, język polski). Działa w Chrome na Androidzie. Na iPhonie w teście 1.9.0 przycisk był, zgoda została udzielona, ale wynik nie przyszedł (ograniczenie Safari w aplikacji z ekranu głównego). Od 1.10.0 (decyzja E4, próba naprawy): jeden końcowy wynik zamiast wyników pośrednich, koniec po 9 s, komunikat z kodem przyczyny i otwarcie klawiatury, której mikrofon działa zawsze.

### Kompas (od 1.9.0)

Przycisk 🧭 w środku róży włącza czujnik kierunku telefonu (`deviceorientation`; iPhone: `webkitCompassHeading` po zgodzie na „Ruch i orientację”). Strzałka w środku róży obraca się w stronę, w którą skierowana jest góra telefonu, a kafelek kierunku najbliższego temu azymutowi dostaje białą poświatę. Bez internetu i bez kosztów. W aucie kompas bywa niedokładny o 10–30° (metal, uchwyt z magnesem).

### Nawiguj (od 1.6.0)

Przyciski są w barwach aplikacji (Google Maps niebieski `#1A73E8`, Waze błękitny `#33CCFF`) z prostymi, własnymi ikonami (pinezka, strzałka nawigacji, kompas). Oryginalnych logo aplikacji nie używamy.

W szczegółach kafelka blok „Nawiguj” ma przyciski **Google Maps** (`https://www.google.com/maps/dir/?api=1&destination=SZER,DŁ&travelmode=driving`) i **Waze** (`https://waze.com/ul?ll=SZER%2CDŁ&navigate=yes`) z punktem docelowym kafelka (koniec trasy Google, `r.to`). Po pobraniu szczegółowych tras są osobne wiersze dla punktu głównego oraz L i P. Na Androidzie jest też „Inna aplikacja” (link `geo:`), który pokazuje systemowy wybór nawigacji. To zwykłe linki: aplikacja nie wysyła żadnych zapytań do Google Maps Platform, a trasę liczy już wybrana nawigacja, więc może się różnić od trasy w Róży.

### Zamknięte rogatki (od 1.6.0 pilotaż na ul. Ibn Siny Awicenny, od 1.9.0 cały Wrocław)

1. **Włączanie:** dwie warstwy na tych samych danych: „Pociągi na żywo” (same pociągi na mapie) i „Zamknięte rogatki” (prognoza zamknięć, panel, plakietki; do 1.8.0 „Pociągi i rogatki Awicenny”, wtedy razem z pociągami). Obie domyślnie wyłączone, wybór jest zapamiętany (decyzja D16). Przy samych rogatkach na mapie widać tylko pociągi zbliżające się do przejazdów. W nocy (zwykle ok. 1:00–4:30) Transitous nie ma pociągów pasażerskich: panel pokazuje wtedy komunikat, a pociągi i zamknięcia pojawiają się same, gdy ruszą (sprawdzone 01.12.2026 o 1:27: 0 pociągów). Każde włączenie od razu pobiera pociągi; potem co 2 min (stała `TRAIN_REFRESH`), tylko gdy aplikacja jest na ekranie. Po wyłączeniu nic nie jest pobierane.
2. **Źródło:** Transitous (`api.transitous.org/api/v1/map/trips`), otwarte API bez klucza, które łączy rozkłady pociągów z opóźnieniami (dane PKP Polskie Linie Kolejowe S.A. ze zbioru Polish Trains, CC BY 4.0). Zapytanie obejmuje Wrocław i okolice (`TRAIN_BBOX`), od 2 min wstecz do 30 min naprzód (`TRAIN_AHEAD_MIN`), poziom szczegółów 8 (`TRAIN_ZOOM`): Transitous zwraca wtedy tylko pociągi i autokary, a aplikacja odrzuca autokary. Ok. 0,5 MB na pobranie (bez kompresji).
3. **Pozycje pociągów:** Transitous podaje odcinki kursów (geometria, odjazd i przyjazd z opóźnieniem). Telefon co 5 s wylicza pozycję proporcjonalnie do czasu. To nie GPS: pociąg na mapie może się różnić od rzeczywistego o kilkaset metrów. Etykieta: skrót przewoźnika (od 1.9.0: KD = Koleje Dolnośląskie, IC = PKP Intercity, PR = POLREGIO; z danych Transitous albo z numeru linii, bez logo firm), numer linii (np. D6) i strzałka ▲ obrócona w kierunku jazdy; ramka przerywana = kurs bez danych na żywo (sam rozkład).
4. **Przejazdy:** od 1.9.0 stałe miejsca przejazdów są w pliku aplikacji `przejazdy.json`: 63 przejazdy kolejowe na **drogach dla aut** (bez dróg polnych, ścieżek, dróg prywatnych i wojskowych) leżące na **głównych torach** (bez bocznic i przejazdów tramwajowych), z nazwami ulic (55 z 63), oraz uproszczone tory. Plik powstał z OpenStreetMap (stan danych z 01.06.2026); odświeża go skrypt `przejazdy2json.py` na komputerze administratora raz na kilka miesięcy (Overpass API od 2026 r. odrzuca zapytania z przeglądarek, błąd 406). Przejazd na ul. Ibn Siny Awicenny (51,090774 N, 16,950911 E, przy stacji Wrocław Zachodni) jest opisany ręcznie z odcinkiem ulicy (`CROSSINGS_MANUAL`) i ma pierwszeństwo. Zamknięcia liczą się **na żywo** z pociągów Transitous. Dane: © autorzy OpenStreetMap, ODbL.
5. **Kiedy pociąg jest na przejeździe:** przy Awicenny aplikacja sprawdza, czy tor kursu przecina odcinek ulicy; przy przejazdach z OpenStreetMap, czy tor kursu przechodzi bliżej niż 40 m od punktu przejazdu (`XING_TRACK_NEAR`; na prawdziwym rozkładzie 01.12.2026, 7:00–8:00, tory pociągów mijały punkty przejazdów o 0–6 m, pociągi przejeżdżały przez 59 z 78 badanych przejazdów). Chwila przejazdu jest liczona proporcjonalnie do czasu odcinka. Pociągi z Mokronosu stają na stacji przed Awicenny, więc liczy się dopiero ich odjazd w stronę Grabiszyna.
6. **Okno zamknięcia (szacunek):** od 2,5 min przed przejazdem pociągu (przepisy: rogatki zamyka się 2 min przed pociągiem, +30 s zapasu; `XING_LEAD`) do 1 min po (`XING_TRAIL`). Okna bliższe niż 2 min łączymy w jedno (`XING_MERGE`), bo dróżnik nie podniesie rogatek między pociągami.
7. **Stany:** „prawdopodobnie zamknięty”, „możliwe zamknięcie” (do 5 min) i „brak pociągów pasażerskich w prognozie”. Aplikacja **nigdy nie pisze „otwarty”**, bo pociągów towarowych nie ma w danych.
8. **Kolory znaków przejazdów** (od 1.10.0, decyzja E2): zielony = w ciągu 30 min brak pociągów pasażerskich, żółty = pociąg w ciągu 30 min, czerwony = zamknięcie trwa albo zacznie się w ciągu 5 min, szary = brak danych o pociągach. Dlatego warstwa „Tory i przejazdy” sama pobiera pociągi z Transitous co 2 min (jak rogatki). Zielony **nie gwarantuje** otwartych rogatek: pociągów towarowych nie ma w danych (dopisek w legendzie).
8a. **Na mapie:** warstwa **„Tory i przejazdy”** (osobny przełącznik, domyślnie włączona, bez internetu poza samym plikiem): tory kolejowe (cienkie szaroniebieskie linie z poprzecznymi kreskami) i znaki przejazdów (mały biały znak z czerwonym ✕, od przybliżenia 12; nazwa ulicy od przybliżenia 15). Warstwa „Zamknięte rogatki” dodaje przejazdy prawdopodobnie zamknięte (czerwony ✕) albo możliwie zamknięte (żółty ✕) z godzinami, i pociągi w ruchu. Pod mapą panel: tylko przejazdy, przez które w ciągu 30 min przejedzie pociąg (najbliższe 6), zbliżające się pociągi, liczba przejazdów, czas danych, transfer, źródła i zastrzeżenie.
9. **Kafelki:** jeśli trasa kafelka przechodzi w odległości do 30 m od przejazdu (`XING_ROUTE_NEAR`), aplikacja liczy czas dojazdu do przejazdu przy wyjeździe teraz (część trasy × czas trasy) i sprawdza, czy przejazd będzie wtedy zamknięty. Plakietka u góry kafelka pokazuje wynik i możliwe czekanie; przy kilku przejazdach na trasie najważniejszy (zamknięty przed możliwym, potem najbliższy). Kafelki bez przejazdu na trasie nie mają plakietki. Czas trasy i kolejność kafelków się nie zmieniają (zasada bez mnożników).
10. **Pociąg zbliżający się do przejazdu:** gdy pociąg jedzie już odcinkiem prowadzącym przez przejazd (jest na mapie przed przejazdem), aplikacja liczy z jego pozycji na mapie odległość po torze do przejazdu i szacowaną godzinę przejazdu. Panel pokazuje np. „Zbliża się: KD D6 → Jelenia Góra: 1,8 km do przejazdu Awicenny, przejazd ok. 16:47 (za 2 min), rogatki ok. 16:44–16:48” (do 4 pociągów). Ten pociąg jest na mapie wyróżniony na żółto, a przy znaku przejazdu widać godziny zamknięcia. Ręcznych pomiarów nie robimy (usunięte 30.11.2026).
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

Wszystkie ustawienia zapisują się tylko w przeglądarce danego urządzenia (localStorage). Nic nie trafia na Netlify.

Zmiany zapisuje przycisk **Zapisz**, a pod nim pojawia się komunikat „Zapisano. Kolor kafelków, czcionka i kolor stref zmieniają się od razu, odległość działa przy najbliższym „Sprawdź teraz””. Wybór czcionki i koloru stref z listy od razu pokazuje podgląd. Numer wersji jest od 1.9.0 na samym dole strony. Zapis **nie** pobiera danych i nie zużywa zapytań: nowa odległość działa przy najbliższym „Sprawdź teraz”, a nowy kolor kafelków od razu przemalowuje ostatni wynik. Jedyne automatyczne zapytania wykonuje odświeżanie automatyczne, jeśli je włączysz.

**Odświeżanie automatyczne:** do wyboru co 30 minut, co godzinę, co 3, 6, 12 albo 24 godziny. Aplikacja co minutę sprawdza, czy od ostatniego pomiaru minął wybrany czas, i wtedy pobiera dane. Działa tylko przy otwartej aplikacji: przy zablokowanym ekranie albo zamkniętej aplikacji nic się nie pobiera, a po powrocie zaległe odświeżenie wykonuje się od razu. Każde odświeżenie zużywa 8 zapytań, tak jak „Sprawdź teraz”.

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
| `lyrDemand`, `lyrOs`, `lyrBike`, `lyrSat`, `lyrTrain` | warstwy mapy: strefy popytu, nazwy osiedli (od 1.9.0), trasy rowerowe, widok satelitarny, zamknięte rogatki (1/0); `lyrTransit` (komunikacja) usuwany przy starcie 1.9.0 | `1`, `1`, `0`, `0`, `0` |
| `zoneColor` | kolor stref popytu: `violet`, `teal`, `blue`, `amber` (od 1.9.0) | `violet` |
| `customDest` | własne adresy docelowe (do 3): nazwa i punkt (od 1.9.0) | brak |
| `lastResult` | ostatni pomiar z trasami i szczegółami, przywracany po otwarciu (do 12 h; od 1.9.0) | — |
| `lyrRail` | warstwa „Tory i przejazdy” (1/0, od 1.9.0) | `1` |
| `lyrTrains` | warstwa „Pociągi na żywo” (1/0, od 1.9.0) | `0` |
| `demandLocal` | harmonogram wgrany w panelu „Dane popytu” (tylko ten telefon), z datą zmiany pliku | — |
| `demandCache` | ostatni poprawnie pobrany harmonogram, jego data aktualizacji i czas pobrania | — |
| `usage` | zużycie z bieżącej doby Google: trasy `r`, adresy `g`, wczytania mapy `map`, otwarcia aplikacji `open` | — |
| `usageMonth` | zużycie w bieżącym miesiącu (`mo`), data początku liczenia (`since`) i przyczyny zużycia (`by`, od 1.5.0) | od pierwszego uruchomienia 1.2.0 |
| `usageHist` | poprzednie miesiące z szacowanym kosztem w USD (do 12) | — |

Wybrane ręcznie miejsce pomiaru **nie** jest zapisywane jako ustawienie: po zamknięciu aplikacji kolejne „Sprawdź teraz” liczy z GPS (przywrócony ostatni wynik pokazuje jednak, skąd był pomiar). To celowe, żeby kierowca nie liczył tras z nieaktualnego miejsca.

Wyczyszczenie danych przeglądarki usuwa ustawienia. Wtedy trzeba ponownie wkleić klucz.

## 8. Koszty i limity

| Usługa | Zużycie | Darmowa pula miesięcznie | Cena ponad pulę |
| --- | --- | --- | --- |
| Routes API, z korkami (taryfa Pro) | 8 zapytań na sprawdzenie (+1 na każdy własny adres, do +3), +2 na „Szczegółowe trasy”, +1 przy dodaniu adresu | 5000 | 10 USD za 1000 |
| Geocoding API | do 9 zapytań na sprawdzenie, do 2 na szczegóły, 1 na wyszukanie adresu (mniej dzięki pamięci) | 10 000 | 5 USD za 1000 |
| Maps JavaScript API (mapa) | 1 wczytanie przy otwarciu aplikacji (przy pierwszym pomiarze albo przy przywróceniu ostatniego wyniku) | 10 000 | 7 USD za 1000 |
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
- Każde sprawdzenie ponad pulę kosztuje ok. 0,08 USD za trasy (ok. 30 groszy) plus ewentualne adresy ponad ich pulę. Najpierw pokrywa to ewentualne saldo przedpłaty, potem karta podpięta do konta rozliczeniowego.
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
2. **Google Maps Platform (płaci administrator):** pozycje 1–3: trasy z korkami, adresy, wczytania mapy z warstwą korków. Przy każdej: usługa i taryfa, zużycie, darmowa pula, procent puli z paskiem (zielony; pomarańczowy od 80%; czerwony ponad pulę), ilość płatna × cena, koszt pozycji oraz **„Na co”**: przyczyny zużycia, np. „Sprawdź teraz 120 · odświeżanie automatyczne 40 · szczegółowe trasy 10”.
3. **Zapis danych, automaty i hosting (bez opłat w darmowych limitach):** pozycje 4–14 z limitami do pilnowania:
    - 4. Zapis danych: dziś pamięć telefonu; po wdrożeniu kont Firebase (plan Spark): dziennie 50 000 odczytów, 20 000 zapisów, 20 000 usunięć, 1 GiB miejsca, do 50 000 aktywnych użytkowników miesięcznie,
    - 5. Dziennik zużycia kluczy (Apps Script + Arkusz Google, zaplanowany),
    - 6. Licznik Google (Cloud Monitoring, zaplanowany),
    - 7. Hosting aplikacji (Netlify): zużycia nie da się zmierzyć w aplikacji, więc pozycja opisuje limity i pokazuje szacunek dla tego urządzenia (otwarcia aplikacji × ok. 60 KB),
    - 8. Prognoza popytu i strefy na mapie (od 1.6.0): 0 zł; pliki `popyt.json` i `strefy.geojson` (ok. 4,5 KB) pobierane z Netlify najwyżej raz na godzinę, wliczone w hosting; strefę i kolory liczy telefon, strefy nie zwiększają liczby wczytań mapy,
    - 9. Pociągi na żywo i zamknięte rogatki (Transitous, od 1.6.0): 0 zł, bez klucza; licznik pobrań i megabajtów danych komórkowych na tym urządzeniu,
    - 10. Osiedla na kafelkach, kompas i dyktowanie (od 1.9.0): plik `osiedla-granice.json` i czujniki telefonu, 0 zł,
    - 11. Tory i przejazdy (OpenStreetMap, od 1.9.0): plik aplikacji `przejazdy.json`, 0 zł, bez zapytań z telefonu,
    - 12. Nawigacja z kafelka i do własnego adresu (od 1.6.0): zwykłe linki do Google Maps i Waze, 0 zł, bez zapytań z klucza Róży,
    - 13. Czcionki (Google Fonts, wybrana czcionka),
    - 14. Liczenie zużycia i kosztów (w aplikacji).
4. **Chmurka „Co to za koszt?”** przy każdej pozycji: rozwijany, drobny opis, kto dostarcza usługę, za co się płaci, ile jest gratis i ile kosztuje ponad pulę. Zbudowana na zwykłym elemencie rozwijanym (`details`), więc działa dotykiem na telefonie i z czytnikiem ekranu.
5. **Razem w tym miesiącu** w USD i w przybliżeniu w złotych, **prognoza** na koniec miesiąca (zużycie ÷ dni liczenia × dni do końca), zużycie z bieżącej doby z granicą darmową 160 tras, historia 3 ostatnich miesięcy, link do Płatności w Google Cloud.
6. **„Jak działa ta aplikacja i kto za co płaci”:** rozwijany opis silnika narzędzia: Netlify → telefon → Google Maps Platform → (wkrótce) Firebase i Arkusz, oraz zasady: bez AI, bez reklam, bez sprzedaży danych, jawne koszty.

**Przyczyny zużycia** (zapisywane przy każdym zapytaniu): trasy: „Sprawdź teraz”, „odświeżanie automatyczne”, „szczegółowe trasy”, „pomiar z wyszukanego adresu”, „pomiar z punktu na mapie”, „własny adres docelowy”; adresy: „adres miejsca pomiaru”, „ulice i osiedla na kafelkach”, „wyszukanie adresu”; mapa: „otwarcie mapy”; otwarcia aplikacji: „otwarcie aplikacji”.

**Ostrzeżenia** na ekranie głównym, po każdym sprawdzeniu i szczegółowych trasach:

- od 80% darmowej puli: „Uwaga: zużyto 82% darmowej puli na listopad (trasy: 4100 z 5000). To ok. 112 sprawdzeń bez kosztów.”,
- ponad pulę: „Darmowa pula na listopad wyczerpana (trasy: 5280 z 5000). Każde kolejne zapytanie jest płatne. Szacowany koszt w tym miesiącu: …”.

Parametry w kodzie: `SERVICES` (pule, ceny, opisy), `OTHER_ITEMS` (pozycje bez opłat i ich limity), `WARN_SHARE` = 0,80, `FREE_ROUTES_DAY` = 160, `USD_PLN` = 3,7 (kurs przybliżony, do okresowej aktualizacji), `PAGE_KB` = 60. Liczniki dotyczą jednego urządzenia i są szacunkiem; rozstrzygają dane w Google Cloud.

### Usługi bez opłat: limity i co się dzieje po ich przekroczeniu

| Usługa | Darmowy limit | Po przekroczeniu | Uwagi |
| --- | --- | --- | --- |
| Netlify (plan Free, model kredytowy) | 300 kredytów miesięcznie: wgranie nowej wersji 15, 1 GB pobrań 20, 10 000 żądań 2 | wszystkie strony konta **pauzują do końca miesiąca**; rachunku nie ma, na planie Free nie da się dokupić kredytów | aplikacja waży ok. 60 KB, więc 1 GB to ok. 17 000 otwarć; realne ryzyko to dopiero ok. 20 wgrań w miesiącu. Netlify przestaje być darmowy tylko wtedy, gdy samodzielnie wybierzesz płatny plan (Personal 9 USD miesięcznie) |
| Firebase (plan Spark, zaplanowany) | dziennie 50 000 odczytów, 20 000 zapisów, 20 000 usunięć; 1 GiB; logowanie 50 000 aktywnych użytkowników miesięcznie; e-maile: 1000 weryfikacji i 150 resetów hasła dziennie | usługa zwraca błąd do następnego dnia (np. `RESOURCE_EXHAUSTED`); **rachunku nie ma**, dopóki projekt nie ma podpiętej płatności | dopiero po przejściu na plan Blaze: odczyty ok. 0,03–0,06 USD za 100 000, zapisy ok. 0,09–0,18 USD za 100 000, miejsce ok. 0,15–0,18 USD za GiB miesięcznie |
| Apps Script (zaplanowany dziennik zużycia) | 90 minut pracy automatów dziennie, 20 000 pobrań adresów dziennie, 6 minut na jedno uruchomienie, 20 automatów na skrypt | automat czeka do resetu (24 h od pierwszego użycia) | „90 minut” to łączny czas pracy wszystkich automatów administratora w dobie, a nie czas przetwarzania jednego zadania; dziennik zużyje ok. 1–12 minut |
| Cloud Monitoring (zaplanowany) | 1 mln odczytanych szeregów miesięcznie | 0,50 USD za milion | dziennik zużyje kilka tysięcy, czyli praktycznie nigdy nie przekroczymy limitu |
| Google Fonts | bez limitu | — | czcionka systemowa w ogóle nie łączy się z Google |

## 9. Czas działania

Wynik pojawia się zwykle 2–5 s po naciśnięciu przycisku (szacunek): GPS 1–3 s (do 15 s przy słabym sygnale), wczytanie Google Maps 1–2 s tylko przy pierwszym sprawdzeniu, trasy 1–2 s, adresy po trasach ok. 0,5 s, rysowanie poniżej 1 s.

## 10. Bezpieczeństwo i prywatność

- Klucz API jest tylko w pamięci przeglądarki telefonu i w menedżerze haseł. Nie wklejaj go na czat, do dokumentów ani do plików.
- Klucz działa tylko na adresie strony z Netlify i tylko dla 3 usług. Dzienne limity blokują koszty.
- Lokalizacja nie jest nigdzie zapisywana. Trafia tylko do Google w zapytaniach o trasy i adresy. Przypisanie punktu do strefy popytu odbywa się w telefonie.
- Czcionka systemowa (domyślna) sprawia, że przy otwarciu aplikacji telefon nie łączy się z Google Fonts w sprawie czcionki aplikacji (nazwy osiedli na mapie nadal używają kroju Oswald z Google Fonts).
- Warstwy „Tory i przejazdy”, „Pociągi na żywo” i „Zamknięte rogatki” (gdy włączone) łączą się z Transitous: serwer widzi adres IP telefonu i obszar Wrocławia, ale nie lokalizację użytkownika ani trasy. Tory i przejazdy są w pliku aplikacji.
- Własne adresy docelowe i ostatni wynik są zapisane tylko w pamięci tego telefonu. Dyktowanie używa rozpoznawania mowy przeglądarki (w Chrome nagranie przetwarza Google).
- Repozytorium nie zawiera kluczy, haseł, adresów skryptów administratora ani danych osobowych. Plik `.gitignore` blokuje m.in. `.env`.
- Konta i płatności: przeniesienie na konta Dolnośląskiego Laboratorium Nowych Technologii wymaga decyzji Zarządu (sekcja 16).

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
- Prognoza popytu to średnia z harmonogramu, a nie popyt na żywo. Wydarzenia (mecze, koncerty) ją zaburzają.
- Rogatki to szacunek: bez pociągów towarowych i manewrów, z dokładnością kilku minut. Przy przejazdach z OpenStreetMap przejazd pociągu jest wykrywany po odległości toru od przejazdu (40 m), więc przy węzłach kolejowych możliwe są fałszywe alerty. Jakość zależy od danych OSM (nazwy ulic, brakujące przejazdy) i od tego, jak świeży jest plik `przejazdy.json`. Transitous to usługa społecznościowa bez gwarancji dostępności. Pozycje pociągów na mapie są wyliczone, nie z GPS. Przewoźnik jest ustalany z danych albo z numeru linii i może być pusty.
- Kompas w aucie bywa niedokładny (metal, uchwyt z magnesem); na iPhonie wymaga zgody na czujniki ruchu.
- Dyktowanie działa tylko w przeglądarkach z rozpoznawaniem mowy (Chrome na Androidzie); na iPhonie zostaje mikrofon klawiatury.
- Osiedle na kafelku pochodzi z uproszczonych granic (ok. 10 m): punkt tuż przy granicy może trafić do sąsiedniego osiedla.
- Przełączanie się z aplikacji Uber zajmuje część z 10 sekund. Dlatego lepiej sprawdzać z wyprzedzeniem albo używać podzielonego ekranu (Android).

## 12. Rozwiązywanie problemów

| Objaw | Przyczyna | Co zrobić |
| --- | --- | --- |
| „Google odrzucił klucz” | błędny klucz, wyłączona usługa, zły adres w ograniczeniu, świeżo zmienione ograniczenie | wklej sam klucz (od `AIza`), odczekaj 5 min; w konsoli przeglądarki (F12, Console) sprawdź nazwę błędu `…MapError` |
| „Wyczerpany dzienny limit tras…” albo kafelek „limit dzienny” | zużyty dzienny limit tras ustawiony w Google Cloud (obecnie 400) | poczekaj do resetu ok. 9:00 czasu polskiego albo podnieś limit w Google Cloud (pamiętając o kosztach) |
| Kafelek „!” i „błąd Google, sprawdź ponownie” | chwilowy błąd po 3 próbach | naciśnij „Sprawdź teraz” ponownie |
| „Google nie zwrócił tras” | wyłączone Routes API | sprawdź usługę w Google Cloud |
| Brak własnych nazw osiedli na mapie (widać tylko nazwy z Google) | na Netlify nie ma pliku `osiedla.json` | na Netlify przeciągnij **cały folder** `strona` (oba pliki), a nie sam `index.html` |
| „Brak zgody na lokalizację” | przeglądarka zablokowała lokalizację | zezwól stronie na lokalizację w ustawieniach przeglądarki |
| Kafelek ✕ „brak drogi” | punkt bez dojazdu | zmień odległość w Ustawieniach |
| Brak nazw ulic | Geocoding wyłączony albo wyczerpany limit | sprawdź usługę i limit „v3 requests per day” |
| „…mapy nie udało się narysować (…)” | błąd rysowania mapy | przepisz tekst z nawiasu i zgłoś przy aktualizacji |
| „Uwaga: zużyto …% darmowej puli” | w tym miesiącu zużyto ponad 80% darmowej puli | ogranicz sprawdzenia albo przyjmij niewielki koszt; zajrzyj do panelu „Koszty i zużycie” |
| „Darmowa pula … wyczerpana” | każde kolejne zapytanie w tym miesiącu jest płatne | sprawdź szacowany koszt w panelu; aby zatrzymać koszty, ustaw w Google Cloud limit tras 160 (sekcja 8) |
| Liczniki w aplikacji różnią się od Google Cloud | używasz klucza na kilku urządzeniach albo liczniki zaczęły liczyć w trakcie miesiąca | rozstrzygają dane w Google Cloud |
| Mail z alertem budżetu | pojawił się koszt | sprawdź w Płatnościach, która usługa, i czy limity są zapisane |
| „Nie znalazłem tego adresu” | Google nie rozpoznał wpisanego adresu | dopisz miasto, np. „Legnicka 50, Wrocław” |
| Stuknięcie mapy nic nie robi | tryb wskazywania nie jest włączony | stuknij środek róży, potem „Wskaż punkt na mapie” (mapa dostaje niebieską ramkę); po stuknięciu potwierdź adres przyciskiem „Zapisz” |
| Klucz API „znika” po odświeżeniu | tryb prywatny (incognito) albo wyczyszczone dane przeglądarki; zwykłe odświeżenie klucza nie usuwa | otwórz aplikację w zwykłym trybie, najlepiej z ikony PWA, i wklej klucz ponownie |
| Brak paska popytu na kafelkach | brak plików `strefy.geojson` lub `popyt.json` na Netlify albo błędny adres w panelu „Dane popytu” | wgraj cały folder `strona`; w panelu „Dane popytu” zostaw puste pole adresu harmonogramu |
| Na kafelku ogólna nazwa (np. „Fabryczna”) zamiast osiedla | brak pliku `osiedla-granice.json` na serwerze albo punkt poza Wrocławiem | wgraj cały folder `strona` |
| Ikona na ekranie głównym to litera „R” | ikonę dodano jako zwykły skrót albo przed wersją z ikonami (iPhone zapamiętuje ikonę przy dodaniu) | usuń ikonę i dodaj aplikację ponownie (Android: ⋮ → „Zainstaluj aplikację”; iPhone: Udostępnij → „Do ekranu początk.”) |
| Dyktowanie (🎤) nie wpisuje adresu | iPhone często nie pozwala aplikacji z ekranu głównego na rozpoznawanie mowy; kod przyczyny jest w komunikacie | użyj mikrofonu na klawiaturze (aplikacja sama ją otwiera); sprawdź Ustawienia → Siri oraz Ogólne → Klawiatura → Dyktowanie |
| Brak przycisku 🎤 przy adresie | przeglądarka nie obsługuje rozpoznawania mowy (częste na iPhonie) | użyj mikrofonu na klawiaturze telefonu |
| Kompas nie reaguje albo pokazuje zły kierunek | brak zgody na czujniki (iPhone), brak czujnika albo zakłócenia w aucie | iPhone: Ustawienia → Safari → Ruch i orientacja; skalibruj kompas ruchem „ósemki”; sprawdzaj poza autem |
| Panel rogatek: „Brak pliku przejazdy.json…” | plik nie trafił na serwer | wgraj cały folder `strona`; do tego czasu działa przejazd Awicenny |
| Brak przejazdu, który znam, albo stary przejazd na mapie | plik `przejazdy.json` z nieaktualnych danych OSM | uruchom `python przejazdy2json.py ../strona/przejazdy.json` w folderze `narzedzia` i wgraj folder `strona` |
| Znaki przejazdów szare | brak danych o pociągach (Transitous nie odpowiada albo brak internetu) | poczekaj 2 min albo sprawdź internet |
| Po otwarciu widać stary wynik | to celowe (od 1.9.0): ostatni pomiar z godziną „sprzed X min” | naciśnij „Sprawdź teraz”, żeby pobrać świeże dane |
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
| Po wgraniu nowej wersji telefon pokazuje starą | aplikacja była otwarta bez internetu albo nie zamknięta | zamknij aplikację całkowicie i otwórz ponownie z internetem |

## 13. Pliki projektu (repozytorium)

Kod i dokumentacja są w repozytorium `dolnyslask-tech` na GitHubie. Kopia robocza powstaje przez `git clone`.

```
roza-kierunkow/
├─ strona/                ← tylko ten folder trafia na hosting (wszystko w nim jest publiczne)
│  ├─ index.html           aplikacja (wersja w stałej APP_VERSION)
│  ├─ osiedla.json         nazwy i punkty podpisów osiedli Wrocławia
│  ├─ osiedla-granice.json granice 48 osiedli (nazwa osiedla na kafelkach, od 1.9.0)
│  ├─ przejazdy.json       przejazdy kolejowe na drogach i tory z OpenStreetMap (od 1.9.0)
│  ├─ strefy.geojson       4 strefy popytu
│  ├─ popyt.json           harmonogram popytu (strefa × dzień × godzina, skala 1–4)
│  ├─ manifest.webmanifest PWA: nazwa i ikony aplikacji
│  ├─ sw.js                PWA: kopia aplikacji w telefonie
│  └─ icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png   ikony
├─ dokumentacja/          ← nigdy na hosting
│  ├─ DOKUMENTACJA.md      ta dokumentacja, zawsze aktualna
│  ├─ CHANGELOG.md         historia wszystkich zmian
│  └─ POMYSLY.md           większe pomysły i propozycje z researchem
├─ narzedzia/
│  ├─ popyt2json.py        skrypt: punkty stref i CSV harmonogramu → strefy.geojson i popyt.json
│  ├─ ikony.py             skrypt: ikony aplikacji z napisem TAXI
│  ├─ osiedla2json.py      skrypt: granice osiedli → osiedla.json i osiedla-granice.json
│  ├─ przejazdy2json.py    skrypt: OpenStreetMap → przejazdy.json (raz na kilka miesięcy)
│  ├─ testy/               pliki testowe popytu (poprawny i błędny CSV)
│  └─ requirements.txt     biblioteki Pythona dla skryptów
├─ grafiki/               zrzuty ekranu i baner do README (tryb demo)
├─ .github/               szablon opisu pull requesta
├─ README.md
└─ .gitignore
```

| Plik | Opis |
| --- | --- |
| `strona/osiedla.json` | nazwy osiedli na mapie (publiczne dane miasta, można publikować) |
| `strona/strefy.geojson`, `strona/popyt.json` | strefy i harmonogram popytu; tworzy je `narzedzia/popyt2json.py` |
| `strona/manifest.webmanifest`, `sw.js`, ikony PNG | PWA; ikony można odtworzyć skryptem `narzedzia/ikony.py` |
| `narzedzia/osiedla2json.py` | tworzy `osiedla.json` i `osiedla-granice.json` z pliku `granice-osiedli.zip`: `python osiedla2json.py granice-osiedli.zip ../strona/osiedla.json ../strona/osiedla-granice.json` |
| `strona/osiedla-granice.json` | uproszczone granice 48 osiedli do nazw na kafelkach (publiczne dane miasta) |
| `narzedzia/przejazdy2json.py` | tworzy `przejazdy.json`: `python przejazdy2json.py ../strona/przejazdy.json` (Python 3, bez dodatkowych bibliotek, 1–5 min) |
| `strona/przejazdy.json` | przejazdy kolejowe na drogach i tory (publiczne dane OpenStreetMap, licencja ODbL) |
| `narzedzia/testy/popyt_test_*.csv` | pliki do testu wgrywania popytu |
| `granice-osiedli.zip` | dane źródłowe: granice osiedli z Geoportalu Wrocławia (https://geoportal.wroclaw.pl). **Nie jest w repozytorium** (`.gitignore`); pobierz go z Geoportalu, gdy trzeba odtworzyć `osiedla.json` |
| CSV harmonogramu popytu | plik źródłowy właściciela; **nie jest w repozytorium**, w repozytorium jest gotowy `popyt.json` |

Zasady:

- Na hosting trafia **tylko** folder `strona` (cały, ze wszystkimi plikami). Wszystko w nim staje się publiczne, dlatego dokumentacja leży obok, a nie w środku.
- Nowe wersje plików zastępują stare w tych samych miejscach. Historię przechowuje Git, więc nie twórz kopii typu `index (2).html`.
- Kluczy API, haseł i adresów skryptów administratora nie zapisujemy w repozytorium (sekcja 10).

## 14. Jak aktualizować narzędzie

Każda zmiana przechodzi przez te kroki:

1. **Numer wersji** według schematu `GŁÓWNA.FUNKCJE.POPRAWKI`:
    - poprawka błędu bez nowych funkcji: 1.0.0 → 1.0.1,
    - nowa funkcja albo zmiana działania: 1.0.0 → 1.1.0,
    - przebudowa, np. nowy dostawca danych albo serwer: 1.0.0 → 2.0.0.
2. **Branch:** każda zmiana na osobnym branchu od `main`, np. `funkcja/parkingi` albo `poprawka/licznik`. Na `main` nie pracujemy bezpośrednio.
3. **Kod:** zmiana w `strona/index.html` i nowy numer w stałej `APP_VERSION`.
4. **CHANGELOG.md:** nowy wpis na górze z datą, numerem wersji i listą zmian (dodano, zmieniono, poprawiono, usunięto). **Obowiązkowo przy każdej zmianie w kodzie.**
5. **DOKUMENTACJA.md:** aktualizacja wszystkich sekcji, których dotyczy zmiana, oraz numeru wersji i daty w nagłówku.
6. **POMYSLY.md:** aktualizacja, jeśli zmiana dotyczy pomysłu (np. wdrożenie albo nowa decyzja).
7. **Pull request:** opis zmiany według szablonu, recenzja i scalenie do `main`. Po scaleniu branch można usunąć.
8. **Wdrożenie:** po scaleniu do `main` GitHub Pages publikuje folder `strona` sam (sekcja 5). Na Netlify wgrywa się go ręcznie, jeśli jest używany. Wydaną wersję oznacz tagiem (release), np. `v1.10.0`.
9. **Test:** na telefonie zamknij i otwórz aplikację, w Ustawieniach sprawdź numer wersji i naciśnij „Sprawdź teraz”.

Przy zleceniu zmiany Claude'owi napisz: „Aktualizacja Róży kierunków: [opis]. Pracuj na nowym branchu, zaktualizuj kod, wersję, CHANGELOG i dokumentację, potem otwórz pull request”.

## 15. Pomysły i ich stan

Wszystkie pomysły, które padły podczas tworzenia narzędzia (do wersji 1.9.0). Szczegóły i research większych pomysłów: `POMYSLY.md`.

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
| Konta użytkowników (Firebase: logowanie Google i e-mail, panel administratora), osobne klucze API, dziennik zużycia każdego klucza w Arkuszu Google (z pomiarem czasu pracy automatów) | zaakceptowane, do wdrożenia | 0 zł; Firebase w osobnym projekcie bez płatności (F1-A, zaakceptowane 30.11.2026); `POMYSLY.md`, punkt 1 |
| Przyczyny zużycia, chmurki „Co to za koszt?”, opis działania aplikacji, pozycja „Zapis danych” i limity usług bez opłat | wdrożone (1.5.0) | jawność kosztów |
| Wybór czcionki aplikacji | wdrożone (1.5.0) | czcionka systemowa bez łączenia z Google |
| PWA (instalacja na ekranie głównym, ikona, kopia offline) | wdrożone (1.5.0) | 0 zł |
| Google Play (opakowanie PWA) i App Store | odłożone | `POMYSLY.md`, punkt 9 |
| BigQuery: prawdziwe pozycje rachunku | propozycja: później (D4) | 0 zł; potrzebne dopiero przy realnych kosztach; `POMYSLY.md`, punkt 2 |
| Zestawienie kosztów w czasie: wybór miesiąca, wykres dzienny, porównanie | propozycja (D5) | `POMYSLY.md`, punkt 3 |
| Warstwa „Korki na ulicach” (Google), z zielonymi odcinkami | wdrożone (1.4.0) | bez dodatkowych kosztów; ukrycie zielonych odcinków niemożliwe w tej warstwie; Waze for Cities niedostępny |
| Same korki (pomarańczowe i czerwone) na naszych trasach | odłożone do czasu znalezienia darmowej metody | wymaga droższego wariantu tras Google (Compute Routes Enterprise: 1000 darmowych zapytań miesięcznie, potem 15 USD za 1000); `POMYSLY.md`, punkt 4 |
| Parkingi w legendzie: oficjalne (dane miasta) i polecane przez moderatorów, znak białe „P” w niebieskim kółku | zaakceptowane, do wdrożenia | `POMYSLY.md`, punkt 5 |
| Fotoradary CANARD | odłożone | plik CSV z dane.gov.pl, aktualizacja co pół roku |
| Dodatkowe warstwy mapy: komunikacja miejska, trasy rowerowe, widok satelitarny | wdrożone (1.6.0) | bez dodatkowych kosztów |
| Ikona z napisem TAXI, nazwa „Róża Taxi” | wdrożone (1.6.0) | |
| Ceny paliw | odłożone | brak darmowego, legalnego źródła cen na stacjach; `POMYSLY.md`, punkt 6 |
| Prognoza popytu: pasek 1–4 na kafelku, 4 strefy, harmonogram z datą | wdrożone (1.5.0 mechanizm, 1.6.0 dane i skala 1–4) | 0 zł |
| Strefy popytu na mapie, przezroczystość wg popytu, plakietki stref | wdrożone (1.6.0) | 0 zł; granice do sprawdzenia na mapie Google po wgraniu |
| Aktualizacja popytu ze zdjęć przez AI, na przycisk administratora | ustalone (G1), do wdrożenia | `POMYSLY.md`, punkt 7 |
| Rogatki: szacowane zamknięcia przejazdu ul. Ibn Siny Awicenny (pilotaż), pociągi na żywo na mapie | wdrożone (1.6.0) na danych Transitous; pomiary w terenie usunięte w 1.7.0 (zastąpione szacunkiem z pozycji pociągu); klucz PKP PLK jako przyszłe, oficjalne źródło | 0 zł; `POMYSLY.md`, punkt 10 |
| Zamknięte rogatki dla całego Wrocławia, warstwa „Tory i przejazdy” (63 przejazdy na drogach), strzałka kierunku i przewoźnik na pociągach | wdrożone (1.9.0) | 0 zł; decyzje D11, D12, D15 |
| Przyciski „Nawiguj”: Google Maps, Waze, na Androidzie „Inna aplikacja” | wdrożone (1.6.0) | 0 zł; Yanosik nadal jako pomysł (`POMYSLY.md`, punkt 11) |
| Pozycje autobusów i tramwajów MPK na żywo | odłożone | otwarte dane Wrocławia, wymaga pośrednika |
| Warstwa „Komunikacja miejska” (Google) | usunięta (1.9.0) | ciemny styl mapy ukrywał linie; decyzja D9 |
| Znajomi obok i spotkania (akceptacje 0/2 → 2/2, czat, grupy) | propozycja: plan minimum „zaproszenie linkiem” bez serwera (D8) | pełna wersja wymaga kont i aplikacji natywnej; `POMYSLY.md`, punkt 8 |
| Wspólny licznik dla kilku urządzeń | propozycja | rozwiązuje go wariant B w `POMYSLY.md`, punkt 1 |
| Układ na pół ekranu (Android, podzielony ekran z Uberem) | pomysł | dopasowanie kafelków do połowy wysokości ekranu |
| Ostatni wynik po ponownym otwarciu (z godziną, bez zapytań) | wdrożone (1.9.0) | D1 |
| Własne adresy docelowe (do 3 kafelków), dyktowanie głosowe, nawigacja do wpisanego adresu | wdrożone (1.9.0) | D5, D6 |
| Osiedla na kafelkach z naszych granic, warstwa „Nazwy osiedli” | wdrożone (1.9.0) | 0 zł |
| Kompas w środku róży | wdrożone (1.9.0) | D13 |
| Plakietka korka, ★ przy najwyższej prędkości, „min”, białe napisy, numer wersji na dole | wdrożone (1.9.0) | D3, D4 |
| Stała szerokość wiązki tras, przygaszone trasy przy korkach | wdrożone (1.9.0) | D7, D8 |
| Wybór koloru stref popytu | wdrożone (1.9.0) | D14 |
| Wybór środka transportu: auto albo rower (trasy rowerowe Google) | odłożone (D10) | `POMYSLY.md` |
| Historia pomiarów do podejrzenia | pomysł (01.12.2026) | `POMYSLY.md` |
| Historia płynności ruchu (zapis pomiarów do arkusza, wnioski: kierunek × godzina × dzień tygodnia) | pomysł | pierwotna idea; Google Apps Script i Arkusz Google, analiza BI |
| Mapa płynności ruchu Wrocławia jako projekt organizacji pozarządowej | pomysł, niezatwierdzony | wymagałby decyzji zarządu organizacji, osobnego konta i celu statutowego; Google for Nonprofits oferuje kredyty na mapy |

### Analiza pomysłu: alert „strefa zielona” (niewdrożone)

- **Jak by działało:** w osobnej zakładce wybierasz kierunek do obserwowania (np. 3 Wschód, zakorkowany). Co kilka minut sprawdzana jest tylko ta jedna trasa. Gdy korek zniknie i kafelek zrobi się zielony, telefon dostaje powiadomienie, nawet przy zamkniętej aplikacji.
- **Przeszkoda techniczna:** strona w przeglądarce nie może sama działać w tle przy zablokowanym ekranie, szczególnie na iPhonie. Potrzebny jest mały serwer z harmonogramem (np. funkcje Netlify uruchamiane co 5 min) i powiadomienia push. Na iPhonie push działa dla stron dodanych do ekranu początkowego (iOS 16.4 i nowsze).
- **Koszt:** obserwowanie 1 kierunku co 5 min przez 8 godzin to 96 zapytań o trasy dziennie. Przy limicie 400 zostawia ok. 38 zwykłych sprawdzeń. Obserwowanie wszystkich 8 kierunków (768 zapytań dziennie) byłoby płatne.
- **Rekomendacja:** robić jako wersję 2.0.0 (serwer), obserwując 1 kierunek i z odstępem co najmniej 5–10 min.

## 16. Kluczowe decyzje i ich powody

| Decyzja | Powód |
| --- | --- |
| Kod w repozytorium organizacji `dolnyslask-tech` (od 2026-11-30, za zgodą prezesa) | wspólna historia zmian, recenzje i ciągłość pracy zespołu |
| Konta Google Cloud i hosting: dziś konto administratora, przeniesienie na konta organizacji **do decyzji Zarządu** | korzystanie z kont, płatności i kredytów organizacji pozarządowej wymaga celu statutowego i decyzji Zarządu (zobowiązania organizacji) |
| Google Maps zamiast TomTom | dane z mapy znanej kierowcom; darmowa pula wystarcza na ok. 625 sprawdzeń miesięcznie |
| Przedpłata w Google Cloud (jeśli wybrana metoda płatności jej wymaga) | wymóg Google dla niektórych metod płatności; kwota leży na koncie jako saldo i wraca przy zamknięciu konta |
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

## 17. Stan testów (wersja 1.10.0)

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
- [x] Wyszukanie adresu i wskazanie punktu na mapie działają (nowy adres w środku róży, nowe trasy).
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

### Test wersji 1.7.0 przed wdrożeniem (2026-11-30)

Symulowana przeglądarka z podstawionym Google i Transitous oraz Chrome (zrzuty ekranu); wszystkie wcześniejsze testy powtórzone: OK.

| Obszar | Wynik |
| --- | --- |
| Zbliżający się pociąg: odległość po torze i godzina przejazdu w panelu, wyróżnienie na mapie, godziny zamknięcia przy znaku przejazdu; awaria Transitous nie psuje aplikacji; wyłączenie zatrzymuje pobieranie | OK |
| Panele: 4 osobne (Ustawienia, Klucze API, Koszty i zużycie, Dane popytu), akordeon, stan w nagłówkach | OK |
| Dane popytu: plik CSV sprawdzony i użyty (data z pliku w czasie polskim), błędny plik odrzucony | OK |
| Ręczne pomiary rogatek usunięte (brak przycisków i zapisu) | OK |
| Hosting w zestawieniu kosztów: GitHub Pages albo Netlify | OK |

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
| Pomiary w terenie: zapis, porównanie z prognozą, podsumowanie; awaria Transitous nie psuje aplikacji; wyłączenie zatrzymuje pobieranie | OK |
| Prawdziwe dane Transitous (30.11.2026, z adresu aplikacji na Netlify; tak samo działa na github.io): CORS działa, 96% kursów z danymi na żywo, prognoza zamknięć Awicenny zgodna z rozkładem D6, D60 i KD | OK |
| Błąd dodatkowej warstwy nie przerywa rysowania mapy | OK |
| Manifest „Róża Taxi”, ikona TAXI czytelna w rozmiarze 48 px | OK |

### Lista kontrolna po wdrożeniu (wersje 1.2.0–1.7.0)

Na telefonie, z internetem:

- [ ] W Ustawieniach widać „Wersja 1.7.0”.
- [ ] Na GitHub Pages: klucz Google Maps działa (adres `https://dolnyslask-tech.github.io/*` dopisany do ograniczeń klucza).
- [ ] Instalacja PWA: „Zainstaluj aplikację” (Android) albo „Do ekranu początk.” (iPhone); ikona róży z napisem TAXI i nazwa „Róża Taxi”, aplikacja otwiera się na pełnym ekranie.
- [ ] Zestawienie kosztów: „liczone od 28.11”, 9 pozycji, chmurki rozwijają się dotykiem, koszt 0,00 USD.
- [ ] Po „Sprawdź teraz” trasy rosną o 8, a w „Na co” pojawia się „Sprawdź teraz 8”.
- [ ] Szczegółowe trasy: punkty L i P w połowie drogi do sąsiednich kafelków; ponowne otwarcie kafelka bez nowych zapytań.
- [ ] Pod mapą przełącznik „Korki na ulicach (Google)” z podpowiedzią; po włączeniu ulice dostają kolory ruchu; wybór zapamiętany.
- [ ] Czcionka: zmiana na „Atkinson Hyperlegible” i z powrotem na systemową.
- [ ] Rzeczywiste zużycie w Google Cloud (Routes API → Wskaźniki) nie mniejsze niż w aplikacji.
- [ ] 1 grudnia po ok. 9:00 panel pokazuje grudzień od zera, a listopad w historii.
- [ ] Paski popytu na kafelkach, legenda z datą danych; strefy na mapie z przezroczystością wg popytu; czy granice stref zgadzają się z mapą źródłową.
- [ ] Komunikacja miejska, trasy rowerowe i widok satelitarny: włączanie i wyłączanie.
- [ ] „Nawiguj” w szczegółach kafelka: Google Maps i Waze otwierają nawigację do właściwego punktu; na Androidzie sprawdzić, czy „Inna aplikacja” proponuje Yanosika.
- [ ] Pociągi i rogatki: włączyć warstwę, sprawdzić pociągi na mapie, znak przejazdu i panel; przy pomiarze w okolicy ul. Awicenny plakietki na kafelkach.
- [ ] Panele: otwieranie i zamykanie, klucz w „Klucze API” (po zapisaniu nie znika po odświeżeniu), koszty w „Koszty i zużycie”, wgranie testowego pliku CSV w „Dane popytu”.
- [ ] Test w trasie przy prawdziwych kursach.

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

### Lista kontrolna po wdrożeniu wersji 1.10.0

- [ ] Na dole „Róża kierunków · wersja 1.10.0”.
- [ ] Szczegółowe trasy: pod różą 2 kafelki wariantów z numerami jak na mapie; stuknięcie pokazuje szczegóły i pogrubia wariant; po „Sprawdź teraz” znikają.
- [ ] Stuknięcie trasy na mapie otwiera jej kafelek.
- [ ] Najszybszy kafelek w złotej ramce; kompas podświetla na biało.
- [ ] Znaki przejazdów: zielone, żółte przy pociągu w ciągu 30 min, czerwone przy zamknięciu; legenda pod warstwami (w dzień).
- [ ] Nazwy osiedli: z daleka kilka największych, przy przybliżaniu więcej, bez nakładania.
- [ ] 🎤 na iPhonie: wpisuje adres albo pokazuje przyczynę i otwiera klawiaturę.
- [ ] Tryb samolotowy: komunikat „Brak internetu… ostatni wynik z …”.
- [ ] Pociągi na żywo i Zamknięte rogatki w dzień (punkty 20–21 listy 1.9.0).
- [ ] Nowy miesiąc w kosztach (po 9:00), test w trasie.

### Lista kontrolna po wdrożeniu wersji 1.9.0 (wyniki: tabela wyżej)


Na telefonie, z internetem (pełna lista z miejscem na wyniki: arkusz w Claude, zakładka „Lista kontrolna 1.9.0”):

- [x] Na dole strony „Róża kierunków · wersja 1.9.0” (sprawdzone 01.12.2026 ok. 1:15).
- [ ] Ikona: usuń starą (litera „R”) i dodaj aplikację ponownie; ikona róży z napisem TAXI.
- [ ] „Sprawdź teraz”: czas z „min”, najpierw osiedle (nazwy z mapy osiedli), pod nim ulica, pełne nazwy; białe napisy.
- [ ] ★ przy kafelku z najwyższym km/h; plakietka „korek +X′” przy korku od 3 min.
- [ ] Zamknij aplikację całkowicie i otwórz: ostatni wynik z „sprzed X min”, licznik tras bez zmian.
- [ ] Własny adres: wpisz, „Dodaj”, kafelek 9 z trasą; szczegóły i „Nawiguj” na tym kafelku; ✕ usuwa; przyciski Google Maps / Waze pod polem otwierają adres.
- [ ] 🎤 przy polu adresu (na iPhonie może go nie być: wtedy mikrofon klawiatury).
- [ ] Szczegółowe trasy: numery 9 i 10 (przy własnym adresie dalej), stuknięcie wiersza pogrubia trasę, „Nawiguj” z tymi numerami.
- [ ] „Wskaż punkt na mapie”: podpowiedź, pinezka z adresem, „Anuluj” i ponowne wskazanie, „Zapisz” liczy trasy.
- [ ] 🧭 Kompas: zgoda na czujniki (iPhone), strzałka i podświetlony kafelek zgodne z kierunkiem telefonu.
- [ ] Warstwy: „Korki na ulicach” (trasy cienkie i przygaszone), „Nazwy osiedli” wł./wył., opis popytu pod warstwami, brak „Komunikacji miejskiej” i „Odśwież popyt”.
- [ ] Wiązka tras przy miejscu pomiaru nie szersza niż ulica.
- [ ] Ustawienia: kolor stref popytu (np. turkus), „Zapisz”, kolor zostaje po ponownym otwarciu.
- [ ] Warstwa „Tory i przejazdy”: tory i białe znaki przejazdów z czerwonym ✕ (nazwy ulic przy dużym przybliżeniu); wyłączanie.
- [ ] Pociągi na żywo (w dzień): pociągi ze strzałką kierunku i skrótem przewoźnika; w nocy komunikat o braku pociągów.
- [ ] Zamknięte rogatki (w dzień): ✕ z godzinami przy zbliżającym się pociągu, panel tylko z przejazdami z pociągiem.
- [ ] Plakietka rogatek tylko na kafelkach z przejazdem na trasie.
- [ ] Koszty i zużycie: 14 pozycji, „liczone od 28.11” (do 1.12), końcówka klucza, chmurki rozwijane dotykiem, nowe pozycje osiedli i OpenStreetMap.
- [ ] 1 grudnia po ok. 9:00 panel pokazuje grudzień od zera, a listopad w historii.
- [ ] Google Cloud: limity tras (400) i adresów (500), zużycie w „Wskaźnikach” nie mniejsze niż w aplikacji, lista adresów w ograniczeniu klucza.
- [ ] Tryb samolotowy: aplikacja się otwiera.
- [ ] Test w trasie przy prawdziwych kursach.

## 18. Kontynuacja pracy w nowej rozmowie

Na początku nowej rozmowy z Claude:

1. Podepnij repozytorium projektu (albo dołącz `dokumentacja/DOKUMENTACJA.md`, `CHANGELOG.md`, w razie potrzeby `POMYSLY.md` i `strona/index.html`).
2. Napisz: „Kontynuujemy projekt Róża kierunków, wersja 1.10.0. Chcę: [opis zmiany]. Pracuj na nowym branchu, zaktualizuj kod, wersję, CHANGELOG i dokumentację, potem otwórz pull request.”
3. Po scaleniu wgraj folder `strona` na hosting i sprawdź numer wersji w Ustawieniach.

Pierwsze wdrożenie (Google Cloud, hosting, telefon) opisują sekcje 5, 8 i 13 tej dokumentacji.
