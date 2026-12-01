# Taxi Radar: pomysły i propozycje rozwoju

**Stan na 2026-12-01** · dotyczy wersji 1.12.0 · każda pozycja ma podany stan: propozycja, zaakceptowane, wdrożone albo odłożone. Nic nie jest wdrażane bez akceptacji właściciela.

Dokument zbiera większe koncepcje z researchem: jak by działały, ile kosztują, jakie mają ryzyka i co polecam. Krótka lista wszystkich pomysłów jest w `DOKUMENTACJA.md`, sekcja 15. Informacje z sieci sprawdzone 2026-11-29; ceny i limity mogą się zmienić.

---

## 0. Decyzje

| Nr | Temat | Stan |
| --- | --- | --- |
| D1 | Koszty każdego użytkownika i trwały zapis | **wdrożone w kodzie (1.11.0):** konta Firebase, klucz przydzielany przez administratora, liczniki urządzeń w koncie; projekt Firebase do założenia (`DOKUMENTACJA.md`, sekcja 5); dziennik z Cloud Monitoring w Arkuszu: później |
| D2 | Kto płaci | na etapie testów korzysta tylko administrator; później użytkownicy będą zachęcani do założenia własnego konta Google i wklejenia własnego klucza (wtedy każdy płaci za siebie i ma własną darmową pulę) |
| D3 | Odświeżanie danych z Google w dzienniku zużycia | propozycja: domyślnie 24 h, do wyboru w Ustawieniach |
| D4 | BigQuery | później, gdy pojawią się realne koszty |
| D5 | Zestawienie kosztów w czasie (okresy, wykres dzienny) | propozycja; w 1.5.0 wdrożone przyczyny zużycia, chmurki i opis działania |
| D6 | Warstwa „Korki na ulicach” | **wdrożone (1.4.0)**, z podpowiedzią o koszcie (1.5.0) |
| D7 | Ceny paliw | **odłożone** |
| D8 | Spotkania: plan minimum bez serwera | propozycja, po wdrożeniu kont |
| F1 | Gdzie umieścić Firebase | **zaakceptowane 30.11.2026: F1-A** (osobny projekt bez płatności, plan Spark) |
| D9 | Prognoza popytu | **wdrożone:** mechanizm 1.5.0; 4 strefy, skala 1–4, strefy na mapie i data danych w 1.6.0 |
| D10 | Warstwy komunikacji, rowerów i satelity | **wdrożone (1.6.0)**, przełączniki łączone (można włączyć kilka naraz) |
| G1 | Automat do harmonogramu popytu | **odłożone 01.12.2026** (ustalenia zostają):  tylko na przycisk administratora, gdy są nowe zdjęcia albo plik z tabelą; zdjęcia czyta AI (darmowy poziom Gemini wystarcza), tabelę skrypt bez AI (punkt 7) |
| R1 | Rogatki | **wdrożone (1.6.0):** pilotaż na przejeździe ul. Ibn Siny Awicenny; pociągi na żywo z Transitous (bez klucza); API PKP PLK później jako źródło oficjalne; DoLab Infra tylko jako inspiracja (punkt 10) |
| N1 | Przyciski „Nawiguj” (Google Maps, Waze) | **wdrożone (1.6.0)**, w barwach aplikacji (punkt 11) |

### F1: gdzie umieścić Firebase (zaakceptowane: F1-A, 30.11.2026)

Kontekst: Firebase (konta i zapis danych) działa w projekcie Google Cloud. Projekt z kluczami Map ma podpiętą płatność (kartę i saldo). Firebase w projekcie z podpiętą płatnością automatycznie przechodzi na płatny plan Blaze, czyli po przekroczeniu darmowych limitów nalicza opłaty. Na planie Spark (bez płatności) po przekroczeniu limitu usługa po prostu zatrzymuje się do następnego dnia.

| Wariant | Jak | Plusy | Minusy |
| --- | --- | --- | --- |
| **F1-A (polecany)** | osobny projekt Firebase **bez podpiętej płatności** (plan Spark) | 0 zł zagwarantowane technicznie: rachunek nie może powstać | po przekroczeniu limitu zapis i logowanie stoją do następnego dnia; dwa projekty do pilnowania |
| F1-B | Firebase w tym samym projekcie co klucze Map | jeden projekt | plan Blaze: przy dużym ruchu możliwe opłaty; trudniej rozdzielić koszty |
| F1-C | osobny projekt z płatnością (Blaze) i alertem budżetu | brak przerw przy przekroczeniu limitów | możliwe niewielkie opłaty; alert tylko powiadamia, nie blokuje |

Ile kosztowałoby po przekroczeniu darmowych limitów (tylko F1-B i F1-C, plan Blaze): odczyty ok. 0,03–0,06 USD za 100 000, zapisy ok. 0,09–0,18 USD za 100 000, usunięcia ok. 0,01–0,02 USD za 100 000, miejsce ok. 0,15–0,18 USD za GiB miesięcznie, logowanie od ok. 0,0055 USD za aktywnego użytkownika powyżej 50 000. Przy kilku lub kilkunastu kierowcach limity planu Spark (np. 50 000 odczytów dziennie) wystarczą z dużym zapasem.

### Co robi Firestore w naszej aplikacji

Firestore to baza danych Firebase w chmurze Google. U nas będzie przechowywać tylko dane kont, żeby były dostępne na każdym urządzeniu po zalogowaniu:

- profil użytkownika (e-mail, rola: użytkownik albo administrator),
- przydzielony klucz API Google,
- ustawienia (odległość, kolory, czcionka, odświeżanie),
- liczniki zużycia i koszty z przyczynami (to, co dziś trzyma telefon).

Firestore **nie** odpowiada za dużą część kosztów. Długa lista w zestawieniu to **limity**, które trzeba znać, a nie koszty. Na planie Spark koszt wynosi 0 zł. Szacunek dla jednego kierowcy: kilkadziesiąt odczytów i zapisów dziennie przy limicie 50 000 odczytów i 20 000 zapisów.

### Zasada: autonomiczne narzędzie (30.11.2026)

Aplikacja działa **samodzielnie, bez Claude**. Codzienne działanie korzysta tylko z usług, które właściciel ma na swoich kontach: Netlify (strona), Google Maps Platform (trasy, adresy, mapa), Firebase (konta i dane użytkowników), Apps Script i Arkusz Google (zużycie i koszty). Żaden element codziennego działania nie używa tokenów Claude. Jedyny zaakceptowany wyjątek to AI do aktualizacji harmonogramu popytu ze zdjęć (punkt 7): działa w tle na koncie administratora, raz na jakiś czas, a nie przy każdym użyciu aplikacji. Claude służy tylko do rozwoju: nowych wersji, poprawek i dokumentacji. Właściciel jest administratorem: zarządza użytkownikami, kluczami i limitami.

Dobre zarządzanie kosztami to warunek trwałości: koszty w aplikacji i w arkuszu muszą być liczone tak samo jak w `DOKUMENTACJA.md`, sekcja 8 (te same pule, ceny i okres rozliczeniowy Google).

### Stan decyzji po researchu (30.11.2026)

