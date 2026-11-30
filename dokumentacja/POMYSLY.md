# Róża kierunków: pomysły i propozycje rozwoju

**Stan na 2026-11-30** · dotyczy wersji 1.5.0 · każda pozycja ma podany stan: propozycja, zaakceptowane, wdrożone albo odłożone. Nic nie jest wdrażane bez akceptacji właściciela.

Dokument zbiera większe koncepcje z researchem: jak by działały, ile kosztują, jakie mają ryzyka i co polecam. Krótka lista wszystkich pomysłów jest w `DOKUMENTACJA.md`, sekcja 15. Informacje z sieci sprawdzone 2026-11-29; ceny i limity mogą się zmienić.

---

## 0. Decyzje

| Nr | Temat | Stan |
| --- | --- | --- |
| D1 | Koszty każdego użytkownika i trwały zapis | **zaakceptowane:** osobne klucze z projektu administratora (wariant B) + konta w Firebase |
| D2 | Kto płaci | na etapie testów korzysta tylko administrator; później użytkownicy będą zachęcani do założenia własnego konta Google i wklejenia własnego klucza (wtedy każdy płaci za siebie i ma własną darmową pulę) |
| D3 | Odświeżanie danych z Google w dzienniku zużycia | propozycja: domyślnie 24 h, do wyboru w Ustawieniach |
| D4 | BigQuery | później, gdy pojawią się realne koszty |
| D5 | Zestawienie kosztów w czasie (okresy, wykres dzienny) | propozycja; w 1.5.0 wdrożone przyczyny zużycia, chmurki i opis działania |
| D6 | Warstwa „Korki na ulicach” | **wdrożone (1.4.0)**, z podpowiedzią o koszcie (1.5.0) |
| D7 | Ceny paliw | **odłożone** |
| D8 | Spotkania: plan minimum bez serwera | propozycja, po wdrożeniu kont |
| **F1** | **Gdzie umieścić Firebase** | **do decyzji właściciela** (warianty niżej) |

### F1: gdzie umieścić Firebase (do decyzji)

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

Aplikacja działa **samodzielnie, bez Claude**. Codzienne działanie korzysta tylko z usług, które właściciel ma na swoich kontach: Netlify (strona), Google Maps Platform (trasy, adresy, mapa), Firebase (konta i dane użytkowników), Apps Script i Arkusz Google (zużycie i koszty). Żaden element nie używa modelu AI ani tokenów Claude. Claude służy tylko do rozwoju: nowych wersji, poprawek i dokumentacji. Właściciel jest administratorem: zarządza użytkownikami, kluczami i limitami.

Dobre zarządzanie kosztami to warunek trwałości: koszty w aplikacji i w arkuszu muszą być liczone tak samo jak w `DOKUMENTACJA.md`, sekcja 8 (te same pule, ceny i okres rozliczeniowy Google).

### Stan decyzji po researchu (30.11.2026)

| Temat | Decyzja właściciela | Wynik researchu | Następny krok |
| --- | --- | --- | --- |
| Konta i logowanie | **zaakceptowane: Firebase (plan Spark)**, panel rejestracji i logowania u góry aplikacji, profil użytkownika w aplikacji, administrator zarządza użytkownikami | logowanie kontem Google i e-mailem z hasłem: 0 zł; dane w regionie UE (Warszawa). **Logowanie przez Apple wymaga płatnego członkostwa w Apple Developer Program** | etap 1: Google + e-mail; Apple później, jeśli będzie potrzebne |
| Osobne klucze API i arkusz zużycia | **zaakceptowane (wariant B)** | Cloud Monitoring rozbija zapytania na klucze (`credential_id`); Apps Script + Arkusz: 0 zł | przelicznik zużycia na USD dla każdego klucza (punkt 1, niżej) |
| Darmowa pula | — | pula jest **wspólna dla całego konta rozliczeniowego**, nie osobna dla klucza: 5000 tras Pro miesięcznie dla wszystkich razem | podział kosztu proporcjonalny do zużycia |
| Korki na ulicach | test jako opcja w legendzie | warstwa Google jest bezpłatna i odświeża się sama, ale **nie da się ukryć zielonych odcinków** | przełącznik w legendzie, domyślnie wyłączony |
| Ceny paliw | **odłożone** (nie jest priorytetem) | brak darmowego, legalnego źródła cen na stacjach w Polsce; jedyne oficjalne dane to dzienne ceny maksymalne (program do 31.12.2026) | wrócić, gdy pojawi się źródło |
| Parkingi | **zaakceptowane:** 2 opcje w legendzie, znaczek białe „P” w niebieskim kółku | — | do wdrożenia |
| Fotoradary CANARD | **odłożone** (nie jest priorytetem) | ok. 15–17 urządzeń we Wrocławiu i 5 sąsiednich powiatach; 5 kategorii; plik CSV na dane.gov.pl (zbiór 4364) ze współrzędnymi, aktualizowany co pół roku | wrócić później; dokładne położenia z CSV |
| Popyt | 4 strefy, harmonogram 1–3 dla każdej godziny i dnia, pasek z 3 częściami na kafelku, bez mnożników | przypisanie punktu do strefy liczone w telefonie: 0 zł i 0 zapytań; harmonogram w Arkuszu Google | mechanizm wdrożony w 1.5.0; czeka na strefy i harmonogram |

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

