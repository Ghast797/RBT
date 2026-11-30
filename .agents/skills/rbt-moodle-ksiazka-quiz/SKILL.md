---
name: rbt-moodle-ksiazka-quiz
description: Krok 5 wdrażania misji HACKERS.OS — przygotowuje do Moodle książkę „Co powinieneś zapamiętać?” (rozdziały HTML + ZIP do importu) i quiz GIFT po misji, spójne z grą. Użyj, gdy misja przeszła QA i trzeba zrobić materiały do kursu Moodle, książkę, slajdy albo pytania quizu.
---

# Książka i quiz do Moodle

Struktura lekcji w kursie i stan wdrożenia: `RedBlueTeam/docs/moodle-ksiazki/plan-kursu.md`. Jedna lekcja = **SCORM misji → Książka → Quiz**. Książka odblokowuje się po ukończeniu SCORM, quiz po obejrzeniu książki. Robisz ten krok po QA, żeby materiały opisywały ostateczną wersję gry.

Wzorce: `RedBlueTeam/docs/moodle-ksiazki/misja_4/` (rozdziały), `ksiazka-misja-4.zip` (paczka), `quizy.gift` (kategoria „Misja 4 – Energy Rock”).

## Źródła treści, w tej kolejności

1. Slajdy podsumowania z gry VR: sekcja „Zakończenie i podsumowanie z VR” w `docs/scenariusz-vr.md` misji. Gdy VR ma takie slajdy, książka przenosi je 1:1.
2. Lekcje „Obrona” z raportu misji (`data/missionXX.json`, `step6.choices[].defense`).
3. Baza wiedzy misji `docs/moodle-baza-wiedzy.md`, jeśli istnieje.

Treść jest obronna: czego pracownik ma pilnować i co zrobić. Zasady: skill `rbt-kontekst-kursu`.

## Kroki

1. **Rozdziały.** 4–5 plików `RedBlueTeam/docs/moodle-ksiazki/misja_N/01.html`, `02.html`… Jeden rozdział = jeden slajd: tytuł `<h2>` + 1–3 krótkie zdania albo lista. Przedostatni: „Podsumowując – na co należy uważać” (lista). Ostatni: „Chcesz uniknąć hakowania?” jak w poprzednich misjach. Szkielet pliku skopiuj z `misja_4/01.html` (`<title>` = tytuł rozdziału).
2. **Paczka do importu.** Płaski ZIP z samymi plikami HTML (Moodle: Książka → Importuj rozdziały):
   ```powershell
   Compress-Archive -Path RedBlueTeam\docs\moodle-ksiazki\misja_N\*.html -DestinationPath RedBlueTeam\docs\moodle-ksiazki\ksiazka-misja-N.zip -Force
   ```
3. **Quiz.** Dopisz do `quizy.gift` nową kategorię `$CATEGORY: $course$/top/Misja N – <Nazwa>` i 3–5 pytań `::MN-k <krótki tytuł>::`. Każde pytanie:
   - sprawdza treść jednego rozdziału książki (pytanie bez pokrycia w książce wypada),
   - dotyczy rozpoznania albo reakcji pracownika, w sytuacji z życia,
   - ma jedną poprawną i trzy wiarygodne błędne odpowiedzi, każda z feedbackiem po `#`,
   - w tekście ma zescapowane znaki specjalne GIFT: `\~ \= \# \{ \} \:`.
4. **Kontrola spójności.** Sprawdź trójkąt gra ↔ książka ↔ quiz: każda poprawna odpowiedź wynika z książki, a książka nie przeczy lekcjom z raportu gry (pojęcia, nazwy technik, zalecenia).
5. **Plan kursu.** Dopisz wiersz misji w tabeli „Stan” w `plan-kursu.md` (SCORM do wgrania, Książka N rozdz., Quiz N pyt.) i zaznacz krok 5 w `docs/status.md` misji.

**Koniec kroku:** rozdziały, ZIP i pytania istnieją, kontrola spójności przeszła, właściciel zatwierdził teksty książki i quizu w czacie. Następny krok: `rbt-wdrozenie-moodle`.
