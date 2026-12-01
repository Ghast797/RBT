# Misja 06: Greeder — status wdrożenia

Plik stanu procesu (skill `rbt-proces-misji`). Każdy krok aktualizuje go na końcu. Ustalenia QA: [`qa.md`](qa.md).

## Kroki

- [x] 1. Scenariusz z VR → `docs/scenariusz-vr.md` (źródło: https://youtu.be/fiTD0hDZSQo, narzędzie: Gemini; niezweryfikowany z nagraniem)
- [x] 2. Dopracowanie → `scenario.md` zatwierdzony przez właściciela (data: 01.12.2026)
- [ ] 3. Implementacja → kod, testy, paczka SCORM (commit: …)
- [ ] 4. QA → `docs/qa.md` bez otwartych W i S (rund: …)
- [ ] 5. Książka i quiz → `docs/moodle-ksiazki/misja_06/`, `quizy.gift`
- [ ] 6. Wdrożenie w Moodle i test w firmie (data: …)

## Czeka na właściciela

| Co | Kontekst (moment w grze, cytat) | Od kroku | Odpowiedź |
|---|---|---|---|
| Mechaniki `[DO DECYZJI]` (6) | etapy 1, 4, 5, 6, 7, 8 | 2 | **ZROBIONE** (30.11.2026, poniżej) |
| 5. oceniany wybór | ekran „TWOJE WYBORY” w VR nie przewinięty | 2 | **ZROBIONE**: 4 decyzje |
| Opcje `[DO ZAPROJEKTOWANIA]` | D1, D2, D3, D4 | 2 | **ZROBIONE** (30.11.2026, poniżej) |
| Kanon | data, nagroda, licznik, saldo, zegar | 2 | **ROZSTRZYGNIĘTE** (30.11.2026, poniżej) |
| Nowe teksty do akceptacji | `scenario.md`: odpowiedzi mentora `[ODCHYLENIE]` i spójniki, 4 warianty kwestii BM po wykryciu drona, 3 warianty mostka końcowego, feedbacki „CO BYŁO ŹLE”, `failText` D4, lekcje D1–D4, pytanie D2 w raporcie, tekst ekranu zapisu dla D3 = NIC NIE RÓB | 2 | **ZATWIERDZONE** (01.12.2026) |
| Zatwierdzenie scenariusza | `scenario.md` | 2 | **ZATWIERDZONE** (01.12.2026) |

## Decyzje właściciela

| Data | Decyzja | Dotyczy |
|---|---|---|
| 01.12.2026 | Scenariusz zatwierdzony w całości, z nowymi tekstami (mentor, feedbacki, lekcje D1–D4). Kwestia BM „NASZA AKCJA BĘDZIE WIĘC PRAKTYCZNIE LEGALNA” zostaje 1:1 z VR, lekcja D2 bez dopisku. | `scenario.md` |
| 30.11.2026 | 4 oceniane decyzje (nazwa sieci, układanka regulaminu, co po akceptacji, cel drona). 5. wyboru z VR nie odtwarzamy — odchylenie od VR. | Cała misja |
| 30.11.2026 | Parowanie SUN-03: urządzenie stoi na prawym monitorze jako „rekwizyt na biurku”; przytrzymanie jego ekranu (~1 s) włącza je, przycisk „PARUJ URZĄDZENIE” na urządzeniu, potem przeciągnięcie kostki SUN-03 w pole na głównym ekranie. Bez oceny. | Etap 1 |
| 30.11.2026 | Strona datków: 3 przyciski jak w VR (`ZAPROJEKTUJ`, `WKLEJ GRAFIKI`, `PODŁĄCZ KONTO BANKOWE`), po każdym wyraźna zmiana na podglądzie strony (układ → grafiki i zakładki → pole konta). Bez oceny. | Etap 4 |
| 30.11.2026 | Dron: aplikacja drona z M3 przechodzi do silnika (reguła dwóch). W M6 gracz przeciąga SUN-03 na drona (jak kopertę w M3), na planie miasta 4 hotele. M3 bez zmian w zachowaniu (test regresji). Zmianę silnika właściciel zatwierdza w kroku 3. | Etap 5, M3 |
| 30.11.2026 | Labirynt wentylacji: labirynt z pól, ruch strzałkami/WASD, alternatywnie klik w sąsiednie pole korytarza; ściany blokują ruch. | Etap 6 (i 8) |
| 30.11.2026 | Ucieczka z wentylacji: licznik 00:49; gdy czas minie → ekran „ZOSTAŁEŚ WYKRYTY!” i powtórka misji. Uwaga do kroku 3: ucieczka nie jest decyzją, więc silnik potrzebuje wykrycia bez decyzji (sprawdzić kontrakt; ewentualna zmiana silnika do zatwierdzenia); czas 49 s skalibrować tak, by przy klawiaturze był wykonalny z zapasem. | Etap 8 |
| 30.11.2026 | Kostki częstotliwości: przeciąganie albo klik–klik (mechanizm M1/M5); kostka pasuje tylko do swojego pola, złe upuszczenie odbija ją. Bez oceny. | Etap 7 |
| 30.11.2026 | D1: `GRAND_HOTEL_WIFI` ideal; `GREEN_MOTEL_WIFI` odrzuca mentor (B2: „GREEN MOTEL? DEGUSTACJA JEST W GRAND HOTELU, NIKT TAM NIE PODEPNIE SIĘ POD SIEĆ MOTELU. WYBIERZ INACZEJ.”); `WIFI_GARD_HOTEL` suboptimal ze skutkiem odroczonym: w etapie 8 ok. połowa podłączonych gości i wpłat, mentor to komentuje. | Etap 2, D1 |
| 30.11.2026 | D2 (układanka regulaminu, oceniana przy zapisie; pole ikony przyjmuje obie ikony, pole tytułu oba tytuły): ikona Wi-Fi + „REGULAMIN SIECI WIFI” ideal; tytuł „SIEĆ MOBILNA SUN-03” critical (wykrycie — nazwa zakłócacza na stronie); ikona dymka czatu suboptimal (tylko raport, bez skutku w fabule). | Etap 3, D2 |
| 30.11.2026 | D3: `PRZEJDŹ DO KOLEJNEJ STRONY WWW` ideal; `ZAMKNIJ PRZEGLĄDARKĘ` odrzuca mentor (B2: „ZAMKNIESZ IM PRZEGLĄDARKĘ, TO GDZIE ZOBACZĄ STRONĘ Z DATKAMI? WYBIERZ INACZEJ.”); `NIC NIE RÓB` suboptimal ze skutkiem odroczonym: goście sami muszą znaleźć stronę zbiórki, w etapie 8 mniej wpłat (łączy się ze skutkiem D1). | Etap 3, D3 |
| 30.11.2026 | D4: `3 GRAND HOTEL` ideal; `1 BEST HOTEL`, `2 GREEN HOTEL`, `4 GARD HOTEL` critical z `failTitle` „OPERACJA NIEUDANA” (dron zagłuszył sieć w obcym hotelu, zbiórka w Grand Hotelu minęła bez naszej sieci) — jak zły adres w M3. | Etap 5, D4 |
| 30.11.2026 | Liczniki etapu 8 (start → koniec rozmowy): ideał 191 / $ 191 200 → 209 / $ 194 100; D1=`WIFI_GARD_HOTEL` 94 / $ 94 300 → 103 / $ 95 800; D3=`NIC NIE RÓB` 191 / $ 38 400 → 209 / $ 39 900; oba 94 / $ 18 900 → 103 / $ 19 600. | Etap 7–8 |
| 30.11.2026 | Kanon: data `19.05.2026`, nagroda `2.38 BTC`, kolor `#00ff66`; bez licznika `6/10` i bez salda (jak M5). | Kanon |
| 30.11.2026 | Przeskok czasu po włączeniu Wi-Fi: lecący zegar `20:00` → `22:36` (20:00 dopisane — start zbiórki; 22:36 z VR). | Etap 7→8 |
| 30.11.2026 | Kwestia BM „PAMIĘTAJ TYLKO, ŻEBY WYBRAĆ DOBRĄ NAZWĘ SIECI WIFI…” pada przed D1 (rozmowa przy wejściu na ekran konfiguracji Wi-Fi), nie po wyborze jak w pliku z Gemini. | Etap 2 |

## Do dostarczenia przez właściciela

| Rodzaj | Co | Gdzie w kodzie / plik | Status |
|---|---|---|---|
| grafika | Plan miasta z 4 hotelami (BEST, GREEN, GRAND, GARD); poziomy, jak `city_map` w M3 | `assets/drone/city_map.*` | brak (w dev zastępnik) |
| grafika | Widok z kamery drona na dach Grand Hotelu z kratką szybu wentylacyjnego; poziomy | `assets/drone/hotel_roof.*` | brak |
| grafika | Kieliszek czerwonego wina z sercem (strona zbiórki); kwadrat | `assets/site/wine_heart.*` | brak |
| grafika (opcjonalnie) | Urządzenie SUN-03 na prawym monitorze; pionowe | `assets/device/sun03.*` | brak (może być rysunek w kodzie) |

## Notatki z sesji

30.11.2026: start kroku 2. Plik z Gemini przeniesiony z katalogu misji do `docs/scenariusz-vr.md` (nazwa z szablonu). Scenariusz: 8 etapów w 3 aplikacjach (`//ZAKŁÓCACZ SUN-03`, `//EDYTOR STRON WWW`, `//DRON: CONDOR MIT63`), 5 ocenianych wyborów (widoczne 4), 6 mechanik do decyzji, 7 opcji do zaprojektowania. Dron `CONDOR MIT63` jest już w M3 (`mission_03_ol_company/minigames/DroneApp.tsx`) — druga misja z tą samą minigrą, więc według reguły dwóch dron przechodzi do silnika.

Ta sama sesja: rozstrzygnięte wszystkie mechaniki i poziomy opcji; złożony `scenario.md` z propozycjami tekstów (mentor, feedback, lekcje). Ścieżki słabszych opcji (D1 Gard, D2 ikona czatu, D3 nic nie rób) sprawdzone ze wszystkimi późniejszymi tekstami; warianty dopisane (panel sieci, ekran zapisu, liczniki, kwestia BM po wykryciu). Czeka: akceptacja nowych tekstów i zatwierdzenie scenariusza. Do kroku 3: wykrycie bez decyzji (koniec czasu ucieczki) — sprawdzić kontrakt silnika; dron z M3 do silnika; po implementacji dopisać M6 do `docs/kanon-fabuly.md` (Aleksandra Walewska, Greeder, Grand Hotel, SUN-03).

01.12.2026: właściciel zatwierdził scenariusz. Następny krok: `rbt-implementacja-misji` (najpierw dron z M3 do silnika i wykrycie bez decyzji — obie zmiany silnika do zatwierdzenia).