| Temat | Decyzja właściciela | Wynik researchu | Następny krok |
| --- | --- | --- | --- |
| Konta i logowanie | **zaakceptowane: Firebase (plan Spark)**, panel rejestracji i logowania u góry aplikacji, profil użytkownika w aplikacji, administrator zarządza użytkownikami | logowanie kontem Google i e-mailem z hasłem: 0 zł; dane w regionie UE (Warszawa). **Logowanie przez Apple wymaga płatnego członkostwa w Apple Developer Program** | etap 1 **wdrożony w kodzie (1.11.0)**: Google + e-mail, panel 👤 u góry, profil, panel administratora; Apple później, jeśli będzie potrzebne |
| Osobne klucze API i arkusz zużycia | **zaakceptowane (wariant B)** | Cloud Monitoring rozbija zapytania na klucze (`credential_id`); Apps Script + Arkusz: 0 zł | przelicznik zużycia na USD dla każdego klucza (punkt 1, niżej) |
| Darmowa pula | — | pula jest **wspólna dla całego konta rozliczeniowego**, nie osobna dla klucza: 5000 tras Pro miesięcznie dla wszystkich razem | podział kosztu proporcjonalny do zużycia |
| Korki na ulicach | test jako opcja w legendzie | warstwa Google jest bezpłatna i odświeża się sama, ale **nie da się ukryć zielonych odcinków** | przełącznik w legendzie, domyślnie wyłączony |
| Ceny paliw | **odłożone** (nie jest priorytetem) | brak darmowego, legalnego źródła cen na stacjach w Polsce; jedyne oficjalne dane to dzienne ceny maksymalne (program do 31.12.2026) | wrócić, gdy pojawi się źródło |
| Parkingi | **odłożone 01.12.2026** (wcześniej zaakceptowane: 2 opcje w legendzie, znaczek białe „P” w niebieskim kółku) | — | wrócić później |
| Fotoradary CANARD | **odłożone** (nie jest priorytetem) | ok. 15–17 urządzeń we Wrocławiu i 5 sąsiednich powiatach; 5 kategorii; plik CSV na dane.gov.pl (zbiór 4364) ze współrzędnymi, aktualizowany co pół roku | wrócić później; dokładne położenia z CSV |
| Popyt | 4 strefy, **skala 1–4** (zmiana 30.11.2026), pasek na kafelku, strefy na mapie tym mniej przezroczyste, im wyższy popyt; bez mnożników; właściciel tylko przesyła zdjęcia harmonogramu, nic nie wpisuje | przypisanie punktu do strefy liczone w telefonie: 0 zł i 0 zapytań | **wdrożone w 1.6.0**; automat AI do aktualizacji: decyzja G1 |

---

## 1. Koszty każdego użytkownika i dane, które nie znikają

### Jak jest teraz (1.5.0)

- Liczniki i zestawienie kosztów są zapisane w **pamięci przeglądarki telefonu** (localStorage). Restart aplikacji ani telefonu ich nie kasuje. Nic nie jest pobierane z Google.
- Znikają przy wyczyszczeniu danych przeglądarki, zmianie telefonu lub przeglądarki.
- Aplikacja nie zna użytkowników. Liczy **urządzenie**, a nie osobę. Wszyscy korzystają z jednego klucza, więc Google widzi jedno wspólne zużycie.

### Wariant A: każdy użytkownik ma własny projekt i klucz Google

Każdy zakłada własne konto Google Cloud, podpina kartę i wkleja swój klucz w Ustawieniach, tak jak dziś.

- Plusy: zero serwera i zero zmian; każdy płaci za siebie i ma własną darmową pulę (5000 tras miesięcznie); koszty są naturalnie rozdzielone.
- Minusy: wysoki próg wejścia (konto Google Cloud, karta, konfiguracja klucza i limitów); właściciel nie widzi zużycia innych.
- Dobre, gdy: użytkownicy są technicznie samodzielni.

### Wariant B (polecany): wspólny projekt, osobny klucz dla każdego, skrypt Google zbiera dane

```
Projekt Google Cloud „Roza kierunkow” (właściciel)
  ├─ klucz „kierowca-1”, klucz „kierowca-2”, ...  (każdy ograniczony do adresu aplikacji i 3 API)
  └─ Cloud Monitoring: Google sam zapisuje liczbę zapytań, osobno dla każdego klucza
            │  odczyt tylko wtedy, gdy dane są starsze niż wybrany interwał (6 h / 12 h / 24 h)
            ▼
Google Apps Script na koncie właściciela (bezpłatny)
  ├─ sumuje zapytania każdego klucza w bieżącym miesiącu
  ├─ liczy koszt wg cennika i dzieli darmową pulę
  └─ zapisuje sumy miesięcy w Arkuszu Google (archiwum, które nie znika)
            │  adres z tajnym kodem użytkownika
            ▼
Aplikacja → Zestawienie kosztów
  ├─ „Twoje zużycie i koszt” (z Google, wszystkie urządzenia tego użytkownika)
  ├─ „Wszyscy użytkownicy” (tylko dla właściciela)
  └─ data ostatniej aktualizacji + licznik lokalny jako podgląd między odczytami
```

Jak to działa po kolei:

1. Właściciel tworzy w Google Cloud osobny klucz API dla każdego użytkownika (2 minuty na osobę) i przekazuje mu go razem z tajnym kodem.
2. Google przy każdym zapytaniu zapisuje w Cloud Monitoring, którego klucza użyto. To robi Google, aplikacja nic nie wysyła. Monitoring pokazuje m.in. liczbę zapytań do API Google Maps Platform.
3. Gdy użytkownik otworzy Zestawienie kosztów, aplikacja pyta skrypt o dane. Skrypt sprawdza, kiedy ostatnio pobierał je z Google. Jeśli dawniej niż wybrany interwał (np. 24 h), pobiera nowe; jeśli nie, oddaje zapisane. Nie potrzeba stałego zegara.
4. Raz na dobę, w nocy, skrypt dopisuje sumy do Arkusza Google, więc historia miesięcy nie znika, nawet gdy ktoś zmieni telefon.
5. Podział darmowej puli (D2): pula 5000 tras jest wspólna dla całego projektu. Propozycja: koszt projektu dzielony proporcjonalnie do zużycia. Przykład: razem 6000 tras, koszt 10 USD; użytkownik z 3000 tras ma 50% udziału, czyli 5 USD.

### Przelicznik zużycia na koszt w USD dla każdego klucza (zaakceptowany 30.11.2026)

Arkusz liczy dla każdego klucza dwie kwoty w miesiącu:

1. **Wartość zużycia według cennika** (bez darmowej puli): ile zapytania tego użytkownika kosztowałyby, gdyby nie było puli. Trasy z korkami: zapytania × 0,01 USD (10 USD za 1000), adresy: × 0,005 USD, wczytania mapy: × 0,007 USD. Pokazuje, kto ile „zużywa” i ile kosztowałby po wyczerpaniu puli.
2. **Udział w rzeczywistym koszcie**: rzeczywisty koszt projektu (zużycie ponad wspólną pulę × cena) dzielony proporcjonalnie do zużycia.

Przykład w miesiącu: razem 6000 tras, czyli 1000 ponad pulę = 10 USD kosztu projektu.

| Użytkownik | Trasy | Udział | Wartość wg cennika | Udział w koszcie |
| --- | --- | --- | --- | --- |
| kierowca-1 | 3000 | 50% | 30,00 USD | 5,00 USD |
| kierowca-2 | 2000 | 33% | 20,00 USD | 3,33 USD |
| kierowca-3 | 1000 | 17% | 10,00 USD | 1,67 USD |
| Razem | 6000 | 100% | 60,00 USD | 10,00 USD |

