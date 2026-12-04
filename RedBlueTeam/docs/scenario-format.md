# Format scenariusza (`scenario.md`)

> **Wiążący format.** Źródło prawdy misji. Agent kodujący czyta ten plik i buduje definicję misji oraz minigry. Kontekst techniczny i procedura: [`scenario-engine.md`](scenario-engine.md). Prowadzenie gracza: [`player-guidance.md`](player-guidance.md).

Zasada nadrzędna: scenariusz opisuje **tylko to, co unikalne dla misji**. Konwencji silnika (czat, badge, blokady, podpowiedzi, dźwięki, ekran wykrycia — sekcja 3 i 4 `scenario-engine.md`) **nie powtarza**. Nie ma kroków „kliknij KONTYNUUJ" ani „kliknij ikonę z badge".

## Struktura

### Nagłówek misji

```
# Misja XX: <nazwa>
- id: mission-XX-nazwa
- firma: <cel>
- nagroda: <N> BTC
- kolor: <#hex>
- data fabularna: <DD.MM.RRRR>
- ocenianych decyzji: <N>
```

### Intro

Dialog wprowadzający jako lista liniowa. Każda para: wiadomość BYTE_MASTERA → odpowiedź gracza.

```
## Intro (dialog z BYTE_MASTER)
- BM: <tekst>
- GRACZ: <tekst>
- BM: <tekst>
- GRACZ: <tekst>
```

### Etapy

Jeden `## Etap` na aplikację pulpitu, w kolejności grania.

```
## Etap N: <//NAZWA_APLIKACJI>
Klocek: <ChoiceCards | DialogueTree | Configurator | PoolSelect | NOWA MINIGRA>
Cel dydaktyczny: <jedno zdanie, czego gracz ma się nauczyć>
Ekrany: <po kolei, np. "wybór → skaner (flavor)"> — jeśli minigra ma kilka ekranów
Oceniane: <D<k>, …>  |  Flavor (nieoceniane): <ekrany bez oceny>

Decyzja D<k>: "<pytanie na ekranie>"
- <opcja dosłownie> | <ideal | suboptimal | critical> | <feedback: przy opcji słabszej to „CO BYŁO ŹLE” w raporcie — 1 zdanie>
- <opcja dosłownie> | <poziom> | <feedback>
- <opcja dosłownie> | <poziom> | <feedback>

Mostek (rozmowa do kolejnego etapu):
- BM: "<kwestia mentora, 1:1 z VR>"
- GRACZ: "<kwestia gracza, 1:1 z VR — ostatnia kwestia gracza odblokowuje kolejny kafelek>"
- BM: "<ewentualna odpowiedź mentora>"
- PRZESKOK CZASU: <od HH:MM> → <do HH:MM>   (opcjonalnie; godziny tylko gdy VR je podaje; bez nich sama wirująca tarcza; ewentualny mały podpis w cudzysłowie)
- odblokuj: <//IKONA kolejnej aplikacji> (po przeskoku z opóźnieniem 3 s)

Rozmowa przy otwarciu (opcjonalnie; gra raz w czacie, gdy gracz pierwszy raz otworzy aplikację etapu):
- BM: "<kwestia mentora o tym, czego gracz szuka w aplikacji>"
```

