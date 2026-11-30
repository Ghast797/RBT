---
name: rbt-implementacja-misji
description: Krok 3 wdrażania misji HACKERS.OS — buduje misję w kodzie z zatwierdzonego `scenario.md` (etapy, klocki, minigry, raport, testy, paczka SCORM). Użyj, gdy scenariusz jest zatwierdzony i trzeba zaimplementować misję albo dodać do silnika klocek dla nowej misji.
---

# Implementacja misji z `scenario.md`

Warunek wejścia: `docs/status.md` misji ma krok 2 zatwierdzony przez właściciela. Bez tego wracasz do `rbt-dopracowanie-scenariusza`.

Źródła prawdy, przeczytaj przed kodem:
- `RedBlueTeam/docs/scenario-engine.md`: sekcja 0 (procedura), 3 (konwencje), 5 (kontrakt klocka, pamięć wyborów `when`), 6 (katalog klocków, `reject`/`failTitle`), 10 (reguły),
- `RedBlueTeam/docs/player-guidance.md` (jeden jasny następny krok),
- `RedBlueTeam/docs/mission-standard.md` (lista kontrolna misji 2+: to jest kryterium końca),
- skill `rbt-kontekst-kursu` (treść i briefy dla subagentów).

Wzorce w kodzie: struktura folderu i standard wyglądu — `src/scenarios/mission_02_carbon_flow/`; etapy, minigry z ekranami i tempo — `mission_04_energy_rock/`; warianty fabuły wg wcześniejszego wyboru — `mission_03_ol_company/stages.ts`.

## Kroki

Każdy krok kończy się commitem. Commituje koordynator, subagenci nie.

1. **Mapa i luki silnika.** Tabela: etap → klocek z `src/engine/blocks/` albo minigra w `minigames/` misji. Wypisz każdą potrzebną zmianę silnika. Minigra podobna do minigry z wcześniejszej misji to **reguła dwóch**: przenosisz ją do `src/engine/blocks/` i uogólniasz `config`, a stara misja przechodzi na wersję z silnika. Zmiany silnika dotykają M1–M4, więc pokaż listę właścicielowi i poczekaj na zgodę.
2. **Struktura według scenariusza.** Folder `src/scenarios/mission_XX_nazwa/`:
   - `data/missionXX.json`: meta misji i `step6` (raport: `title`, `attack`, `defense` w formacie „Raport końcowy” z `mission-standard.md`, pytania identyczne z ekranem),
   - `stages.ts`: etapy, dane klocków, mostki, warianty `when`, odrzucenia `reject`,
   - `minigames/`: minigry unikalne dla misji, kontrakt `reportDecision`/`completeStage`,
   - `index.ts`: eksport `scenarioDefinition` i `scenarioApps`,
   - `tests/missionXX.test.ts`: kolejność etapów, spójność danych (każda decyzja w jednym etapie i w `step6.choices`), poziomy, odrzucenia, warianty, mostki odblokowujące po kwestii gracza,
   - wpis w `MISSION_CATALOG` (`scripts/package-scorm.js`) i skrypt `build:scorm:mXX` w `package.json`.

   Teksty 1:1 ze `scenario.md`. Tekst oznaczony `TODO_WŁAŚCICIEL` zostaje w danych jako widoczny zastępnik.
3. **Wygląd według `mission-standard.md`.** AppHeader z ZADANIEM (w trakcie rozmowy bez niego), skala M1, rozmowa i przeciąganie według punktów „Rozmowa to przede wszystkim dialog”, „Przeciąganie między dwiema stronami” i „Rozmówca ma ludzkie tempo”, bez przewijania przy 1366×768 i 1920×1080, prawy monitor dla treści pomocniczej, grafiki przez `ImageSlot` z zastępnikiem. Brakujące grafiki dopisz do `docs/status.md` (nazwa pliku, katalog, proporcje, co ma przedstawiać).
4. **Weryfikacja.** Wszystko zielone, z kodem wyjścia sprawdzonym:
   - `npm test` i `npx tsc -p tsconfig.app.json --noEmit` (całe repo, czyli także regresja M1–M4),
   - `node scripts/package-scorm.js --all`: każda paczka zbudowana, nowa zawiera tylko swoją misję,
   - przeglądarka `?mission=XX&dev=1`: ścieżka idealna od początku do raportu, potem każda opcja `critical`, każda B2 i każda `suboptimal` z wariantem lub skutkiem odroczonym; konsola czysta w nowej karcie.
5. **Kanon i status.** Dopisz fakty misji (data, godziny, saldo BTC, licznik certyfikatu, postacie, domeny) do `RedBlueTeam/docs/kanon-fabuly.md`. W `docs/status.md` zaznacz krok 3 i wypisz, co sprawdzone w przeglądarce, a co nie.

**Koniec kroku:** każdy punkt `mission-standard.md` spełniony albo zapisany jako odchylenie w `scenario.md`, krok 4 zielony, status zaktualizowany. Następny krok: `rbt-qa-misji`.

## Praca z subagentami

- Równolegle tylko na rozłącznych plikach (np. jedna minigra = jeden agent). Silnik i `stages.ts` robi jeden agent naraz.
- Brief zaczyna się od kontekstu ze skilla `rbt-kontekst-kursu`, podaje pliki do przeczytania, kontrakt minigry (props, kiedy `reportDecision`, kiedy `onComplete`) i kryterium końca.
- Wynik subagenta sprawdzasz testami i w przeglądarce, zanim go commitujesz.
