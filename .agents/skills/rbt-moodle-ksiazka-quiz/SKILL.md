---
name: rbt-moodle-ksiazka-quiz
description: Krok 5 wdrażania misji HACKERS.OS — przygotowuje do Moodle książkę „Co powinieneś zapamiętać?” (rozdziały HTML + ZIP do importu) i quiz GIFT po misji, spójne z grą. Użyj, gdy misja przeszła QA i trzeba zrobić materiały do kursu Moodle, książkę, slajdy albo pytania quizu.
---

# Książka i quiz do Moodle

Struktura lekcji w kursie i stan wdrożenia: `RedBlueTeam/docs/moodle-ksiazki/plan-kursu.md`. Jedna lekcja = **SCORM misji → Książka → Quiz**. Książka odblokowuje się po ukończeniu SCORM, quiz po obejrzeniu książki. Robisz ten krok po QA, żeby materiały opisywały ostateczną wersję gry.

Wzorce: `RedBlueTeam/docs/moodle-ksiazki/robocze/misja_1.md`…`misja_4.md` (treść; format w `robocze/README.md`), `quizy.gift` (kategorie „Misja 1–4”).

## Źródła treści, w tej kolejności

1. Lekcje „Obrona” z raportu misji (`data/missionXX.json`, `step6.choices[].defense`). Każda ma swoje miejsce w książce.
2. Uwagi „do książki” w `docs/status.md` misji (QA, audyt merytoryczny).
3. Slajdy VR (`docs/scenariusz-vr.md`, „Zakończenie i podsumowanie z VR”) są tylko inspiracją, nie przenosi się ich 1:1.

Treść jest obronna: czego pracownik ma pilnować i co zrobić. Kurs jest produktem dla wielu firm, więc zgłoszenie opisuj ogólnie („zgodnie z procedurą w twojej firmie”), bez nazwy działu. Zasady: skill `rbt-kontekst-kursu`.

## Kroki

1. **Treść do edycji.** `RedBlueTeam/docs/moodle-ksiazki/robocze/misja_N.md`. `## Tytuł` to jeden rozdział (slajd). W rozdziale 2–4 zdania: sygnał ataku, działanie, ewentualnie dlaczego. Liczba rozdziałów dowolna, bez wstępu o przebiegu misji. Przedostatni rozdział: „Podsumowując – na co należy uważać” (lista). Ostatni: „Chcesz uniknąć hakowania?” z odesłaniem do Bazy wiedzy. Uwagi do właściciela piszesz w liniach `>`. Właściciel poprawia plik sam.
2. **HTML, ZIP i Baza wiedzy.** Po akceptacji, w `RedBlueTeam/`: `node scripts/moodle-book.mjs --mission=N --baza=1,2,…,N`. Skrypt tworzy rozdziały `misja_N/NN.html`, `ksiazka-misja-N.zip`, `baza_wiedzy/` i `baza-wiedzy.zip`.
3. **Quiz.** Dopisz do `quizy.gift` nową kategorię `$CATEGORY: $course$/top/Misja N – <Nazwa>` i 3–5 pytań `::MN-k <krótki tytuł>::`. Każde pytanie:
   - sprawdza treść jednego rozdziału książki (pytanie bez pokrycia w książce wypada),
   - dotyczy rozpoznania albo reakcji pracownika, w sytuacji z życia,
   - ma jedną poprawną i trzy wiarygodne błędne odpowiedzi, każda z feedbackiem po `#`,
   - w tekście ma zescapowane znaki specjalne GIFT: `\~ \= \# \{ \} \:`.
4. **Kontrola spójności.** Sprawdź trójkąt gra ↔ książka ↔ quiz: każda poprawna odpowiedź wynika z książki, a książka nie przeczy lekcjom z raportu gry (pojęcia, nazwy technik, zalecenia).
5. **Plan kursu.** Dopisz wiersz misji w tabeli „Stan” w `plan-kursu.md` (SCORM do wgrania, Książka N rozdz., Quiz N pyt.) i zaznacz krok 5 w `docs/status.md` misji.

**Koniec kroku:** rozdziały, ZIP i pytania istnieją, kontrola spójności przeszła, właściciel zatwierdził teksty książki i quizu w czacie. Następny krok: `rbt-wdrozenie-moodle`.
