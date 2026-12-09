# Robocze teksty książek „Co powinieneś zapamiętać?”

Tu edytujesz treść książek. Jeden plik = jedna misja. Po akceptacji pliki zamienia się na rozdziały HTML w `../misja_N/`, paczkę `../ksiazka-misja-N.zip` i Bazę wiedzy (`../baza_wiedzy/`, `../baza-wiedzy.zip`):

```powershell
node scripts/moodle-book.mjs --mission=1,2,3,4 --baza=1,2,3,4
```

Po zmianie tekstu książki sprawdź pytania misji w `../quizy.gift`. Każda poprawna odpowiedź musi wynikać z książki.

## Format

- `## Tytuł rozdziału`: jeden nagłówek to jeden rozdział, czyli jeden slajd w Moodle. Kolejność w pliku jest kolejnością w książce.
- Akapity piszesz zwykłym tekstem. Listy zaczynasz od `- `.
- `**pogrubienie**` przechodzi do HTML.
- Linie zaczynające się od `>` to uwagi i pytania Claude'a. Nie trafiają do książki, możesz je usuwać albo dopisywać pod nimi odpowiedź.
- Rozdział „Chcesz uniknąć hakowania?” jest wspólny dla wszystkich misji. Link do Bazy wiedzy robi filtr Moodle (zob. `plan-kursu.md`).

## Stan

| Misja | Plik | Stan |
|---|---|---|
| M1 Petro Log | `misja_1.md` | zatwierdzona 08.12.2026, HTML i ZIP wygenerowane |
| M2 CarbonFlow | `misja_2.md` | zatwierdzona 08.12.2026, HTML i ZIP wygenerowane |
| M3 O&L Company | `misja_3.md` | zatwierdzona 08.12.2026, HTML i ZIP wygenerowane |
| M4 Energy Rock | `misja_4.md` | zatwierdzona 08.12.2026, HTML i ZIP wygenerowane |
| M5 Bank Bcorp | `misja_5.md` | poprawiona przez właściciela 09.12.2026, HTML i ZIP wygenerowane |
| M6 Greeder | `misja_6.md` | poprawiona przez właściciela 09.12.2026, HTML i ZIP wygenerowane |
| M7 Smith Co | `misja_7.md` | poprawiona przez właściciela 09.12.2026, HTML i ZIP wygenerowane |
| M8 Vinci PR | `misja_8.md` | poprawiona przez właściciela 09.12.2026, HTML i ZIP wygenerowane |
| M9 YourFuel | `misja_9.md` | poprawiona przez właściciela 09.12.2026, HTML i ZIP wygenerowane |
