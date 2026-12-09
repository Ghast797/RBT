# Misja 09: YourFuel — status wdrożenia

Plik stanu procesu (skill `rbt-proces-misji`). Każdy krok aktualizuje go na końcu.

## Kroki

- [x] 1. Scenariusz z VR → `docs/scenariusz-vr.md` (źródło: `Assets/9/9.mp4`, https://youtu.be/7rAoNLgWnBI, narzędzie: Gemini; kopia w `Assets/9/`; nagranie: tylko ścieżka idealna). Weryfikacja 04.12.2026: wybory 2–5 z ekranu `TWOJE WYBORY` odczytane z klatek nagrania — D3 = poprawny kod autodestrukcji, D4 = park, D5 = czerwona ławka; `DEZAKTYWUJ`/`PRZYGOTUJ DO WYLOTU` nie jest decyzją oceniana (Gemini podał to błędnie jako D4).
- [x] 2. Dopracowanie → `scenario.md` zatwierdzony przez właściciela (data: 04.12.2026)
- [x] 3. Implementacja → kod, testy, paczka SCORM (silnik: `0835363`, M9: `0147d6e`, weryfikacja + kanon w kolejnym commicie)
- [x] 4. QA → `docs/qa.md` bez otwartych W i S (rund: 2; zamknięte 07.12.2026; poprawki `4af3d76` i `988f46c`)
- [x] 5. Książka i quiz → `docs/moodle-ksiazki/robocze/misja_9.md` → `misja_9/` (7 rozdz., `ksiazka-misja-9.zip`, teksty właściciela 09.12.2026), `quizy.gift` (5 pyt., kategoria „Misja 9”) — quiz zatwierdzony wstępnie 09.12.2026, uwagi po próbie w Moodle
- [ ] 6. Wdrożenie w Moodle i test w firmie (data: …)

## Czeka na właściciela

| Co | Kontekst (moment w grze, cytat) | Od kroku | Odpowiedź |
|---|---|---|---|
| Mechanika //MAPY | etap 2: obrysowanie kamer na mapie, przeciąganie haseł producentów na 9 kamer, przeciągnięcie 3 podglądów na czat BM | 2 | rozstrzygnięte 04.12.2026 (niżej) |
| Mechanika składania skryptu | etap 3, //BAZA_WIRUSÓW: 5 bloków (`ZALOGUJ_DO_CHMURY();` …) — M2 ma podobne przeciąganie 5 instrukcji (reguła dwóch) | 2 | rozstrzygnięte 04.12.2026 (niżej) |
| Kod z tabletu SUN-03 | etap 3: obudowa dysku położona na zakłócaczu SUN-03, na wyświetlaczu `473 849` | 2 | rozstrzygnięte 04.12.2026 (niżej) |
| Zrzut dronem na czerwoną ławkę | etap 4: widok z kamery drona nad parkiem, `ZRZUĆ ŁADUNEK` — M3 ma zrzut koperty pod samochód (reguła dwóch) | 2 | rozstrzygnięte 04.12.2026 (niżej) |
| `DEZAKTYWUJ` przy dronie | etap 4: przycisk obok `PRZYGOTUJ DO WYLOTU`, w VR nieoceniany | 2 | rozstrzygnięte 04.12.2026 (niżej) |
| Opcje bez skutku w nagraniu | D1 `LISTA KAMER TARNOGAJ`, D2 `MALWARE`, D3 kod `418 350`, D4 trzy inne parki, D5 zrzut poza ławką | 2 | rozstrzygnięte 04.12.2026 (niżej) |
| Kanon | data (M8 VR: `28.05.2026`); Kevin; licznik `8/10 → 9/10` | 2 | data i Kevin rozstrzygnięte (niżej); licznik pominięty wg precedensu M5–M7 |
| `[NIEPEWNE]` | pusty dymek „-” po żarcie o anonimowości; pasek `//EDYTOR STRON WWW` w oknach | 2 | oba usunięte w `scenario.md` (Odchylenia) — zatwierdzone 04.12.2026 |
| Mówcy w czacie | Gemini przypisał BM 5 kwestii gracza; poprawione wg strony ikony przy dymku. „MAM SPECJALNĄ… OBUDOWĘ… PRZYGOTUJ SWOJEGO KURIERA…” mówi gracz | 2 | zatwierdzone 04.12.2026 |
| Nowe teksty do przeglądu | spójniki gracza, 2 odpowiedzi BM (`[ODCHYLENIE]`), wariant Tarnogaju, warianty po D5, 3 końcowe kwestie BM, wyjaśnienie wykrycia D2, ZADANIA, lekcje D1–D5 — wszystko w `scenario.md` | 2 | zatwierdzone 04.12.2026 |
| Zatwierdzenie `scenario.md` | koniec kroku 2 | 2 | zatwierdzone 04.12.2026 |

## Decyzje właściciela

| Data | Decyzja | Dotyczy |
|---|---|---|
| 04.12.2026 | //MAPY: jedno okno, 3 kroki — zaznaczenie obszaru prostokątem myszą → przeciąganie kafelków haseł producentów na 9 kamer (mechanizm pól z silnika `useSlotBoard`, klik też działa) → przycisk „WYŚLIJ NA CZAT” na 3 podglądach wskazanych przez BM. Etap bez oceny (jak w VR) | etap 2, mechanika |
| 04.12.2026 | Składanie skryptu: mechanika z M2 (`WormBuilderApp`, krok modyfikacji kodu) — 5 bloków przeciąganych na ekran, każdy odsłania kawałek kodu `DESTROYER`, potem `ZAPISZ SKRYPT` → `ZABEZPIECZ HASŁEM`. Druga misja z tą mechaniką → przeniesienie do silnika (reguła dwóch, krok 3). Bez oceny | etap 3, mechanika |
| 04.12.2026 | Kod autodestrukcji: kafelek `//ZAKŁÓCACZ: SUN-03` (etykieta jak w M6) — zakłócacz i obudowa dysku obok, gracz przeciąga obudowę na urządzenie, wyświetlacz pokazuje `473 849` i zostaje widoczny, gdy gracz wybiera wiadomość z kodem na czacie (D3) | etap 3, mechanika |
| 04.12.2026 | Zrzut dronem: po klocku drona z silnika (aktywacja, ładunek, park = D4) gracz sam prowadzi drona nad parkiem strzałkami/WASD i klika `ZRZUĆ ŁADUNEK` (D5 = miejsce zrzutu). Propozycja do kroku 3: na ekranie także strzałki do klikania myszą. Nowa minigra misji (w silniku nie ma sterowania lotem) | etap 4, mechanika |
| 04.12.2026 | `DEZAKTYWUJ` przy dronie pominięty: tylko `PRZYGOTUJ DO WYLOTU`, jak w M3 i M6 | etap 4 |
| 04.12.2026 | D1 `LISTA KAMER TARNOGAJ` = `suboptimal` ze skutkiem w //MAPY: po `WCZYTAJ LOKALIZACJE KAMER` punkty pojawiają się daleko (Tarnogaj), przy znaczniku BM żadnego („BRAK KAMER Z LISTY W POBLIŻU”); BM: „TO KAMERY Z TARNOGAJU. JA JESTEM W ŚRÓDMIEŚCIU. DOKUP WŁAŚCIWĄ LISTĘ, BITCOINY Z TAMTEJ POSZŁY W BŁOTO”; gracz wraca do //TOR i kupuje Śródmieście bez ponownej oceny. Opisy kart 1:1 z VR. CO BYŁO ŹLE (propozycja): „Kupiłeś listę kamer z innej dzielnicy, niż podał BYTE_MASTER, i musiałeś dokupić właściwą.” | D1 |
| 04.12.2026 | D2 `MALWARE` = `critical` (wykrycie). Propozycja tekstów (do potwierdzenia przy przeglądzie całości): wyjaśnienie na ekranie „Antywirus w chmurze rozpoznał gotowego wirusa po sygnaturze i zablokował konto z kopiami. Alarm zobaczyli ludzie YourFuel, którzy monitorują komputer BYTE_MASTERA.”; CO BYŁO ŹLE: „Gotowy wirus ma znaną sygnaturę, więc antywirus w chmurze podniósł alarm, który zauważyli ludzie YourFuel.” Opisy kart 1:1 z VR | D2 |
| 04.12.2026 | D3 kod `418 350` = B2 (obudowa odrzuca szyfr). BM: „OBUDOWA ODRZUCIŁA TEN SZYFR. SPRAWDŹ JESZCZE RAZ, CO POKAZUJE WYŚWIETLACZ. WYBIERZ INACZEJ.” CO BYŁO ŹLE: „Wysłałeś kod inny niż na wyświetlaczu, więc obudowa nie przyjęła szyfru autodestrukcji.” | D3 |
| 04.12.2026 | D4 parki 1–3 = `critical`, `failTitle: "OPERACJA NIEUDANA"` (jak M3/M6). failText: „Dron zostawił obudowę w {Parku …}, a kurier BYTE_MASTERA czekał w Parku Południowym. Kopia offline trafiła w obce ręce. Miejsce odbioru ustaliłeś z BYTE_MASTEREM na czacie.” (poprawka po ustaleniu mówców: kwestię „PRZYGOTUJ SWOJEGO KURIERA PO ODBIÓR PRZESYŁKI W PARKU POŁUDNIOWYM” mówi gracz) CO BYŁO ŹLE: „Dron poleciał do innego parku niż umówiony, więc kopia offline nie trafiła do kuriera.” | D4 |
| 04.12.2026 | D5: każdy zrzut poza czerwoną ławką (inna ławka, trawa, alejka) = `suboptimal` ze skutkiem w tekstach końcowych (warianty komunikatu po zrzucie, kwestii gracza i BM — do rozpisania w teście ścieżek). Przycisk `ZRZUĆ ŁADUNEK` działa wszędzie, interfejs nie ocenia | D5 |
| 04.12.2026 | Data M9 = data zatwierdzona dla M8 → `28.05.2026` (M8 zatwierdzone 04.12.2026); wpisane do `scenario.md` | kanon |
| 04.12.2026 | Kevin zostaje 1:1 z VR („TO KEVIN. SKONTAKTOWAŁ NAS ZE SOBĄ…”, z „:)”). Po implementacji dopisać do `kanon-fabuly.md`: Kevin — znajomy gracza, zajmuje się kopiami w chmurze, to on skontaktował gracza z BYTE_MASTEREM | kanon |
| 04.12.2026 | Nagłówek raportu: „DANE ZABEZPIECZONE PRZED YOURFUEL – UKOŃCZONO ZADANIE 9” zamiast „ZHAKOWANO YOURFUEL” | raport |
| 04.12.2026 | Kwestia gracza po skrypcie bez hasła: „SKRYPT ZABEZPIECZYŁEM HASŁEM. PODAM CI JE INNĄ DROGĄ, NIE PRZEZ CZAT”; pole hasła w //BAZA_WIRUSÓW zamaskowane | etap 3 |
| 04.12.2026 | `scenario.md` zatwierdzony w całości (nowe teksty, usunięcie „-”, paska `//EDYTOR STRON WWW` i licznika `8/10`, poprawieni mówcy). Następny krok: `rbt-implementacja-misji` | krok 2 |

