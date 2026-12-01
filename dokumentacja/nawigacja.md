# Taxi Radar: nawigacja po aplikacji

> Przewodnik dla kierowców (użytkowników) i administratora. Wersja 1.12.0, stan na 2026-12-01.
> Opis techniczny: `DOKUMENTACJA.md`; historia zmian: `CHANGELOG.md`; wgrywanie nowej wersji: rozdział 11.

Taxi Radar odpowiada na pytanie: **w którą stronę opłaca się teraz jechać**. Sprawdza 8 kierunków wokół Ciebie (domyślnie 5 km), pokazuje czas dojazdu, korki, osiedle, prognozę popytu i przejazdy kolejowe po drodze. Może też znaleźć najbliższe miejsca z Google Maps (np. warsztat) w każdym kierunku. Jednym stuknięciem otwierasz trasę w Google Maps albo Waze.

---

## 1. Szybki start

1. **Otwórz aplikację:** https://peppy-fox-ecfa2a.netlify.app. Dodaj ją do ekranu głównego (Android: ⋮ → „Zainstaluj aplikację”; iPhone, Safari: Udostępnij → „Do ekranu początk.”). Pod ikoną: „Taxi Radar”.
2. **Zaloguj się:** bez konta aplikacja nie działa. Stuknij 👤 albo przycisk w komunikacie „Zaloguj się”: kontem Google albo e-mailem i hasłem. Konto działa od razu. Potrzebny jest klucz API: własny (🔑 Klucze API) albo przydzielony przez administratora.
3. **Naciśnij zielony „Sprawdź najszybszą trasę”.** Pod napisem widzisz, ile zapytań zużyje to naciśnięcie i ile to kosztuje (zwykle „0 zł, w darmowej puli”).
4. **Wybierz kierunek:** zielony kafelek z białą ramką = płynnie i szybko; ★ ze złotą ramką = najwyższa prędkość.
5. **Stuknij kafelek** → **Google Maps** albo **Waze**.

---

## 2. Ekran od góry do dołu

| Miejsce | Co tam jest | Co możesz zrobić |
| --- | --- | --- |
| **Nagłówek** | „Taxi Radar” i 👤 | 👤 otwiera Konto |
| **Komunikat** (gdy trzeba) | „Zaloguj się” albo „Dostęp wstrzymany” (konto zawieszone lub zablokowane, z powodem) | zaloguj się albo napisz do administratora |
| **Siatka 8 kafelków** | kierunki 1–8 zgodnie z zegarem od północy | stuknij kafelek: karta trasy; oko w rogu: trasa na mapie |
| **Środek siatki** | skąd był pomiar, adres, godzina, 🧭 kompas | stuknij: okienko „Skąd mierzyć?” (GPS, adres, punkt na mapie) |
| **Orbita** (kółka wokół siatki) | własne adresy (liczba minut w kolorze kafelka) i Moje miejsca (ikona, minuty) w kierunku, w którym leżą | stuknij: kafelek adresu albo karta miejsca |
| **Kafelki od 9** | Twoje własne adresy docelowe i tymczasowe warianty szczegółów | ✕ usuwa kafelek |
| **Zielony przycisk** | „Sprawdź najszybszą trasę” (w trybie miejsc „Szukaj: …”) z kosztem pod napisem | nowy pomiar |
| **„💾 Zapisz pomiar”** | zapis do „Ostatnich tras” | zapisz pomiar, który chcesz później porównać |
| **„Co sprawdzać”** | tryb: różne kierunki (suwak dystansu) albo miejsca z Google Maps | wybierz tryb i filtry |
| **„Wpisz punkt docelowy”** | pole adresu, „Dodaj”, Google Maps / Waze | nowy kafelek od 9 albo od razu nawigacja |
| **Mapa i warstwy** | trasy, osiedla, ulice, przejazdy, zgłoszenia, Moje miejsca | włączaj i wyłączaj warstwy (bez kosztów) |
| **🚧 Przejazdy kolejowe** | najbliższe szacowane zamknięcia rogatek | rozwiń, gdy jedziesz przez tory |
| **Panele** | 📣 Ogłoszenia · 🕘 Ostatnie trasy · ⚠ Zgłoszenia z drogi · 🚖 Popyt od kierowców · 📍 Moje miejsca · ⚙ Ustawienia · 🔑 Klucze API · 💰 Koszty i zużycie · 🧾 Zużycie użytkownika · 📈 Dane popytu | otwierasz jeden naraz |
| **Stopka** | „Taxi Radar · wersja” | sprawdź po aktualizacji |

