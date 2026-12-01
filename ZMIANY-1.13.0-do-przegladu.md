# Taxi Radar 1.13.0: zmiany do przeglądu

Stan: **przygotowane, niewgrane.** Na Netlify nadal działa 1.12.0. Odnieś się do punktów oznaczonych **[?]**.

## Co zmieniłem

| Nr | Funkcja | Jak działa | Koszt |
| --- | --- | --- | --- |
| N1 | Moja lokalizacja | niebieska pulsująca kropka, warstwa domyślnie włączona, przycisk „◎ Do mnie”; mapa nie podąża sama | 0 zł, nic nie trafia do bazy |
| N2 | Znajomi z lokalizacją | panel „👥 Ekipa”; zaproszenie e-mailem, kodem lub linkiem, z listy plemienia; przy znajomym: „udostępnia Ci: tak/nie”, „Udostępniaj moją lokalizację”, „Pokazuj na mapie i orbicie”; kółka na mapie i orbicie, każdy znajomy w swoim kolorze, ciemniejszym z wiekiem pozycji | w limicie bazy |
| N3 | Plemiona | założenie (nazwa, znak ze zdjęcia z kadrem), role administrator i członek, do 50 osób, jedno plemię na osobę, zaproszenia, prośby z publicznej listy | w limicie bazy |
| N4 | Czat | znajomi i plemię, 50 ostatnich wiadomości, zdjęcia, 30 dni, „Usuń”, „Zgłoś” | w limicie bazy |
| — | Administrator | pole „Tester” przy koncie, linia „Baza dziś” z ostrzeżeniem od 80%, „Zgłoszenia z czatu”, sprzątanie starych wiadomości i kodów | — |

## Lokalizacja: budżet dla 5 osób przez 24 h (0 zł)

- Co 15 s w jeździe (przesunięcie ponad 30 m), co 10 min na postoju.
- Po 1600 wysyłkach w dobie (do ok. 9:00) co 60 s.
- Najgorszy przypadek (5 osób, każdą widzą 4 pozostałe): 8 000 z 20 000 zapisów i 32 000 z 50 000 odczytów.
- Tylko przy otwartej aplikacji (ekran nie gaśnie sam). W tle i przy zablokowanym ekranie strona nie ma GPS; znajomi widzą ostatnią pozycję z jej wiekiem.
- Wyłącza tylko użytkownik („Wyłącz” na pasku 📡). Po 8 h aplikacja pyta, czy dalej udostępniać, ale nic nie wyłącza.

## Decyzje właściciela (01.12.2026, 17:33)

1. Sprawdzanie: wgrać 1.13.0 i przejść jedną listę po kolei: najpierw punkty 1.12.0 (A–F), potem nowe (G1–G8).
2. Zasady Firestore publikuje Claude w przeglądarce, właściciel zatwierdza. Folder `strona` na Netlify przeciąga właściciel.
3. Drugie konto do testów: zaufany tester.
4. Nazwa panelu: **„👥 Ekipa”** (wdrożone).
5. Kod lub link dodaje znajomego od razu; zaproszenie e-mailem tylko w aplikacji (bez wysyłki e-maili).
6. Kolor: **każdy znajomy w swoim kolorze, tym ciemniejszym, im dłużej nie było nowej pozycji** (do 30 min; wdrożone).
7. Pytanie po 8 h zostaje; nowemu znajomemu lokalizacja nie jest udostępniana automatycznie.
8. Limit Places API (300 dziennie) ustawia Claude w przeglądarce, właściciel zatwierdza.
9. GitHub: właściciel daje Claude dostęp z zapisem; Claude otwiera pull request z 1.13.0.

## Ryzyka

- **Zasady Firestore** (`dokumentacja/firestore.rules`) są nowe i nie przeszły testu na emulatorze, bo w moim środowisku jest zablokowany. Trzeba je opublikować przed wgraniem; sprawdzimy je razem na liście kontrolnej (G1–G8 w DOKUMENTACJA.md, sekcja 17).
- Testerzy przed regulaminem dzielą się dokładną lokalizacją i zdjęciami. Dobre dla 2–3 zaufanych osób, nie dla większej grupy.

## Testy

- `test113.js`: 76 z 76 sprawdzeń (dwa telefony na wspólnej bazie w pamięci).
- `test112.js`: 81 z 81, `test111.js`: 85 z 85.
- Zrzuty panelu i czatu na ekranie 390 px: bez błędów.
- Nie sprawdzone: prawdziwe telefony i zasady na żywej bazie.

## Pliki w paczce

- `strona/`: cała aplikacja (do wgrania na Netlify; zmienione `index.html` i `sw.js`).
- `dokumentacja/`: CHANGELOG, DOKUMENTACJA, nawigacja, firestore.rules. W Twoim folderze dopiszę tylko zmienione sekcje, bo Twoja kopia ma dane kont.
- `narzedzia/testy/`: testy.
- `README.md`: poprawiony adres GitHub Pages.