## Do dostarczenia przez właściciela

| Rodzaj | Co | Gdzie w kodzie / plik | Status |
|---|---|---|---|
| Grafika | 6 podglądów z przejętych kamer (proporcje 16:9, np. 960×540): ulica z budynkami, pokój z łóżkiem, wnętrze sklepu, ulica z samochodami, wiadukt z góry, ulica między kamienicami | `src/scenarios/mission_09_yourfuel/assets/cameras/`: `cam_1_dahil_dh_p_500.png`, `cam_2_daragson_smart_v200.png`, `cam_4_hovis_elite.png`, `cam_5_nova_go_b8070.png`, `cam_6_dahil_dh_l_360.png`, `cam_8_hovis_1_2.png` | zastępniki SVG do czasu dogrania (`ImageSlot`) |
| Grafika | Mapa Śródmieścia i fragment Tarnogaju (proporcje ~16:9 / 16:10, wypełnienie kadru) oraz plan miasta z 4 parkami i widok Parku Południowego z góry (16:9 / 5:3) | `assets/maps/`: `srodmiescie.png`, `tarnogaj.png`; `assets/drone/`: `city_parks.png`, `park_top.png` | zastępniki SVG do czasu dogrania |
| Grafika | Zakłócacz SUN-03 (jak w M6, proporcje 4:3) i niebiesko-czerwona obudowa dysku (proporcje 3:2) | `assets/device/`: `sun03.png`, `disk_enclosure.png` | zastępniki UI/SVG do czasu dogrania |