Ważne:

- **Nie trzeba „kupować” płatnego API.** Google rozlicza automatycznie: po wykorzystaniu darmowej puli w miesiącu każde kolejne zapytanie trafia na rachunek (najpierw saldo przedpłaty, potem karta). Kosztami sterujemy limitami dziennymi i alertem budżetu, a gdy użytkowników przybędzie, podnosimy limit dzienny w Google Cloud.
- Metryka Google liczy zapytania, a nie rodzaj opłaty, więc przelicznik zakłada naszą konfigurację: każda trasa jest z korkami (SKU Compute Routes Pro).
- Faktura Google pokazuje koszty usług, a nie kluczy. Podział na użytkowników jest więc wyliczeniem z arkusza, a nie pozycją z faktury.

Ustawienie interwału (D3): w Ustawieniach, w części kosztów, pole „Dane z Google: co 6 h / 12 h / 24 h / tylko ręcznie” i przycisk „Odśwież teraz”. Koszty nie muszą być aktualne co do minuty, więc domyślnie 24 h.

Darmowe limity, czyli dlaczego to kosztuje 0 zł:

| Element | Darmowy limit | Nasze zużycie |
| --- | --- | --- |
| Apps Script (konto gmail.com) | 20 000 pobrań adresów dziennie, 90 min pracy zegarów dziennie, maks. 6 min na jedno uruchomienie | kilka pobrań dziennie, sekundy pracy |
| Cloud Monitoring, odczyty przez API | 1 mln odczytów miesięcznie na konto rozliczeniowe, potem 0,01 USD za 1000 | ok. 30–120 odczytów miesięcznie na użytkownika |
| Arkusz Google | bez opłat | 1 wiersz na użytkownika na miesiąc |

Ryzyka:

- Google może zmienić lub obniżyć limity Apps Script bez uprzedzenia (tak zastrzega w dokumentacji).
- Wyciek tajnego kodu pokaże komuś liczby zapytań i koszty jednego użytkownika (nie pieniądze ani klucz). Kod można w każdej chwili wymienić.
- Klucz API widzi przeglądarka użytkownika. Ograniczenie do adresu aplikacji chroni przed użyciem na innych stronach, ale nie przed nadużyciem przez samego użytkownika; zabezpiecza to dzienny limit projektu i alert budżetu.
- Wszystko zależy od konta Google właściciela. Przy pierwszym uruchomieniu skryptu Google pokaże ostrzeżenie „aplikacja niezweryfikowana”: to normalne dla własnego skryptu.
- Do potwierdzenia w prototypie: czy Cloud Monitoring rozbija zapytania Google Maps Platform na poszczególne klucze w tym projekcie.
- Dane osobowe: tylko pseudonim klucza i liczby zapytań, bez lokalizacji.

### Wariant C: konta użytkowników, logowanie i serwer pośredniczący

Użytkownik loguje się (np. kontem Google). Aplikacja nie zna klucza: pyta własny serwer (funkcja w chmurze), a serwer pyta Google, liczy zapytania każdego konta i pilnuje limitów osobno dla każdej osoby. Baza: np. Firebase lub Supabase (darmowe plany do sprawdzenia przy wdrożeniu).

- Plusy: pełne konta, limity i koszty na osobę, klucz ukryty, gotowe pod publiczną aplikację, spotkania i czat.
- Minusy: najwięcej pracy (wersja 2.0.0), polityka prywatności i RODO, utrzymanie serwera.

### Rekomendacja

**B** dla właściciela i grona zaufanych kierowców; **C**, gdy aplikacja ma być publiczna. W obu przypadkach licznik lokalny zostaje jako podgląd między odczytami.

---

## 2. BigQuery: co to jest i czy jest potrzebne

**Prosto:** BigQuery to baza danych Google w chmurze do dużych tabel. Można ustawić, żeby Google sam wpisywał tam Twój rachunek: każda pozycja (usługa, ilość, koszt, kredyt, rabat) to jeden wiersz, dopisywany kilka razy dziennie.

| Pytanie | Odpowiedź dla naszego projektu |
| --- | --- |
| Co daje? | Dokładnie te pozycje, które Google nalicza na fakturze, łącznie z kredytami i rabatami. Monitoring (wariant B) daje liczbę zapytań, a koszt liczymy z cennika; BigQuery daje koszt policzony przez Google. |
| Jak szybko? | Kilka razy dziennie, ale bez gwarancji opóźnienia, więc to narzędzie do rozliczania miesiąca, a nie do podglądu. |
| Ile danych? | Kilkadziesiąt wierszy dziennie, czyli kilobajty miesięcznie. Darmowe 10 GiB przechowywania wystarczy na wiele lat. |
| Ile zapytań? | Każde zapytanie liczone jest jako co najmniej 10 MB danych. Darmowy 1 TiB miesięcznie to ok. 100 000 takich zapytań; jedno dziennie (30 miesięcznie) to ok. 0,03% limitu. Wczytywanie danych jest bezpłatne. |
| Koszt w praktyce | 0 zł |

**Rekomendacja (D4): na razie nie.** Dopóki koszty są zerowe albo groszowe, wystarczą wariant B i strona Płatności w Google Cloud. BigQuery warto włączyć, gdy pojawią się realne koszty i trzeba będzie rozliczać użytkowników co do grosza. Uwaga: dane w BigQuery pojawiają się dopiero od chwili włączenia eksportu.

---

## 3. Wygląd zestawienia kosztów w czasie (propozycja D5)

Cel: od razu widać, ile kosztuje miesiąc, skąd to się bierze i jak wygląda na tle innych miesięcy.

```
┌ Zestawienie kosztów ─────────────── ‹ listopad 2026 › ┐
│ Razem: 0,00 USD (0 zł)      prognoza: 0,00 USD        │
│ Darmowa pula tras: ███░░░░░░░ 34%   tempo: w normie   │
│                                                       │
│ Trasy dziennie   ▁▂▅█▃▁▂▆▇▃ ── granica 160            │
│                                                       │
│ 1. Trasy z korkami ............... 1712 z 5000  0,00  │
│ 2. Adresy i ulice ................  930 z 10000 0,00  │
│ 3. Wczytania mapy ................   41 z 10000 0,00  │
│ 4–6. Bez kosztów: Fonts, Netlify, liczenie            │
│                                                       │
│ Porównanie z październikiem: trasy +12%, koszt 0 → 0  │
└───────────────────────────────────────────────────────┘
```

- Strzałki ‹ › przełączają miesiące (historia do 12 miesięcy).
- Wykres słupkowy zużycia tras w kolejnych dniach z linią granicy darmowej 160 na dzień.
- Kolory jak w pozostałych paskach: zielony w normie, pomarańczowy od 80% puli, czerwony ponad pulę.
- Potrzebne dane: dzienne sumy w każdym miesiącu (ok. 2 KB na miesiąc w pamięci przeglądarki). Przy wariancie B źródłem może być też Arkusz Google.
- Koszt: 0 zł, bez nowych zapytań.

---

## 4. Korki na ulicach: co już mamy i co można dodać (D6)

**Już mamy:** każde „Sprawdź najszybszą trasę” liczy trasy Google z aktualnymi korkami (tryb z ruchem drogowym). To najdokładniejsza informacja dla naszych 8 kierunków.

