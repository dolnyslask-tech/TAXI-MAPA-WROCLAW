# Taxi Radar: nawigacja po aplikacji

> Wspólny przewodnik dla kierowców (użytkowników) i administratora. Dotyczy wersji 1.12.0 (stan na 2026-12-01). Wgrywanie nowej wersji: rozdział 11.
> Pełny opis techniczny jest w `DOKUMENTACJA.md`, historia zmian w `CHANGELOG.md`.

Taxi Radar odpowiada na jedno pytanie: **w którą stronę opłaca się teraz jechać**. Sprawdza 8 kierunków wokół Ciebie (co 45°, domyślnie 5 km), pokazuje czas dojazdu, korki, osiedle, prognozę popytu i przejazdy kolejowe po drodze. Jednym stuknięciem otwierasz trasę w Google Maps albo Waze.

---

## 1. Szybki start (pierwsze 2 minuty)

1. **Otwórz aplikację** i zezwól na lokalizację.
2. **Zaloguj się:** bez konta aplikacja nie działa (zobaczysz komunikat „Zaloguj się”). Stuknij 👤 u góry albo przycisk w komunikacie i załóż konto (e-mail i hasło albo „Zaloguj kontem Google”). Konto działa od razu, bez zatwierdzania. Potrzebny jest działający klucz: własny (🔑 Klucze API) albo przydzielony przez administratora.
3. **Naciśnij „Sprawdź najszybszą trasę”.** Po kilku sekundach zobaczysz 8 kafelków i trasy na mapie.
4. **Wybierz kierunek:** zielony kafelek z białą ramką = płynnie i szybko; ★ ze złotą ramką = najszybsza jazda.
5. **Stuknij kafelek** i naciśnij **Google Maps** albo **Waze** w karcie trasy.

Na telefonie warto dodać aplikację do ekranu głównego (Chrome: menu ⋮ → „Dodaj do ekranu głównego”; Safari: Udostępnij → „Do ekranu początkowego”). Ikona nazywa się „Taxi Radar” (jeśli masz starą ikonę „Taxi”, usuń ją i dodaj aplikację ponownie).

---

## 2. Mapa ekranu (od góry do dołu)

| Miejsce | Co tam jest | Co możesz zrobić |
| --- | --- | --- |
| **Nagłówek** | „Taxi Radar”, stan pomiaru, przycisk 👤 | 👤 otwiera panel Konto |
| **Mapa** | Twoje miejsce (biała kropka), 8 tras w kolorach z numerami, nazwy osiedli i ulic, znaki przejazdów | stuknij trasę: otwiera jej kafelek; stuknij znak przejazdu: dymek z godzinami zamknięcia |
| **Warstwy mapy** (pod mapą) | przełączniki: korki na ulicach, strefy popytu, nazwy osiedli, nazwy ulic, trasy rowerowe, satelita, tory i przejazdy, pociągi na żywo, zamknięte rogatki, **zgłoszenia kierowców, popyt od kierowców, Moje miejsca** | włączaj i wyłączaj bez kosztów |
| **🚧 Przejazdy** (rozwijana sekcja) | w nagłówku najbliższe zamknięcie, po rozwinięciu lista: godziny rogatek, przejazd, „trasa N”, pociąg | rozwiń, gdy jedziesz przez tory |
| **Komunikat „Zaloguj się” / „Dostęp wstrzymany”** | nad kafelkami, gdy nie jesteś zalogowany albo administrator zawiesił lub zablokował konto | zaloguj się albo napisz do administratora |
| **Siatka: 8 kafelków** | kierunki 1–8 zgodnie z zegarem od północy | stuknij kafelek: szczegóły i nawigacja |
| **Orbita** | małe kółka wokół kafelków: Twoje Moje miejsca w kierunku, w którym leżą | stuknij kółko: zdjęcie, opis, odległość, Nawiguj |
| **Środek siatki** (stuknij: okienko „Skąd mierzyć?”: GPS, adres, punkt na mapie) | skąd był pomiar, adres, godzina, 🧭 kompas | stuknij środek: zmień miejsce pomiaru; 🧭 pokazuje, gdzie patrzy telefon |
| **Kafelki od 9** | Twoje własne adresy, a pod nimi tymczasowe warianty | ✕ usuwa kafelek |
| **Własny adres docelowy** | pole do wpisania adresu | „Dodaj” = nowy kafelek; Google Maps / Waze = od razu nawigacja |
| **„Sprawdź najszybszą trasę”** | nowy pomiar | naciskaj, gdy chcesz świeże dane (albo ustaw odświeżanie) |
| **Panele** | 📣 Ogłoszenia, 🕘 Ostatnie trasy, ⚠ Zgłoszenia z drogi, 🚖 Popyt od kierowców, 📍 Moje miejsca, ⚙ Ustawienia, 🔑 Klucze API, 💰 Koszty i zużycie, 🧾 Rozliczenia użytkownika, 📈 Dane popytu | otwierasz jeden naraz |
| **Stopka** | numer wersji | sprawdź po aktualizacji |

