---
name: rbt-wdrozenie-moodle
description: Krok 6 wdrażania misji HACKERS.OS — budowa paczki SCORM, lista kontrolna wgrania lekcji do Moodle (SCORM, książka, quiz, warunki ukończenia), test na koncie studenta i przyjęcie uwag z testów w firmie. Użyj, gdy misja jest gotowa do wgrania na platformę albo przychodzą uwagi z testów.
---

# Wdrożenie lekcji w Moodle i test w firmie

Wgrywa i testuje **człowiek** (właściciel lub zespół). Agent buduje paczki, prowadzi listę kontrolną i zapisuje wyniki testów. Instrukcja konfiguracji aktywności SCORM: `RedBlueTeam/MOODLE_INTEGRATION_GUIDE.md`. Struktura lekcji: `RedBlueTeam/docs/moodle-ksiazki/plan-kursu.md`.

## Kroki

1. **Paczka.** `node scripts/package-scorm.js --mission=N`. Sprawdź, że `dist/scorm-mission-N-*.zip` powstał i zawiera tylko tę misję (szukaj w JS nazw firm innych misji z `kanon-fabuly.md`; zero trafień).
2. **Lista kontrolna dla właściciela.** Wypisz w czacie kroki z odhaczaniem, z nazwami plików:
   - nowa sekcja kursu nazwana jak misja,
   - aktywność SCORM z paczki (ustawienia wg `MOODLE_INTEGRATION_GUIDE.md`),
   - Książka „Co powinieneś zapamiętać?” z importu `ksiazka-misja-N.zip`,
   - import pytań z `quizy.gift` (kategoria misji) i Quiz „Sprawdź się” z próg zaliczenia jak w poprzednich lekcjach,
   - warunki: Książka dostępna po ukończeniu SCORM, Quiz po obejrzeniu Książki.
3. **Test na koncie studenta.** Scenariusze testu do przejścia przez człowieka:
   - ścieżka idealna: wynik, status „zaliczone”, ocena w dzienniku,
   - ścieżka ze słabszymi wyborami poniżej progu: status „niezaliczone”,
   - wysłanie wyniku blokuje powtórkę w tej samej karcie, ponowne wejście startuje od zera, zostaje najlepszy wynik,
   - odblokowanie Książki i Quizu w dobrej kolejności,
   - ekran 1366×768 w oknie Moodle bez przewijania.
4. **Uwagi z testów w firmie.** Każdą uwagę zapisz w `src/scenarios/mission_XX_nazwa/docs/qa.md` jako nową rundę (`T1-01`, `T1-02`…, wymiar „test w firmie”), z tym, co testujący zobaczył, i dalej prowadź ją jak w skillu `rbt-qa-misji`: weryfikacja, poprawka albo decyzja właściciela, nowa paczka, ponowne wgranie.
5. **Zamknięcie.** Zaktualizuj `plan-kursu.md` (lekcja wgrana) i `docs/status.md` misji: krok 6 zrobiony, data wdrożenia.

**Koniec kroku:** właściciel potwierdził w czacie, że lekcja działa na platformie, a w `qa.md` nie ma otwartych uwag W z testów.
