# Taxi Radar: historia zmian

Nazwa od 1.12.0: **Taxi Radar** (wcześniej „Róża kierunków”; starsze wpisy zostawiają dawną nazwę).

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

## [1.12.0] - 2026-12-01

Zmiany zlecone przez właściciela 01.12.2026 ok. 12:57 i uzupełnione ok. 13:45 (przed wgraniem, w tej samej wersji). Zasady Firestore dla 1.12.0 opublikowane w konsoli 01.12.2026 (zgodne wstecz z 1.11.0); klucz przeglądarkowy Firebase ograniczony do adresów aplikacji. **Do wgrania na Netlify** (folder `strona`).

### Dodano
- **Dostęp tylko po zalogowaniu:** bez konta aplikacja pokazuje komunikat „Zaloguj się” i nie wysyła żadnych zapytań (także odświeżanie automatyczne i wczytanie mapy po otwarciu). Nowe konta działają od razu, bez zatwierdzania; do pracy potrzebny działający klucz API (własny albo od administratora). „Pokaż demo” działa bez konta (0 zapytań).
- **Stan konta** ustawiany przez administratora: aktywne, zawieszone (brak dostępu, klucz zostaje), zablokowane (brak dostępu, przydzielony klucz odebrany i usuwany z telefonu), z powodem widocznym dla użytkownika. Profil odświeża się co 15 min, więc zmiana działa bez ponownego logowania. Administrator nie zawiesi własnego konta.
- **Limity na osobę** (miesiąc, wszystkie urządzenia konta): domyślnie 2000 tras, 150 sprawdzeń korków na odcinkach, 3000 adresów; do tego 300 tras dziennie na urządzenie. Administrator zmienia limit każdej osoby; administratorów limit nie dotyczy.
- **Ostatnie trasy** (dawny pomysł K1 „zapisane róże”): każdy pomiar zapisuje się sam (do 20; ten sam punkt w ciągu 10 min zastępuje poprzedni). Po wyborze pomiaru „Porównaj z teraz” liczy trasy z tego samego miejsca do tych samych punktów końcowych: karta z paskami „wtedy / teraz”, różnicą minut, średnią i najszybszym kierunkiem. **Przechowywanie:** w telefonie (`routeHist`) i w koncie (jeden dokument `users/{uid}/data/history`, ok. 2 KB na pomiar, do ok. 40 KB); bez przebiegu tras. **Koszty:** zapis po pomiarze = 1 zapis do bazy (najwcześniej 5 s po pomiarze), logowanie = 1 odczyt, oba w darmowym limicie (0 zł); płatne jest tylko „Porównaj z teraz”: 1 trasa Google na kafelek.
- **Moje miejsca:** do 12 punktów odniesienia w koncie (nazwa, adres albo obecne miejsce pomiaru, opis, zdjęcie zmniejszane w telefonie do ok. 90 KB); małe kółka na orbicie wokół 9 kafelków w kierunku od miejsca pomiaru (bliskie rozsuwane), warstwa „Moje miejsca” na mapie, karta ze zdjęciem, opisem, odległością i przyciskiem „Nawiguj”.
- **Zgłoszenia z drogi:** rogatki zamknięte (15 min), wypadek albo korek (30 min), blokada albo roboty (2 h), w miejscu z GPS; warstwa „Zgłoszenia kierowców” na mapie, lista z odległością, usuwanie własnych. W dymku przejazdu „Zamknięty teraz / Otwarty teraz” i ostatnie zgłoszenia kierowców.
- **Potwierdzanie prognozy rogatek:** zgłoszenie przy przejeździe zapisuje, czy prognoza się zgadzała; administrator widzi zgodność w panelu.
- **Popyt od kierowców na żywo:** administrator wgrywa jeden komplet danych (osiedle → poziom 1–4, CSV albo wklejenie w panelu) i liczą się wyłącznie te dane; wszyscy widzą listę osiedli i warstwę „Popyt od kierowców” kolorującą osiedla. Kierowcy nie oceniają. Bez AI.
- **Ogłoszenia** (sekcja rozwijana): administrator publikuje kafelki ze zdjęciem i tekstem; kropka przy nowych.
- **Zużycie użytkownika** (sekcja rozwijana; monitorowanie zużycia, nie rachunek): zużycie konta w miesiącu, wartość wg cennika, limity i to, co zostało, zestawienia miesięczne zapisane przez administratora. W panelu administratora: „Zapisz zużycie w kontach” i „Pobierz CSV”.
- **Powiadomienie administratora po blokadzie:** gdy zablokowane konto miało przydzielony klucz, u góry aplikacji administratora pojawia się przypomnienie z nazwą klucza i przyciskiem „Otwórz Dane logowania” (Google Cloud, projekt „Roza kierunkow”); „Zrobione” je usuwa.
- **Tryb wyszukiwania** (rozwijana lista pod przyciskiem): „Różne kierunki na określonym dystansie” (domyślnie, z suwakiem dystansu) albo „Najbliższe miejsca z Google Maps”: słowo kluczowe (np. mechanik), filtry ocena od, liczba miejsc, promień, tylko otwarte teraz. Wyniki jako kafelki od 9 (posortowane wg czasu dojazdu) i kółka na orbicie; kierunki z poprzedniego pomiaru w tym samym miejscu zostają. Google Places API (New), taryfa Text Search Pro (5000 gratis w miesiącu, potem 32 USD za 1000); filtry nie podnoszą ceny, ocen i godzin nie pobieramy. Nowa pozycja „Miejsca” w kosztach.
- **Koszt na przycisku przed kliknięciem** (decyzja właściciela ok. 14:42): pod napisem przycisku liczba zapytań tego jednego naciśnięcia i szacowany koszt, np. „1 wyszukanie miejsc + 6 tras · 0 zł, w darmowej puli (zostało 5000 wyszukań, 4991 tras)”, a po wyczerpaniu puli cena w zł i USD na pomarańczowym tle. W trybie miejsc napis „Szukaj: mechanik”. Liczone wg cennika i zużycia konta; pula Google jest wspólna dla projektu, więc to szacunek dolny.
- **Kółko z minutami na orbicie** dla każdego kafelka od 9 (własny adres i znalezione miejsce) w kolorze kafelka i w kierunku od miejsca pomiaru; po dodaniu adresu jego kafelek otwiera się sam.
- **Trasy na mapie:** przełącznik wszystkich tras w warstwach i oko na każdym kafelku (pojedyncza trasa i jej numer znikają z mapy).
- **Tory, po których jeżdżą pociągi:** nowy plik `tory-pociagi.json` (145 km linii z przebiegów pociągów osobowych Transitous z 18 h, dokładność kilku metrów) rysowany jako wyraźne tory; tory z OpenStreetMap zostają cienkim tłem.
- Panel administratora: stan konta, powód, limity; zgodność prognozy rogatek; „Usuń wygasłe zgłoszenia”.