---

## 3. Jak czytać kafelek

```
┌──────────────────────────┐
│ ② Pn-Wsch   korek +4′    │  numer i kierunek, plakietki
│ 7 min                    │  czas dojazdu
│ Grabiszyn – Grabiszynek  │  osiedle w punkcie docelowym
│ Inżynierska              │  ulica
│ 3.8 km                   │  dystans
│ 92%            33 km/h ▮▮│  część trasy · średnia prędkość · popyt
└──────────────────────────┘
```

| Znak | Znaczenie |
| --- | --- |
| Kolor zielony / żółty / czerwony | płynnie / wolniej / korek (względem normalnego ruchu); w Ustawieniach możesz przełączyć na kolory wg prędkości |
| ★ i złota ramka | najwyższa średnia prędkość |
| Biała ramka | najlepsze kierunki: bez korka i prawie tak szybkie jak najszybszy |
| „korek +4′” | ile minut dokłada korek (od +3 min; od +8 min ciemnoczerwona) |
| „✕ rogatki +3′” / „✕ rogatki?” | przy dojeździe przejazd prawdopodobnie zamknięty / może być zamknięty (gdy włączysz warstwę „Zamknięte rogatki”) |
| Pasek popytu po prawej | 1 czerwony = niski, 2 pomarańczowe = umiarkowany, 3 żółte = wysoki, 4 zielone = bardzo wysoki |
| 92% | jaka część trasy Google zostaje w wybranej odległości |

---

## 4. Szczegóły kafelka (karta trasy)

Stuknij dowolny kafelek. Zobaczysz kartę trasy:

1. **Trasa:** osiedle, ulica, dystans, prędkość, korek, czas.
2. **Nawigacja:** przyciski **Google Maps** i **Waze** (na Androidzie także „Inna aplikacja”) prowadzą do końca tej trasy. Nic nie kosztują.
3. **Utrudnienia na trasie**, w kolejności jazdy z kilometrami:
   - **Przejazdy kolejowe** (zawsze, bez kosztów): np. „zamknięty przy dojeździe (16:46): rogatki 16:44–16:48, czekanie ok. 2 min · KD D6” albo „otwarty przy dojeździe: brak pociągów osobowych”.
   - **Korki na odcinkach** (na przycisk): „Sprawdź korki na odcinkach” pokazuje, na których ulicach jest korek albo zwolnienie, i zaznacza te odcinki na mapie. Na przycisku widać, ile zostało z 1000 darmowych sprawdzeń w miesiącu. Wynik pamięta się do następnego „Sprawdź najszybszą trasę”.
4. **Szczegółowe trasy:** 2 dodatkowe punkty po bokach (np. numery 9 i 10). Każdy wariant ma własne przyciski nawigacji; stuknij wariant, żeby zobaczyć jego utrudnienia. Warianty pojawiają się też jako kafelki pod różą (✕ usuwa).

**Przejazdy dotyczą tylko zarejestrowanych pociągów osobowych.** Pociągów towarowych i manewrów nie ma w danych: zawsze patrz na rogatki.

---

## 5. Typowe sytuacje