## Weryfikacja kroku 3 (04.12.2026)

- **TypeScript i Vitest:** `tsc -p tsconfig.app.json --noEmit` (kod 0), pełny zestaw 69 plików / 806 testów (w tym regresja M1–M8 i testy M9 `mission9.test.ts` + `m9-minigames.test.tsx`) zielony z `--maxWorkers=2`.
- **SCORM 2004:** `node scripts/package-scorm.js --all` zbudował wszystkie 9 paczek; paczka `dist/scorm-mission-9-yourfuel.zip` zawiera wyłącznie `mission-9-yourfuel` (bez kodu M1–M8).
- **Przeglądarka (`?mission=9` i `?mission=9&dev=1`):** sprawdzono w świeżej karcie przy **1366×768** i **1920×1080** — 0 błędów konsoli, brak zbędnego przewijania na wszystkich ekranach; przetestowano całą ścieżkę idealną do raportu (`DANE ZABEZPIECZONE PRZED YOURFUEL – UKOŃCZONO ZADANIE 9`, 100%, +2.38 ₿) oraz wszystkie złe ścieżki (D1 Tarnogaj + powrót do `//TOR`, D2 `MALWARE`, D3 `418 350` B2 w czacie, D4 `1 PARK PÓŁNOCNY` z `OPERACJA NIEUDANA`, D5 zrzut poza czerwoną ławką).
- **Nie sprawdzone w przeglądarce:** wariantowe odpowiedzi po kilku błędach naraz. Wariant 3 mostka końcowego (`score < 70%`) jest nieosiągalny: najgorszy ukończony przebieg (D1 + D3 + D5) daje 70% (korekta po QA, `docs/qa.md` R1-ZW-03).