Reguły:
- **Opcje dosłownie**, w kolejności wyświetlania. Dokładnie jeden `ideal` na decyzję.
- Etap bez oceny (sam przerywnik) ma `Cel dydaktyczny` i mechanikę, bez bloku `Decyzja`.
- Etap może mieć kilka decyzji (np. temat + treść maila = D5, D6).
- **Mostek to rozmowa (naprzemiennie BM / GRACZ), 1:1 z VR** — także wielobeatowa (np. meldunek). Czat nie otwiera aplikacji; to kwestia gracza odblokowuje kolejny kafelek. Gdy VR milczy na granicy etapów, dodaj krótką kwestię-spójnik gracza i oznacz `[SPÓJNIK]`.
- **Czekanie z VR = przeskok czasu.** Gdy VR na granicy etapów mówi o czekaniu (np. na otwarcie maila przez ofiarę), dodaj w mostku wiersz `PRZESKOK CZASU` (beat `time_jump`) po kwestii gracza. Kafelek następnego etapu odblokowuje się i podświetla ok. 3 s po zniknięciu nakładki przeskoku (`unlockDelayMs`, domyślnie 3000; liczone od końca przeskoku, także gdy po nim mówi jeszcze mentor). Przeskok to **lecący zegar**: gdy VR podaje godziny (np. „06:02”), wpisz godzinę docelową w `clock` i startową w `clockFrom` (np. `22:15` → `06:02`; bez `clockFrom` start to bieżąca godzina pulpitu), a po przeskoku zegar pulpitu pokaże godzinę docelową. Bez godzin w VR przeskok to sama wirująca tarcza bez cyfr. Silnik nie dopisuje napisów typu „mija kilka godzin”; opcjonalny mały podpis (`label`/`sublabel`) jest dodatkiem kodu — zapisz go w „Odchylenia od VR”.
- **Rozmowa przy otwarciu aplikacji.** Gdy VR każe mentorowi powiedzieć coś dopiero w trakcie pracy w aplikacji (np. opis tego, czego gracz szuka), zapisz ją w etapie jako blok `Rozmowa przy otwarciu:` (wiersze `BM:` / `GRACZ:` jak w mostku) — silnik zagra ją w czacie raz, przy pierwszym otwarciu aplikacji (`openingConversation`; reguły: `scenario-engine.md`, sekcja 5). Nie służy do odblokowywania czegokolwiek, od tego jest mostek.
- **`critical` oszczędnie** — tylko dekonspiracja / pułapka kończąca operację (honeypot, zdradzenie celu, rażąca niespójność). Wybór słaby, ale działający = `suboptimal` (gra toczy się dalej, werdykt w debriefie). Nie blokuj gracza na każdym niedoskonałym wyborze.
- **Nie podpowiadaj odpowiedzi na ekranie** minigry (np. nie etykietuj puli plików nazwą celu). Gracz identyfikuje cele z fikcji i kwestii mentora.
- Tempa (loadery, przeskoki czasu, animacje, delaye) **nie opisuj** — daje je silnik (`scenario-engine.md`, sekcja 9).

### Ścieżki poza idealną

Zapis wyników sesji `rbt-dopracowanie-scenariusza` (reguły poziomów są w tym skillu). Wzorce w kodzie: `scenario.md` M2 i M3.

- **Odrzucenie przez mentora (B2):** `- <opcja> | suboptimal, odrzucany przez mentora (B2): "<kwestia mentora>" | <feedback>`. W kodzie `reject.mentorLine`.
- **Porażka bez wykrycia:** `- <opcja> | critical, failTitle: "<TYTUŁ>" | <feedback>`, a wyjaśnienie na ekranie w kolejnym wierszu `failText: "…"`.
- **Wariant tekstu zależny od wyboru:** osobny wiersz z warunkiem, np. `- GRACZ (gdy D3 = dokumenty HR): "…"`. Dotyczy mostków, maili, monitorów, raportu („LEPIEJ”) i końcowych kwestii mentora. W kodzie `when`.
- **Skutek odroczony:** `Skutek odroczony (gdy D<k> ≠ ideal): <co gracz zobaczy później i gdzie>`. Tylko fabularny, punkty silnik odejmuje przy decyzji.
- **Ideał zależny od wcześniejszego wyboru:** osobna lista opcji pod nagłówkiem `Wariant dla <wybór>:` (wzorzec: M1 D2).
- **Zakończenie:** końcowe kwestie mentora w trzech wariantach: wszystko idealnie bez odrzuceń / słabiej, ale powyżej progu / poniżej progu.

### Debrief