### Zmieniono
- Wygląd: nagłówek w karcie, większy i wyraźny (także pod paskiem stanu iPhone'a), bez godziny pomiaru (jest w środkowym kafelku); zielony przycisk „Sprawdź najszybszą trasę”; „Wpisz punkt docelowy” z zielonym „Dodaj”, bez licznika „0 z 15” i opisu; usunięte napisy „pasek po prawej…”, „Powered by Google”, „wszystkie warstwy są w cenie mapy”, opis stref popytu, legenda przejazdów i „Biała kropka…” (została rozwijana sekcja „Przejazdy”); na dole „Taxi Radar · wersja”.
- Nazwa ujednolicona: **Taxi Radar** w aplikacji (stopka, nazwa i krótka nazwa przy instalacji, teksty) i w dokumentacji.
- Koszty i zużycie: każda operacja na bazie liczona z przyczyną (odczyty, zapisy i nowe: usunięcia, e-maile z konta), zdjęcia w bazie z rozmiarem; opisy pozycji uzupełnione o nowe funkcje; porównanie tras liczone osobno.
- Zasady Firestore (`dokumentacja/firestore.rules`, opublikowane ponownie ok. 14:10): nowe zbiory (`live`, `adminTodo` zamiast `demand`), pola tylko dla administratora (stan, limity, rozliczenia), konto zawieszone i zablokowane nie zapisuje i nie czyta danych wspólnych.
- Service worker: pamięć `taxi-radar-v1.12.0`, adresy logowania `/__/` nigdy z pamięci.
- Projekt traktowany jako projekt stowarzyszenia (decyzja właściciela; do potwierdzenia uchwałą Zarządu, DOKUMENTACJA.md sekcja 16).

### Zmieniono po przeglądzie właściciela (01.12.2026 ok. 15:18)
- Panel Konto: karta z e-mailem i etykietami (rola, stan konta, klucz), bez długich opisów; „Nie pamiętam hasła” jako link.
- Panel administratora jako **tabela** (użytkownik, stan, trasy w miesiącu / limit): ⏸ zawieś i ▶ odwieś jednym stuknięciem, ✎ otwiera edycję pod wierszem (rola, klucz, stan i powód, limity). Narzędzia w jednej zwiniętej sekcji (niżej).
- Środkowy kafelek otwiera okienko „Skąd mierzyć?” na siatce (GPS, adres, punkt na mapie), bez przewijania na dół.
- Moje miejsca: pomiar liczy też trasę do zaznaczonych miejsc (1 trasa na miejsce, widać w koszcie na przycisku), a pod kółkiem na orbicie są minuty w kolorze wg filtra kafelków.
- Ostatnie trasy: zapis przyciskiem **„💾 Zapisz pomiar”** (koniec automatycznego zapisu), nazwa pomiaru, „▶ Odtwórz i porównaj z teraz” (z kosztem), „🗑 Usuń”.
- Tryb „Miejsca z Google Maps”: wynik **zastępuje pomiar**: w każdym z 8 kierunków najbliższe znalezione miejsce na kafelku kierunku (nazwa i adres zamiast osiedla), puste kierunki „brak w tym kierunku”; bez kafelków 9, 10, 11; poprzedni niezapisany pomiar trafia sam do „Ostatnich tras”. Google zwraca do 20 miejsc w jednym zapytaniu, więc koszt to 1 wyszukanie + do 8 tras.
- Moje miejsca w **kategoriach** (do 30 miejsc): przy każdym miejscu i przy całej kategorii pole zaznaczenia; minuty dojazdu (1 trasa na pomiar) tylko do zaznaczonych, zaznaczenie zapamiętane w koncie (pola `cat`, `on`; zasady Firestore opublikowane ok. 15:40). Na górze sekcji informacja, że każde zaznaczone miejsce to dodatkowe zapytanie. Warstwa mapy „Moje miejsca” już nie decyduje o trasach.
- Panel administratora: jedna zwinięta sekcja „Narzędzia administratora” z 4 przyciskami i podpisami (zapis zużycia, CSV, zgodność prognozy rogatek, usuwanie wygasłych zgłoszeń).
- Moje miejsca: **kadrowanie ikony** przy dodawaniu zdjęcia (przesuwanie palcem i przybliżanie suwakiem w kółku); ikona 160×160 px (ok. 10 KB, pole `icon`) osobno od pełnego zdjęcia w karcie; „Zmień kadr ikony” przy edycji. Ikony na mapie większe (32 px, biała ramka, nazwa na tle, minuty dojazdu).
- Nowe miejsce pomiaru: poprzedni pomiar zapisuje się sam w „Ostatnich trasach”, a nowy zastępuje go na kafelkach.
- Domyślnie włączone warstwy: trasy na mapie, nazwy osiedli, nazwy ulic, tory i przejazdy, **zamknięte rogatki** (nowe), Moje miejsca; zmiany zapamiętuje konto.

### Poprawiono
- Ikony Moich miejsc na mapie były prawie niewidoczne (zdjęcie wyświetlane bez przycięcia, w lewym górnym rogu, znacznik 22 px).
- Mapa: dwa równoległe rysowania (np. przywrócony wynik i nowy pomiar) mogły zostawić na mapie dwie „róże” tras; rysuje się tylko najnowsze.
- „Druga róża” z kafelkami 9–14 w trybie miejsc (zrzut właściciela 15:48) dotyczyła wersji wgranej przed 15:30; w obecnej wersji wyniki trafiają na 8 kafelków kierunków.
- Logowanie na iPhonie (zgłoszenie właściciela 01.12.2026 ok. 14:50: przycisk nie reagował): na iPhonie, iPadzie i w aplikacji z ekranu głównego logowanie Google od razu przekierowuje na stronę Google i wraca do aplikacji (bez okna, które iOS blokuje); przycisk w komunikacie „Zaloguj się” i 👤 zawsze otwierają panel (stałe nasłuchiwanie, nagłówek nad innymi warstwami, kursor w polu e-mail); błędy aplikacji pokazują się na ekranie („Błąd aplikacji: …”).

### Bezpieczeństwo
- Klucz przeglądarkowy Firebase (projekt `roza-konta`) działa tylko z adresów: Netlify, GitHub Pages i `roza-konta.firebaseapp.com`.

---

## [1.11.0] - 2026-12-01

Zmiany zlecone przez właściciela 01.12.2026 ok. 2:45–3:25, po wgraniu 1.10.0. Wgrana na Netlify 01.12.2026 ok. 3:34. Projekt Firebase `roza-konta` założony 01.12.2026 ok. 10:40 (konto dolnyslask.tech, plan Spark), dodany `strona/firebase-config.json`. Pełna wersja z kontami wgrana ok. 12:15; logowanie Google działa, administrator: konto administratora w domenie dolnyslask.tech (od 12:22).

### Dodano
- Katalog utrudnień w karcie wybranej trasy (szczegóły kafelka, warianty, własne adresy), w kolejności jazdy z odległością od miejsca pomiaru: przejazdy kolejowe na trasie ze stanem przy dojeździe (otwarty: brak pociągów osobowych w prognozie, możliwe zamknięcie, prawdopodobnie zamknięty z czasem czekania i pociągiem, poza zakresem prognozy) z dopiskiem, że prognoza dotyczy tylko zarejestrowanych pociągów osobowych; korki na odcinkach z Google (Korek / Wolniej, ulica, długość), pogrubione na mapie.
- Korki na odcinkach tylko na przycisk „Sprawdź korki na odcinkach” w karcie trasy (decyzja właściciela 01.12.2026, bo to osobna, ograniczona pula): 1 zapytanie Routes API z ruchem na trasie (`TRAFFIC_ON_POLYLINE`, taryfa Compute Routes Enterprise, 1000 gratis w miesiącu), zapamiętane do następnego „Sprawdź teraz”; na przycisku stan puli („zostało X z 1000”, po wyczerpaniu cena); nowa pozycja 4 w zestawieniu kosztów (przyczyna, procent puli, ostrzeżenie od 80%), liczona też w koncie i w panelu administratora.
- Konta użytkowników (Firebase, decyzje D1 i F1-A): przycisk 👤 u góry i panel Konto; logowanie kontem Google i e-mailem z hasłem, zakładanie konta z potwierdzeniem e-maila, reset hasła; profil z rolą (użytkownik / administrator); klucz API przydzielany przez administratora i używany automatycznie po zalogowaniu (własny klucz ma pierwszeństwo, wylogowanie usuwa klucz z konta); ustawienia zapisywane w koncie i przywracane na innych telefonach; liczniki zużycia każdego urządzenia w koncie i ich suma w „Koszty i zużycie”; panel administratora: użytkownicy, zużycie w miesiącu, wartość wg cennika, udział w koszcie, zmiana roli, przydział klucza.
- Konfiguracja Firebase z pliku `firebase-config.json` (do utworzenia przez administratora) albo wklejona w panelu Konto (tylko ten telefon, także jako fragment z konsoli); bez konfiguracji biblioteka Firebase się nie wczytuje.
- `dokumentacja/firestore.rules` (zasady dostępu: rolę i klucz zmienia tylko administrator) i `firebase-config.przyklad.json`.
- Warstwa „Nazwy ulic” (domyślnie włączona, do odznaczenia): nazwy ulic Google na ciemnej mapie.
- Nazwy 8 przejazdów bez nazwy drogi w OpenStreetMap: „Przejazd przy ul. …” od najbliższej ulicy (pole `b` w `przejazdy.json`, lista `NAZWY_RECZNE` w `przejazdy2json.py`); w sekcji „Przejazdy” dwa sąsiednie przejazdy o tej samej nazwie i ten sam pociąg to jeden wiersz.
- Logowanie Google na Netlify przez adres aplikacji: `strona/_redirects` (przekazanie `/__/auth/` do Firebase) i `authDomain` ustawiany na adres Netlify; w Google Cloud dopisany adres powrotny.
- Koszty i zużycie: osobne pozycje „Konta: logowanie (Firebase Authentication)” i „Konta: zapis danych (Firestore)” z projektem, planem, limitami, licznikami tego urządzenia (dziś i w miesiącu, logowania) i linkami do konsoli dla administratora (16 pozycji).
- Własny klucz API zsynchronizowany z kontem: „Zapisz klucz” w panelu 🔑 Klucze API po zalogowaniu zapisuje go także w koncie (`ownKey`), klucz z telefonu trafia do konta przy logowaniu, na innych urządzeniach pojawia się sam; własny ma pierwszeństwo przed przydzielonym; panel administratora pokazuje, kto ma własny klucz. Zasady Firestore: użytkownik może zmieniać `ownKey` (opublikowane w konsoli).
- Otwarcie 👤 odświeża profil z konta (rola i klucz od administratora działają bez ponownego logowania).
- `dokumentacja/nawigacja.md`: przewodnik dla użytkowników i administratora.
- ✕ na tymczasowych kafelkach wariantów (np. 9 i 10): usuwa tylko ten kafelek, bez zapytań.
- Przejazdy na narysowanych trasach: znak w kolorze stanu przy dojeździe (czerwony zamknięty, żółty może być zamknięty, zielony otwarty, szary brak prognozy) z godzinami rogatek; stuknięcie otwiera dymek.
- Dymek po stuknięciu znaku przejazdu na mapie: stan teraz i szacowane zamknięcia rogatek w najbliższych 30 min (godziny, za ile minut, pociągi), z dopiskiem o pociągach osobowych.

### Zmieniono
- Przyciski Google Maps i Waze (na Androidzie też „Inna aplikacja”) są w karcie każdej trasy, a nie w osobnym bloku „Nawiguj”; stuknięcie przycisku nie zmienia wybranej trasy.
- Zestawienie kosztów: 15 pozycji; „Zapis danych i konta” z licznikiem odczytów i zapisów Firebase tego urządzenia.
- Wybrana trasa ma niebieską ramkę także wtedy, gdy jest najszybsza.
- Panel rogatek pod mapą zastąpiony rozwijaną sekcją „🚧 Przejazdy”: jedno zdanie w nagłówku (np. „16:44 zamknięcie Awicenny (+2 w 30 min)”), po rozwinięciu jedna linia na zamknięcie: godziny rogatek, przejazd, „trasa N”, za ile minut, pociąg; krótkie wyjaśnienie i źródła. Widoczna zawsze, gdy pobierane są pociągi.
- Katalog utrudnień: przejazdy krótszym językiem, zawsze z godzinami rogatek i dojazdu.
- Wyszukiwanie adresu (własny adres i miejsce pomiaru) domyślnie we Wrocławiu (podpowiedź obszaru dla Google, tylko Polska); inne miasto trzeba dopisać.
- Napis u góry aplikacji i tytuł karty: „Taxi Radar” zamiast „Róża kierunków”.
- Własne adresy docelowe: limit 15 zamiast 3 (15 kolorów tras); pole własnego adresu tylko pod kafelkami.
- `sw.js`: pamięć `roza-v1.11.0`.

### Usunięto
- Dyktowanie adresu (🎤) i pole własnego adresu w szczegółach kafelka (powtarzało pole spod kafelków).
- Opisy drobnym drukiem w bloku „Nawiguj”, nad przyciskiem „Szczegółowe trasy” i pod wariantami szczegółowych tras.

### Dokumentacja
- `DOKUMENTACJA.md`: konta i katalog utrudnień (sekcje 2–8, 10–13, 15–17), instrukcja założenia projektu Firebase (sekcja 5), test 1.11.0 i lista kontrolna; wyniki listy 1.10.0 od właściciela. `POMYSLY.md`: parkingi i aktualizacja popytu ze zdjęć odłożone (01.12.2026), konta wdrożone w kodzie, korki na trasach na żądanie.
- Repozytorium: pull request #5 z wersją 1.10.0 (dokumentacja 1.8.0–1.10.0 bez danych prywatnych kont) czeka na scalenie.

---

## [1.10.0] - 2026-12-01

Zmiany po teście wersji 1.9.0 na telefonie właściciela (01.12.2026, ok. 1:30–2:10; decyzje E1–E6 w arkuszu, zakładka „Decyzje i zmiany”).

### Dodano
- Warianty „Szczegółowych tras” jako tymczasowe kafelki pod różą (np. 9 i 10, przy własnych adresach dalej), w kolorze kafelka głównego, do następnego „Sprawdź teraz”; stuknięcie pokazuje szczegóły i pogrubia wariant na mapie (decyzja E1, 0 zapytań więcej).
- Stuknięcie trasy na mapie otwiera jej kafelek (szeroka, niewidoczna linia do stukania).
- Kolory znaków przejazdów według stanu (decyzja E2): zielony = w ciągu 30 min brak pociągów pasażerskich, żółty = pociąg w ciągu 30 min, czerwony = zamknięcie trwa albo zacznie się w ciągu 5 min, szary = brak danych; legenda pod warstwami. Warstwa „Tory i przejazdy” sama pobiera pociągi z Transitous (0 zł, dane komórkowe jak przy rogatkach).
- Osobna warstwa „Pociągi na żywo” (dodana po wgraniu 1.9.0); „Zamknięte rogatki” pokazują zamknięcia, panel i plakietki. Komunikat w panelu, gdy w nocy nie jeżdżą pociągi.
- Komunikat bez internetu: „Brak internetu… Na ekranie ostatni wynik z …” zamiast „sprawdź internet”; po powrocie internetu podpowiedź.

### Zmieniono
- Najszybszy kafelek w złotej ramce (jak gwiazdka), żeby nie mylił się z białym podświetleniem kompasu.
- Nazwy osiedli na mapie według wielkości osiedla: z daleka najwyżej 8 (przybliżenie 11), 16 (12), 30 (13), dalej wszystkie; napisy nie nachodzą na siebie (decyzja E3).
- Dyktowanie: na iPhonie jeden końcowy wynik zamiast wyników pośrednich, koniec po 9 s bez odpowiedzi, komunikat z przyczyną i otwarcie klawiatury z jej mikrofonem, gdy się nie uda (decyzja E4: próba naprawy).
- Nazwa pod ikoną dla nowych instalacji: „Taxi” (manifest i iPhone, decyzja E5).
- `sw.js`: pamięć `roza-v1.10.0`.

### Dokumentacja
- Wyniki testu 1.9.0 na telefonie, test 1.10.0 i lista kontrolna 1.10.0 w `DOKUMENTACJA.md`, sekcja 17.

---

## [1.9.0] - 2026-12-01

Wgrana na Netlify 01.12.2026 ok. 1:15 (pliki i wersja sprawdzone; GitHub Pages do aktualizacji). Zmiany po przeglądzie listy kontrolnej 1.8.0 z właścicielem (30.11–01.12.2026; decyzje D1–D16 w arkuszu „Róża kierunków 1.8.0: lista kontrolna”).

### Dodano
- Ostatni wynik zapamiętany w telefonie: po ponownym otwarciu aplikacji kafelki, mapa i szczegółowe trasy wracają z godziną pomiaru („sprzed 12 min”), bez nowych zapytań o trasy (do 12 h).
- Własne adresy docelowe: pole pod kafelkami i w szczegółach kierunku, do 3 adresów. Każdy dostaje kafelek 9–11 z trasą, kolorami, popytem, plakietkami, szczegółowymi trasami i „Nawiguj”; ✕ usuwa adres. Przyciski Google Maps i Waze otwierają wpisany adres od razu, bez kosztów.
- Dyktowanie adresu przyciskiem 🎤 (rozpoznawanie mowy przeglądarki; gdzie niedostępne, przycisk się chowa).
- Nazwy osiedli na kafelkach i w szczegółach z naszych granic 48 osiedli (nowy plik `osiedla-granice.json`, liczone w telefonie, 0 zł) zamiast ogólnych nazw z Google; poza Wrocławiem nazwa z Google.
- Plakietka korka u góry kafelka od +3 min (od +8 min ciemnoczerwona), w tym samym miejscu co plakietka rogatek.
- Szczegółowe trasy: stuknięcie wiersza pogrubia jego trasę na mapie.
- Wskazanie punktu na mapie z potwierdzeniem: podpowiedź „przesuń mapę i stuknij”, pinezka z animacją, adres i przyciski Zapisz / Anuluj.
- Kompas: przycisk 🧭 w środku róży; strzałka pokazuje, w którą stronę patrzy telefon, a kafelek w tym kierunku się podświetla.
- Warstwa „Nazwy osiedli” (włącz / wyłącz).
- Wybór koloru stref popytu w Ustawieniach: fiolet (domyślny), turkus, błękit, bursztyn.
- Warstwa „Tory i przejazdy” (domyślnie włączona): tory i 63 przejazdy kolejowe na drogach dla aut we Wrocławiu (białe znaki z czerwonym ✕, nazwa ulicy przy przybliżeniu 15+). Stałe miejsca w nowym pliku `przejazdy.json` (ok. 15 KB, z OpenStreetMap, bez bocznic, dróg polnych, przejazdów tramwajowych, prywatnych i wojskowych).
- Zamknięte rogatki dla całego Wrocławia: zamknięcia liczone na żywo z pociągów Transitous dla wszystkich przejazdów z pliku; ✕ z godzinami przy przewidywanym zamknięciu. Sprawdzone na prawdziwym rozkładzie: tory pociągów mijają punkty przejazdów o 0–6 m.
- Skrypt `przejazdy2json.py` (dokumentacja) do odświeżania `przejazdy.json` raz na kilka miesięcy.
- Pociągi na mapie: strzałka kierunku jazdy i skrót przewoźnika (KD, IC, PR), bez logo firm.
- Pozycje „Osiedla na kafelkach, kompas i dyktowanie” oraz „Tory i przejazdy (OpenStreetMap, plik aplikacji)” w zestawieniu kosztów (14 pozycji).
- Skrypt `osiedla2json.py` tworzy też `osiedla-granice.json`; pliki testowe popytu w `dokumentacja\testy`.

### Zmieniono
- Numer wersji na samym dole strony zamiast w Ustawieniach.
- Kafelek: czas z dopiskiem „min”; najpierw osiedle, pod nim ulica, pełne nazwy w dwóch liniach (mniejsza czcionka przy długich nazwach); wszystkie napisy białe z cieniem (numery tras bez zmian).
- Gwiazdka ★ zawsze przy kierunku z najwyższą średnią prędkością (także z korkiem), większa i złota. Białe ramki bez zmian (zasada 85%).
- Warianty szczegółowych tras numerowane kolejnymi wolnymi numerami (np. 9 i 10, przy własnych adresach dalej) zamiast 2L i 2P; numery także w „Nawiguj”.
- Wiązka tras o stałej szerokości (ok. szerokości ulicy): im więcej tras razem, tym cieńsze linie.
- Przy włączonych „Korkach na ulicach” trasy są cienkie i przygaszone, żeby było widać kolory ruchu.
- Nazwy warstw: „Korki na ulicach” (bez „Google”), „Zamknięte rogatki”.
- Opis popytu („popyt: wtorek, 17:00–18:00 · dane popytu z: …”) pod wszystkimi warstwami; data danych nie jest już w legendzie.
- Panel rogatek pokazuje tylko przejazdy z pociągiem w ciągu 30 min i zbliżające się pociągi (ze skrótem przewoźnika); plakietki na kafelkach tylko przy przejazdach na trasie (najważniejsza, gdy jest ich kilka).
- „Pobierz popyt.json” na iPhonie otwiera systemowe „Udostępnij” (np. „Zachowaj w Plikach”).
- `sw.js`: pamięć `roza-v1.9.0`, z plikami `osiedla-granice.json` i `przejazdy.json`.

### Uwaga
- Pobieranie torów i przejazdów prosto z telefonu (Overpass API) odrzucone przed wdrożeniem: główny serwer od 2026 r. odrzuca takie zapytania (błąd 406), a zapasowy odpowiadał kilka minut. Dane są w pliku aplikacji.

### Usunięto
- Przycisk „↻ Odśwież popyt” (decyzja właściciela; dane i tak odświeżają się co godzinę).
- Warstwa „Komunikacja miejska”: ciemny styl mapy ukrywał jej linie, więc nic nie pokazywała (decyzja D9).

### Dokumentacja
- `DOKUMENTACJA.md`: wszystkie sekcje uzupełnione o 1.9.0; poprawione rozbieżności znalezione w przeglądzie (wersja w sekcjach 17 i 18, kolor stref, skala 1–4 w rozwiązywaniu problemów, pomiary w terenie w tabeli pomysłów, liczba pozycji kosztów, duplikat `ikony.py`, GitHub Pages w instalacji i architekturze). Wyniki przeglądu 1.8.0 i lista kontrolna 1.9.0 w sekcji 17.
- `POMYSLY.md`: tryb rower (odłożony, D10), historia pomiarów (pomysł).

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
- Aplikacja w wersji 1.7.0 działa też na GitHub Pages: https://dolnyslask-tech.github.io/TAXI-MAPA-WROCLAW/ (wielkie litery jak nazwa repozytorium; małymi literami 404).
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
- Szacunek dla pociągu zbliżającego się do przejazdu: odległość po torze, godzina przejazdu i godziny rogatek w panelu; pociąg wyróżniony na mapie, godziny zamknięcia przy znaku przejazdu.
- Panele pod mapą: osobno Ustawienia, Klucze API, Koszty i zużycie, Dane popytu; zwijane, jeden otwarty naraz, krótki stan w nagłówku.
- Panel „Dane popytu”: wgrywanie tabeli CSV ze sprawdzeniem (strefy, 7 × 24 h, wartości 1–4), użycie na telefonie, pobranie nowego `popyt.json` dla wszystkich, miejsce na zdjęcia (odczyt przez AI w planie).
- Pozycja „Pociągi na żywo i rogatki (Transitous)” w zestawieniu kosztów: 0 zł, licznik pobrań i megabajtów danych komórkowych.
- Ikony z napisem TAXI, nazwa na telefonie „Róża Taxi”.
- Skrypty w `dokumentacja`: `popyt2json.py` (strefy i harmonogram), `ikony.py` (ikony).

### Zmieniono
- Skala popytu z 1–3 na 1–4 (czerwony, pomarańczowy, żółty, zielony).
- Obsługa CSV harmonogramu w układzie „Strefa;Godzina;Pon…Nd”.
- Przełączniki warstw jako poziome „pigułki”.
- `sw.js`: pamięć `roza-v1.6.0` z plikami popytu.

### Poprawiono
- Błąd dodatkowej warstwy nie przerywa rysowania mapy i tras.

---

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

Pierwsza pełna wersja aplikacji działającej pod adresem https://peppy-fox-ecfa2a.netlify.app.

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