## Notatki z sesji

04.12.2026: start kroku 2. Plik z Gemini skopiowany z `Assets/9/` do `docs/scenariusz-vr.md` i poprawiony po odczycie klatek nagrania (numeracja D3–D5). Scenariusz: 4 etapy (`//TOR: PRZEGLĄDARKA`, `//MAPY`, `//BAZA_WIRUSÓW` + tablet SUN-03, `//DRON: CONDOR MIT63`), 5 ocenianych decyzji, 4 mechaniki do decyzji, opcje do zaprojektowania w każdej decyzji. Folder misji bez `index.ts` — nie trafia jeszcze do gry.

04.12.2026 (dalej): weryfikacja klatek nagrania — numeracja D3–D5 i mówcy w czacie poprawieni w `scenariusz-vr.md`. Mechaniki, poziomy D1–D5, data, Kevin, nagłówek raportu i kwestia z hasłem rozstrzygnięte. `scenario.md` złożony (test ścieżek, warianty, końcowe kwestie BM, lekcje D1–D5). Czeka na przegląd nowych tekstów i zatwierdzenie.

04.12.2026: właściciel zatwierdził `scenario.md`. Krok 2 zamknięty. Do kroku 3: przenieść do silnika przeglądarkę POODLE.COM (M7) i składanie skryptu (M2) — reguła dwóch; po implementacji wpis do `kanon-fabuly.md` (Kevin, M9 w tabelach); data M9 = `28.05.2026` (jak M8).

07.12.2026: krok 4 (QA) zamknięty po 2 rundach (`docs/qa.md`). Właściciel rozstrzygnął: lekcje D3–D5 dostały nagłówek „Zagrożenie — przed czym chronisz dane:” (`attackLabel` w silniku) i nowe teksty, obrony D4/D5 przetasowane (kopia offline w D4), łagodniejsze ZADANIE przy locie drona. Członkostwo w DARKSUN przechodzi do M10. Następny krok: `rbt-moodle-ksiazka-quiz`. Książka może rozwinąć temat ransomware kasującego kopie (zagrożenie D4).

07.12.2026 (audyt merytoryczny, `docs/audyt-merytoryczny-m8-m9.md`): obrona D3 poprawiona (M9-Ś2); M9-Ś1 odrzucone (fikcja, dorośli odbiorcy). Do książki Moodle (krok 5): aktualizacje kamer i niewystawianie ich wprost do internetu, urządzenia wymuszające własne hasło (M9-S1); wejście do cudzej kamery przez fabryczne hasło to przestępstwo, art. 267 kk (M9-S2); kopie firmowych danych tylko w chmurze zatwierdzonej przez IT, nie u znajomego (M9-S3).
