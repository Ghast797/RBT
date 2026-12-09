---
name: rbt-scenariusz-z-vr
description: Krok 1 wdrażania misji HACKERS.OS — z nagrania gry VR (albo z gotowego wyniku Gemini) od razu tworzy scenariusz `scenariusz-vr.md`: ścieżkę idealną, złe wybory pokazane w nagraniu, pełne dialogi z aplikacji i dosłowne opcje z ekranu. Użyj, gdy pojawia się nowe nagranie VR, analiza wideo misji albo trzeba sprawdzić scenariusz z Gemini.
---

# Nagranie VR → `scenariusz-vr.md`

Zasady analizy i szablon wyniku są w [`instrukcja-analizy.md`](instrukcja-analizy.md). Ten sam plik właściciel wkleja do Gemini, więc to jedyne źródło reguł. Przeczytaj go w całości przed pracą. Kontekst kursu: skill `rbt-kontekst-kursu`.

## Kroki

1. **Folder misji.** Ustal numer i nazwę misji z właścicielem. Folder: `RedBlueTeam/src/scenarios/mission_XX_nazwa/docs/` (utwórz, jeśli go nie ma). Folder bez `index.ts` nie trafia do gry, więc możesz go założyć od razu. Nagrania (`*.mp4`) są w `.gitignore`.
2. **Tryb pracy.** Sprawdź, co jest w `docs/`:
   - jest `scenariusz-vr.md` z Gemini → **tryb weryfikacji** (krok 4),
   - jest tylko nagranie → **tryb analizy** (krok 3).
3. **Analiza.** Spróbuj obejrzeć nagranie. Analizujesz tylko obraz: rozmowy są tekstem na ekranie, dźwięk ignorujesz (zasady: sekcja „Źródło: wyłącznie obraz z wideo” w instrukcji). Gdy nie możesz go odczytać, powiedz to wprost i zaproponuj jedno z dwóch:
   - wyciągnięcie klatek (`ffmpeg -i nagranie.mp4 -vf fps=1/2 klatki/%04d.png` do katalogu tymczasowego poza repo) i analizę obrazów,
   - zrobienie kroku w Gemini z `instrukcja-analizy.md` i powrót tutaj w trybie weryfikacji.

   Od razu pisz cały scenariusz według szablonu z instrukcji, bez wcześniejszego spisu scen. Zapisz go do `docs/scenariusz-vr.md` (bez bloku kodu i bez dzielenia na części) i przekaż właścicielowi w czacie jako plik do pobrania (w Claude Code: `SendUserFile`).
4. **Weryfikacja wyniku Gemini.** Porównaj `scenariusz-vr.md` z nagraniem albo klatkami. Szukaj:
   - streszczonych albo uciętych dialogów — z BM i w aplikacjach każda kwestia ma być w całości, dosłownie jak na ekranie, a nie z dźwięku nagrania,
   - złych wyborów z nagrania, których plik nie zapisuje albo oznacza jako `[DO ZAPROJEKTOWANIA]`, i błędnie wskazanej opcji `ideal` (np. wybór z nieudanego podejścia),
   - brakujących opcji, opcji nie dosłownie, materiałów z ekranu (maile, adresy, nazwiska), więcej niż jednej `ideal` w decyzji.

   Poprawki nanieś w pliku. Każdą zmianę treści, której nie potwierdzasz nagraniem, oznacz `[NIEPEWNE]`. Popraw też artefakty konwersji (`**` w nagłówkach, `\_`, `\-`).
5. **Zamknięcie.** Krok jest skończony, gdy plik przechodzi „Kontrolę przed oddaniem” z instrukcji. Zaktualizuj `docs/status.md` misji (szablon i zasady: skill `rbt-proces-misji`): krok 1 zrobiony, rodzaj nagrania (tylko ścieżka idealna albo także złe wybory), znaczniki `[DO DECYZJI]` i `[NIEPEWNE]` jako otwarte pozycje.

W odpowiedzi podaj tylko: ścieżkę pliku, rodzaj nagrania, liczbę etapów i decyzji, złe wybory z nagrania, listę znaczników i następny krok (`rbt-dopracowanie-scenariusza`).
