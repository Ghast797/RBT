# Plan kursu Moodle (FreeVolt) – propozycja do wspólnej pracy

Stan na 2026-11-10. Kurs: https://ctf.redblueteam.pl/course/view.php?id=2

## Struktura lekcji (powtarzalna dla M1–M4)

Jedna sekcja kursu = jedna lekcja, nazwana jak scenariusz. Każda ma 3 kroki w tej kolejności:

1. **Misja (SCORM)** – paczka z `node scripts/package-scorm.js --mission=X`.
2. **Co powinieneś zapamiętać? (Książka)** – slajdy edukacyjne, jeden rozdział = jeden slajd.
3. **Sprawdź się (Quiz)** – 3–5 pytań z treści slajdów, bez limitu podejść, próg zaliczenia 60%.

Odblokowanie: Książka wymaga ukończenia SCORM, Quiz wymaga obejrzenia Książki
(warunek ukończenia „wyświetlono wszystkie rozdziały" / „wynik ≥ próg").
Kolejna lekcja zostaje otwarta (studenci mogą iść w dowolnej kolejności), chyba że zdecydujemy inaczej.

## Stan (2026-11-10, po wdrożeniu w Moodle)

| Lekcja | SCORM | Książka | Quiz | Warunki ukończenia |
|---|---|---|---|---|
| Petro Log (M1) | jest | jest, 4 rozdz. | jest, 4 pyt. | Książka: obejrzeć, dostępna po SCORM; Quiz: dostępny po Książce, zaliczenie ≥ 6/10 |
| CarbonFlow (M2) | **brak – do wgrania** (`dist/scorm-mission-2-carbonflow.zip`) | jest, 5 rozdz. | jest, 4 pyt. | Książka: obejrzeć; Quiz: po Książce, ≥ 6/10 |
| O&L Company (M3) | **brak – do wgrania** (`dist/scorm-mission-3-ol-company.zip`) | jest, 5 rozdz. | jest, 4 pyt. | jw. |
| Energy Rock (M4) | **brak – do wgrania** (`dist/scorm-mission-4-energy-rock.zip`) | jest, 5 rozdz. | jest, 4 pyt. | jw. |
| Bank Bcorp (M5) | **brak – do wgrania** (`dist/scorm-mission-5-bank-bcorp.zip`, po dostarczeniu logo i portretu) | przygotowana, 6 rozdz. (`ksiazka-misja-5.zip`) | przygotowany, 5 pyt. (`quizy.gift`, kategoria „Misja 5 – Bank Bcorp”) | jw. |