| Sytuacja | Co zrobić |
| --- | --- |
| **Po kursie: gdzie teraz?** | „Sprawdź najszybszą trasę” → kafelek z białą ramką i wysokim popytem (3–4 paski) → Google Maps / Waze |
| **Jadę przez tory** | rozwiń 🚧 Przejazdy albo spójrz na znaki na trasie: czerwony z godziną = zamknięcie w czasie dojazdu |
| **Korek na trasie, ale gdzie?** | stuknij kafelek → „Sprawdź korki na odcinkach” (1 droższe sprawdzenie) |
| **Stały cel (dworzec, lotnisko, galeria)** | wpisz adres w „Własny adres docelowy” → „Dodaj”; kafelek wraca przy każdym pomiarze (każdy adres to 1 trasa więcej przy „Sprawdź najszybszą trasę”) |
| **Chcę sprawdzić inne miejsce niż GPS** | stuknij środek róży → wyszukaj adres albo wskaż punkt na mapie |
| **Szukam adresu poza Wrocławiem** | dopisz miasto, np. „Rynek 1, Oława” (bez miasta aplikacja szuka we Wrocławiu) |
| **Nie widzę nazw ulic na mapie** | warstwy → „Nazwy ulic” |
| **Brak internetu** | na ekranie zostaje ostatni wynik z godziną pomiaru |

---

## 6. Konto (👤)

### 6.1. Zakładanie konta e-mailem (użytkownik, krok po kroku)

1. Otwórz aplikację i stuknij **👤 Zaloguj** w prawym górnym rogu.
2. W polu **E-mail** wpisz swój adres, np. `jan.kowalski@gmail.com`.
3. W polu **Hasło** wpisz nowe hasło (co najmniej 6 znaków). Zapamiętaj je: to hasło do Taxi Radar, nie do poczty.
4. Stuknij **„Załóż konto”**. Pojawi się komunikat „Konto założone. Wysłaliśmy link potwierdzający…”, a na przycisku u góry Twoja nazwa.
5. Otwórz pocztę i kliknij link od Firebase / Taxi Radar (sprawdź też spam). Dopóki tego nie zrobisz, w 👤 widać „E-mail niepotwierdzony” i przycisk „Wyślij link ponownie”.
6. **Napisz do administratora**, że założyłeś konto, i podaj e-mail. Administrator przydzieli Ci klucz (rozdział 7.2). Jeśli masz własny klucz Google Maps, wpisz go w **🔑 Klucze API** → „Zapisz klucz”: zapisze się też w koncie.
7. Gdy administrator da znać, stuknij 👤 (otwarcie panelu odświeża konto). W 👤 zobaczysz „klucz od administratora: …”. Naciśnij **„Sprawdź najszybszą trasę”**.

Następnym razem, także na innym telefonie: 👤 → ten sam e-mail i hasło → **„Zaloguj”**. Konto Google zamiast e-maila: 👤 → **„Zaloguj kontem Google”** (kroki 2–5 odpadają).

**Logowanie na kolejnym telefonie:** 👤 → ten sam e-mail i hasło (albo Google). Ustawienia i klucz od administratora pojawią się same.

**Co daje konto:**
- Twój klucz Google Maps na każdym telefonie: wpisz go raz w **🔑 Klucze API** → „Zapisz klucz”, a po zalogowaniu zapisze się też w koncie (albo dostaniesz klucz od administratora, bez wpisywania),
- te same ustawienia i warstwy na każdym telefonie,
- wspólny licznik zużycia ze wszystkich Twoich urządzeń (w 💰 Koszty i zużycie).

- **Ostatnie trasy** i **Moje miejsca** na każdym telefonie (rozdział 6.2).

**Czego konto nie zapisuje:** nie śledzi lokalizacji w tle. Zapisuje tylko to, co sam zapiszesz (pomiary w Ostatnich trasach, Moje miejsca, zgłoszenia, oceny popytu). Własne adresy docelowe (kafelki od 9) zostają w telefonie.

**Nie pamiętam hasła:** 👤 → wpisz e-mail → „Nie pamiętam hasła” → link w e-mailu (sprawdź też spam).

**Wylogowanie:** 👤 → „Wyloguj”. Klucz z konta znika z telefonu (własny klucz zostaje).

**iPhone, aplikacja z ekranu głównego:** jeśli okno Google się nie otwiera, zaloguj się e-mailem albo otwórz adres aplikacji w Safari.

### 6.2. Nowe funkcje konta (od 1.12.0)