---

## 3. Jak czytać kafelek

```
┌──────────────────────────┐
│ ② Pn-Wsch   korek +4′    │  numer i kierunek, plakietki
│ 7 min                    │  czas dojazdu
│ Grabiszyn – Grabiszynek  │  osiedle (w trybie miejsc: nazwa miejsca)
│ Inżynierska              │  ulica
│ 3.8 km                   │  dystans
│ 👁 92%        33 km/h ▮▮ │  oko · część trasy · prędkość · popyt
└──────────────────────────┘
```

| Znak | Znaczenie |
| --- | --- |
| Kolor zielony / żółty / czerwony | płynnie / wolniej / korek (albo wg prędkości, wybór w Ustawieniach) |
| ★ i złota ramka | najwyższa średnia prędkość |
| Biała ramka | najlepsze kierunki: bez korka i prawie tak szybkie jak najszybszy |
| „korek +4′” | ile minut dokłada korek |
| „✕ rogatki +3′” / „✕ rogatki?” / „✕ przejazd” | przejazd prawdopodobnie zamknięty przy dojeździe / może być zamknięty / przejazd na trasie bez pociągów w prognozie |
| Pasek popytu po prawej | prognoza z harmonogramu: 1 czerwony niski … 4 zielone bardzo wysoki |
| 👁 oko | trasa widoczna na mapie; stuknij, żeby ją schować (czerwona obwódka) |
| „brak w tym kierunku” | tryb miejsc: w tym kierunku nie znaleziono miejsca |

---

## 4. Karta trasy (stuknięcie kafelka)

1. **Trasa:** osiedle, ulica, dystans, prędkość, korek, czas.
2. **Nawigacja:** **Google Maps** i **Waze** (na Androidzie też „Inna aplikacja”). Bez kosztów.
3. **Utrudnienia w kolejności jazdy:** przejazdy kolejowe od razu (np. „zamknięty przy dojeździe 16:46, czekanie ok. 2 min”), **„Sprawdź korki na odcinkach”** na przycisk (1 droższe zapytanie z osobnej puli 1000 w miesiącu; liczba pozostałych na przycisku).
4. **Szczegółowe trasy:** 2 warianty po bokach (np. 9 i 10), każdy z nawigacją; pojawiają się też jako kafelki (✕ usuwa).

**Przejazdy dotyczą tylko zarejestrowanych pociągów osobowych.** Pociągów towarowych i manewrów nie ma w danych: zawsze patrz na rogatki.

---

## 5. Co sprawdzać, punkty docelowe i miejsce pomiaru

- **Różne kierunki na określonym dystansie** (domyślnie): 8 kierunków, suwak dystansu w „Co sprawdzać”.
- **Miejsca z Google Maps w różnych kierunkach:** wpisz np. `mechanik`, ustaw „Ocena od”, promień i „Tylko otwarte teraz”, naciśnij „Szukaj: mechanik”. Na każdym kafelku kierunku pojawi się najbliższe takie miejsce (nazwa i ulica), a puste kierunki mają „brak w tym kierunku”. Poprzedni pomiar sam zapisze się w „Ostatnich trasach”. Koszt: 1 wyszukanie (5000 gratis w miesiącu) + do 8 tras.
- **Koszt na przycisku:** zawsze widać liczbę zapytań i koszt; po wyczerpaniu darmowej puli cena pojawia się na pomarańczowym tle. Dzięki temu przy droższych wyszukaniach decydujesz, czy i kiedy kliknąć.
- **Wpisz punkt docelowy:** adres → „Dodaj”. Kafelek od 9 otwiera się sam, a na orbicie pojawia się kółko z minutami w kolorze kafelka. Do 15 adresów; każdy to 1 trasa więcej przy każdym pomiarze. Bez miasta aplikacja szuka we Wrocławiu („Rynek 1, Oława” znajdzie Oławę).
- **Inne miejsce pomiaru:** stuknij środek siatki → „Skąd mierzyć?”: GPS, adres („Szukaj” od razu mierzy) albo „Wskaż punkt na mapie” (pinezka → „Zapisz”). Nowy pomiar zastępuje poprzedni na kafelkach, a poprzedni trafia do „Ostatnich tras”.