**Można dodać bez kosztów:** warstwę korków Google na mapie aplikacji. Wszystkie ulice dostają kolory (zielony, pomarańczowy, czerwony), a Google odświeża je automatycznie. Według zasad rozliczeń Google interakcje z mapą, w tym przełączanie warstw, nie generują dodatkowych wczytań mapy, więc warstwa nie zmienia kosztów. Propozycja: przełącznik „Korki na ulicach” w legendzie.

**Waze for Cities** (wypadki, roboty, zgłoszenia kierowców, aktualizacja co 2 minuty) jest bezpłatny, ale tylko dla partnerów publicznych, np. miast i zarządców dróg. Dla nas jest niedostępny, a warstwa korków Google pokrywa główną potrzebę.

**Wniosek:** nowy dostawca danych nie jest potrzebny. Wystarczy dodać warstwę korków Google.

**Dodatkowe darmowe warstwy tej samej mapy (propozycja):** w cenie jednego wczytania mapy Google pozwala przełączać inne warstwy i widoki bez dodatkowych opłat:

- **Komunikacja miejska** (linie tramwajowe i autobusowe, przystanki): pomaga ominąć buspasy i torowiska, przydatne w planowaniu logistyki,
- **Trasy rowerowe**: drogi dla rowerów, miejsca, gdzie trzeba uważać na rowerzystów,
- **Widok satelitarny / hybrydowy**: zdjęcia z góry, np. do oceny wjazdu na parking albo zatoki (na zdjęciach nie działa ciemny styl mapy),
- **Ukształtowanie terenu**: mniej przydatne w mieście.

Każdą można dodać jako przełącznik pod mapą obok „Korki na ulicach”, domyślnie wyłączony.

**Stan 30.11.2026:** komunikacja miejska, trasy rowerowe i widok satelitarny wdrożone w 1.6.0 (komunikacja = linie i przystanki, bez pozycji pojazdów na żywo; pozycje MPK na żywo odłożone, bo wymagają pośrednika). Warstwa korków wdrożona w 1.4.0 jako przełącznik pod mapą, domyślnie wyłączona, z zielonymi odcinkami (w tej warstwie nie da się ich ukryć).

**Stan 01.12.2026 (1.11.0): wdrożone na przycisk.** W szczegółach kafelka przycisk „Sprawdź korki na odcinkach” pokazuje korki na odcinkach wybranej trasy (1 zapytanie Enterprise na naciśnięcie, zapamiętane do następnego pomiaru, 1000 gratis w miesiącu; stan puli na przycisku i w kosztach). Na 8 głównych trasach nadal nie, z powodu ceny poniżej.

**Wcześniej odłożone do czasu znalezienia darmowej metody:** pokazywanie samych korków (pomarańczowe i czerwone odcinki) na naszych 8 trasach. Google daje to tylko w droższym wariancie tras (Compute Routes Enterprise: 1000 darmowych zapytań miesięcznie, potem 15 USD za 1000), który zastąpiłby obecne trasy Pro. Główne trasy z korkami na kafelkach zostają bez zmian: mieszczą się w darmowych 5000 tras miesięcznie.

---

## 5. Warstwy mapy z legendą (włącz / wyłącz)

| Warstwa | Źródło | Jak pozyskać | Aktualizacja | Koszt |
| --- | --- | --- | --- | --- |
| Korki na ulicach | Google (warstwa ruchu) | automatycznie | na żywo | 0 zł |
| Fotoradary, odcinkowe pomiary, RedLight | interaktywna mapa CANARD (nowe lokalizacje są tam publikowane od razu) | nie znalazłem pliku do pobrania; przepiszę urządzenia z Wrocławia i okolic (np. 50 km) do pliku `fotoradary.json` | raz w miesiącu lub po komunikacie CANARD | 0 zł |
| Parkingi oficjalne: strefa płatnego parkowania, parkingi miejskie, P&R | Geoportal Wrocławia (dane ZDiUM), mapa parkingów na wroclaw.pl | plik `parkingi.json` z danych miasta | kilka razy w roku | 0 zł |
| Parkingi i miejsca polecane przez moderatorów | społeczność | najpierw zgłoszenia do właściciela i plik `miejsca.json`; potem formularz w aplikacji → Arkusz Google → zatwierdzenie przez moderatora | na bieżąco | 0 zł |
| Strefy popytu (wdrożone 1.6.0) | punkt 7 | pliki `popyt.json` i `strefy.geojson` | po zmianie harmonogramu | 0 zł |

Kontrole policyjne (mobilne) nie są dostępne w żadnym oficjalnym źródle i nie będą pokazywane.

### Parkingi: dokładnie tak, jak opisałeś

Dwie kategorie w legendzie:

1. **Oficjalne** (dane miasta): granice strefy płatnego parkowania, parkingi miejskie i P&R. Ikona „P”.
2. **Polecane przez moderatorów**: miejsca nieoficjalne, np. zatoki na osiedlach, spoty z łatwym wjazdem z głównej drogi, miejsca na przerwę. Każdy punkt ma kategorię, krótki opis (np. „wjazd z prawego pasa, 4 miejsca”), autora i datę weryfikacji. Ikona gwiazdki.

Moderacja: punkt pojawia się w aplikacji dopiero po zatwierdzeniu w Arkuszu (kolumna „zatwierdzone”). Dzięki temu mapa dla społeczności nie zapełni się przypadkowymi punktami.

---

## 6. Ceny paliw (D7)

**Na czym polega pomysł:** na mapie widać stacje z aktualną ceną, np. diesla, a aplikacja podświetla najtańszą w okolicy.

**Co sprawdziłem:**

- Aplikacja Mapy Google pokazuje polskim użytkownikom ceny paliw na wybranych stacjach.
- W Polsce nie ma rządowej bazy cen jak brytyjski Fuel Finder, który zasila Mapy Google na Wyspach, więc pokrycie stacji jest niepełne.
- Google Places API ma pole z cenami paliw, ale nie wiadomo, czy zwraca je dla polskich stacji. Każde wyszukiwanie jest płatne.
- Serwisy z cenami paliw nie mają znalezionego otwartego API, a pobieranie danych z ich stron może łamać regulaminy.

**Propozycja:** jedno zapytanie testowe o kilka stacji we Wrocławiu, w ramach darmowej puli. Jeśli API zwróci ceny, warstwa „Paliwa” z odświeżaniem raz dziennie i kosztem wyliczonym przed wdrożeniem. Jeśli nie zwróci, **porzucamy pomysł**: zgłoszenia cen przez użytkowników szybko się dezaktualizują i nie są warte pracy.

---

## 7. Prognoza popytu (wdrożone: 1.5.0 mechanizm, 1.6.0 dane, skala 1–4 i strefy na mapie)

### Ustalenia właściciela (30.11.2026)

- Źródło: zagregowane, publicznie dostępne dane (nie dane platformy przewozowej).
- 4 strefy: Wrocław Centrum, Przedmieścia Zachodnie, Wschodnie, Południowe; harmonogram **1–4** dla każdej godziny każdego dnia tygodnia.
- Na kafelku pasek z 4 częściami; na mapie strefy tym mniej przezroczyste, im wyższy popyt; widoczna data ostatniej zmiany danych.
- **Bez mnożników**: popyt tylko informuje.
- Właściciel **niczego nie wpisuje ręcznie**: przesyła tylko zdjęcia harmonogramu. Zgoda na użycie AI do odczytu zdjęć.