```
## Debrief
Lekcje przy decyzjach (rozwijane w raporcie pooperacyjnym):

D<k> — <TYTUŁ, 2–4 słowa>:
- Atak: <co zrobiłeś i dlaczego zadziałało na ofiarę — 1 zdanie>
- Obrona: <co pracownik robi w pracy, żeby to rozpoznać i odeprzeć — 1–3 krótkie zdania>
```

Tabela wyborów do debriefu powstaje automatycznie z decyzji etapów — nie przepisuje się jej. Tytuł i lekcje trafiają do `step6.choices[].title` / `.attack` / `.defense`. Raport pokazuje przy decyzji: tytuł, wybór gracza, przy słabszej opcji jej feedback jako „CO BYŁO ŹLE” i odpowiedź idealną jako „LEPIEJ”, potem atak i obronę. Długości, ton i wzorzec: `mission-standard.md`, punkt „Raport końcowy”.

Ogólna baza wiedzy (pojęcia, checklisty, pytania kontrolne) **nie trafia do gry** — powstaje jako `docs/moodle-baza-wiedzy.md` w folderze misji i prowadzący wkleja ją do kursu Moodle pod aktywnością SCORM. Student w Moodle widzi tylko ocenę, nie swoje decyzje, więc wszystko, co odnosi się do wyborów gracza, zostaje w debriefie.

### Odchylenia od VR

Zbiorcza lista na końcu, nie przy każdym kroku.

```
## Odchylenia od VR / do decyzji
- [DO DECYZJI] <mechanika VR nieprzenośna wprost; cel dydaktyczny do zachowania>
- [DO ZAPROJEKTOWANIA] <opcje błędne/punktacja, których nie ma w nagraniu — propozycja do akceptacji>
- [NIEPEWNE] <rozbieżność w materiale źródłowym>
```

## Znaczniki

- `[DO DECYZJI]` — mechanika z VR nie przenosi się 1:1 na mysz (gesty, głębia, dwie ręce, minigra zręcznościowa). Opis: na czym polega w VR, dlaczego nie przenosi się wprost, jaki cel dydaktyczny adaptacja musi zachować. **Bez narzucania rozwiązania** — decyduje użytkownik.
- `[DO ZAPROJEKTOWANIA]` — opcja, której skutku nagranie nie pokazuje. Nagranie pokazuje ścieżkę idealną i czasem część złych wyborów (te `scenariusz-vr.md` zapisuje ze skutkiem z ekranu); poziomy i punktacja pozostałych opcji nie istnieją w nagraniu. W `scenariusz-vr.md` zostają puste z tym znacznikiem; wypełnia je sesja `rbt-dopracowanie-scenariusza`. W zatwierdzonym `scenario.md` tego znacznika już nie ma.
- `[NIEPEWNE]` — sprzeczność lub luka w materiale źródłowym (np. różna liczba segmentów w dwóch opisach tej samej sceny).

## Minimalny przykład

```
## Etap 2: //BAZA_WIRUSÓW
Klocek: ChoiceCards
Cel dydaktyczny: rozróżnienie typów malware i dobór narzędzia do celu operacji.

Decyzja D1: "WYBIERZ ODPOWIEDNIEGO WIRUSA:"
- RANSOMWARE — "<opis z UI>" | ideal | zgodny z celem operacji
- RAT — "<opis z UI>" | suboptimal | nie realizuje celu etapu
- KEYLOGGER — "<opis z UI>" | critical | metoda chybiona dla tego celu

Mostek (rozmowa do kolejnego etapu):
- GRACZ: "STWORZĘ TAKIE HASŁO, ŻE ICH SPECJALIŚCI NIE ZŁAMIĄ GO PRZEZ TYGODNIE."
- odblokuj: //WIRUS: RANSOMWARE

## Odchylenia od VR / do decyzji
- [DO DECYZJI] skaner sygnatury: w VR wodzenie laserem po ekranie; cel = poczucie
  „składania" narzędzia, bez oceny. Forma w webie do ustalenia.
- [DO ZAPROJEKTOWANIA] poziomy i feedback dla RAT i KEYLOGGER — w nagraniu brak,
  propozycja powyżej do akceptacji.
```