---

## 6. Konto (👤) i funkcje konta

### 6.1. Zakładanie konta e-mailem

1. Stuknij **👤 Zaloguj** (albo przycisk w komunikacie „Zaloguj się”).
2. Wpisz e-mail i nowe hasło (co najmniej 6 znaków; to hasło do Taxi Radar, nie do poczty) → **„Załóż konto”**.
3. Kliknij link potwierdzający w poczcie (sprawdź spam). Do tego czasu w 👤 jest „E-mail niepotwierdzony · wyślij link ponownie”.
4. Klucz: jeśli masz własny klucz Google Maps, wpisz go w **🔑 Klucze API** → „Zapisz klucz” (zapisze się też w koncie). Jeśli nie, napisz do administratora; po przydziale stuknij 👤 (odświeża konto).

Konto Google zamiast e-maila: 👤 → **„Zaloguj kontem Google”**. Na iPhonie aplikacja przejdzie na stronę Google i wróci zalogowana. Na kolejnym telefonie zaloguj się tym samym kontem: ustawienia, klucz, Ostatnie trasy i Moje miejsca pojawią się same. „Nie pamiętam hasła” wysyła link do zmiany. „Wyloguj” usuwa z telefonu klucz od administratora (własny zostaje) i kopię Moich miejsc.

Panel Konto pokazuje e-mail i etykiety: rola, stan konta, klucz (końcówka i skąd jest).

### 6.2. Funkcje konta

**🕘 Ostatnie trasy.** Po pomiarze naciśnij **„💾 Zapisz pomiar”**. W panelu: nadaj nazwę (np. „Dom rano”) → „Zapisz nazwę”; **„▶ Odtwórz i porównaj z teraz”** liczy te same trasy teraz i pokazuje kartę (szary pasek = wtedy, kolorowy = teraz, zielone „−3′” szybciej, czerwone „+2′” wolniej, średnia na górze); **„🗑 Usuń”**. Zapisy są w telefonie i w koncie (do 20); zapis i odczyt są darmowe, płaci się tylko za trasy przy odtworzeniu (koszt na przycisku).

**📍 Moje miejsca.** „+ Dodaj miejsce” → nazwa, **kategoria** (wybierz albo wpisz nową, np. Postoje, Prywatne), adres albo „obecne miejsce pomiaru”, opis, zdjęcie. Po wybraniu zdjęcia przesuń je palcem i ustaw przybliżenie, żeby w kółku był fragment na **ikonę**; całe zdjęcie zostaje w karcie miejsca („Zmień kadr ikony” przy edycji). Przy miejscu i przy całej kategorii jest pole zaznaczenia: **zaznaczone dostają minuty dojazdu** (pod ikoną na orbicie i na mapie, w kolorze jak kafelki). Każde zaznaczone miejsce to **1 dodatkowe zapytanie przy każdym pomiarze**, więc zaznaczaj tylko te, których teraz potrzebujesz; odznaczone dalej są na orbicie i mapie jako punkt odniesienia. Do 30 miejsc.

**⚠ Zgłoszenia z drogi.** Widzisz zamknięte rogatki, wypadek albo roboty? Stuknij przycisk w panelu: telefon bierze Twoje miejsce z GPS, a inni zalogowani kierowcy widzą zgłoszenie na mapie (np. 🚧 4′). Znika samo (15 min, 30 min albo 2 h); swoje możesz usunąć wcześniej. Przy przejeździe najprościej: stuknij znak na mapie → **„Zamknięty teraz”** albo **„Otwarty teraz”** (to też sprawdza prognozę rogatek). Nikt nie widzi, kto zgłosił.

**🚖 Popyt od kierowców.** Gotowe dane o popycie w osiedlach (1–4) wgrywa administrator; liczą się tylko one. Lista pokazuje osiedla od największego popytu i godzinę danych, warstwa „Popyt od kierowców” koloruje osiedla (zielony = dużo klientów).