**Co sprawdzać** (rozwijana lista pod zielonym przyciskiem). Domyślnie „Różne kierunki na określonym dystansie” z suwakiem dystansu. Druga opcja: „Miejsca z Google Maps w różnych kierunkach”: wpisz np. `mechanik`, ustaw ocenę od (np. 4,0 ★), promień i „tylko otwarte teraz”, naciśnij przycisk. Wynik zastępuje pomiar: na każdym kafelku kierunku najbliższy mechanik w tę stronę (nazwa i ulica), a puste kierunki mają „brak w tym kierunku”. Poprzedni pomiar sam zapisze się w „Ostatnich trasach”. Koszt: 1 wyszukanie (5000 gratis w miesiącu) + do 8 tras.

**Koszt na przycisku.** Pod napisem przycisku zawsze widać, ile zapytań zużyje to jedno naciśnięcie i ile to kosztuje: „0 zł, w darmowej puli (zostało …)” albo cenę w zł na pomarańczowym tle, gdy darmowa pula się skończyła. Dzięki temu przy droższym wyszukaniu decydujesz, czy i kiedy kliknąć.

**Wpisz punkt docelowy.** Po „Dodaj” kafelek nowego adresu otwiera się sam, a na orbicie wokół siatki pojawia się małe kółko z liczbą minut w kolorze kafelka: od razu widać, w którą stronę jest ten punkt.

**Oko na kafelku** (lewy dolny róg) chowa albo pokazuje tę jedną trasę na mapie. Wszystkie trasy naraz: warstwa „Trasy na mapie”.

**🕘 Ostatnie trasy.** Po pomiarze naciśnij **„💾 Zapisz pomiar”** pod zielonym przyciskiem. W panelu: nazwij pomiar (np. „Dom rano”), **„▶ Odtwórz i porównaj z teraz”** albo **„🗑 Usuń”**. Otwórz panel → stuknij pomiar → **„Porównaj z teraz”**. Aplikacja liczy trasy z tego samego miejsca do tych samych punktów i pokazuje kartę: szary pasek = wtedy, kolorowy = teraz, zielone „−3′” = szybciej, czerwone „+2′” = wolniej, na górze średnia. Gdzie to jest: w telefonie i w Twoim koncie (jeden dokument, bez przebiegu tras), więc widać je na każdym urządzeniu. Koszt: zapis i odczyt w bazie są darmowe; płaci się tylko za „Porównaj z teraz”: 1 trasa na kafelek (jak pomiar). Przykład: wieczorem sprawdź trasy z domu, rano jednym stuknięciem zobacz, które kierunki się zakorkowały.

**📍 Moje miejsca.** Miejsca grupujesz w kategorie (np. Postoje, Prywatne). Zaznacz przy miejscu albo przy całej kategorii, do których liczyć minuty dojazdu: pod kółkiem na orbicie pojawią się minuty (zielone, żółte, czerwone jak kafelki). Każde zaznaczone miejsce to 1 dodatkowe zapytanie przy każdym pomiarze, więc zaznaczaj tylko te, których teraz potrzebujesz; odznaczone dalej są na orbicie i mapie. „+ Dodaj miejsce” → nazwa (np. Dom), adres albo „obecne miejsce pomiaru”, opis, zdjęcie → Zapisz. Miejsce pojawi się jako małe kółko wokół kafelków (w swoim kierunku) i na mapie. Odznaczone miejsce jest tylko punktem odniesienia i nie liczy tras. Do 30 miejsc. Po wybraniu zdjęcia przesuń je palcem i ustaw przybliżenie, żeby w kółku był fragment na ikonę (np. twarz albo brama); całe zdjęcie zostaje w karcie miejsca.

**⚠ Zgłoszenia z drogi.** Widzisz zamknięte rogatki, wypadek albo roboty? Otwórz panel i stuknij przycisk. Telefon bierze Twoje miejsce z GPS i zapisuje w bazie: rodzaj, punkt, godzinę i godzinę wygaśnięcia (15 min, 30 min albo 2 h). Telefony innych zalogowanych kierowców co kilka minut pobierają aktywne zgłoszenia i pokazują je na mapie jako ikonkę z wiekiem (np. 🚧 4′). Po czasie zgłoszenie znika samo. Twojego nazwiska ani e-maila nikt nie widzi. Swoje zgłoszenie możesz usunąć wcześniej. Przy przejeździe najprościej: stuknij znak na mapie → **„Zamknięty teraz”** albo **„Otwarty teraz”**; to od razu sprawdza też prognozę rogatek.

