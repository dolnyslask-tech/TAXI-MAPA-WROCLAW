# Róża kierunków: historia zmian

Każda aktualizacja ma tu swój wpis. Najnowsze na górze.
Numer wersji: `GŁÓWNA.FUNKCJE.POPRAWKI` (zasady w `DOKUMENTACJA.md`, sekcja 14).

Szablon wpisu:

```
## [X.Y.Z] - RRRR-MM-DD
### Dodano
### Zmieniono
### Poprawiono
### Usunięto
```

---

## [1.8.0] - 2026-11-30

### Dodano
- Przycisk „↻ Odśwież popyt” obok warstwy „Strefy popytu”: pobiera harmonogram od nowa (bez czekania na godzinny odstęp) i przelicza paski na kafelkach oraz kolory stref dla bieżącego dnia i godziny w czasie polskim.
- Opis bieżącego przedziału pod przyciskiem, np. „popyt: poniedziałek, 17:00–18:00 (czas polski)”, z datą danych; odświeżany co godzinę.

### Zmieniono
- `sw.js`: pamięć `roza-v1.8.0`.

### Dokumentacja
- `DOKUMENTACJA.md`: przycisk w sekcjach 2 i 6, testy 1.8.0 i lista kontrolna (sekcja 17).

---

## [1.7.0] - 2026-11-30

### Dodano
- Panele pod mapą: osobno **Ustawienia**, **Klucze API**, **Koszty i zużycie** i **Dane popytu**; zwijane, jeden otwarty naraz, krótki stan w nagłówku (końcówka klucza, kwota miesiąca i % puli tras, data danych popytu).
- Panel „Klucze API”: pokaż / ukryj klucz, osobny przycisk „Zapisz klucz”, link do kluczy w Google Cloud.
- Panel „Dane popytu”: wgrywanie tabeli CSV ze sprawdzeniem (strefy, 7 × 24 h, wartości 1–4), data danych z daty zmiany pliku (czas polski), „Użyj na tym telefonie” (nowszy plik wygrywa z danymi aplikacji), „Pobierz popyt.json” do podmiany w `strona`, miejsce na zdjęcia (odczyt przez AI w planie), inny adres harmonogramu.
- Szacunek dla pociągu zbliżającego się do przejazdu: z pozycji na mapie odległość po torze, godzina przejazdu i godziny rogatek w panelu; pociąg wyróżniony na żółto, godziny zamknięcia przy znaku przejazdu.

### Zmieniono
- Klucz API i adres harmonogramu przeniesione z Ustawień do własnych paneli; zestawienie kosztów poza Ustawieniami.
- Hosting w zestawieniu kosztów i opisie działania: GitHub Pages (z repozytorium) albo Netlify.
- `sw.js`: pamięć `roza-v1.7.0`.

### Usunięto
- Tryb „Pomiary w terenie” z 1.6.0 (przyciski, zapis pomiarów, eksport CSV): decyzja właściciela, zastąpiony szacunkiem z pozycji pociągu.