**Już mamy:** każde „Sprawdź teraz” liczy trasy Google z aktualnymi korkami (tryb z ruchem drogowym). To najdokładniejsza informacja dla naszych 8 kierunków.

**Można dodać bez kosztów:** warstwę korków Google na mapie aplikacji. Wszystkie ulice dostają kolory (zielony, pomarańczowy, czerwony), a Google odświeża je automatycznie. Według zasad rozliczeń Google interakcje z mapą, w tym przełączanie warstw, nie generują dodatkowych wczytań mapy, więc warstwa nie zmienia kosztów. Propozycja: przełącznik „Korki na ulicach” w legendzie.

**Waze for Cities** (wypadki, roboty, zgłoszenia kierowców, aktualizacja co 2 minuty) jest bezpłatny, ale tylko dla partnerów publicznych, np. miast i zarządców dróg. Dla nas jest niedostępny, a warstwa korków Google pokrywa główną potrzebę.

**Wniosek:** nowy dostawca danych nie jest potrzebny. Wystarczy dodać warstwę korków Google.

**Dodatkowe darmowe warstwy tej samej mapy (propozycja):** w cenie jednego wczytania mapy Google pozwala przełączać inne warstwy i widoki bez dodatkowych opłat:

- **Komunikacja miejska** (linie tramwajowe i autobusowe, przystanki): pomaga ominąć buspasy i torowiska, przydatne w planowaniu logistyki,
- **Trasy rowerowe**: drogi dla rowerów, miejsca, gdzie trzeba uważać na rowerzystów,
- **Widok satelitarny / hybrydowy**: zdjęcia z góry, np. do oceny wjazdu na parking albo zatoki (na zdjęciach nie działa ciemny styl mapy),
- **Ukształtowanie terenu**: mniej przydatne w mieście.

Każdą można dodać jako przełącznik pod mapą obok „Korki na ulicach”, domyślnie wyłączony.

**Stan 30.11.2026:** warstwa wdrożona w 1.4.0 jako przełącznik pod mapą, domyślnie wyłączona, z zielonymi odcinkami (w tej warstwie nie da się ich ukryć).

**Odłożone do czasu znalezienia darmowej metody:** pokazywanie samych korków (pomarańczowe i czerwone odcinki) na naszych 8 trasach. Google daje to tylko w droższym wariancie tras (Compute Routes Enterprise: 1000 darmowych zapytań miesięcznie, potem 15 USD za 1000), który zastąpiłby obecne trasy Pro. Główne trasy z korkami na kafelkach zostają bez zmian: mieszczą się w darmowych 5000 tras miesięcznie.

---

## 5. Warstwy mapy z legendą (włącz / wyłącz)