**📣 Ogłoszenia** od administratora (czerwona kropka = nowe) i **🧾 Zużycie użytkownika**: zużycie konta w miesiącu, limit, ile zostało i zestawienia od administratora (monitorowanie, nie rachunek).

**👥 Ekipa: znajomi, lokalizacja, plemię i czat (od 1.13.0, tylko testerzy).** Panel pojawia się, gdy administrator oznaczy konto jako tester.
- **Dodaj znajomego:** „+ Dodaj znajomego” → e-mail (znajomy zobaczy zaproszenie w tym panelu po zalogowaniu; aplikacja nie wysyła e-maili) albo kod od znajomego; „Mój kod i link” → „Wyślij link” (np. SMS-em). Kto otworzy link albo wpisze kod, od razu jest Twoim znajomym.
- **Lokalizacja:** zaznacz przy znajomym „Udostępniaj moją lokalizację”. U góry pojawi się pasek „📡 Udostępniasz lokalizację” z przyciskiem „Wyłącz”. Pozycja idzie tylko przy otwartej aplikacji (co 15 s w jeździe, co 10 min na postoju). Po 8 h aplikacja zapyta, czy dalej udostępniać. Znajomi, którzy udostępniają Tobie, są kółkami z inicjałami na mapie i na orbicie: każdy w swoim kolorze, tym ciemniejszym, im dłużej nie było nowej pozycji (do 30 min).
- **Wysłane zaproszenia:** widać je w panelu (znajomi: „Wysłane zaproszenia”; plemię: „Zaproszeni, czekają na odpowiedź”) i można je cofnąć przyciskiem „Cofnij”.
- **Bez flagi tester** panel pokazuje tylko wyjaśnienie; po włączeniu „Tester” przez administratora naciśnij „Sprawdź ponownie”.
- **Plemię:** „+ Załóż plemię” (nazwa, znak ze zdjęcia) albo „Lista plemion” → „Poproś o dołączenie”. Administrator plemienia przyjmuje prośby, zaprasza e-mailem albo spośród znajomych, nadaje rolę administratora i usuwa członków. Jedno plemię na osobę, do 50 członków.
- **Czat:** 💬 przy znajomym albo „🏕 Czat plemienia”. Wiadomości znikają po 30 dniach. „Zgłoś” wysyła wiadomość do administratora.
- **🔄 Odśwież z mojej lokalizacji** (pod zielonym przyciskiem): nowy pomiar z miejsca, w którym jesteś, według obecnych ustawień. Koszt jak „Sprawdź”.
- **Moja lokalizacja:** niebieska kropka na mapie i „◎ Do mnie” nad warstwami (dla wszystkich).

**Limity:** każde konto ma miesięczny limit (domyślnie 2000 tras, 150 sprawdzeń korków, 3000 adresów) i 300 tras dziennie na telefon. Po limicie aplikacja pokaże komunikat; większy limit ustala administrator. Na przyciskach „Sprawdź najszybszą trasę” i „Sprawdź korki” widać, ile zostało z Twojego limitu w tym miesiącu (liczone dla całego konta, ze wszystkich telefonów).

---

## 7. Administrator

### 7.1. W aplikacji (👤 → „Użytkownicy”)

Panel widzi tylko rola `admin`. „Pokaż użytkowników” otwiera **tabelę**: użytkownik (e-mail, rola, klucz), stan konta, trasy w miesiącu / limit.

| Przycisk | Co robi |
| --- | --- |
| ⏸ / ▶ | zawiesza / odwiesza konto od razu (zawieszone: brak dostępu, klucz zostaje) |
| ✎ | edycja pod wierszem: rola, nazwa klucza, klucz przydzielony, stan konta i powód (widzi użytkownik), limity w miesiącu (puste = domyślne) → „Zapisz” |

Zmiany działają u użytkownika po otwarciu 👤 albo najpóźniej po 15 min. **Zablokowanie** konta z przydzielonym kluczem odbiera klucz i pokazuje u góry aplikacji **„🔔 Usuń klucz „kierowca-N” (…abcd)”** z przyciskiem **„Otwórz Dane logowania”** (Google Cloud, projekt „Roza kierunkow”; zaloguj się kontem z kluczami Map) → kliknij klucz o tej nazwie → Usuń → w aplikacji **„Zrobione”**. Blokada w aplikacji nie unieważnia kopii klucza, dlatego trzeba go usunąć.