### Dokumentacja
- Poprawka po wydaniu: adres GitHub Pages z wielkimi literami, jak nazwa repozytorium (https://dolnyslask-tech.github.io/TAXI-MAPA-WROCLAW/); adres małymi literami zwraca 404.
- `DOKUMENTACJA.md`: panele (sekcja 2), wgrywanie danych popytu (sekcja 3), GitHub Pages (sekcje 4, 5, 14), szacunek zbliżającego się pociągu (sekcja 6), testy 1.7.0 i lista kontrolna (sekcja 17). `README.md`: adres GitHub Pages.

---

## [1.6.0] - 2026-11-30

### Dodano
- Prognoza popytu z danymi: 4 strefy (Wrocław Centrum, Przedmieścia Zachodnie, Wschodnie, Południowe) w `strefy.geojson` i harmonogram w `popyt.json`, przygotowane z mapy i pliku `harmonogram_popytu_gotowy.csv` właściciela; domyślne źródło bez wpisywania adresu.
- Strefy popytu na mapie (warstwa „Strefy popytu”, domyślnie włączona): fiolet `#8E7CFF`, im wyższy popyt w tej godzinie, tym mniej przezroczysta strefa i wyraźniejszy obrys; plakietki z nazwą strefy i 4 kreskami popytu; miniaturowa skala przy przełączniku; odświeżanie co godzinę bez kosztów.
- Data danych popytu w legendzie („dane popytu z: …”, ostrzeżenie po 8 dniach).
- Warstwy mapy: komunikacja miejska (linie i przystanki), trasy rowerowe, widok satelitarny; przełączniki łączone, bez dodatkowych wczytań mapy.
- Pozycja „Prognoza popytu i strefy na mapie” w zestawieniu kosztów (0 zł, liczone w telefonie).
- Blok „Nawiguj” w szczegółach kafelka: przyciski Google Maps (niebieski) i Waze (błękitny) z prostymi ikonami, także dla punktów L i P; na Androidzie „Inna aplikacja” (`geo:`); pozycja „Nawigacja z kafelka” w zestawieniu kosztów (0 zł).
- Warstwa „Pociągi i rogatki Awicenny (na żywo)”: pociągi na mapie z Transitous (bez klucza, co 2 min tylko przy włączonej warstwie), znak przejazdu i panel z prognozą zamknięć rogatek na ul. Ibn Siny Awicenny (pilotaż), plakietka „✕ rogatki +X′” na kafelkach, których trasa prowadzi przez przejazd i trafia na zamknięcie.
- Tryb „Pomiary w terenie”: przyciski „Rogatki opadły / podniesione”, porównanie z prognozą (zgodność ±3 min) i eksport CSV.
- Pozycja „Pociągi na żywo i rogatki (Transitous)” w zestawieniu kosztów: 0 zł, licznik pobrań i megabajtów danych komórkowych.
- Ikony z napisem TAXI, nazwa na telefonie „Róża Taxi”.
- Skrypty w `narzedzia`: `popyt2json.py` (strefy i harmonogram), `ikony.py` (ikony z napisem TAXI).

### Zmieniono
- Skala popytu z 1–3 na 1–4 (czerwony, pomarańczowy, żółty, zielony).
- Obsługa CSV harmonogramu w układzie „Strefa;Godzina;Pon…Nd”.
- Przełączniki warstw jako poziome „pigułki”.
- `sw.js`: pamięć `roza-v1.6.0` z plikami popytu.

### Poprawiono
- Błąd dodatkowej warstwy nie przerywa rysowania mapy i tras.

### Dokumentacja
- `DOKUMENTACJA.md`: struktura repozytorium z plikami popytu (sekcja 13), praca na branchach i pull requestach (sekcja 14); usunięte ponownie dane prywatnych kont; ostrzeżenie o dopisaniu nowego adresu hostingu do ograniczeń klucza (sekcja 5).

---

## [Repozytorium] - 2026-11-30

Bez zmian w aplikacji (wersja nadal 1.5.0).

### Dodano
- Repozytorium w organizacji `dolnyslask-tech` na GitHubie: `README.md`, `.gitignore`, `.gitattributes`, szablon pull requesta, zrzuty ekranu i baner w folderze `grafiki`.
- `narzedzia/requirements.txt` z bibliotekami dla skryptów Pythona.

### Zmieniono
- Skrypty `ikony.py` i `osiedla2json.py` przeniesione z `dokumentacja` do `narzedzia`.
- `DOKUMENTACJA.md`: struktura repozytorium (sekcja 13), praca na branchach i pull requestach (sekcja 14), decyzje o kontach (sekcja 16), kontynuacja pracy (sekcja 18).

### Usunięto
- Z dokumentacji: dane prywatnych kont (identyfikator projektu Google Cloud, adres i nazwa projektu Netlify, dane konta rozliczeniowego), ścieżki z komputera i prywatny link.

## [1.5.0] - 2026-11-30

### Dodano
- Zestawienie kosztów: przyczyny zużycia przy każdej pozycji („Na co”: Sprawdź teraz, odświeżanie automatyczne, szczegółowe trasy, pomiar z adresu lub punktu na mapie, adres pomiaru, ulice, wyszukanie adresu, otwarcie mapy).
- Zestawienie kosztów: chmurka „Co to za koszt?” przy każdej pozycji (kto, za co, ile gratis, ile ponad pulę) i rozwijany opis „Jak działa ta aplikacja i kto za co płaci”.
- Pozycje „Zapis danych”, „Dziennik zużycia kluczy”, „Licznik Google” i „Hosting aplikacji” (Netlify, z szacunkiem dla urządzenia) z limitami usług bez opłat; końcówka używanego klucza w nagłówku.
- Prognoza popytu: pasek z 3 częściami po prawej stronie kafelka (strefy z pliku `strefy.geojson`, harmonogram z Arkusza Google opublikowanego jako CSV, przypisanie strefy liczone w telefonie), legenda i opis dla czytnika ekranu. Uruchamia się po dostarczeniu stref i harmonogramu.
- Wybór czcionki aplikacji w Ustawieniach: systemowa (domyślna, bez łączenia z Google), Atkinson Hyperlegible, Inter, Roboto.
- PWA: `manifest.webmanifest`, ikony róży, `sw.js` (kopia aplikacji w telefonie, zasada „najpierw sieć”); instalacja na ekranie głównym.
- Podpowiedź przy warstwie korków: „w cenie mapy: włączanie i wyłączanie nic nie kosztuje”.

### Zmieniono
- Licznik otwarć aplikacji (do szacunku zużycia Netlify).

### Dokumentacja
- Zasada narzędzia autonomicznego w sekcji 1; opis PWA, przechowywania danych, prognozy popytu, limitów usług bez opłat; nowe wiersze w rozwiązywaniu problemów (Netlify, Firebase Spark/Blaze, Apps Script, popyt, klucz w trybie prywatnym).
- Usunięte powtórzenia w sekcji 8, ujednolicone kwoty, testy w kolejności chronologicznej i jedna wspólna lista kontrolna dla wersji 1.2.0–1.5.0.
- `POMYSLY.md`: decyzja F1 (gdzie umieścić Firebase) z wariantami, rola Firestore, sklepy z aplikacjami, dodatkowe darmowe warstwy mapy, popyt z Arkusza.

## [1.4.0] - 2026-11-30

### Dodano
- Warstwa korków Google na mapie: przełącznik „Korki na ulicach (Google)” pod mapą. Kolory ruchu na wszystkich ulicach (z zielonymi odcinkami), automatyczne odświeżanie przez Google, bez dodatkowych kosztów. Domyślnie wyłączona, wybór zapamiętany (`trafficLayer`).

### Dokumentacja
- Decyzje z 30.11.2026 w `POMYSLY.md`: zasada autonomicznego narzędzia, Firebase do kont (Google + e-mail), osobne klucze z przelicznikiem kosztów, odłożone: ceny paliw, fotoradary, same korki na trasach.

## [1.3.0] - 2026-11-29

### Dodano
- Zestawienie kosztów jako lista pozycji: na co idzie koszt, usługa i dostawca, zużycie, darmowa pula, ilość płatna × cena, koszt pozycji i suma „Razem w tym miesiącu”. Pozycje bez kosztów (Google Fonts, Netlify, liczenie kosztów) też są na liście.
- Zapamiętywanie szczegółowych tras: ponowne otwarcie kafelka pokazuje je bez nowych zapytań, do następnego „Sprawdź teraz”.
- Dokument `POMYSLY.md` (i `.txt`) z researchem: monitorowanie prawdziwych kosztów z Google Cloud, warstwy mapy, dane popytu, znajomi obok.

### Zmieniono
- Szczegółowe trasy: dodatkowe punkty w połowie drogi do sąsiednich kierunków róży (±22,5° zamiast ±15°).
- Nagłówek panelu w Ustawieniach: „Zestawienie kosztów” zamiast „Zużycie i koszty”.

### Uwaga
- Wersja 1.2.0 nie była wgrana na Netlify osobno; wchodzi razem z 1.3.0.

### Dokumentacja (2026-11-29, bez zmian w kodzie)
- Dokumentacja tylko w plikach .md; `DOKUMENTACJA.txt` i `POMYSLY.txt` porzucone (do usunięcia).
- Nowy opis „Gdzie aplikacja przechowuje dane” (pamięć robocza i pamięć przeglądarki, brak serwera) w `DOKUMENTACJA.md`, sekcja 4.
- `POMYSLY.md` przepisany: decyzje do akceptacji D1–D8, warianty kosztów dla każdego użytkownika, wyjaśnienie BigQuery, projekt zestawienia kosztów w czasie, korki, warstwy mapy, paliwa, popyt, spotkania bez serwera.

## [1.2.0] - 2026-11-28

### Dodano
- Miesięczne liczniki wszystkich płatnych zasobów: trasy (Routes API), adresy (Geocoding API) i wczytania mapy (Maps JavaScript API), każdy z darmową pulą (5000 / 10 000 / 10 000).
- Panel „Zużycie i koszty” w Ustawieniach: zużycie i procent puli z paskiem, koszt każdego zasobu, szacowany koszt w bieżącym miesiącu (USD i ok. zł), prognoza na koniec miesiąca, zużycie z doby z granicą darmową 160 tras, historia 3 ostatnich miesięcy, link do Płatności w Google Cloud.
- Ostrzeżenia na ekranie głównym: od 80% darmowej puli (z liczbą sprawdzeń bez kosztów) i po wyczerpaniu puli (z szacowanym kosztem).
- Stałe `SERVICES`, `WARN_SHARE`, `FREE_ROUTES_DAY`, `USD_PLN`.

### Zmieniono
- Doba i miesiąc liczników w czasie pacyficznym, tak jak limity i darmowe pule Google (doba od ok. 9:00 czasu polskiego).
- Zapytania są liczone dopiero po odpowiedzi Google (wcześniej zawsze 8 tras na sprawdzenie, także przy błędach). Wliczane są ponowienia, a błędy i wyczerpany limit nie.
- Komunikat po „Zapisz”: kolor kafelków zmienia się od razu, odległość działa przy najbliższym sprawdzeniu.
- Przy przejściu z 1.1.3 dzisiejszy licznik staje się początkiem licznika miesięcznego („liczone od 28.11”).

## [1.1.3] - 2026-11-28

### Dokumentacja (uzupełnienie tego samego dnia, bez zmian w kodzie)
- Zapisana granica darmowej puli: 160 tras dziennie (5000 ÷ 31) i 320 adresów dziennie (10 000 ÷ 31). Przy tych limitach koszt wynosi zawsze 0 zł. Opis, kiedy zaczyna się płatność (od 5001. trasy w miesiącu kalendarzowym) i jak wrócić do 0 zł (`DOKUMENTACJA.md`, sekcja 8).
- Ceny i darmowe pule sprawdzone w cenniku Google Maps Platform.
- Nowy pomysł: miesięczny licznik tras z ostrzeżeniem przy zbliżaniu się do 5000.

### Sprawdzono (test wieczorny, ok. 23:15)
- Test listy kontrolnej na prawdziwych danych: 8 kafelków, ramka i ★, nakładka prędkości, szczegółowe trasy, adres i punkt na mapie, warstwa osiedli, odświeżanie automatyczne – wszystko działa. Do zrobienia: sprawdzenie limitów w konsoli Google Cloud i test w trasie (`DOKUMENTACJA.md`, sekcja 17).

### Zmieniono
- Dzienne limity w Google Cloud podniesione: trasy ze 160 do 400 (do 50 sprawdzeń dziennie), adresy (Geocoding v3) z 360 do 500. Limit 400 nie gwarantuje już 0 zł (szczegóły w `DOKUMENTACJA.md`, sekcja 8).
- Komunikat o wyczerpanym limicie nie podaje już stałej liczby 160, tylko odsyła do limitu ustawionego w Google Cloud.

### Sprawdzono
- Po ponownym wdrożeniu folderu `strona` plik `osiedla.json` jest na serwerze, a warstwa 48 osiedli działa na mapie.

## [1.1.2] - 2026-11-28

Poprawki po teście wdrożonej wersji 1.1.1 (wyniki w `DOKUMENTACJA.md`, sekcja 17).

### Poprawiono
- Wyczerpany dzienny limit tras był pokazywany jako „brak drogi”. Teraz aplikacja rozpoznaje go po komunikacie Google, pokazuje komunikat o wyczerpanym dziennym limicie tras (wtedy 160 zapytań, czyli granica darmowej puli; od 1.1.3 bez stałej liczby) z godziną odnowienia, a niesprawdzone kafelki opisuje „limit dzienny”.
- Inne błędy Google na kafelku: „!” i „błąd Google, sprawdź ponownie” zamiast „brak drogi”.

### Zmieniono
- Zapytania o trasy są wysyłane co 250 ms zamiast wszystkich naraz, a chwilowe błędy są ponawiane do 3 razy. Limitu dziennego aplikacja nie ponawia.
- Szczegółowe trasy: 2 zapytania wysyłane z odstępem 250 ms; przy wyczerpanym limicie komunikat o limicie.

### Uwagi do wdrożenia
- W 1.1.1 na Netlify brakowało pliku `osiedla.json`. Należy przeciągać cały folder `strona` (z `index.html` i `osiedla.json`).

## [1.1.1] - 2026-11-28

Pierwsze wdrożenie po wersji 1.0.0. Zawiera wszystkie zmiany z 1.1.0 oraz poprawki poniżej.

### Dodano
- Warstwa nazw 48 osiedli Wrocławia na mapie: plik `osiedla.json` z oficjalnych granic osiedli z Geoportalu Wrocławia (uchwała XX/419/16). Subtelne, półprzezroczyste napisy w środku terenu osiedli, krój Oswald, kolor szampański, w najniższej warstwie mapy (pod trasami), widoczne od przybliżenia 11. Gdy plik jest, nazwy osiedli Google są ukryte.
- Skrypt `osiedla2json.py` (folder `dokumentacja`) do odtworzenia albo rozszerzenia `osiedla.json`, np. o inne miasta.
- Komunikat „Zapisano…” po naciśnięciu „Zapisz” w Ustawieniach.
- Odstępy odświeżania automatycznego: wyłączone, co 30 minut, co godzinę, co 3, 6, 12 i 24 godziny. Zaległe odświeżenie wykonuje się po powrocie do aplikacji.

### Zmieniono
- Tryb koloru „wg prędkości”: zielony ≥ 45 km/h, **pomarańczowy** 30–45 km/h, czerwony < 30 km/h (wcześniej żółty).
- Szczegółowe trasy: dodatkowe kierunki obrócone o ±15° (wcześniej ±20°) wokół miejsca pomiaru.
- Suwak odległości i kolor kafelków zapisuje dopiero przycisk „Zapisz”.
- „Zapisz” nie uruchamia sprawdzenia (wcześniej zużywał 8 zapytań).
- Przy otwarciu aplikacja nie pobiera danych (wcześniej każde otwarcie zużywało 8 zapytań). Wyjątek: włączone odświeżanie automatyczne, gdy minął jego czas.

### Usunięto
- Podpisy osiedli przy punktach docelowych (zastąpione warstwą osiedli).
- Odświeżanie co 2, 3 i 5 minut (zapisane wcześniej wartości zamieniają się na „wyłączone”).

## [1.1.0] - 2026-11-28

Zbudowana i przetestowana w trybie demo, nie wdrażana osobno (weszła w skład 1.1.1).

### Dodano
- Procent pozostałej trasy po przycięciu w lewym dolnym rogu kafelka.
- Nowa metoda wyboru najlepszych kierunków: spośród płynnych (q ≥ 0,85) te z prędkością co najmniej 85% najszybszego. Może ich być kilka (biała ramka), najszybszy dostaje ★.
- Przełącznik koloru kafelków w Ustawieniach: wg korków albo wg prędkości.
- Suwak odległości 1–100 km zamiast listy 3/5/8/10 km.
- Szczegółowe trasy: po stuknięciu kafelka 2 dodatkowe kierunki z listą wariantów pod różą i liniami przerywanymi na mapie. Warianty są przycinane i przeliczane tak samo jak trasy główne.
- Wybór miejsca pomiaru po stuknięciu środka róży: GPS, wyszukanie adresu albo wskazanie punktu na mapie.

### Zmieniono
- Przycinanie trasy zostawia co najmniej 70% trasy (wcześniej 40%). Gdy najdalszy punkt wypada wcześniej, trasa jest obcinana dokładnie w 70%.
- Biała ramka oznacza najlepsze kierunki według nowej metody (wcześniej: tylko najkrótszy czas).
- Komunikat przy braku tras wspomina o możliwym wyczerpaniu dziennego limitu.

### Poprawiono
- Dokumentacja dokładnie wyjaśnia, że dystans, czas i prędkość na kafelku dotyczą trasy po przycięciu (do punktu na mapie) i są liczone tym samym udziałem.

## [1.0.0] - 2026-11-28

Pierwsza pełna wersja aplikacji działającej na Netlify.

### Dodano
- Numer wersji w aplikacji (stała `APP_VERSION`, widoczny w Ustawieniach).
- Średnia prędkość w km/h w prawym dolnym rogu każdego kafelka.
- Dokumentacja (`DOKUMENTACJA.md`, `DOKUMENTACJA.txt`) i ten dziennik zmian.
- Stała struktura folderu projektu: `roza-kierunkow\strona` (wdrażany na Netlify) i `roza-kierunkow\dokumentacja` (tylko lokalnie).

### Zmieniono
- Wspólne odcinki tras na mapie są rysowane jako wiązka cienkich, równoległych linii w kolorach tras.
- Mniejsza kropka miejsca pomiaru na mapie.

## [0.6.0] - 2026-11-28

### Dodano
- Przycinanie trasy w punkcie największego postępu w danym kierunku (bez końcowych skrętów w boczne uliczki), bez dodatkowych zapytań do Google.

### Zmieniono
- Ulica na kafelku pochodzi z punktu końcowego trasy po przycięciu.

## [0.5.0] - 2026-11-28

### Zmieniono
- Każda trasa ma własny kolor i numer 1–8, liczone od północy zgodnie z ruchem wskazówek zegara. Ten sam numer jest na kafelku.
- Uproszczony styl mapy: bez nazw ulic, numerów dróg, ikon i komunikacji.

### Poprawiono
- Mapa się nie rysowała, bo `LatLngBounds` był pobierany z biblioteki `maps` zamiast `core`.
- Komunikat o błędzie mapy pokazuje dokładną przyczynę.

## [0.4.0] - 2026-11-27

### Dodano
- Adres miejsca pomiaru w środku róży.
- Mapa z miejscem pomiaru i 8 trasami (w trybie demo schemat).

### Zmieniono
- Domyślnie sprawdzanie tylko na przycisk (bez automatycznego odświeżania).

## [0.3.0] - 2026-11-27

### Dodano
- Ulica i dzielnica punktu docelowego na każdym kafelku (Geocoding API).

### Zmieniono
- Źródło danych: Google Maps Platform (Routes API, klasa `Route`) zamiast TomTom.

## [0.2.0] - 2026-11-27

### Dodano
- Pierwsza wersja aplikacji: 8 kierunków na siatce 3×3, czas dojazdu, kolor korka, najszybszy kierunek, tryb demo, ustawienia, licznik zapytań, ekran bez wygaszania. Dane z TomTom Routing API.

## [0.1.0] - 2026-11-27

### Dodano
- Pomysł: zbieranie danych o płynności ruchu w różnych kierunkach od lokalizacji kierowcy.