**🚖 Popyt od kierowców.** Gotowe dane o popycie w osiedlach (1–4) wgrywa administrator; liczą się tylko one. Lista pokazuje osiedla od największego popytu i godzinę danych, a warstwa „Popyt od kierowców” koloruje osiedla na mapie (zielony = dużo klientów, czerwony = mało).

**📣 Ogłoszenia** od administratora (czerwona kropka = nowe) i **🧾 Zużycie użytkownika**: Twoje zużycie w miesiącu, limit, ile zostało i zestawienia miesięczne od administratora (monitorowanie, nie rachunek).

**Limity:** każde konto ma miesięczny limit (domyślnie 2000 tras, 150 sprawdzeń korków, 3000 adresów) i 300 tras dziennie na telefon. Po limicie aplikacja pokaże komunikat; większy limit ustala administrator.

---

## 7. Administrator

### 7.1. W aplikacji (👤 → „Użytkownicy”)

Panel widzi tylko konto z rolą `admin`. Otwórz 👤 i naciśnij **„Pokaż użytkowników”** (potem „Odśwież listę”).

| Kolumna / pole | Co znaczy |
| --- | --- |
| e-mail, rola | kto i z jakimi uprawnieniami |
| urządzenia, trasy, korki na odcinkach, adresy, mapa | zużycie w tym miesiącu (suma urządzeń tego konta) |
| wg cennika / udział w koszcie | wartość zużycia według cennika Google i część rzeczywistego kosztu po darmowej puli |
| Rola | `użytkownik` albo `administrator` |
| Stan konta, powód | `aktywne`, `zawieszone` (brak dostępu, klucz zostaje; np. przerwa), `zablokowane` (brak dostępu, przydzielony klucz odebrany). Powód widzi użytkownik. Działa najpóźniej po 15 min albo po otwarciu 👤 u użytkownika |
| Limity (trasy, korki, adresy) | miesięczny limit osoby; puste pole = domyślny (2000 / 150 / 3000) |
| Nazwa klucza, klucz przydzielony | osobny klucz Google Maps dla tej osoby (np. „kierowca-1”) → „Zapisz”. Potrzebny tylko wtedy, gdy osoba nie ma własnego klucza: własny (wpisany przez nią w 🔑 Klucze API) ma pierwszeństwo i widać go w wierszu jako „własny klucz …abcd” |

Pod listą: **„Zapisz zużycie w kontach”** (każdy zobaczy swoje w 🧾), **„Pobierz CSV”** (do arkusza), **„Zgodność prognozy”** (ile zgłoszeń rogatek potwierdziło prognozę) i **„Usuń wygasłe zgłoszenia”** (porządki, raz na tydzień–miesiąc). **Ogłoszenie:** 📣 Ogłoszenia → formularz na dole → tytuł, treść, zdjęcie → „Opublikuj dla wszystkich”; „Usuń ogłoszenie” przy kafelku.

**Blokada a klucz:** gdy blokujesz konto z przydzielonym kluczem, u góry aplikacji pojawi się **🔔 Usuń klucz „kierowca-N” (…abcd)** z przyciskiem **„Otwórz Dane logowania”** (Google Cloud, projekt „Roza kierunkow”, zaloguj się kontem z kluczami Map). Tam kliknij klucz o tej nazwie → Usuń, potem w aplikacji **„Zrobione”**. Powód: blokada w aplikacji nie unieważnia kopii klucza.

**Popyt od kierowców (administrator):** 🚖 Popyt od kierowców → pole „Dane” (wzór `Osiedle;Poziom`, wszystkie 48 osiedli są już wpisane) → wpisz poziomy 1–4 (puste = brak danych) albo wczytaj plik CSV z Excela → **„Opublikuj dla wszystkich”**. Błędna nazwa osiedla albo poziom zatrzymują publikację z komunikatem. „Wyczyść dane” usuwa komplet.

### 7.2. Przydział klucza nowemu kierowcy (administrator, krok po kroku)