| Warstwa | Źródło | Jak pozyskać | Aktualizacja | Koszt |
| --- | --- | --- | --- | --- |
| Korki na ulicach | Google (warstwa ruchu) | automatycznie | na żywo | 0 zł |
| Fotoradary, odcinkowe pomiary, RedLight | interaktywna mapa CANARD (nowe lokalizacje są tam publikowane od razu) | nie znalazłem pliku do pobrania; przepiszę urządzenia z Wrocławia i okolic (np. 50 km) do pliku `fotoradary.json` | raz w miesiącu lub po komunikacie CANARD | 0 zł |
| Parkingi oficjalne: strefa płatnego parkowania, parkingi miejskie, P&R | Geoportal Wrocławia (dane ZDiUM), mapa parkingów na wroclaw.pl | plik `parkingi.json` z danych miasta | kilka razy w roku | 0 zł |
| Parkingi i miejsca polecane przez moderatorów | społeczność | najpierw zgłoszenia do właściciela i plik `miejsca.json`; potem formularz w aplikacji → Arkusz Google → zatwierdzenie przez moderatora | na bieżąco | 0 zł |
| Popyt (strefy N/S/W) | punkt 7 | plik `popyt.json` | po zmianie harmonogramu | 0 zł |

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

## 7. Prognoza popytu na kafelkach (mechanizm wdrożony w 1.5.0)

### Ustalenia właściciela (30.11.2026)

- Źródło: zagregowane, publicznie dostępne dane (nie dane platformy przewozowej).
- Mapa z 4 strefami i harmonogram popytu 1–3 dla każdej godziny każdego dnia tygodnia.
- Na kafelku pasek z 3 częściami po prawej stronie: niski = dolna część czerwona, średni = dwie dolne żółte, wysoki = wszystkie zielone; pod spodem drobny napis.
- **Bez mnożników**: pasek tylko informuje, nie zmienia wyboru najlepszych kierunków.

### Jak to działa

```
Administrator: Arkusz Google z harmonogramem (strefa, dzień, h0 … h23 = 1/2/3), opublikowany jako CSV
               + plik strefy.geojson z granicami 4 stref (w folderze strona)
        │  aplikacja pobiera harmonogram najwyżej raz na godzinę, bezpłatnie
        ▼
Telefon przy każdym „Sprawdź teraz”:
  ├─ bierze punkt docelowy każdego kafelka (z trasy Google, bez dodatkowych zapytań)
  ├─ sam sprawdza, w której strefie leży punkt (algorytm „rzutu promienia”, 0 zł)
  ├─ odczytuje popyt dla tej strefy w bieżącym dniu i godzinie (czas polski)
  └─ rysuje pasek 1–3 na kafelku
```

- **Kto dopasowuje strefę:** kod aplikacji w telefonie. Nie Google i nie Claude. Telefon ma współrzędne punktu i granice stref, więc liczy to sam, jak sprawdzanie, czy kropka leży w narysowanym kształcie: z punktu prowadzi się linię w prawo i liczy przecięcia z granicą; nieparzysta liczba oznacza „w środku”.
- **Plik czy arkusz:** harmonogram w jednym Arkuszu Google, który administrator edytuje, a aplikacja sama pobiera. Nie trzeba niczego wysyłać ani wgrywać nowej wersji. Strefy zmieniają się rzadko, więc są w pliku obok aplikacji.
- **Koszt:** 0 zł. Pobranie opublikowanego arkusza jest bezpłatne, przypisanie strefy liczy telefon.
- **Co jest potrzebne do uruchomienia:** (1) granice 4 stref (zrzut mapy wystarczy: narysuję strefy jako `strefy.geojson`), (2) Arkusz Google z harmonogramem (mogę przygotować wzór do wypełnienia), (3) adres opublikowanego CSV wklejony w Ustawieniach.
- **Następny krok (propozycja):** kolory stref na mapie jako warstwa w legendzie (0 zł, zmiana kolorów bez nowego wczytania mapy).

### Aktualizacja z 7 grafik JPG co tydzień (odłożone)

Odczytanie liczb z obrazów automatycznie i za darmo nie jest możliwe bez modelu AI (rozpoznawanie obrazu), a to łamie zasadę autonomii i kosztuje. Darmowe rozwiązanie: administrator raz w tygodniu przepisuje zmiany do Arkusza (kilka minut, tylko różnice), a aplikacja pobiera je sama. Ewentualnie jednorazowo: przesłanie grafik Claude'owi w czacie, który przepisze je do arkusza (praca przy rozwoju, nie w codziennym działaniu).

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
- Koszt: ok. 6 tras na spotkanie (mniej niż jedno „Sprawdź teraz”).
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