**Narzędzia administratora** (zwinięta sekcja pod tabelą):
- **Zapisz zużycie w kontach:** każdy zobaczy swoje zużycie i udział w koszcie za ten miesiąc w „🧾 Zużycie użytkownika” (raz na koniec miesiąca).
- **Pobierz CSV:** ta sama tabela do Excela (warto co miesiąc, baza nie ma kopii zapasowych).
- **Zgodność prognozy rogatek:** ile zgłoszeń kierowców „Zamknięty / Otwarty teraz” zgadzało się z prognozą.
- **Usuń wygasłe wpisy:** zgłoszenia z drogi, wiadomości czatu starsze niż 30 dni i wygasłe kody znajomych (raz w tygodniu).
- **Zgłoszenia z czatu:** wiadomości zgłoszone przez testerów; „Usuń wiadomość” albo „Zamknij”.

**Testerzy (od 1.13.0):** ✎ przy koncie → „Tester: znajomi, lokalizacja, plemiona i czat” → Zapisz. Nad tabelą linia **„Baza dziś”**: suma odczytów i zapisów bazy z liczników urządzeń (doba do ok. 9:00); od 80% ostrzeżenie. Po przekroczeniu limitu baza staje do 9:00 (bez opłat), z nią logowanie do kont.

**Popyt od kierowców:** 🚖 → pole „Dane” (wzór `Osiedle;Poziom`, wpisane są wszystkie 48 osiedla) → poziomy 1–4 (puste = brak danych) albo wczytaj CSV z Excela → **„Opublikuj dla wszystkich”**. Błędna nazwa osiedla albo poziom zatrzymują publikację. „Wyczyść dane” usuwa komplet.

**Ogłoszenia:** 📣 → formularz na dole (tytuł, treść, zdjęcie) → „Opublikuj dla wszystkich”; „Usuń ogłoszenie” przy kafelku.

### 7.2. Przydział klucza nowemu kierowcy

**A. Osobny klucz w Google Cloud** (projekt „Roza kierunkow”, ok. 3 min):
1. https://console.cloud.google.com/apis/credentials (konto z kluczami Map, projekt „Roza kierunkow”).
2. „Utwórz dane logowania” → „Klucz interfejsu API”; zmień nazwę na np. **„kierowca-1”**.
3. Ograniczenia aplikacji → Witryny: `https://peppy-fox-ecfa2a.netlify.app/*`.
4. Ograniczenia interfejsów API: Maps JavaScript API, Routes API, Geocoding API, Places API (New) → Zapisz.
5. Opcjonalnie dzienny limit w Limitach usług.

**B. W aplikacji:** kierowca musi mieć konto (6.1). 👤 → tabela → ✎ przy jego e-mailu → nazwa klucza i klucz → „Zapisz”. Kierowca stuka 👤 i klucz działa. Własny klucz kierowcy ma pierwszeństwo przed przydzielonym.

**Zabranie klucza:** wyczyść pole → „Zapisz”, a w Google Cloud usuń klucz.

### 7.3. W konsoli Firebase

https://console.firebase.google.com → projekt **roza-konta** (konto administratora w domenie dolnyslask.tech).

| Gdzie | Po co |
| --- | --- |
| Authentication → Users | lista kont, wyłączenie albo usunięcie konta, reset hasła |
| Firestore Database → Data | dane: `users` (profile; pole `role` = `admin` nadaje pierwszego administratora), `reports`, `live`, `announcements`, `adminTodo`, `xfeedback` |
| Firestore Database → Rules | zasady dostępu (plik `firestore.rules`) |
| Usage and billing | zużycie projektu; plan Spark = 0 USD |

---

## 8. Koszty: co jest płatne, a co nie

Otwórz **💰 Koszty i zużycie**: każda pozycja ma usługę, limity, licznik i „Co to za koszt?”.