**A. Utwórz osobny klucz w Google Cloud** (projekt z kluczami Map, np. „Roza kierunkow”; ok. 3 min):
1. Wejdź na https://console.cloud.google.com/apis/credentials i u góry wybierz projekt z kluczami Map.
2. **„Utwórz dane logowania” → „Klucz interfejsu API”.** Skopiuj klucz.
3. Kliknij nazwę nowego klucza i zmień ją na np. **„kierowca-1”**.
4. **Ograniczenia aplikacji → Witryny (referrery HTTP):** dodaj `https://peppy-fox-ecfa2a.netlify.app/*` i `https://dolnyslask-tech.github.io/*`.
5. **Ograniczenia interfejsów API:** zaznacz te same co w głównym kluczu: Maps JavaScript API, Routes API, Geocoding API → **Zapisz**.
6. Opcjonalnie: w Google Maps Platform → Limity ustaw dzienny limit dla tego klucza, żeby jedna osoba nie zużyła wspólnej puli.

**B. Przydziel klucz w aplikacji:**
1. Kierowca musi mieć już konto (rozdział 6.1).
2. 👤 → **„Pokaż użytkowników”**. Znajdź jego e-mail na liście.
3. W polu **„nazwa klucza”** wpisz np. `kierowca-1`, w polu **„klucz przydzielony”** wklej klucz z kroku A.2.
4. Naciśnij **„Zapisz”** przy tym wierszu. Pojawi się „Zapisano: …”.
5. Daj znać kierowcy: po otwarciu 👤 klucz działa od razu, bez wylogowania.

**Sprawdzenie:** w wierszu kierowcy po kilku dniach widać jego trasy i udział w koszcie. Jeśli ma „własny klucz …abcd”, używa swojego, a przydzielony jest tylko zapasowy.

**Zabranie klucza:** wyczyść pole klucza → „Zapisz” (aplikacja kierowcy przestanie go używać po otwarciu 👤), a w Google Cloud usuń klucz „kierowca-1”, żeby przestał działać wszędzie.

### 7.3. W konsoli Firebase

Wejście: https://console.firebase.google.com → projekt **roza-konta** (konto konto administratora w domenie dolnyslask.tech).

| Gdzie | Po co |
| --- | --- |
| Authentication → Users | lista kont, wyłączenie albo usunięcie konta, reset hasła |
| Authentication → Sign-in method | które sposoby logowania są włączone (e-mail i Google) |
| Firestore Database → Data → `users` | profile; tu ręcznie zmienia się pole `role` (`user` → `admin`) |
| Firestore Database → Rules | zasady dostępu (z pliku `firestore.rules`) |
| Usage and billing | zużycie projektu; plan Spark = 0 USD |

**Nadanie roli administratora:** Firestore → `users` → dokument osoby (e-mail w polu `email`) → pole `role` → wartość `admin` → zapisz. Kolejnych administratorów możesz potem nadawać w aplikacji.

---

## 8. Koszty: co jest płatne, a co nie

Otwórz **💰 Koszty i zużycie**. Każda pozycja ma usługę, limity, licznik i wyjaśnienie „Co to za koszt?”.

| Płatne po darmowej puli (Google Maps, płaci administrator) | Bez opłat |
| --- | --- |
| 1. Trasy (5000 w miesiącu gratis) | nawigacja Google Maps / Waze z przycisków |
| 2. Adresy, ulice i osiedla (10 000 gratis) | warstwy mapy, nazwy ulic i osiedli |
| 3. Wczytanie mapy (10 000 gratis) | pociągi i przejazdy (Transitous, OpenStreetMap) |
| 4. Korki na odcinkach (1000 gratis, osobna pula) | konta Firebase (plan Spark: limit zamiast rachunku) |
| | prognoza popytu, kompas, osiedla na kafelkach |

**Dobre nawyki:**
- „Sprawdź najszybszą trasę” naciskaj, gdy naprawdę wybierasz kierunek; odświeżanie co kilka minut zużywa pulę tras.
- Własnych adresów dodawaj tylko tyle, ile używasz: każdy to 1 trasa przy każdym pomiarze.
- „Korki na odcinkach” sprawdzaj dla trasy, którą naprawdę rozważasz.
- Od 80% puli aplikacja ostrzega pod przyciskiem „Sprawdź najszybszą trasę”.

