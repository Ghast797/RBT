---
name: rbt-proces-misji
description: Mapa procesu wdrażania nowej misji HACKERS.OS (nagranie VR → scenariusz → dopracowanie → implementacja → QA → książka i quiz → Moodle) — sprawdza stan misji w `docs/status.md` i mówi, który krok i skill teraz. Użyj na starcie pracy nad misją, przy pytaniu „co dalej” albo „gdzie jesteśmy z misją”.
---

# Proces wdrażania misji

Każda misja ma jeden plik stanu: `RedBlueTeam/src/scenarios/mission_XX_nazwa/docs/status.md` (szablon: [`szablon-status.md`](szablon-status.md)). Każdy krok czyta go na starcie i aktualizuje na końcu, więc pracę może podjąć dowolny agent (Claude, Antigravity) w dowolnym momencie.

| Krok | Skill | Wejście | Wynik | Kto decyduje |
|---|---|---|---|---|
| 1. Scenariusz z VR | Gemini z `rbt-scenariusz-z-vr/instrukcja-analizy.md` albo skill `rbt-scenariusz-z-vr` | nagranie VR | `docs/scenariusz-vr.md` (plik do pobrania): ścieżka idealna, złe wybory z nagrania, pełne dialogi, opcje z ekranu | właściciel sprawdza gotowy scenariusz |
| 2. Dopracowanie | `rbt-dopracowanie-scenariusza` | `scenariusz-vr.md` | `scenario.md`: wszystkie ścieżki | właściciel, sesja na żywo |
| 3. Implementacja | `rbt-implementacja-misji` | zatwierdzony `scenario.md` | kod misji, testy, paczka | właściciel zatwierdza zmiany silnika |
| 4. QA | `rbt-qa-misji` | misja w kodzie | `docs/qa.md` bez otwartych W i S | właściciel decyduje o pozycjach „treść” |
| 5. Książka i quiz | `rbt-moodle-ksiazka-quiz` | misja po QA | rozdziały, ZIP, pytania GIFT | właściciel zatwierdza teksty |
| 6. Wdrożenie | `rbt-wdrozenie-moodle` | wszystko powyżej | lekcja na platformie, uwagi z testów w `qa.md` | zespół testuje w firmie |

Skill `rbt-kontekst-kursu` obowiązuje w każdym kroku: przy treści o atakach, briefach dla subagentów i odmowach modelu.

## Kroki

1. **Ustal misję.** Numer i folder. Gdy folderu albo `docs/status.md` nie ma, utwórz je z szablonu (folder bez `index.ts` nie trafia do gry).
2. **Odczytaj stan.** Pierwszy krok bez znacznika `[x]` jest bieżący. Sprawdź warunek wejścia z tabeli. Jeśli nie jest spełniony, bieżący jest krok wcześniejszy.
3. **Pokaż właścicielowi** w kilku zdaniach: gdzie jest misja, jaki krok i skill teraz, co czeka na jego decyzję (sekcja „Czeka na właściciela”), co jest otwarte z grafik i `TODO_WŁAŚCICIEL`. Zapytaj, czy zaczynamy bieżący krok.
4. **Uruchom skill bieżącego kroku** po zgodzie właściciela.

Kroki idą po kolei. Wyjątek: grafiki i teksty `TODO_WŁAŚCICIEL` właściciel dostarcza równolegle, w dowolnym momencie przed krokiem 6.

## Misje M1–M4

Powstały przed tym procesem i nie mają `status.md`. Ich stan: `RedBlueTeam/docs/audyt-zle-wybory-postep.md` i `RedBlueTeam/docs/przeglad-spojnosci/README.md`. Fakty o nich dla nowych misji: `RedBlueTeam/docs/kanon-fabuly.md`.