| Płatne po darmowej puli (Google Maps, płaci administrator) | Bez opłat |
| --- | --- |
| Trasy (5000 w miesiącu gratis) | nawigacja Google Maps / Waze |
| Adresy, ulice i osiedla (10 000 gratis) | warstwy mapy, nazwy ulic i osiedli |
| Wczytanie mapy (10 000 gratis) | pociągi, przejazdy, tory (Transitous, OpenStreetMap) |
| Korki na odcinkach (1000 gratis) | konta i dane kont (Firebase, plan Spark: limit zamiast rachunku) |
| Wyszukiwanie miejsc (5000 gratis) | prognoza popytu, kompas, orbita, porównania |

**Dobre nawyki:**
- Patrz na koszt pod zielonym przyciskiem, zanim klikniesz.
- Własnych adresów i zaznaczonych Moich miejsc miej tylko tyle, ile używasz: każde to 1 trasa przy każdym pomiarze.
- „Korki na odcinkach” sprawdzaj dla trasy, którą naprawdę rozważasz.
- Od 80% puli aplikacja ostrzega pod przyciskiem.

---

## 9. Słowniczek

| Słowo | Znaczenie |
| --- | --- |
| Pomiar | jedno naciśnięcie zielonego przycisku: 8 tras + własne adresy + zaznaczone Moje miejsca (albo wyszukanie miejsc) |
| Punkt docelowy | koniec trasy kafelka w wybranej odległości (domyślnie 5 km) |
| Orbita | kółka wokół siatki kafelków, ustawione w kierunku celu |
| Wariant | dodatkowa trasa obok głównej (po „Szczegółowych trasach”) |
| Pula | darmowa liczba zapytań w miesiącu |
| Klucz API | „hasło” aplikacji do Google Maps |
| Rola / stan konta | `użytkownik` albo `administrator` / aktywne, zawieszone, zablokowane |
| Rogatki | zapory na przejeździe kolejowym |

---

## 10. Rytm pracy

- **Początek zmiany:** zaloguj się, sprawdź stopkę (wersja), 📣 Ogłoszenia i 🚧 Przejazdy.
- **Po każdym kursie:** zielony przycisk → kierunek z białą ramką i popytem → nawigacja.
- **Stałe cele i punkty odniesienia:** własne adresy dla celów, Moje miejsca dla punktów odniesienia (zaznaczaj tylko potrzebne).
- **Raz w tygodniu (administrator):** 💰 Koszty i zużycie oraz tabela użytkowników; na koniec miesiąca „Zapisz zużycie w kontach” i CSV.
- **Coś nie działa:** zrób zrzut ekranu (z komunikatem „Błąd aplikacji: …”, jeśli jest) i przekaż administratorowi.

---

## 11. Wgrywanie nowej wersji na Netlify (administrator)

### 11.1. Krok po kroku (ok. 2 min, 15 z 300 kredytów miesięcznie)

1. Na komputerze otwórz **Pulpit → roza-kierunkow** (foldery `strona` i `dokumentacja`).
2. Wejdź na https://app.netlify.com, kliknij stronę **peppy-fox-ecfa2a** → zakładka **Deploys**.
3. **Przeciągnij cały folder `strona`** (nie jego zawartość i nie `dokumentacja`) na pole do upuszczania plików na dole listy.
4. Poczekaj na **Published**.
5. Na telefonie zamknij Taxi Radar całkowicie i otwórz ponownie; na dole sprawdź wersję. Jeśli stara, odczekaj minutę i otwórz jeszcze raz.
6. Przejdź listę kontrolną: `DOKUMENTACJA.md`, sekcja 17.

Nie wgrywaj folderu `dokumentacja`: wszystko w `strona` jest publiczne.

### 11.2. Jeśli coś pójdzie źle

W **Deploys** kliknij poprzednie wdrożenie → **Publish deploy**: strona wraca do poprzedniej wersji (bez kosztu kredytów).

### 11.3. Wyszukiwanie miejsc (Places API)

Włączone 01.12.2026 i dopisane do klucza „google mapsy”. Przy nowym kluczu (np. dla kierowcy): Google Cloud → projekt „Roza kierunkow” → Dane logowania → klucz → Ograniczenia interfejsów API → dopisz **Places API (New)** → Zapisz. Opcjonalnie dzienny limit „Text Search” (np. 150; granica darmowej puli to ok. 160 dziennie).