Pytania: `quizy.gift` (zaimportowane do banku kursu, kategorie „Misja 1–4"). Po wgraniu SCORM M2–M4
trzeba dodać ograniczenie „Książka dostępna po ukończeniu SCORM" (jak w Petro Log).

## Wdrożenie M1–M4 do testu systemu (przygotowane 08.12.2026)

Książki M1–M4 przepisane od nowa: źródło w `robocze/misja_N.md`, HTML generuje
`node scripts/moodle-book.mjs --mission=1,2,3,4 --baza=1,2,3,4`. Quizy M1–M4 w `quizy.gift` przepisane pod nowe książki.

| Lekcja | SCORM (`dist/`) | Książka | Quiz |
|---|---|---|---|
| Petro Log (M1) | `scorm-mission-1-petrolog.zip` (podmienić) | `ksiazka-misja-1.zip`, 7 rozdz. | 5 pyt. (M1-1…M1-5) |
| CarbonFlow (M2) | `scorm-mission-2-carbonflow.zip` | `ksiazka-misja-2.zip`, 6 rozdz. | 4 pyt. (M2-1…M2-4) |
| O&L Company (M3) | `scorm-mission-3-ol-company.zip` | `ksiazka-misja-3.zip`, 7 rozdz. | 5 pyt. (M3-1…M3-5) |
| Energy Rock (M4) | `scorm-mission-4-energy-rock.zip` | `ksiazka-misja-4.zip`, 7 rozdz. | 5 pyt. (M4-1…M4-5) |
| Baza wiedzy (osobna sekcja) | — | `baza-wiedzy.zip`, rozdział = misja | — |

Lista kroków w Moodle:

1. **SCORM.** M1: w istniejącej aktywności podmień pakiet (Ustawienia → Pakiet). M2–M4: dodaj aktywność SCORM z ustawieniami z `MOODLE_INTEGRATION_GUIDE.md`, sekcja 3 (nowe okno, ocena najwyższa, próg 70, ukończenie: status „Zaliczona”).
2. **Książki.** W każdej z czterech istniejących książek usuń stare rozdziały, potem Importuj rozdziały → ZIP misji. Kolejność rozdziałów = numery plików.
3. **Baza wiedzy.** Nowa sekcja kursu z Książką o nazwie dokładnie **„Baza wiedzy”**, import `baza-wiedzy.zip`. Bez ograniczeń dostępu. Włącz filtr „Automatyczne linkowanie nazw aktywności”: ostatni slajd każdej książki („…znajdziesz w Bazie wiedzy”) nie ma linku, więc link zrobi filtr. Jeśli filtr nie złapie odmiany „Bazie wiedzy”, wstaw link ręcznie w edytorze rozdziału.
4. **Pytania.** Bank pytań → usuń stare pytania z kategorii „Misja 1–4”, potem Importuj → GIFT → `quizy.gift` (doda też kategorię „Misja 5 – Bank Bcorp”, to nie przeszkadza).
5. **Quizy.** W quizach M1–M4: usuń stare pytania, dodaj nowe z kategorii misji. Bez limitu podejść, zaliczenie 60%.
6. **Warunki.** Książka dostępna po ukończeniu SCORM, Quiz po obejrzeniu Książki (wszystkie lekcje M1–M4).
7. **Test na koncie studenta** (skill `rbt-wdrozenie-moodle`): ścieżka idealna → ocena w dzienniku; słaba ścieżka → „niezaliczone”; odblokowanie Książki i Quizu; link do Bazy wiedzy z ostatniego slajdu.

## Książki i quizy M5–M9 (przygotowane 09.12.2026)

Książki M5–M9 według `robocze/misja_5.md`…`misja_9.md` (teksty właściciela). Generowanie:
`node scripts/moodle-book.mjs --mission=5,6,7,8,9 --baza=1,2,3,4,5,6,7,8,9`. Baza wiedzy ma już 9 rozdziałów (M1–M9).
Quizy M6–M9 są nowe, M5 zostaje bez zmian (pytania pokrywają nową książkę). Quizy M1–M9 zatwierdzone wstępnie 09.12.2026; właściciel zgłosi uwagi po przejściu ich w Moodle.

| Lekcja | SCORM (`dist/`) | Książka | Quiz |
|---|---|---|---|
| Bank Bcorp (M5) | `scorm-mission-5-bank-bcorp.zip` | `ksiazka-misja-5.zip`, 8 rozdz. | 5 pyt. (M5-1…M5-5) |
| Greeder (M6) | `scorm-mission-6-*.zip` | `ksiazka-misja-6.zip`, 6 rozdz. | 5 pyt. (M6-1…M6-5) |
| Smith Co (M7) | `scorm-mission-7-*.zip` | `ksiazka-misja-7.zip`, 6 rozdz. | 4 pyt. (M7-1…M7-4) |
| Vinci PR (M8) | `scorm-mission-8-*.zip` | `ksiazka-misja-8.zip`, 8 rozdz. | 5 pyt. (M8-1…M8-5) |
| YourFuel (M9) | `scorm-mission-9-*.zip` | `ksiazka-misja-9.zip`, 7 rozdz. | 5 pyt. (M9-1…M9-5) |

Paczki SCORM M5–M9 zbudowane 09.12.2026 (tsc i 807 testów przeszło).

Kroki w Moodle jak dla M1–M4 (wyżej). Przy wgrywaniu M5–M9 podmień też `baza-wiedzy.zip` (usuń stare rozdziały Bazy, zaimportuj nowe).
Import `quizy.gift` doda wtedy kategorie „Misja 6–9”. Jeśli wcześniej zaimportowano plik z M1–M5, przy ponownym imporcie usuń najpierw stare pytania, żeby się nie zdublowały.

Stare pliki `src/scenarios/mission_01_petrolog/docs/moodle-baza-wiedzy.md` i `mission_03_…/moodle-baza-wiedzy.md`
to dłuższe materiały sprzed przebudowy książek. Nie trafiają do Bazy wiedzy.

## Do ustalenia razem

- Kolejność lekcji: wolna czy narzucona (M1 → M4)?
- Quiz: pytania pisze Claude, zatwierdza właściciel. Typy: jednokrotny wybór, prawda/fałsz, dopasowanie.
- Ukończenie kursu: po wszystkich 4 lekcjach? Certyfikat lub odznaka?
- Lekcje M2 i M4 „do recenzji właściciela" – przejrzeć przed publikacją.
- Slajd 5 („Chcesz uniknąć hakowania?") – docelowy odsyłacz do materiałów kursu (np. osobna sekcja „Baza wiedzy" z plików `docs/moodle-baza-wiedzy.md`, dziś są dla M1 i M3).
- Wygląd Książki: styl zwykły czy H5P (bardziej „slajdowy").

## Kolejność prac

1. Zbudować i wgrać SCORM M2–M4.
2. Napisać i zatwierdzić pytania quizów (po jednym quizie na lekcję).
3. Dodać quizy do kursu.
4. Ustawić warunki ukończenia i ukończenie kursu.
5. Test na koncie studenta (odblokowywanie, wyniki).