### Stan 1.6.0

- Dane z `harmonogram_popytu_gotowy.csv` (30.11.2026, 14:52) w pliku `popyt.json`; granice stref w `strefy.geojson`. Szczegóły: `DOKUMENTACJA.md`, sekcja 6.
- Kontrola: 672 wartości zgodne z CSV; strefy pokrywają 98,7% obszaru stref z mapy źródłowej.
- **Do sprawdzenia po wgraniu na Netlify:** granice stref na prawdziwej mapie Google (dokładność ok. 1 km; poprawki w `popyt2json.py`).
- Wygląd: spokojny fiolet `#8E7CFF` (nie myli się z korkami i trasami), wypełnienie 6% / 15% / 26% / 40%, obrys wyraźniejszy przy wyższym popycie, plakietki z nazwą strefy i 4 kreskami popytu (widoczne przy powiększeniu 10–14), miniaturowa skala przy przełączniku.

### Do zrobienia: aktualizacja ze zdjęć przez AI (G1, ustalone 30.11.2026)

**Stan 1.7.0:** w aplikacji jest panel „Dane popytu” (osobny, zwijany): wgranie tabeli CSV działa już teraz, bez AI; pole na zdjęcia czeka na skrypt administratora.

**Ustalenie (potwierdzone 30.11.2026):** odczyt działa **tylko na przycisk** administratora („Odczytaj harmonogram”), gdy wrzucisz nowe zdjęcia albo plik z tabelą. Plik z tabelą (CSV, Excel) skrypt odczyta bez AI; AI jest potrzebne tylko do zdjęć. Aplikacja kierowców nigdy nie wywołuje AI: przełącznik „Strefy popytu” w legendzie i paski na kafelkach tylko pokazują gotowy plik z harmonogramem (0 zł, bez AI). Przy kilku odczytach w tygodniu darmowy poziom Gemini wystarcza z ogromnym zapasem.

```
Administrator wrzuca zdjęcia harmonogramu do folderu na Dysku Google
        │
Apps Script (konto administratora, raz dziennie albo na żądanie)
  ├─ wysyła zdjęcia do Gemini API z prośbą o tabelę 4 strefy × 7 dni × 24 h
  ├─ odczytuje dwa razy i porównuje (różnice → nie publikuje, zapisuje ostrzeżenie)
  ├─ sprawdza: 4 strefy, wartości 1–4, 168 godzin na strefę
  └─ zapisuje popyt.json z datą updated_at ustawioną przez skrypt
        │
Aplikacja pobiera harmonogram najwyżej raz na godzinę i pokazuje datę danych
```

| Wariant G1 | Koszt | Uwagi |
| --- | --- | --- |
| **Gemini w darmowym poziomie** (polecany na start) | 0 zł | limit ok. 20 zapytań dziennie (Flash) albo ok. 500 (Flash-Lite), wystarczy z zapasem; **dane mogą być używane przez Google do ulepszania usług** (tu: harmonogram popytu, bez danych osobowych) |
| Gemini płatny | grosze miesięcznie | wymaga podpięcia płatności; dane nie służą do ulepszania usług |

Limity darmowego poziomu Google zmienia bez uprzedzenia. Przed wdrożeniem sprawdzę je ponownie.

---

## 8. Spotkania dwóch użytkowników: plan minimum bez serwera (D8)

### Dlaczego pełna wersja jest trudna

- Strona w przeglądarce ma dostęp do lokalizacji tylko wtedy, gdy jest otwarta na ekranie. Automatyczne „znajomy jest 5 min od ciebie” przy zamkniętej aplikacji wymaga aplikacji natywnej.
- Lokalizacja to dane osobowe wysokiego ryzyka (RODO) i ryzyko śledzenia kogoś wbrew jego woli.

### Plan minimum: zaproszenie linkiem (bez serwera, bez kont, bez zapisywania lokalizacji)

```
Osoba A: „Spotkajmy się” → aplikacja tworzy link z przybliżonym położeniem A (zaokrąglone do ok. 300 m),
         godziną i ważnością 30 min → A wysyła link SMS-em lub komunikatorem
              ▼
Osoba B otwiera link → aplikacja bierze GPS B, wyznacza 3 kandydatów na miejsce spotkania
         (środek drogi + 2 pobliskie znane miejsca, np. parkingi moderatorów) i liczy czasy dojazdu
         obu osób (6 tras) → „A: 12 min, Ty: 10 min” → B wybiera miejsce
              ▼
B wysyła link zwrotny: „Propozycja: parking X o 14:35 · akceptacje 1/2”
              ▼
A otwiera link → „Akceptuję” → aplikacja pokazuje „Spotkanie ustalone 2/2” i przycisk nawigacji
         (A może wysłać B krótkie potwierdzenie)
```

- Prywatność: położenie trafia tylko do osoby, której sam wysyłasz link; jest zaokrąglone; nic nie jest przechowywane na serwerze; link wygasa.
- Koszt: ok. 6 tras na spotkanie (mniej niż jedno „Sprawdź najszybszą trasę”).
- Ograniczenia: nie ma automatycznych powiadomień ani czatu (rolę czatu pełni komunikator, którym wysyłacie linki); grupy tylko ręcznie.
- Pracochłonność: mała do średniej, nowa wersja 1.x.

### Dalsze etapy (gdy plan minimum się sprawdzi)

| Etap | Co dochodzi | Wymaga |
| --- | --- | --- |
| 2. Konta i statusy 0/2 → 2/2 w aplikacji, czat, grupy | wspólna baza danych na żywo | wariant C z punktu 1 |
| 3. „Znajomi obok” przy zamkniętej aplikacji | lokalizacja w tle, powiadomienia | aplikacja natywna, polityka prywatności, zgody, tryb niewidoczny |

Punkt spotkania dla grupy: miejsce, do którego najwięcej osób dojedzie w zadanym czasie, a przy remisie to, w którym najdłuższy dojazd jest najkrótszy.

---

## 9. PWA, Google Play i App Store

### PWA (wdrożone w 1.5.0, 0 zł)

PWA to strona, którą telefon instaluje jak aplikację: ikona na ekranie głównym, pełny ekran, kopia w telefonie. Wdrożenie zajęło jedną wersję: plik `manifest.webmanifest` (nazwa, ikony), ikony róży i `sw.js` (kopia aplikacji). To podstawa pod sklepy: Google Play przyjmuje właśnie PWA w opakowaniu.

### Google Play (odłożone)

- Opłata: **25 USD jednorazowo** za konto dewelopera.
- Technika: PWA w opakowaniu TWA (Trusted Web Activity), np. przez PWABuilder; na Netlify dochodzi plik `/.well-known/assetlinks.json`. Logowanie Google i e-mail działa jak w przeglądarce (do sprawdzenia na telefonie).
- Konto osobiste: przed publikacją test zamknięty z **co najmniej 12 testerami przez 14 dni**. Konto organizacji (numer D-U-N-S) nie ma tego wymogu.
- Wymagana polityka prywatności (patrz niżej).

### App Store (odłożone)

Co jest wymagane:

1. **Apple Developer Program: 99 USD rocznie.** Jedno członkostwo obejmuje wszystkie aplikacje konta (także inne projekty) oraz logowanie przez Apple dla stron i aplikacji. Organizacje non-profit mogą wnioskować o zwolnienie z opłaty; dla polskiego stowarzyszenia nie jest to potwierdzone.
2. **Mac z Xcode** albo usługa budowania w chmurze na macOS.
3. **Funkcje natywne** (wytyczna 4.2): samo opakowanie strony jest zwykle odrzucane. Trzeba dodać coś, czego przeglądarka nie daje, np. widżet z czasem przejazdu, powiadomienia o korku, ekran offline.
4. **Logowanie przez Apple** (wytyczna 4.8): aplikacja z logowaniem Google musi dać też równoważną, prywatną metodę logowania.
5. Usuwanie konta w aplikacji, konto demo dla recenzenta, polityka prywatności, uzasadnienie użycia lokalizacji.

Kolejność: PWA (gotowe) → Google Play → App Store dopiero po dodaniu funkcji natywnych. Łącznie w pierwszym roku 124 USD, potem 99 USD rocznie.

Jeśli wydawcą miałoby być Dolnośląskie Laboratorium Nowych Technologii, przyjęcie umów Apple i Google jest oświadczeniem woli stowarzyszenia i wymaga decyzji Zarządu.

### Polityka prywatności i dane zużycia (do przygotowania przed sklepami)

- Użytkownik widzi szczegóły tylko swojego klucza i sumę „pozostali użytkownicy łącznie”; pełną tabelę widzi tylko administrator w Arkuszu.
- Pseudonim klucza powiązany z kontem to nadal dane osobowe (RODO), więc trzeba to opisać w polityce prywatności i ustalić okres przechowywania danych zużycia (np. 13 miesięcy).
- Treść polityki warto przed publikacją skonsultować z osobą od ochrony danych.

---

## 10. Rogatki: szacowane zamknięcia przejazdu (pilotaż: ul. Ibn Siny Awicenny; od 1.9.0 cały Wrocław z przejazdami z OpenStreetMap)

### Ustalenia (30.11.2026)

- Pilotaż **tylko** na przejeździe przy ul. Ibn Siny Awicenny (potocznie Awicenny), tuż przy stacji Wrocław Zachodni, między Muchoborem Wielkim a Oporowem. Według źródła wtórnego (Wikipedia): przejazd nr 751 005 660, linia 751, kategoria A (z rogatkami, obsługiwany przez pracownika kolei). Jeżdżą tamtędy pociągi Kolei Dolnośląskich (po południu 2–3 na godzinę) i pociągi towarowe.
- Stanu rogatek na żywo nikt nie udostępnia. **Szacujemy** z czasów pociągów: skoro widać, kiedy pociąg jest na stacji Wrocław Zachodni, a przejazd leży przy peronie, czas przyjazdu pociągu to praktycznie czas przy przejeździe.
- **DoLab Infra tylko jako inspiracja:** nie ma API, a dane na żywo bierze z Transitous (rozkłady i opóźnienia ze źródeł społecznościowych), a nie z PKP PLK.

### Stan 1.6.0 (30.11.2026): wdrożone na danych Transitous

Właściciel zdecydował: na etapie testów (korzysta tylko administrator) pokazujemy pociągi na żywo i szacujemy zamknięcia już teraz.

- **Źródło:** Transitous (otwarte API bez klucza, to samo, którego używa DoLab Infra): rozkłady i opóźnienia pociągów pasażerskich (dane PKP PLK ze zbioru Polish Trains, CC BY 4.0). Pobieranie tylko po włączeniu warstwy „Pociągi i rogatki Awicenny” i co 2 min, gdy aplikacja jest na ekranie. 0 zł, ok. 0,5 MB na pobranie.
- **Kafelki:** jeśli trasa prowadzi przez przejazd, plakietka pokazuje, czy przy dojeździe rogatki będą prawdopodobnie zamknięte i ile można czekać.
- **Bez ręcznych pomiarów** (decyzja 30.11.2026; tryb z 1.6.0 usunięty w 1.7.0). Zamiast nich: gdy pociąg zbliża się do przejazdu, aplikacja szacuje z jego pozycji na mapie odległość i godzinę przejazdu oraz godziny rogatek.
- **Sprawdzenie na prawdziwych danych (30.11.2026, 16:10):** prognoza zamknięć do 19:12: 16:15–16:18, 16:42–16:45, 17:05–17:09, 17:28–17:32, 17:55–18:00, 18:37–18:40, 18:45–18:49, 19:09–19:12 (pociągi D6, D60, KD Sprinter i REG z Kątów Wrocławskich).
- Szczegóły działania: `DOKUMENTACJA.md`, sekcja 6 „Pociągi i rogatki”.

### Źródło danych (docelowo)

- **API PKP PLK „Otwarte Dane Kolejowe”** (pdp-api.plk-sa.pl), pakiet Basic: 100 zapytań na godzinę, 1000 na dobę, 0 zł. Rozkład i rzeczywiste czasy na stacjach, **tylko pociągi pasażerskie**.
- Pośrednik: Google Apps Script na koncie administratora pyta o stację Wrocław Zachodni co 2–3 minuty w godzinach ruchu (ok. 400–700 zapytań na dobę), trzyma wynik w pamięci, a aplikacje kierowców czytają tylko tę kopię. Liczba kierowców nie zwiększa zużycia. **Klucz tylko w ustawieniach skryptu**, nigdy w `index.html`.
- Zapas na czas bez klucza lub przy awarii: rozkład z GTFS „Polish Trains” (mkuran.pl), bez pewnych opóźnień na żywo.

### Regulamin API PKP PLK (wersja 1.0 od 31.12.2025), przeczytany 30.11.2026, najważniejsze punkty

| Temat | Co mówi regulamin |
| --- | --- |
| Kto | osoba fizyczna lub prawna z aktywnym kluczem |
| Do czego | m.in. aplikacje i serwisy informacyjne dla pasażerów, planowanie podróży, analizy, cele edukacyjne; zakaz komercyjnej odsprzedaży surowych danych bez zgody PLK |
| Atrybucja | przy publikacji trzeba podać źródło: **PKP Polskie Linie Kolejowe S.A.**; nie wolno wprowadzać w błąd co do źródła |
| Klucz | nie wolno go udostępniać osobom trzecim |
| Gwarancje | PLK nie gwarantuje kompletności ani bezbłędności danych; dane są informacyjne; korzystanie na własną odpowiedzialność |
| Przerwy | stała przerwa: pierwszy wtorek miesiąca, 20:00–24:00; dostępność „dążą do” 98% |
| Zmiany | o istotnych zmianach regulaminu PLK informuje 14 dni wcześniej; dostęp można zablokować za naruszenia |

**Niejasne:** regulamin nie mówi wprost o publikowaniu danych **przetworzonych** (nasz szacunek zamknięć) w publicznej aplikacji. Przed udostępnieniem funkcji innym kierowcom warto zapytać PLK (pdp-api@plk-sa.pl). Na etapie testów, gdy korzysta tylko administrator, problem nie występuje. To nie jest porada prawna.

### Jak liczymy (do kalibracji)

