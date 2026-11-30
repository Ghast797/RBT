---
name: rbt-qa-misji
description: Krok 4 wdrażania misji HACKERS.OS — QA nowej misji w pętli: niezależni recenzenci (spójność z poprzednimi misjami i kanonem, złe wybory, zgodność ze scenariuszem, standard i UI, treść dydaktyczna), weryfikacja ustaleń, poprawki, kolejna runda do warunku końca. Użyj po implementacji misji albo gdy trzeba sprawdzić spójność lub jakość misji.
---

# QA misji z pętlą poprawek

Wzorzec: audyt złych wyborów (`RedBlueTeam/docs/audyt-zle-wybory-postep.md`) i przegląd spójności (`RedBlueTeam/docs/przeglad-spojnosci/`). Jedyny żywy plik stanu QA misji: `src/scenarios/mission_XX_nazwa/docs/qa.md`.

## Plik `qa.md`

Tabela ustaleń: `ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka`.
- **Waga:** W (psuje naukę, fabułę albo wynik), S (wprowadza w błąd lub razi), N (kosmetyka).
- **Typ:** `kod` (błąd, UI, dane niezgodne ze scenariuszem) albo `treść` (poziom opcji, fabuła, tekst odchodzący od VR, lekcja).
- **Status:** `otwarte` · `zrobione` · `odrzucone` (z powodem) · `czeka na właściciela`.
- ID: `R<runda>-<nr>`, np. `R1-07`.

## Wymiary recenzji

Każdy wymiar to osobny recenzent, który **nie pisał** kodu misji i niczego nie poprawia. Każdy dostaje kontekst ze skilla `rbt-kontekst-kursu`, ścieżkę misji i swoją listę:

1. **Spójność z poprzednimi misjami.** `RedBlueTeam/docs/kanon-fabuly.md` i dane M1–M(XX−1): data i godziny, saldo BTC, licznik certyfikatu, postacie, ton i zwroty BYTE_MASTERA, nazwy aplikacji, poziom podpowiedzi (misja 2+ prowadzi mniej niż samouczek M1, trudność rośnie).
2. **Złe wybory.** Przejście każdej opcji poza idealną. Dla każdej: czy późniejsze mostki, maile, monitory, raport („LEPIEJ”, plakietki, „Atak/Obrona”) i końcowe kwestie mentora są prawdziwe na tej ścieżce. Czy poziomy zgadzają się z regułami ze skilla `rbt-dopracowanie-scenariusza`.
3. **Zgodność ze scenariuszem.** Kod i ekran przeciw `scenario.md`: teksty 1:1, kolejność, poziomy, warianty; każde odejście zapisane w „Odchyleniach od VR”.
4. **Standard i interfejs.** Lista `RedBlueTeam/docs/mission-standard.md` i `player-guidance.md` w przeglądarce (`?mission=XX&dev=1`) przy 1366×768 i 1920×1080: przewijanie, ucięte teksty, jeden jasny następny krok, konsola. W rozmowach i przeciąganiu: czy widać dialog, czy kwestia gracza czeka na klik, czy pola po obu stronach są na jednej wysokości, czy tempo rozmówcy jest ludzkie. Do tego regresja: `npm test`, `npx tsc -p tsconfig.app.json --noEmit`, `node scripts/package-scorm.js --all`.
5. **Treść dydaktyczna.** Czy każda lekcja „Atak/Obrona” jest merytorycznie poprawna, zrozumiała dla pracownika spoza IT i zgodna z tym, co gracz zrobił w grze. Czy tytuł, atak, obrona i „co było źle” trzymają długości i ton z `mission-standard.md`, „Raport końcowy” (jedna rzecz na tekst, praktyczne działanie zamiast teorii). Czy opisy opcji nie zdradzają odpowiedzi, a ZADANIE jest poleceniem.

Recenzent zwraca listę ustaleń w formacie tabeli i zaznacza, jak sprawdzał (przeglądarka czy tylko kod). Gdy przeglądarka jest niedostępna, recenzja z samego kodu jest dopuszczalna, ale ustalenie W z kodu potwierdza koordynator w przeglądarce.

## Pętla

1. **Runda.** Uruchom recenzentów (równolegle, jeśli możesz delegować; inaczej po kolei).
2. **Weryfikacja.** Każde ustalenie odtwórz sam: w przeglądarce albo w kodzie. Niepotwierdzone odrzuć z powodem. Duplikaty połącz. Zapisz do `qa.md`.
3. **Poprawki `kod`.** Napraw (subagent na rozłącznych plikach albo sam), `npm test`, sprawdź w przeglądarce na ścieżce, której dotyczy ustalenie, commit, status `zrobione` z commitem.
4. **Pozycje `treść`.** Status `czeka na właściciela`. Zadaj pytania po kolei, każde z kontekstem: moment w grze, cytat, co widzi gracz, Twoja propozycja. Po odpowiedzi popraw `scenario.md` i kod, wpisz decyzję w notatce.
5. **Kolejna runda** obejmuje tylko zmienione miejsca plus regresję (wymiar 4).

**Warunek końca:** w `qa.md` nie ma otwartych pozycji W ani S, a każda `czeka na właściciela` ma odpowiedź. Po trzech rundach bez spełnienia warunku pokaż właścicielowi listę pozostałych pozycji i zapytaj, które przechodzą do wdrożenia jako znane ograniczenia. Na koniec zaznacz krok 4 w `docs/status.md`. Następny krok: `rbt-moodle-ksiazka-quiz`.