---

## 9. Słowniczek

| Słowo | Znaczenie |
| --- | --- |
| Pomiar | jedno naciśnięcie „Sprawdź najszybszą trasę”: 8 tras + własne adresy (albo najbliższe miejsca) |
| Punkt docelowy | koniec trasy kafelka w wybranej odległości (domyślnie 5 km) |
| Wariant | dodatkowa trasa obok głównej (po „Szczegółowych trasach”) |
| Pula | darmowa liczba zapytań w miesiącu |
| Klucz API | „hasło” aplikacji do Google Maps, przydziela je administrator |
| Rola | `użytkownik` albo `administrator` (panel użytkowników) |
| Rogatki | zapory na przejeździe kolejowym |

---

## 10. Rytm pracy, żeby narzędzie pomagało na co dzień

- **Początek zmiany:** otwórz aplikację, zaloguj się, sprawdź stopkę (wersja) i 🚧 Przejazdy.
- **Po każdym kursie:** „Sprawdź najszybszą trasę” → kierunek z białą ramką i popytem → nawigacja.
- **Raz w tygodniu (administrator):** 💰 Koszty i zużycie oraz panel „Użytkownicy”: kto ile zużywa, czy pula wystarcza.
- **Coś nie działa albo masz pomysł:** zapisz godzinę i co widziałeś (najlepiej zrzut ekranu) i przekaż administratorowi.

---

## 11. Wgrywanie nowej wersji na Netlify (administrator)

### 11.1. Krok po kroku (ok. 2 min, 15 z 300 kredytów miesięcznie)

1. Na komputerze otwórz folder **Pulpit → roza-kierunkow**. W środku są dwa foldery: `strona` i `dokumentacja`.
2. W przeglądarce wejdź na https://app.netlify.com i zaloguj się. Kliknij stronę **peppy-fox-ecfa2a**.
3. U góry wybierz zakładkę **Deploys**.
4. Na dole listy wdrożeń jest pole z napisem w stylu **„Need to update your site? Drag and drop your site output folder here”**.
5. **Przeciągnij cały folder `strona`** (sam folder, nie jego zawartość i nie folder `dokumentacja`) z okna Eksploratora na to pole. Upuść.
6. Poczekaj kilka sekund, aż na górze listy pojawi się nowe wdrożenie ze stanem **Published**.
7. Na telefonie zamknij Taxi Radar całkowicie (przesuń z listy ostatnich aplikacji) i otwórz ponownie. Na dole sprawdź **„Taxi Radar · wersja 1.12.0”**. Jeśli nadal stara: odczekaj minutę i otwórz jeszcze raz (telefon trzyma kopię poprzedniej wersji do pierwszego otwarcia z internetem).
8. Przejdź listę kontrolną: `DOKUMENTACJA.md`, sekcja 17, „Lista kontrolna po wdrożeniu wersji 1.12.0”.

Nie wgrywaj folderu `dokumentacja`: wszystko w `strona` jest publiczne.

### 11.2. Jeśli coś pójdzie źle

W **Deploys** kliknij poprzednie wdrożenie → **Publish deploy**: strona wraca do poprzedniej wersji w kilka sekund (bez kosztu kredytów za nowe wgranie).

### 11.3. Włączenie wyszukiwania miejsc (raz, przed pierwszym użyciem trybu „Najbliższe miejsca”)

1. https://console.cloud.google.com → zaloguj się kontem z kluczami Map → u góry projekt **„Roza kierunkow”**.
2. **Interfejsy API i usługi → Biblioteka** → wyszukaj **„Places API (New)”** → **Włącz**.
3. **Interfejsy API i usługi → Dane logowania** → kliknij klucz aplikacji → **Ograniczenia interfejsów API** → dopisz **Places API (New)** → **Zapisz** (działa po kilku minutach).
4. Opcjonalnie: **Interfejsy API i usługi → Places API (New) → Limity** → dzienny limit „Text Search” np. 150 (granica darmowej puli to ok. 160 dziennie).
5. Zrób to też dla kluczy kierowców (kierowca-N), jeśli mają korzystać z wyszukiwania miejsc.