- Przepisy: rogatki na przejeździe obsługiwanym zamyka się od **120 s** przed nadjechaniem pociągu (można skrócić do 60 s) do zjechania pociągu z przejazdu.
- Okno zamknięcia: od [przyjazd − 2 min − zapas] do [odjazd + 0,5–1 min]. Dwa pociągi w odstępie kilku minut łączymy w jedno okno.
- Pokazujemy trzy stany: „prawdopodobnie zamknięty”, „możliwe zamknięcie”, „brak pociągów pasażerskich w rozkładzie”. **Nigdy „otwarte”**, bo pociągów towarowych nie ma w danych.
- Dokładność szacunkowa ±2–5 minut, do sprawdzenia w terenie.

### Do zrobienia

1. **Później (pomysł):** wniosek o klucz Basic na pdp-api.plk-sa.pl (formularz, potwierdzenie e-mail; rozpatrzenie 3–5 dni roboczych; klucz wyświetla się raz, trzeba go zapisać). Jeśli wniosek ma być w imieniu Dolnośląskiego Laboratorium Nowych Technologii, uzgodnić to z Zarządem.
2. Potwierdzić dokładne położenie przejazdu w OpenStreetMap (wstępnie: odcinek ul. Ibn Siny Awicenny ok. 51,0904–51,0917 N, 16,9504–16,9512 E) i numer z żółtej naklejki PLK na miejscu.
3. Ręcznych pomiarów nie robimy. Zapasy `XING_LEAD` i `XING_TRAIL` można poprawić na podstawie uwag z jazdy.
4. Zastrzeżenie w aplikacji: **wdrożone** (panel pociągów: szacunek, bez pociągów towarowych, zawsze stosuj się do rogatek; źródła Transitous, PKP PLK i OpenStreetMap).
5. Przed udostępnieniem innym kierowcom: zapytać PLK o publikację danych przetworzonych; sprawdzić warunki Transitous (użytek niekomercyjny, „lekki”); rozważyć więcej przejazdów.
6. Koszt: 0 zł; transfer do ok. 15 MB na godzinę z włączoną warstwą.

## 11. Nawigacja z kafelka (N1, wdrożone w 1.6.0)

- Przyciski w barwach aplikacji (Google Maps niebieski, Waze błękitny) z prostymi, własnymi ikonami. Oryginalnych logo nie odtwarzamy (to znaki towarowe).
- W szczegółach kafelka blok **„Nawiguj”** z przyciskami **Google Maps** i **Waze**; po pobraniu szczegółowych tras osobny wiersz dla punktów L i P. Na Androidzie dodatkowo **„Inna aplikacja”** (link `geo:`), który pozwala wybrać inną nawigację, np. Yanosika, jeśli obsługuje taki link.
- To zwykłe linki: 0 zapytań do Google Maps Platform, 0 zł z klucza aplikacji.
- **Yanosik:** nie ma udokumentowanych linków z adresem; zostaje jako pomysł. Do sprawdzenia na telefonie z Androidem, czy Yanosik pojawia się po naciśnięciu „Inna aplikacja”.

## 12. Pomiar zużycia Apps Script (do dziennika zużycia)

Automat zapisze przy każdym przebiegu czas pracy (`Date.now()` na początku i końcu) oraz liczbę pobrań (licznik przy każdym `UrlFetch`). W Arkuszu powstaną kolumny: czas przebiegu, suma dnia, **% z 90 minut dziennie** oraz **% z 20 000 pobrań dziennie** (limity wspólne dla wszystkich skryptów administratora).

---

## 13. Pomysły z przeglądu 1.8.0 (30.11–01.12.2026)

Decyzje D1–D16 z przeglądu są w arkuszu „Róża kierunków 1.8.0: lista kontrolna” (zakładka „Decyzje i zmiany”); wdrożone w 1.9.0, poza punktami niżej.

### 13.1 Środek transportu: auto albo rower (D10, odłożone)

- **Pomysł właściciela:** przy wyborze miejsca pomiaru przełącznik Auto / Rower; przy rowerze trasy z Google dla roweru (z drogami rowerowymi), żeby warstwa „Trasy rowerowe” miała sens.
- **Co trzeba sprawdzić przed wdrożeniem:** czy Routes API zwraca trasy rowerowe (`BICYCLE`) w Polsce i w jakiej taryfie są liczone (bez korków to zwykle tańsza taryfa niż trasy z korkami). Kolory „wg korków” dla roweru nie mają sensu, więc zostałby tylko tryb „wg prędkości” z innymi progami.
- **Decyzja 01.12.2026:** później; najpierw narzędzie dla kierowców.

### 13.2 Historia pomiarów (pomysł)

- **Pomysł właściciela:** podgląd wcześniejszych pomiarów (miejsce, godzina, czasy w 8 kierunkach).
- **Wariant bez kosztów:** zapis ostatnich np. 20 pomiarów w pamięci telefonu (bez tras, same liczby: ok. 1 KB na pomiar) i lista w panelu; po wdrożeniu kont (punkt 1) wspólna historia w Firebase.
- Łączy się z pomysłem „Historia płynności ruchu” (kierunek × godzina × dzień tygodnia) z `DOKUMENTACJA.md`, sekcja 15.

## Źródła (sprawdzone 2026-11-29 i 2026-11-30)

- Limity Apps Script: https://developers.google.com/apps-script/guides/services/quotas
- Ceny Cloud Monitoring (1 mln odczytów API): https://cloud.google.com/products/observability/pricing
- Monitoring Google Maps Platform: https://developers.google.com/maps/reporting-and-monitoring/monitoring
- Eksport rozliczeń do BigQuery: https://cloud.google.com/billing/docs/how-to/export-data-bigquery
- Ceny BigQuery (10 GiB, 1 TiB, minimum 10 MB na zapytanie): https://cloud.google.com/bigquery/pricing
- Rozliczanie Maps JavaScript API (warstwy bez dodatkowych wczytań): https://developers.google.com/maps/documentation/javascript/usage-and-billing
- Waze for Cities: https://www.waze.com/ccp
- CANARD, mapa urządzeń: https://www.gov.pl/web/canard
- Strefy płatnego parkowania, Geoportal Wrocławia: https://geoportal.wroclaw.pl/en/maps/strefy_platnego_parkowania
- Parkingi miejskie we Wrocławiu: https://www.wroclaw.pl/dla-mieszkanca/parkingi-we-wroclawiu-poznaj-wroclaw
- Ceny paliw w Mapach Google w Polsce: https://antyweb.pl/mapy-google-pokaza-cene-paliwa-na-stacji
- Brak polskiego odpowiednika Fuel Finder: https://android.com.pl/tech/1093671-aktualne-ceny-paliw-mapy-google-waze/
- Apple Developer Program, opłata i zwolnienia: https://developer.apple.com/support/compare-memberships
- Google Play, opłata rejestracyjna: https://support.google.com/googleplay/android-developer/answer/6112435
- PWA w Google Play (Bubblewrap): https://developers.google.com/codelabs/pwa-in-play
- Logowanie przez Apple w Firebase: https://firebase.google.com/docs/auth/web/apple
- Plany Firebase (Spark i Blaze): https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- Places API, pole cen paliw: https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places
- Lokalizacja w tle w aplikacjach webowych (W3C): https://lists.w3.org/Archives/Public/public-device-apis-log/2024Jul/0001.html

---

## Konta: funkcje do rozważenia (01.12.2026, po uruchomieniu kont)

