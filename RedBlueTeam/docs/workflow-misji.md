# Jak wdrożyć nową misję — instrukcja dla właściciela

Każdy krok to jedno zdanie do agenta. Agent sam wie, który skill uruchomić. W każdej chwili możesz zapytać: **„Gdzie jesteśmy z misją 5?”**.

## Raz, na początek: Gem w Gemini

1. Gemini → Gemy → Nowy Gem, nazwa: `HACKERS.OS – scenariusz z VR`.
2. W polu instrukcji wklej całą zawartość pliku `.agents/skills/rbt-scenariusz-z-vr/instrukcja-analizy.md`. Zapisz.

## Każda nowa misja

| # | Gdzie | Co robisz | Co dostajesz |
|---|---|---|---|
| 1 | Gemini (Gem) | Dołączasz nagranie VR i piszesz: „Misja 5, <nazwa firmy>”. Gem od razu oddaje plik `scenariusz-vr.md` do pobrania. Zapisujesz go jako `RedBlueTeam/src/scenarios/mission_05_<nazwa>/docs/scenariusz-vr.md`. | ścieżka idealna, złe wybory pokazane w nagraniu, pełne dialogi, wszystkie opcje z ekranu |
| 2 | Antigravity (opcjonalnie) | „Sprawdź scenariusz-vr.md misji 5 z nagraniem.” Nagranie wrzuć wcześniej do tego samego folderu `docs/`. | poprawiony `scenariusz-vr.md` |
| 3 | Claude | „Dopracujmy scenariusz misji 5.” Odpowiadasz na pytania o złe wybory. Na końcu piszesz: „Zatwierdzam scenariusz”. | `scenario.md` ze wszystkimi ścieżkami |
| 4 | Claude | „Zaimplementuj misję 5.” Zatwierdzasz zmiany silnika, gdy agent o nie zapyta. | misja w grze, testy, paczka |
| 5 | Claude | „Zrób QA misji 5.” Odpowiadasz na pytania o treść. | `docs/qa.md` bez ważnych błędów |
| 6 | Claude | „Zrób książkę i quiz do misji 5.” Zatwierdzasz teksty. | rozdziały książki, ZIP, pytania quizu |
| 7 | Claude + Moodle | „Wdrażamy misję 5.” Wgrywasz pliki według listy od agenta, firma testuje. Uwagi wklejasz: „Uwagi z testu misji 5: …”. | lekcja na platformie |

Krok 1 można zrobić też w Antigravity („Przeanalizuj nagranie misji 5”), jeśli poradzi sobie z wideo. Gdy nie poradzi, powie to i zaproponuje analizę klatek albo powrót do Gemini.

## Twoje zadania poza kolejnością

- **Grafiki i teksty `TODO_WŁAŚCICIEL`**: lista jest w `docs/status.md` misji, sekcja „Do dostarczenia przez właściciela”. Dostarczasz je w dowolnym momencie przed krokiem 7.
- **Kanon fabuły** (`RedBlueTeam/docs/kanon-fabuly.md`): rozstrzygasz sprzeczności z sekcji „Sprzeczności do decyzji właściciela”, gdy agent o nie zapyta.

## Gdzie co leży

- Stan misji: `RedBlueTeam/src/scenarios/mission_XX_nazwa/docs/status.md`
- Ustalenia QA i uwagi z testów: `.../docs/qa.md`
- Skille (wspólne dla Claude i Antigravity): `.agents/skills/rbt-*`
