# Taxi Radar: regulamin i polityka prywatności (SZKIC)

> **Szkic roboczy z 01.12.2026, nie jest obowiązującym dokumentem.** Przygotowany na podstawie tego, jak działa aplikacja w wersji 1.12.0 (DOKUMENTACJA.md, „Mapa danych 1.12.0”). Przed publikacją wymaga: uchwały Zarządu o projekcie (punkt kontrolny w sekcji 17 dokumentacji), uzupełnienia pól w nawiasach kwadratowych i konsultacji z osobą znającą RODO. To nie jest porada prawna.
> Pola do uzupełnienia: `[…]`. Miejsca do sprawdzenia: **(do weryfikacji)**.

---

## Część A. Regulamin korzystania z aplikacji Taxi Radar

### §1. Postanowienia ogólne
1. Regulamin określa zasady korzystania z aplikacji internetowej **Taxi Radar** dostępnej pod adresem [adres aplikacji, obecnie https://peppy-fox-ecfa2a.netlify.app].
2. Aplikację udostępnia **Dolnośląskie Laboratorium Nowych Technologii**, stowarzyszenie z siedzibą we Wrocławiu, wpisane do Krajowego Rejestru Sądowego pod numerem KRS [numer] („Stowarzyszenie”). Kontakt: [adres e-mail kontaktowy].
3. Aplikacja pomaga kierowcom przewozu osób i dostaw szacować czas przejazdu w różnych kierunkach, z uwzględnieniem ruchu, przejazdów kolejowych i informacji od innych użytkowników.
4. Korzystanie z aplikacji jest bezpłatne. Stowarzyszenie nie pobiera opłat za korzystanie z aplikacji. [Ewentualne zasady udziału w kosztach usług Google wymagają osobnej uchwały, statut §7 i §28.]

### §2. Konto
1. Korzystanie z aplikacji wymaga założenia konta (e-mail i hasło albo konto Google). Konto działa od razu, bez zatwierdzania.
2. Do liczenia tras potrzebny jest działający klucz Google Maps: własny użytkownika albo przydzielony przez administratora.
3. Użytkownik dba o poufność hasła i klucza. Nie udostępnia klucza przydzielonego przez administratora innym osobom.
4. Użytkownik może w każdej chwili przestać korzystać z aplikacji i zażądać usunięcia konta, pisząc na [adres e-mail].

### §3. Limity i zasady korzystania
1. Każde konto ma miesięczne limity zapytań (domyślnie 2000 tras, 150 sprawdzeń korków na odcinkach, 3000 adresów oraz 300 tras dziennie na urządzenie). Administrator może je zmienić dla konkretnej osoby.
2. Przycisk pomiaru pokazuje przed kliknięciem liczbę zapytań i szacowany koszt. Użytkownik korzysta z aplikacji rozważnie.
3. Zabronione jest: obchodzenie limitów, automatyczne wysyłanie zapytań, udostępnianie konta innym osobom, wprowadzanie do aplikacji treści bezprawnych.

### §4. Zgłoszenia z drogi i dane od użytkowników
1. Zgłoszenia (np. zamknięte rogatki, wypadek, blokada) dotyczą sytuacji na drodze, a nie osób. Nie wolno w nich umieszczać danych osobowych ani zdjęć osób.
2. Zgłoszenie widzą inni zalogowani użytkownicy, bez danych autora. Zgłoszenie znika samo po czasie (15 minut do 2 godzin).
3. Administrator może usunąć zgłoszenie, ogłoszenie lub wpis niezgodny z regulaminem.

### §5. Zawieszenie i blokada konta
1. Administrator może zawiesić konto (czasowo) albo je zablokować w razie naruszenia regulaminu, nadużycia limitów lub zagrożenia bezpieczeństwa. Użytkownik widzi powód w aplikacji.
2. Przy blokadzie klucz przydzielony przez administratora jest odbierany i usuwany.

### §6. Charakter informacji i odpowiedzialność
1. Czasy przejazdu, prognozy zamknięcia rogatek i dane o popycie są **szacunkami** opartymi na danych Google, rozkładach pociągów osobowych (bez pociągów towarowych) i informacjach od użytkowników. Mogą być niedokładne.
2. Decyzje o trasie i bezpieczeństwie jazdy podejmuje kierowca. **Nie obsługuj aplikacji podczas jazdy.** Przestrzegaj przepisów ruchu drogowego i sygnalizacji na przejazdach.
3. Stowarzyszenie nie gwarantuje ciągłej dostępności aplikacji i usług zewnętrznych (Google, Firebase, Netlify, Transitous). **(zakres odpowiedzialności do weryfikacji)**

### §7. Zmiany regulaminu
1. O zmianie regulaminu Stowarzyszenie informuje w aplikacji (sekcja „Ogłoszenia”) co najmniej [7] dni przed wejściem zmian w życie.
2. Regulamin obowiązuje od [data], po przyjęciu przez Zarząd Stowarzyszenia.

---

## Część B. Polityka prywatności

### 1. Administrator danych
Administratorem danych osobowych jest **Dolnośląskie Laboratorium Nowych Technologii**, stowarzyszenie wpisane do KRS pod numerem [numer], z siedzibą we Wrocławiu [pełny adres siedziby z KRS]. Kontakt w sprawach danych: [adres e-mail].

### 2. Jakie dane zbieramy i po co

| Dane | Skąd | Cel | Podstawa (do weryfikacji) | Jak długo |
| --- | --- | --- | --- | --- |
| E-mail, nazwa z konta Google, identyfikator konta | rejestracja, logowanie | konto, logowanie, kontakt | umowa (art. 6 ust. 1 lit. b RODO) | do usunięcia konta |
| Ustawienia aplikacji, klucz API (własny albo przydzielony) | użytkownik, administrator | działanie aplikacji na wielu urządzeniach | umowa | do usunięcia konta albo zmiany |
| Liczniki zapytań każdego urządzenia (bez lokalizacji), typ urządzenia | aplikacja | limity, monitorowanie kosztów, zestawienia zużycia | prawnie uzasadniony interes (lit. f) | bieżący miesiąc i 3 poprzednie |
| Stan konta, limity, zestawienia zużycia | administrator | bezpieczeństwo, kontrola kosztów | prawnie uzasadniony interes | do usunięcia konta |
| Ostatnie trasy: miejsce pomiaru, adres, punkty końcowe, czasy (do 20 zapisów) | użytkownik zapisuje sam | porównanie tras „wtedy i teraz” | umowa | do usunięcia przez użytkownika albo konta |
| Moje miejsca: nazwa, kategoria, adres i punkt (np. dom), opis, zdjęcie | użytkownik zapisuje sam | punkty odniesienia i czas dojazdu | umowa (dane podaje dobrowolnie) | do usunięcia przez użytkownika albo konta |
| Zgłoszenia z drogi: rodzaj, punkt z GPS, czas, identyfikator autora (niepokazywany innym) | użytkownik | informacja dla innych kierowców | prawnie uzasadniony interes | widoczne 15 min – 2 h, usuwane z bazy okresowo |
| Potwierdzenia prognozy rogatek: przejazd, prognoza, wynik, identyfikator autora | użytkownik | poprawa prognozy | prawnie uzasadniony interes | [12 miesięcy] **(do ustalenia)** |

Aplikacja **nie śledzi lokalizacji w tle**. Lokalizacja z GPS jest pobierana tylko przy pomiarze lub zgłoszeniu i przekazywana do Google w zapytaniu o trasę. W bazie zapisuje się tylko to, co użytkownik sam zapisze (Ostatnie trasy, Moje miejsca, zgłoszenia).

### 3. Komu przekazujemy dane (odbiorcy i podmioty przetwarzające)
- **Google** (Firebase Authentication, baza Firestore w regionie europe-central2, Warszawa; Google Maps Platform: trasy, adresy, mapa, wyszukiwanie miejsc). Zapytania o trasy zawierają punkt startu i celu. **(umowa powierzenia i transfer poza EOG do weryfikacji)**
- **Netlify** (hosting aplikacji): adres IP i dane techniczne przy pobieraniu aplikacji. **(do weryfikacji: lokalizacja serwerów, transfer poza EOG)**
- **Transitous** (otwarta usługa rozkładów pociągów, przy włączonej warstwie rogatek): adres IP i obszar Wrocławia, bez lokalizacji użytkownika.
- **Google Fonts** (tylko przy wybraniu czcionki innej niż systemowa): adres IP.
- Administrator aplikacji (osoba wyznaczona przez Stowarzyszenie) widzi e-mail, stan konta, zużycie i klucz przydzielony; nie widzi Ostatnich tras ani Moich miejsc innych osób.

### 4. Pamięć telefonu
Aplikacja zapisuje w pamięci przeglądarki telefonu (localStorage) ustawienia, klucz, liczniki, ostatni wynik i kopię Ostatnich tras oraz Moich miejsc. Nie używa reklamowych plików cookie ani narzędzi śledzących. Dane znikają po wyczyszczeniu danych przeglądarki; Moje miejsca są czyszczone z telefonu przy wylogowaniu.

### 5. Prawa użytkownika
Użytkownik ma prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu (wobec przetwarzania na podstawie prawnie uzasadnionego interesu) oraz skargi do Prezesa Urzędu Ochrony Danych Osobowych. Wnioski: [adres e-mail]. Ostatnie trasy i Moje miejsca użytkownik może usunąć sam w aplikacji.

### 6. Bezpieczeństwo
Dostęp do danych chronią zasady bazy Firestore (każdy widzi tylko swoje dane; dane wspólne tylko zalogowani z aktywnym kontem), ograniczenie kluczy do adresu aplikacji i szyfrowane połączenie (HTTPS). Kopie zapasowe bazy nie są wykonywane (plan bez płatności) **(do decyzji)**.

### 7. Zmiany polityki
O zmianach informujemy w sekcji „Ogłoszenia” w aplikacji. Wersja z dnia [data].

---

## Do ustalenia przed publikacją (lista kontrolna)
- [ ] Uchwała Zarządu: Taxi Radar jako projekt Stowarzyszenia, kto pełni rolę administratora aplikacji, sprawdzenie konfliktu interesów (§27).
- [ ] Numer KRS, adres siedziby z KRS, adres e-mail kontaktowy w sprawach danych.
- [ ] Umowy powierzenia / warunki przetwarzania: Google (Firebase, Maps Platform), Netlify; transfer poza EOG.
- [ ] Okres przechowywania potwierdzeń prognozy i zasada okresowego usuwania wygasłych zgłoszeń (obecnie ręcznie, przycisk administratora).
- [ ] Czy rejestr czynności przetwarzania Stowarzyszenia obejmuje tę aplikację.
- [ ] Miejsce publikacji w aplikacji (link w panelu Konto i przy rejestracji: „Zakładając konto akceptujesz regulamin”) **(zmiana w aplikacji po zatwierdzeniu tekstu)**.
- [ ] Konsultacja z osobą znającą RODO.