Konto daje trzy nowe możliwości: dane wracają po latach na dowolnym urządzeniu, wiemy, kto korzysta, i możemy trzymać dane wspólne dla wszystkich. Firestore na planie Spark: 0 zł. Stan po decyzji właściciela 01.12.2026 ok. 12:57: **wdrożone w 1.12.0: K1 (jako „Ostatnie trasy”), K2 (bez zatwierdzania, z zawieszeniem i blokadą), K3, K4, K5, K6, K7 (jako „Moje miejsca”: punkty odniesienia z orbitą), K9, K10.** Pozostaje K8.

### K1. Ostatnie trasy i porównanie „wtedy → teraz” (wdrożone w 1.12.0; dawniej „zapisane róże”)

Zapis przyciskiem „💾 Zapisz pomiar” (automatycznie poprzedni pomiar przy nowym miejscu pomiaru i przed wyszukaniem miejsc), nazwa, „▶ Odtwórz i porównaj z teraz” z kartą różnic, usuwanie; do 20 zapisów w telefonie i w koncie. Zostaje na później: przypomnienie o godzinie („jutro 7:30 z domu”) i statystyki (K8).

### K2–K10. Inne funkcje związane z kontami

| Nr | Funkcja | Dla kogo | Koszt / uwagi |
| --- | --- | --- | --- |
| K2 | ~~Zatwierdzanie nowych kont~~ (niepotrzebne, decyzja właściciela) i zawieszenie/blokada konta | administrator | **wdrożone 1.12.0**; bez logowania aplikacja nie działa |
| K3 | Limit na osobę (trasy, korki na odcinkach w miesiącu), blokada przycisków po limicie | administrator | **wdrożone 1.12.0** (domyślnie 2000 / 150 / 3000 w miesiącu, 300 tras dziennie) |
| K4 | Zgłoszenia z drogi: „rogatki zamknięte”, „wypadek/korek”, „blokada”, widoczne dla wszystkich 15–30 min | wszyscy | **wdrożone 1.12.0** |
| K5 | Potwierdzanie prognozy rogatek („zgadzało się / nie”) i kalibracja czasów zamknięcia | wszyscy | **wdrożone 1.12.0** (przyciski w dymku przejazdu, zgodność w panelu administratora) |
| K6 | Popyt od kierowców („dużo klientów tutaj”) zamiast zdjęć harmonogramu | wszyscy | **wdrożone 1.12.0 inaczej:** jeden komplet danych osiedli wgrywany przez administratora (decyzja 01.12.2026 ok. 13:45), lista i warstwa mapy |
| K7 | Własne adresy w koncie (te same kafelki na każdym telefonie), do włączenia | kierowca | **wdrożone 1.12.0 inaczej:** „Moje miejsca” = punkty odniesienia ze zdjęciem i opisem na orbicie kafelków i na mapie; własne adresy docelowe zostają w telefonie |
| K8 | Historia i statystyki: najlepsze kierunki o danej godzinie z danego miejsca | kierowca | 0 zł; z zapisanych pomiarów |
| K9 | Ogłoszenia administratora w aplikacji (objazdy, nowa wersja) | wszyscy | **wdrożone 1.12.0** |
| K10 | Rozliczenie miesiąca: kto zużył ile i za ile, do pobrania albo do Arkusza | administrator | **wdrożone 1.12.0** jako „Zużycie użytkownika” (monitorowanie zużycia, zapis w kontach, CSV) |

**Nowe w 1.12.0:** tryb „Najbliższe miejsca z Google Maps” (słowo kluczowe i filtry). **Dalej (Claude):** kolejne tryby wyszukiwania (kategorie Google, zapamiętane wyszukiwania), K8 (statystyki najlepszych kierunków o danej godzinie z Ostatnich tras), nazwy pomiarów w Ostatnich trasach, moderacja zgłoszeń (zgłoś nadużycie). Przed szerszym udostępnieniem: regulamin i polityka prywatności (punkt 9).


---

## Następny etap (zgłoszone 01.12.2026 ok. 16:00, do wdrożenia w kolejnej rozmowie)

Stan: **zaakceptowane do realizacji, niewdrożone.** Bez serwera, na Firebase (plan Spark), bez AI.

### N1. Moja lokalizacja na żywo na mapie
- Niebieska, pulsująca mała kropka w miejscu, gdzie jest telefon (`navigator.geolocation.watchPosition`), aktualizowana co kilka sekund, tylko przy otwartej aplikacji. 0 zł (GPS telefonu, nic nie trafia do Google ani do bazy).
- Do ustalenia: czy kropka ma się pojawiać zawsze, czy tylko przy włączonej warstwie „Moja lokalizacja” (domyślnie włączona?).

### N2. Znajomi i udostępnianie lokalizacji
- Nowa rozwijana sekcja **„👥 Znajomi”**: lista znajomych, zaproszenia (wyślij po e-mailu albo z plemienia, przyjmij / odrzuć).
- **Profil znajomego:** wyraźny stan „udostępnia Ci lokalizację: tak / nie”; przełączniki **„Udostępniaj moją lokalizację temu znajomemu”** i **„Odbieraj lokalizację znajomego na mapie”** (drugi aktywny tylko, gdy znajomy udostępnia).
- Znajomi na **orbicie** (jak Moje miejsca: kierunek wobec miejsca pomiaru, odległość, wiek pozycji) i na mapie.
- Technicznie: `friends/{para}` (zaproszenie, akceptacja), `locations/{uid}` (ostatnia pozycja, czas; zapis najwyżej co 30–60 s przy otwartej aplikacji, tylko gdy ktoś ma udostępnianie), zasady: pozycję czyta tylko znajomy, któremu udostępniono. Koszt: zapisy i odczyty w limicie Spark (do policzenia przy N osobach).
- Do ustalenia: częstotliwość wysyłania pozycji, automatyczne wyłączenie udostępniania po czasie (np. 8 h), czy pokazywać znajomych tylko z udostępnieniem obustronnym. RODO: lokalizacja na żywo to dane wrażliwe w praktyce: zgoda w aplikacji, wpis w polityce prywatności.

### N3. Plemiona
- Każdy może **założyć plemię** i zapraszać członków (jak w grze plemiona.pl): założyciel (i ewentualnie zastępcy) przyjmuje i usuwa członków.
- Z listy członków plemienia można **zaprosić do znajomych** (dodanie po akceptacji drugiej strony).
- Technicznie: `tribes/{id}` (nazwa, założyciel, członkowie, role), zaproszenia i prośby o dołączenie.
- Do ustalenia: czy jedna osoba może być w kilku plemionach, limit członków, role (założyciel, zastępca, członek), nazwa i znak plemienia.

### N4. Czat
- **Czat między znajomymi** (1 na 1) i **czat plemienny**, w sekcji „Znajomi”.
- Technicznie: `chats/{id}/messages` (tekst, autor, czas), odczyt tylko uczestników; nasłuch na żywo przy otwartym czacie; liczba nieprzeczytanych na przycisku.
- Koszt: każda wiadomość = 1 zapis; każde wczytanie = odczyty wiadomości (limit Spark 50 000 odczytów dziennie dla całego projektu: przy aktywnych czatach trzeba ograniczyć historię, np. 50 ostatnich).
- Do ustalenia: zdjęcia w czacie (tak/nie), usuwanie wiadomości, moderacja i zgłaszanie nadużyć (regulamin), powiadomienia (bez serwera tylko przy otwartej aplikacji).
