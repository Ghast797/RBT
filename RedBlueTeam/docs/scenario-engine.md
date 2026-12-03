# Silnik scenariuszy RedBlueTeam — kontrakt i konwencje

> **Wiążący standard budowy misji (wzorzec B).** Tak buduje się każdą misję w tym projekcie. Stary wzorzec (A: fabuła i dane zaszyte w kodzie) jest wygaszany — zob. sekcję 8. Nie kopiuj kodu starych misji; kopiuj negocjacje M4 jako wzorzec.

Dokument dla agentów implementujących misje szkoleniowe (SCORM 2004 dla Moodle). Prowadzenie gracza: [`player-guidance.md`](player-guidance.md). Format wejściowy scenariusza: [`scenario-format.md`](scenario-format.md).

## 0. Jak zbudować misję (krok po kroku)

1. Przeczytaj scenariusz (`scenario.md`) i rozbij go na **etapy** — każdy etap rozgrywa się w jednej aplikacji pulpitu (zwykle jedna aplikacja = jeden etap; aplikacja może mieć ich kilka, sekcja 5).
2. Dla każdego etapu wybierz element: **klocek** z katalogu (sekcja 6) albo **minigra** misji w `scenarios/mission_XX/minigames/` wg kontraktu (sekcja 5).
3. Wypisz dane do `blocks{}` (opcje, poziomy, feedback) i etapy do `stages[]` (odblokowania, badge, wiadomość mentora, następny krok).
4. Ustaw prowadzenie wg [`player-guidance.md`](player-guidance.md): w każdej chwili jeden jasny następny krok.
5. Złóż definicję w `index.ts` misji i wyeksportuj standardowy kontrakt:
   - `export const scenarioDefinition = ...;`
   - `export const scenarioApps = ...;`
   Vite (`virtual:active-scenario`) automatycznie wykrywa każdy folder `src/scenarios/mission_XX/` — **nie edytujesz** ręcznie `missionRegistry.ts`.
6. Dodaj metadane do `MISSION_CATALOG` w `scripts/package-scorm.js`.
7. `npm test` + `node scripts/package-scorm.js --mission=X`.

Czego **nie** robisz: nie dodajesz gałęzi per misja do `useMissionStore.ts`, nie edytujesz na sztywno importów w `missionRegistry.ts`, nie liczysz punktów w komponencie, nie opisujesz prowadzenia/dźwięków w danych. To należy do silnika.

Wzorcowy, działający przykład w kodzie: negocjacje M4 — `scenarios/mission_04_energy_rock/stages.ts` + klocek `engine/blocks/DialogueTree.tsx`.

## 1. Model w jednym zdaniu

Misja to **lista etapów**. Każdy etap rozgrywa się w jednej aplikacji na pulpicie HACKERS.OS (aplikacja może mieć kilka etapów po kolei), zbudowanej z **klocka** z katalogu albo z **minigry** napisanej dla tej misji. Klocek i minigra zgłaszają silnikowi **wynik decyzji** lub **ukończenie**; silnik liczy punkty, odblokowuje następny etap i prowadzi dialog z BYTE_MASTEREM.

## 2. Struktura folderów (docelowa)

```
RedBlueTeam/
├── docs/                       # ten dokument, format scenariusza
├── src/
│   ├── engine/
│   │   ├── core/               # store, punktacja, przebieg etapów, SCORM/xAPI, audio, typy
│   │   ├── shell/              # HACKERS.OS: boot, pulpit, okna, czat BYTE_MASTER, debrief
│   │   └── blocks/             # katalog klocków (sekcja 6)
│   └── scenarios/
│       ├── (brak szablonu)     # wzorzec struktury: mission_02_carbon_flow/ (skill rbt-implementacja-misji)
│       └── mission_XX_nazwa/
│           ├── scenario.md     # źródło prawdy (format: scenario-format.md)
│           ├── mission.ts      # meta, intro, etapy, dane klocków, debrief
│           ├── minigames/      # minigry tylko tej misji
│           ├── assets/         # grafiki (PNG/JPG prosto z generatora — patrz niżej)
│           └── docs/           # materiały źródłowe (PDF, notatki z nagrania VR), baza wiedzy Moodle
```

Nowa misja zmienia **tylko swój folder**. Jedyny wyjątek: promocja minigry do `blocks/` (sekcja 7).

**Grafiki:** wrzucaj do `assets/` oryginały PNG/JPG bez ręcznej optymalizacji. Ładuj je przez `import.meta.glob` z zapytaniem `{ w: '1024', withoutEnlargement: 'true', format: 'webp' }` (wzór: `mission_01_petrolog/minigames/socialAssets.ts`) — `vite-imagetools` skaluje je i konwertuje do WebP podczas budowania. Bez tego zapytania plik trafia do paczki SCORM w pełnym rozmiarze (PNG z generatora to ~2 MB na obrazek).

## 3. Konwencje (wspólne dla wszystkich misji)

Implementuje je silnik raz. Scenariusz ich nie opisuje — zakłada je.

| Obszar | Konwencja |
|---|---|
| Start misji | połączenie przychodzące → dialog wprowadzający z BYTE_MASTEREM → sekwencja BIOS → pulpit. Rozmowa intro „przenosi się" do logu czatu na prawym monitorze (silnik zasiewa ją z `intro.dialogue`). Gdy rozmowę zaczyna gracz (np. „ZNOWU TY?” w M7), jego pierwsza kwestia idzie do `intro.playerOpening` — gracz ją wysyła, zanim BYTE_MASTER cokolwiek napisze. |
| Wypowiedź gracza | w webie: przycisk odpowiedzi w panelu czatu (zastępuje rzut kostką 3D z VR); treść to linia z VR; klik = echo, **nigdy** nie otwiera aplikacji |
| Czat = rozmowa, nie launcher | kliknięcie w czacie nie otwiera aplikacji; mentor nie podaje aplikacji do otwarcia; kolejny kafelek odblokowuje się + podświetla po kwestii gracza, a gracz klika go sam |
| Prowadzenie do celu | badge `1` + poświata uwagi (`highlightTile`) na ikonie następnego etapu; ikony nieodblokowane są ukryte |
| Losowa kolejność opcji | każdy wybór wyświetla opcje w losowej kolejności (`useShuffled` / `shuffled` z `engine/core/shuffle.ts`), żeby gracz nie zgadywał odpowiedzi po pozycji. Kolejność losuje się raz przy zamontowaniu aplikacji (zostaje po zamknięciu okna), a od nowa przy powtórce misji. Klocki z katalogu tasują same; minigra misji używa tych samych funkcji |
| Naprowadzanie na odpowiedź | od M2 wzwyż informację o poprawnej odpowiedzi niesie **treść** (mentor w czacie, OSINT, materiały) — misja jest sprawdzianem czytania ze zrozumieniem. Odpowiedzi nie zdradza **interfejs**: brak „DOBRY WYBÓR!” i oceny zaraz po wyborze (wyjątek: samouczek M1), brak stałej kolejności opcji. Mostki z mentorem trzymają się wierności VR |
| Tempo | BYTE_MASTER „pisze" (animacja) z delayem; rozmowa z NPC (`DialogueTree`) też ma delay i wskaźnik pisania (rozmowa telefoniczna) |
| Ekrany aplikacji | jeden kafelek = jedna aplikacja; kroki w środku to sekwencyjne pełne ekrany (bez zakładek/cofania), z krótkim ekranem ładowania `ModuleLoader` między nimi |
| Przejście dalej | przycisk „dalej" wyszarzony, dopóki krok nie spełnia kryterium ukończenia |
| Podpowiedzi | po bezczynności (hook `src/engine/hooks/useIdleHint.ts`, progi w `core/idleHints.ts`): T1 subtelna (pulsuje `WSKAZÓWKA [?]` i następny kafelek), T2 wyraźna (otwiera się pasek podpowiedzi operacyjnej z tekstem ogólnym, zależnym od stanu). Domyślnie 20 s / 45 s; misje 2–4 mają 30 s / 90 s w `mission.idleHints` (`{ t1Ms, t2Ms }`, `t2Ms: null` = bez T2, `false` = wyłączone). Zerowane aktywnością gracza i postępem gry; wstrzymane podczas intro, modali, przeskoku czasu i granego mostka |
| Dźwięki | stały zestaw: klik, sukces, błąd, powiadomienie, alarm (`soundEffects.ts`) |
| Układ ekranu | lewy monitor = pulpit i okna, prawy monitor = czat BYTE_MASTER |
| Przeciąganie z VR | w webie: drag & drop **lub** klik kafelka (decyzja per klocek, nie per scenariusz) |
| Hak przeciągania | `usePointerDrag` (`engine/components/usePointerDrag.tsx`, czysta logika w `engine/core/pointerDrag.ts`): przeciąganie zdarzeniami wskaźnika (mysz i dotyk, także z lewego ekranu na prawy monitor — jeden dokument) z „duchem” przy kursorze (`DragGhost`: domyślnie wierna kopia przeciąganego elementu w jego prawdziwym rozmiarze, trzymana za ten sam punkt chwytu — migawka z chwili wciśnięcia, więc przyciemnienie źródła przez `draggedId` jej nie dotyczy; `children` to tylko zapas, gdy migawki nie ma), podświetleniem stref upuszczania (`zoneRef`, `isDropTarget`, `isOver`) i callbackami `onDrop` / `onTap` (klik = alternatywa przeciągnięcia, wołaj go zamiast `onClick`) / `onCancel`. Stan zostaje w komponencie (pamięć stanu aplikacji). M2 (`WormBuilderApp`) ma własną, starszą kopię — nie jest przepięty |
| Nagłówek aplikacji | `AppHeader` (`engine/components/AppHeader.tsx`): duży tytuł aplikacji + pasek **ZADANIE** z bieżącym poleceniem; polecenie zmienia się z krokiem minigry |
| Elementy do wyboru | `ChoiceZone` + `ChoiceTile` (`engine/components/ChoiceZone.tsx`): wszystko, co gracz wybiera, stoi w przerywanej ramce z etykietą „▼ WYBIERZ…”; kafel ma znacznik (kółko/litera) i stany `idle/selected/correct/wrong/dimmed`. Karty informacyjne nie mają ramki przerywanej ani reakcji na najechanie |
| Karty na dużym ekranie, wiersze na prawym | wybór na lewym, dużym ekranie ma postać **kart** w siatce (`ChoiceCardGrid`: wyśrodkowany tytuł, opis pod spodem, znacznik w rogu), a wybór na prawym monitorze (`SideMonitor`/`SidePanel`) — **wierszy** (`ChoiceRows`: kolumna kafli, znacznik po lewej, tekst w jednej linii); oba w `engine/components/ChoiceZone.tsx`. Wyjątek: odpowiedzi w **rozmowie** (`DialogueTree`) to zawsze wiersze, także na dużym ekranie — rozmowa czyta się naturalnie w kolumnie. Gdy rozmowa w minigrze używa kart (M5, `VishingApp`), daje im `size="sm"` — niskie karty bez minimalnej wysokości, żeby nad nimi było widać dialog |
| Przycisk i panel prawego monitora | `ConfirmButton` i `SidePanel` (`engine/components/`): przycisk „dalej/zatwierdź” w kolorze akcentu (wyszarzony, gdy krok niekompletny) oraz panel prawego monitora (nagłówek, przewijalna treść, stopka) z propsem `accent`. Używane w `SideMonitor` przez minigry M1 i M2 |

## 4. Trzy poziomy oceny

Każda **oceniana decyzja** ma jeden z trzech poziomów. Silnik na ich podstawie liczy wynik — klocek/minigra nie liczy punktów sama.

| Poziom | Punkty | BTC | Przebieg |
|---|---|---|---|
| `ideal` | pełne (100%/N) | pełna część nagrody | płynny postęp |
| `suboptimal` | część punktów | ułamek kary BTC | gra toczy się dalej; błąd omawiany w debriefie |
| `critical` | 0 | pełna kara BTC | **przerwanie**: ekran „ZOSTAŁEŚ WYKRYTY!" + modal powtórki |

Zasady liczbowe (silnik, nie scenariusz):
- `maxScore = 100`, rozłożone równo na `N` ocenianych decyzji (udział decyzji `= 100/N`).
- Nagroda `BTC = (wynik% / 100) × rewardBtc`, skalowana liniowo.
- Próg zaliczenia SCORM `= passingScore` (domyślnie 70%), mapowany na `cmi.success_status`.
- Scenariusz podaje **tylko poziom każdej opcji**. Punkty i kary wylicza silnik z `N` i `rewardBtc`.

## 5. Kontrakt klocka i minigry

Najważniejsza część. Każdy element etapu — klocek z katalogu lub minigra misji — spełnia **ten sam kontrakt**, więc silnik obsługuje je jednakowo.

Element **dostaje** (props):
- `config` — dane z `mission.ts` (opcje, teksty, parametry minigry).
- `onDecision(record)` — zgłasza ocenianą decyzję: `{ num, question, answer, tier, feedback }`. Silnik przelicza na punkty, zapisuje do debriefu, a przy `critical` odpala ekran wykrycia.
- `onComplete()` — zgłasza ukończenie etapu bez oceny (np. przerywnik). Silnik odblokowuje następny etap.
- `stage?: { id, ready, completed }` — bieżący etap aplikacji (brak w aplikacji bez etapu, np. czat). Potrzebny tylko w aplikacji z kilkoma etapami (niżej).

Element **nie robi** samodzielnie: nie liczy punktów, nie odblokowuje ikon, nie pisze wiadomości BYTE_MASTERA, nie dotyka SCORM. To wszystko należy do silnika i do definicji etapów.

Stan między etapami (co wybrano wcześniej) element czyta z `customState`, nie z własnych pól store'a.

**Zamknięcie etapu (mostek do następnego).** Gdy element woła `onComplete()`, silnik gra `StageCompletion` z definicji etapu jako **rozmowę mostkującą**. Dane (nie kod):
- `conversation: ConversationBeat[]` — skrypt rozmowy 1:1 z VR, naprzemiennie:
  - `{ from: 'byte_master', text }` — kwestia mentora: pojawia się po jednej, z animacją „pisze" i delayem (2 s);
  - `{ from: 'player', id, label }` — kwestia gracza: przycisk w czacie; klik wysyła echo i przesuwa rozmowę, **nic nie otwiera**;
  - `{ from: 'time_jump', label?, sublabel?, durationMs?, clockFrom?, clock? }` — **przeskok czasu**: pełnoekranowa nakładka `TimeJump` na pulpicie pokazująca **lecący zegar**. Używaj go, gdy VR mówi o czekaniu na reakcję ofiar (np. „poczekajmy, aż rybka chwyci haczyk”) — to sposób pokazania „czekania”, nie nowa treść. Mostek czeka na koniec animacji (domyślnie 3 s), potem gra dalej. **Z `clock`** (godzina docelowa, np. `'06:02'`) nakładka pokazuje tarczę analogową i duży cyfrowy odczyt, który przewija się od `clockFrom` do `clock` krzywą przyspieszenia i zwalniania przez `durationMs` (czas płynie zawsze w przód, także przez północ: `22:15 → 06:02`; co godzinę cichy tyk, przy `prefers-reduced-motion` zegar od razu stoi na godzinie docelowej). `clockFrom` (godzina startowa, `HH:MM`) jest opcjonalne: gdy go brak, start to bieżący `systemTime` pulpitu (godzina z poprzedniego przeskoku z `clock`), a gdy i tego brak, 3 h przed `clock`. Po zniknięciu nakładki `clock` ustawia zegar systemowy pulpitu (`systemTime` w `useMissionStore`; nagłówek pulpitu pokazuje „data godzina”). **Bez `clock`** jest sama wirująca tarcza, bez cyfr, a zegar pulpitu się nie zmienia; `clockFrom` bez `clock` jest ignorowane. `label` i `sublabel` to opcjonalny, mały podpis pod zegarem — **silnik nie dopisuje własnych tekstów** (żadnego „mija kilka godzin”); gdy `clock` pokazuje godzinę, nie powtarzaj jej w `label`. Stan: `timeJump` i `endTimeJump()` w `useMissionStore`; nakładkę renderuje `Desktop`; czysta logika zegara w `engine/core/clock.ts`.
- `unlockIcons` + `badges` + `highlightTile` — stosowane **dopiero po ostatnim beacie** rozmowy. Kafelek odblokowuje się więc wtedy, gdy gracz napisze do mentora, co ma zrobić.
- `unlockDelayMs` — opóźnienie tych odblokowań, badge i podświetlenia. Domyślnie **3000**, gdy mostek zawierał beat `time_jump` (gracz ma zauważyć, że „coś się wydarzyło”), inaczej 0. Gdy był przeskok czasu, odstęp liczy się od **zniknięcia nakładki przeskoku**, a nie od końca mostka: czas, który minął na kolejnych kwestiach mentora po przeskoku, jest odjęty (kafelek zapala się ok. 3 s po przeskoku, nie 3 s po ostatniej kwestii). Bez przeskoku liczy się od końca mostka. Powtórka misji czyści trwający przeskok i oczekujące odblokowanie. W testach opóźnienie skaluje `__setBridgeDelayForTests` (0 = bez czekania); beat `time_jump` wymaga w testach wywołania `endTimeJump()` (jak koniec animacji w UI).
- `incomingCall: { appId, label }` — baner „POŁĄCZENIE PRZYCHODZĄCE: …” na pulpicie (np. telefon od szefa IT ofiary w M4). Klik otwiera aplikację `appId`; baner gaśnie, gdy jej etap zostanie zaliczony. Pulpit nie zna żadnej misji — tekst pochodzi wyłącznie z danych etapu.
- `sound` — dźwięk na koniec mostka.

**Rozmowa przy otwarciu aplikacji (`StageDefinition.openingConversation?: ConversationBeat[]`).** Mentor czasem mówi coś „w trakcie” pracy w aplikacji (np. opisuje, czego gracz ma szukać), a minigra nie może pisać wiadomości mentora. Wtedy etap ma `openingConversation`: te same beaty co mostek (kwestie BM z animacją „pisze” i opóźnieniem, kwestie gracza jako przyciski, także `time_jump`), grane w czacie na prawym monitorze, gdy gracz **pierwszy raz** otwiera aplikację etapu. Zasady brzegowe:
  - gra się **raz na rozgrywkę**: zamknięcie i ponowne otwarcie aplikacji jej nie powtarza; powtórka misji (`retryFromChoices`, `retryFromScratch`, `loadMission`, `resetGame`) ją resetuje (`playedOpenings`);
  - nie odblokowuje niczego i nie gra dźwięku końcowego (nie ma `unlockIcons`/`badges`/`highlightTile`);
  - **trwający mostek lub przeskok czasu** nie jest przerywany: rozmowa trafia do kolejki (`queuedOpenings`) i gra po jego końcu, także gdy gracz zdążył wyjść z aplikacji; kilka oczekujących gra po kolei;
  - gdy gracz **zaliczy etap w trakcie rozmowy**, jej niezagrana reszta gra przed mostkiem etapu (nic nie ginie, nic się nie dubluje);
  - rozmowa czeka na kliknięcie kwestii gracza tak samo jak mostek; etap zaliczony w międzyczasie pomija rozmowę z kolejki.
  - Dwie kwestie gracza pod rząd (w mostku lub w rozmowie przy otwarciu) są obsługiwane: po kliknięciu pierwszej od razu pojawia się druga.

Zasady: BYTE_MASTER nie ma dostępu do komputera gracza, więc **nie podaje aplikacji do otwarcia** — mówi, co zrobić, a gracz sam klika podświetlony kafelek. Mostek bez dialogu w scenariuszu dostaje krótką kwestię spójnikową gracza (to ona odblokowuje kolejny kafelek). Rozmowa wielobeatowa (np. meldunek: gracz→mentor→gracz→mentor) odwzorowuje scenariusz 1:1.

**Pamięć stanu aplikacji (zasada silnika, dotyczy wszystkich misji).** Aplikacja na pulpicie HACKERS.OS pamięta, gdzie gracz skończył. Gracz może w każdej chwili wyjść na pulpit krzyżykiem **X** w prawym górnym rogu terminala (jak zamknięcie okna w systemie), a po ponownym otwarciu wraca do tego samego miejsca — także do aktywności już zaliczonej, której nie musi robić od nowa. Realizuje to silnik, nie minigra:
- `AppHost` (`registry/appRegistry.tsx`) trzyma każdą aplikację otwartą w tym podejściu zamontowaną (`openedApps`) i tylko ją ukrywa. Zwykły `useState` w klocku/minigrze wystarcza — **nie resetuj stanu przy zamknięciu, nie przenoś go do store'a „na zapas” i nie montuj aplikacji warunkowo poza `AppHost`**.
- Ponowne `onComplete()` w zaliczonym etapie (`completedStages`) tylko zamyka okno — mostek, punkty i odblokowania nie powtarzają się.
- Stan czyści wyłącznie powtórka misji (`retryFromChoices`, `retryFromScratch`, `loadMission`), która zmienia `appRunId`.
- Minigra nie dokłada własnego „zamknij, zacznij od nowa”. Własny przycisk powrotu może jedynie wołać `closeApp()`.

**Kilka etapów w jednej aplikacji.** Etap ma `appId`; kilka etapów może mieć ten sam `appId` (M6: `jammer_pair` → … → `jammer_wifi` → … → `jammer_freq` → `jammer_alert`), a między nimi grają etapy innych aplikacji. Jedna aplikacja = jeden komponent i jeden `config` (`blocks[appId]`); minigra sama przełącza ekrany wg etapu.
- **Bieżący etap** aplikacji to pierwszy jej etap (w kolejności `stages[]`) spoza `completedStages`; gdy wszystkie są zaliczone — ostatni. `onComplete()` zamyka bieżący etap (`currentAppStage`, `core/appStage.ts`).
- **Gotowość.** Pierwszy etap aplikacji jest gotowy zawsze (kafelek odblokowany = etap dostępny). Kolejny — gdy jego `id` jest w `unlockedIcons`: mostek poprzedniego etapu wpisuje go w `completion.unlockIcons` (np. `unlockIcons: ['jammer_wifi'], badges: { jammer: 1 }, highlightTile: 'jammer'`). Zanim kolejny etap jest gotowy, `onComplete()` działa jak ponowne `onComplete()` zaliczonego etapu (tylko zamyka okno) — minigra pokazuje wtedy ekran czekania. `?dev=1` odblokowuje id wszystkich etapów.
- **Minigra** dostaje prop `stage: { id, ready, completed }` (reaktywnie: po odblokowaniu otwarta aplikacja się przerenderuje) albo pyta o dowolny etap hookiem `useStageStatus(stageId)` (`engine/hooks/useStageStatus.ts`) → `{ ready, completed }`.
- **`closeActiveApp: false`** w `completion` zostawia aplikację otwartą: mostek gra (np. `time_jump`), a po jego końcu w tej samej aplikacji gotowy staje się kolejny etap.
- `openingConversation` gra dla bieżącego, gotowego etapu: przy otwarciu aplikacji albo, gdy jest otwarta, zaraz po odblokowaniu etapu.
- `completeStage(id)` wołane wprost zalicza wskazany etap bez sprawdzania gotowości.

**Wykrycie bez decyzji.** Gdy porażki nie wywołuje wybór (np. upłynął czas ucieczki drona), minigra woła `useMissionStore.getState().triggerDetection(title, details)` — bez `choiceNum`. Otwiera to modal „ZOSTAŁEŚ WYKRYTY!” z powtórką (`retryFromChoices`/`retryFromScratch`); wynik, decyzje i raport się nie zmieniają (nie ma wiersza w raporcie), a powtórka i tak czyści stan. Po `isScormTerminated` modal się nie pokazuje, a powtórka jest zablokowana.

### 5.1. Pamięć wyborów: `decisionChoices`, `when`, ciąg dalszy rozmowy

Silnik pamięta, **co gracz faktycznie wybrał**, żeby treść mogła za tym podążać (zamiast zakładać ideał).
- **`DecisionReport.optionId?`** — `id` wybranej opcji. `buildReport`/`submitDecision` (`core/report.ts`), `ChoiceCards`, `DialogueTree` i `VpnRouter` (nadawca) ustawiają je same; minigra z własnym raportem dopisuje `optionId`, gdy zna wybraną opcję (decyzja złożona z kilku wyborów może je pominąć).
- **`decisionChoices: Record<number, { optionId?, answer, tier }>`** w `useMissionStore` — wypełnia wyłącznie `reportDecision` (pierwsze zgłoszenie numeru wygrywa, jak `decisionTiers`); puste na starcie (inaczej niż `playerChoices`, które startuje z ideałami z `step6`); czyści je powtórka misji. Odrzucenie przez mentora (B2) niczego tu nie zapisuje.
- **`useDecisionChoice(num)`** (z `useMissionStore.ts`) — hook dla minigier: zwraca wybór decyzji `num` albo `undefined`, gdy jeszcze jej nie zgłoszono.
- **`when?: { decision: number; optionId?: string | string[]; tier?: ChoiceOutcome | ChoiceOutcome[] }`** w każdym wariancie `ConversationBeat` (mostek `completion.conversation` i `openingConversation`). Mostek pomija beat, którego warunek nie pasuje do `decisionChoices` (brak zgłoszonej decyzji = brak dopasowania; `optionId` wymaga znanego id). Pominięta kwestia gracza nie zostawia przycisku i nie blokuje mostka. Logika: `core/beatCondition.ts` (`beatMatches`). Przykład: `{ from: 'byte_master', text: '…', when: { decision: 3, optionId: ['mail_a', 'mail_b'] } }`.
- **Warunki złożone.** `when` przyjmuje też `{ allOf: [warunek, …] }` (wszystkie pasują) i `{ anyOf: [warunek, …] }` (którykolwiek pasuje); elementy mogą być dowolnymi warunkami, także kolejnymi grupami (zagnieżdżanie rekurencyjne). Przykład „(ideał D1 lub odrzucenie D2) i wynik na progu lub wyżej”: `when: { allOf: [{ anyOf: [{ decision: 1, tier: 'ideal' }, { decision: 2, rejected: true }] }, { belowPassing: false }] }`. Przykład „decyzje 1, 2 i 4 były idealne”: `when: { allOf: [{ decision: 1, tier: 'ideal' }, { decision: 2, tier: 'ideal' }, { decision: 4, tier: 'ideal' }] }`; „którakolwiek była suboptymalna”: `when: { anyOf: [{ decision: 1, tier: 'suboptimal' }, { decision: 2, tier: 'suboptimal' }, { decision: 4, tier: 'suboptimal' }] }`. Minigry sprawdzają to samo czystą funkcją `matchesChoices(warunek, beatContextFrom(useMissionStore.getState()))` (alias `beatMatches`, `core/beatCondition.ts`).
- **Kontekst warunku.** `beatMatches(when, ctx)` przyjmuje `BeatContext = { choices, rejected?, score?, passingScore? }` (zamiast samych wyborów); `beatContextFrom(stan)` składa go ze store (`decisionChoices`, `rejectedAttempts`, `score`, `mission.passingScore`). `resolveBotnetOutcome` (M2) i `c2StartInfo` (M4) biorą go jako opcjonalny trzeci argument, a komponenty podają wynik i odrzucone próby ze store.
- **`rejected` w warunku decyzji.** `{ decision: 3, rejected: true }` pasuje, gdy decyzja 3 miała ≥1 próbę odrzuconą przez mentora (B2); `rejected: false` — gdy nie miała żadnej. Łączy się z `optionId` i `tier`.
- **Warunek wyniku `{ belowPassing: boolean }`.** `true` pasuje, gdy wynik wyświetlany graczowi jest poniżej progu zaliczenia misji (`passingScore`, domyślnie 70; to samo porównanie co `scormStatus`), `false` — gdy jest na progu lub wyżej. Działa samodzielnie i jako element `allOf`/`anyOf`, np. `when: { allOf: [{ decision: 2, rejected: true }, { belowPassing: false }] }`. Wynik liczy się w chwili sprawdzania warunku (przy mostku końcowym to wynik po wszystkich decyzjach). Bez podanego wyniku w kontekście `belowPassing` nie pasuje.
- **Gdzie jeszcze działa `when`.** W raporcie: `NegotiationTurn.when` (tura transkryptu negocjacji pokazywana tylko, gdy pasuje; „TURY: N” liczy widoczne) i `DebriefChoiceItem.answerVariants` (zob. niżej). Dane JSON niosą je bez zmian.
- **`hideLiveScore?: boolean`** w `mission` (meta): ukrywa `WYNIK` (%, zielony/czerwony wg progu) i `BTC` w dolnym pasku pulpitu (`Desktop.tsx`; na bardzo wąskich ekranach `hidden sm:flex` i tak ukryte) w trakcie gry (ustawione w M2–M4); gracz widzi wynik dopiero w raporcie pooperacyjnym. M1 (samouczek) zostawia widoczny.
- Nie ma szablonów tekstu `{{choice:…}}`; istniejące klucze `customState` (`m3_plan`, `m4_mail`) zostają.
- **Ciąg dalszy rozmowy (`DialogueTree`).** Odpowiedź wybrana w węźle bez `decisionNum` zapisuje się jako `followUps` ostatniej ocenianej decyzji tej rozmowy (`appendFollowUp(num, reply)` w store, `PlayerChoiceRecord.followUps`). Raport pooperacyjny pokazuje je pod odpowiedzią jako „→ odpowiedź”.
- **Treść podpowiedzi zależna od wyboru.** `step6.choices[].answerVariants?: { when: BeatCondition; answer: string }[]`: „LEPIEJ” bierze `answer` pierwszego wariantu, którego `when` pasuje (wybory, odrzucone próby i wynik z chwili raportu), a gdy żaden — statyczne `answer`. Przykład w JSON: `"answerVariants": [{ "when": { "decision": 2, "tier": "critical" }, "answer": "…" }]`.
- **Przebieg negocjacji zależny od odpowiedzi.** Tury `negotiationTranscript` mogą mieć `when`; raport pomija niepasujące. Tury bez `when` pokazują się zawsze (stare dane działają bez zmian), więc warianty (np. po uległości gracza) dopisuje się jako dodatkowe tury z warunkiem.
- **Raport: najpierw omówienie, potem podsumowanie.** `DebriefApp` otwiera się ekranem omówienia: jedna decyzja na raz (`DECYZJA N Z M · TYTUŁ`), „TWÓJ WYBÓR”, przy wyborze słabszym niż idealny „CO BYŁO ŹLE” (feedback wybranej opcji) i „LEPIEJ” (odpowiedź idealna), potem lekcja atak/obrona obok siebie; przyciski `WSTECZ`/`DALEJ`. Tytuł decyzji (`step6.choices[].title`) zastępuje pytanie z ekranu, także na liście w podsumowaniu; bez tytułu raport pokazuje pytanie. Przy idealnym wyborze nie ma osobnego uzasadnienia — od tego jest lekcja. Format tekstów: `mission-standard.md`, „Raport końcowy”. Bez wyniku, BTC, powtórki i wyjścia do Moodle — te są dopiero w podsumowaniu (`PRZEJDŹ DO PODSUMOWANIA` po ostatniej decyzji). Na raporcie nie ma przycisku `WSKAZÓWKA` ani podpowiedzi po bezczynności (`useIdleHint`). Krok omówienia to stan Reacta, więc zamknięcie i ponowne otwarcie raportu wraca do tego samego miejsca.
- **Raport a wybór niżej niż ideał.** Gdy ostateczny poziom decyzji nie jest `ideal`, raport pokazuje „Co było źle:” (feedback wybranej opcji) i „LEPIEJ” z tekstem idealnej odpowiedzi (`step6.choices[].answer`), a podpisy lekcji to „Atak — jak działa lepszy wybór:” i „Obrona — co robisz w pracy:” (tekst lekcji opisuje wariant idealny); przy `ideal` jest „Atak — jak to zadziałało:” i ta sama obrona, bez „co było źle”.

## 6. Katalog klocków (z M3/M4)

Tylko klocki, które **już się powtarzają** w istniejącym kodzie. Katalog rośnie przyrostowo (sekcja 7), nie projektujemy go z góry pod 10 misji.

| Klocek | Interakcja | Dane w `config` | Wynik |
|---|---|---|---|
| `ChoiceCards` | wybór 1 z N kart z opisem | `question`, `options[]` z `{label, desc, tier, feedback}` | `onDecision` z wybraną kartą |
| `DialogueTree` | rozmowa z NPC, węzły z opcjami | `nodes[]` z `{incoming, options[], nextNode, decisionNum?}` | `onDecision` per węzeł oceniany (zawsze per węzeł, bez trybu agregującego), odpowiedzi z węzłów bez `decisionNum` jako ciąg dalszy ostatniej decyzji (poniżej), `onComplete` na końcu |
| `Configurator` | suwaki + przełączniki, ocena z funkcji | `controls[]`, `evaluate(state) → tier` | `onDecision` z oceną konfiguracji |
| `PoolSelect` | zaznacz właściwe z puli (cele / śmieci / pułapki) | `items[]` z `{label, role}`, `targetRole` | `onDecision` z trafnością zestawu |
| `VpnRouter` | dopasowanie oktetów IP (+/- lub asysta AI) pod reguły sieci, opcjonalnie wybór nadawcy | płasko (M2): `initialIp`, `targetIp`, `allowedIps[]`, opcjonalny `decisionNum`; zagnieżdżone: `vpn: {…}` + `sender: {decisionNum, question, options[], confirmLabel?, includeIpInAnswer?}`, `sendLoaderLabel?`, `timeJump?` | krok IP bez `decisionNum` to bramka (zły adres blokuje bez kary, bez raportu); `sender` = jedna decyzja (`answer` = `IP + nadawca` przy `includeIpInAnswer`); po wysyłce `onComplete`, przeskok czasu tylko gdy podano `timeJump` (domyślnie gra go mostek) |
| `ScratchMatrix` | zdrapka: kursorem odsłania grafikę pod maską, segmentowy pasek i podpisy części zapalają się z postępem | `ScratchMatrixConfig`: `heading`, `revealThreshold`, `segments`, `variants{id: MatrixVariant}`, `doneMessage`, `hint`, `barColor?`, `maskColor?`; `MatrixVariant`: `programName`, `image` (format misji), `imageAlt`, `parts[]`, `barColor?` | fragment ekranu minigry (nie samodzielny etap): props `config`, `variant`, `accent`, `done`, `onRevealed` (raz, przy 100%), `renderImage(variant)` (misja rysuje grafikę swoim `ImageSlot`); bez oceny |
| `DroneFlight` (`blocks/drone/`) | dron: aktywacja (`AKTYWUJ`), panel (`PRZYGOTUJ DO WYLOTU`), ładunek przeciągnięty (albo kliknięty) na drona, plan miasta z numerowanymi pinami, lot z paskiem postępu; statusy w nagłówku (`STOI W POKOJU HAKERA` → `CZEKA NA ŁADUNEK` → `CZEKA NA WSPÓŁRZĘDNE` → `LECI Z WYSOKĄ PRĘDKOŚCIĄ`) | `DroneFlightConfig`: `title`, `subtitle`, `droneStats{model, video, speed, connection}`, `statuses{idle, awaitingPayload, awaitingCoordinates, flying}`, `texts{activateLabel, prepareLabel, confirmLabel, payloadDragHint, payloadAttaching, flightCaption, loaders.activate, tasks{activate, payload, map}}`, `address{decisionNum, question, options[]}` (opcje = piny po `id`), `mapLocations[]` z `{id, number, address, district?, x, y, tier}` (x, y w % planu); config misji rozszerza go własnymi polami | fragment aplikacji misji: props `config`, `onDecision`, `accent`, `icon?`, `renderPayload()` (ładunek misji, też duch przy kursorze), `renderMapImage?()` (grafika planu z assetów misji; `null` = plan wektorowy), `renderArrived(ctx)` (część misji po przylocie; `ctx = {locationId, accent, screen(task, body), loading(label, onDone)}` — ekran z nagłówkiem drona i ZADANIEM misji). Pin przez `submitDecision` (`optionId`, B2 `reject`, `critical` z `failTitle`/`failText` blokuje plan bez lotu); `onComplete` woła misja

`ChoiceCards` pokrywa dziś 5 decyzji w M4 i część M3 — to pierwszy kandydat do wydzielenia. Intro BYTE_MASTERA i negocjacje to `DialogueTree`. `VpnRouter` obsługuje tunelowanie IP w M2 i M4. `ScratchMatrix` (M3 //BAZA_WIRUSÓW, M4 S02) liczy postęp w `core/matrixLogic.ts` (czysta logika, testy w `tests/matrixLogic.test.ts`). `DroneFlight` to wspólna część drona M3 (//DRON: CONDOR MIT63, ładunek: koperta, po przylocie kamera nad parkingiem i D6) i M6 (ładunek: zakłócacz, po przylocie dach hotelu); część po przylocie to komponent misji z własnym `useState` zwracany z `renderArrived` (żyje pod klockiem w `AppHost`, więc pamięta stan), lot i statusy w `blocks/drone/droneFlightLogic.ts` (testy w `tests/droneBlock.test.tsx`).

Wspólne pomocniki minigier (nie klocki):
- `core/report.ts`: `buildReport(decision, option, overrides?)` → `DecisionReport` (`decision` = `{decisionNum, question}`, `answer` = `reportAnswerOf(option)` = `reportAnswer ?? label`, `overrides` nadpisuje `tier`/`feedback`/`answer`), typ `ReportableOption` (`ChoiceOption` + `reportAnswer?`).
- `components/ModuleLoader.tsx`: `LOADER_MS` (1700) i `LOADER_LONG_MS` (2000), czasy ładowania między ekranami.
- **Pola szablonu** (M6 układanka regulaminu, M7 logotypy banków w polach `BANK`): elementy z puli stawia się w nazwanych polach. Czysta logika w `core/slotPlacement.ts`: `SlotPlacement<S>` (pole → id elementu), `placeInSlot(placement, itemId, slotId, fits?)` → `{ ok: true, placement, displaced? } | { ok: false }` (brak `fits` = każdy element pasuje; zajęte pole wypiera poprzedni element do puli; element z innego pola przenosi się), `clearSlot`, `placedIds`, `slotOfItem`, `isPlacementComplete(placement, slotIds)`. Stan i obsługa w `hooks/useSlotBoard.ts`: `useSlotBoard({ slotIds, fits?, locked?, bounceMs? })` → `placement`, `selectedId`, `bounceSlot`, `warning`, `complete`, `onBoard`, `isOnBoard`, `drag` (`usePointerDrag`), `tryPlace`, `handleSlotClick` (z zaznaczeniem wstawia, bez zaznaczenia zdejmuje element z zajętego pola), `toggleSelect`, `reset`. Dźwięki: klik, sukces przy komplecie, błąd przy odbiciu (1,1 s). Hook nic nie rysuje — pulę, pola i tekst ostrzeżenia rysuje misja.
- **Przenoszenie danych między dwiema stronami** (M5 //ROZMOWA, M7 //SCAM): wartości przechwycone po lewej (login, hasło, kod SMS) przenosi się do pól o tym samym id po prawej, przeciągnięciem albo klikiem wartości i pola. Czysta logika w `core/fieldTransfer.ts`: `canTransfer(sourceId, ctx)`, `transferOutcome(sourceId, targetId, ctx)` → `'placed' | 'mismatch' | 'ignored'` (`ctx = { active, filled, ready?, matches? }`), `fillField`, `allFilled`, `nextTypewriterStep`, `TYPEWRITER_TIMINGS` (150 ms na znak, 1000 ms przed pierwszym polem, 1400 ms przed kolejnym). Pisanie znak po znaku: `hooks/useTypewriterFields.ts`, `useTypewriterFields(values, sequence, timings?)` → `shown(id)`, `isTyped(id)`, `typedLen`, `sequenceTyped`, `reset()`; `sequence` to pola aktywne w kroku (pusta = pauza), przerwanie nie psuje postępu, dopisane pole nie startuje od nowa. Stan i wygląd: `components/TransferField.tsx`, `useFieldTransfer({ active, ready?, matches?, bounceMs?, mismatchWarning?, selectFirstWarning?, onPlaced? })` → `filled`, `isFilled`, `isActive`, `selectedId`, `bounceId`, `warning`, `drag`, `canUse`, `attempt`, `toggleSelect`, `targetClick`, `clearSelection`, `reset`; komponenty `TransferSource` (bursztynowe źródło, kursor przy pisaniu, nazwa „Przenieś: …”), `TransferTarget` (niebieskie przerywane pole, wypełnione zielone z ptaszkiem) i `TransferGhost`. Złe pole = odbicie i ostrzeżenie bez kary, klik pustego pola bez zaznaczenia = podpowiedź (domyślne teksty z M5). Pola obu stron mają tę samą minimalną wysokość i brak zewnętrznych marginesów, więc stoją na jednej wysokości. Kolejna ofiara (M7): `reset()` obu haków albo nowy `key` komponentu.
- Grafiki misji (`ImageSlot`, `siteAssets.ts` z `import.meta.glob`) zostają w folderze misji: wspólny glob wciągnąłby assety wszystkich misji do każdej paczki SCORM.

### 6.1. Porażka i odrzucenie wyboru: `failTitle`, `failText`, `reject`

Reguła właściciela (D-06): `critical` tylko gdy gracz zostaje **wykryty** albo operacja **nieodwracalnie się nie udaje**. Gdy wybór jest zły, ale nikt nas nie wykrył, mentor odrzuca go (B2) zamiast palić operację.

- **`failTitle?: string`** (opcja `critical`): tytuł modala porażki, gdy „ZOSTAŁEŚ WYKRYTY!” nie pasuje (np. `TRANSAKCJA ODRZUCONA`, gdy operacja się nie udała, a nikt nas nie namierzył). Domyślnie `ZOSTAŁEŚ WYKRYTY!`.
- **`failText?: string`** (opcja `critical`): wyjaśnienie w modalu zamiast `feedback`, gdy `feedback` pisany do raportu nie wystarcza jako „co poszło nie tak”.
- **`reject?: { mentorLine: string }`** (dowolna opcja, zwykle `suboptimal`/`critical` bez wykrycia): zatwierdzenie takiej opcji nalicza karę za próbę (wg `tier`, `penaltyForTier`), ale **nie zamyka decyzji** (brak `decisionTiers[num]`, brak `completeStage`, brak modala). Gracz widzi kwestię BYTE_MASTERA przy opcjach (`MentorRejectNotice`) i w czacie z mentorem (plakietka na czacie), a odrzucona opcja jest zablokowana. Kolejny wybór idzie normalną drogą `reportDecision`.
- Punktacja: wynik = max − Σ kar z `decisionTiers` − Σ kar za odrzucone próby; każda odrzucona próba kosztuje pół udziału decyzji (jak `suboptimal`), niezależnie od `tier` opcji; łączna kara za jedną decyzję nie przekracza jej udziału (`decisionPenalty` w `core/scoring.ts`, tyle co `critical`). Raport pooperacyjny pokazuje ostateczny wybór i „Najpierw: X — odrzucone przez BYTE_MASTERA”, a pod spodem (mniejszym, wyciszonym tekstem) `feedback` odrzuconej opcji (`RejectedAttempt.feedback`, `DecisionRejection.feedback`; `buildRejection` i klocki wypełniają je z opcji). Stan (`rejectedAttempts` w store) czyści powtórka, zamknięcie aplikacji go zachowuje. Odrzucenie nie jest osobną decyzją (`reportedDecisions` liczy tylko ostateczny wybór).
- Dane misji: `{ id: 'keylogger', label: 'KEYLOGGER', tier: 'suboptimal', feedback: '…', reject: { mentorLine: 'Keylogger nie zrobi botnetu. Wybierz inaczej.' } }`.
- Dopasowanie po **`id` opcji**, nie po tekście: `RejectedAttempt.optionId` / `DecisionRejection.optionId` (z `buildRejection` i `submitDecision` bierze się z `option.id`); `answer` zostaje tylko do raportu (`reportAnswer ?? label`). Blokada karty: `isRejected(attempts, option.id)`; ta sama opcja odrzucona drugi raz jest ignorowana. Przy decyzji z kilkoma ekranami wyboru (nazwa dysku i podpis) komunikat zawęża `useRejectedAmong(num, options)` / `scopeAttempts`.
- Liczniki i plakietki raportu: decyzja z odrzuconą próbą i ostatecznie idealnym wyborem liczy się jako „DOBRE” (`countedTier` w `core/scoring.ts`), zgodnie z obniżonym wynikiem; jej plakietka to „[IDEALNY PO POPRAWCE]” (w tonie „dobrego”, nie zielonym „IDEALNY WYBÓR”). Przy każdym „Najpierw: X — odrzucone przez BYTE_MASTERA” raport dopisuje „(−N PKT)” — faktycznie odjętą karę próby (pół udziału decyzji, ucięte limitem udziału po karze za poziom końcowy; liczba całkowita lub jedno miejsce po przecinku; próba w całości ścięta limitem — bez dopisku). Gdy jakakolwiek decyzja miała odrzuconą próbę, pod licznikami stoi zdanie „Odrzucona próba kosztuje połowę punktów za decyzję.” Wynik bez zmian.
- Modal porażki: nagłówek nad tytułem to „OPERACJA SPALONA” tylko przy domyślnym tytule; przy własnym `failTitle` jest neutralny („OPERACJA PRZERWANA”).
- Obsługa: `ChoiceCards`, `DialogueTree`, `ChoiceCardGrid` i `ChoiceRows` (prop `decisionNum`), `VpnRouter` (nadawca: `VpnSenderOption.reject`). Minigra z własnym ekranem wyboru używa `submitDecision(decision, option, { onDecision, rejectDecision })` z `core/report.ts`: gdy zwróci `'rejected'`, zostaje na ekranie wyboru i czyści zaznaczenie. `buildReport` sam przenosi `failTitle`/`failText`.
- Oceny wyliczane (nie opcje z listy), M4: `PasswordConfig.rejectLine?(ev)` zwraca kwestię mentora dla danej konfiguracji hasła (id = długość + zestawy, `passwordOptionId`); `NoteTile.reject` odrzuca kafelek tytułu/czasu (`buildNoteRejection`, najpierw gorszy). Bez tych pól ocena idzie zwykłą drogą (`critical`).

## 7. Jak rośnie katalog (reguła dwóch)

Dla każdej interakcji nowego scenariusza:
1. Pasuje klocek z katalogu → podaj mu `config`.
2. Nie pasuje → napisz minigrę w `scenarios/mission_XX/minigames/` wg kontraktu z sekcji 5.
3. Podobna minigra pojawia się **drugi raz** → przenieś ją do `blocks/` i uogólnij `config`.

Minigra zostaje w folderze misji, dopóki służy jednej misji. Nie uogólniamy „na zapas".

## 8. Wzorzec B vs legacy (A) — legacy wygaszone

Wszystkie misje (M1–M4) działają na **wzorcu B** (etapy + klocki/minigry). Wzorzec **A** (przebieg fabuły i dane decyzji zaszyte w store i widgetach) został z silnika usunięty: nie ma `engine/widgets/`, `transitions`, `runScenarioTransition`, maszyny stanów `chatStage` ani pól per-krok w `useMissionStore.ts`. Nie odtwarzaj go w nowych misjach. Różnice, które zostały po migracji:

| Element | A (usunięte) | B (standard) |
|---|---|---|
| Dane decyzji (opcje, punkty) | wpisane w widgetach (`VIRUSES`, `SUBJECT_OPTIONS`…) | w `blocks{}` definicji misji |
| Punktacja | każdy widget liczył kary sam (`isCritical ? 11.11 : 7.11`) | silnik z poziomu + `N` + `rewardBtc` (`reportDecision`) |
| Przebieg fabuły | `advanceMission4Story` / `transitions` zaszyte w store | `stages[]` + `completeStage` |
| Wybór 1 z N | osobne widgety o tej samej logice | jeden klocek `ChoiceCards` |
| Minigry (skaner, VPN, stacja) | w `engine/widgets/` z resztą | w `scenarios/mission_XX/minigames/`, kontrakt z sekcji 5 |
| `steps` / `step1..step5` w JSON | martwe (żaden komponent nie czytał) | nie używać — dane idą do `blocks`; z JSON zostaje `step6` (raport pooperacyjny) |

Wzorce referencyjne do kopiowania: **M4** (etapy, klocki/minigry, przepływ czatu, tempo; minigry z sekwencyjnymi ekranami, `ModuleLoader` między ekranami, zgłaszanie decyzji przez kontrakt) i **M2** (standard z `mission-standard.md`). M3 jest przeniesiona na B (`scenarios/mission_03_ol_company/`).

## 9. Tempo i „czucie komputera" (toolkit silnika)

Rzeczy dzieją się rozmyślnie wolno — gracz ma czuć, że obsługuje system. Silnik daje gotowe elementy (scenariusz ich nie opisuje, agent je podpina):

| Element | Gdzie | Zastosowanie |
|---|---|---|
| `ModuleLoader` | `engine/components/ModuleLoader.tsx` | pasek ładowania ~1 s przy otwarciu aplikacji i między ekranami minigry („pobieranie modułu", „kompilacja") |
| `TimeJump` | `engine/components/TimeJump.tsx` | narracyjny przeskok czasu przed kolejnym etapem: lecący zegar (`clockFrom` → `clock`) albo, bez godzin, wirująca tarcza; bez własnych napisów |
| Rozmowa mostka | `completeStage` → `advanceBridge` | kwestie BYTE_MASTERA po jednej, animacja „pisze" + delay 2 s; kwestie gracza jako przyciski |
| Pojawienie kafelka | `Desktop.tsx` | świeżo odblokowany kafelek wjeżdża animacją (`animate-in fade-in zoom-in`) + pulsuje (`highlightTile`) |

Minigra z akcją „komputerową" (skan, kompilacja, wysyłka, eksfiltracja) robi krótką pauzę `await setTimeout` + spinner — nigdy natychmiast.

## 10. Wiążące reguły architektury i projektowania misji

Zasady wypracowane z audytu misji oraz iteracji M4 — bezwzględnie obowiązujące każdego agenta i dewelopera:

### 10.1. Fundamentalne Reguły Architektury

1. **Cyber Kill Chain Order (Logiczny porządek operacji hakerskiej):**  
   Etapy misji muszą bezwzględnie odzwierciedlać naturalny, przyczynowo-skutkowy przebieg ataku:
   - `Rekonesans / OSINT` (rozpoznanie celu, pracownicy, infrastruktura)
   - `Uzbrojenie / Weaponization` (wybór i kompilacja exploita / robaka / ransomware)
   - `Dostarczenie / Delivery` (zamaskowanie IP przez VPN, spoofing SMTP, phishing, mailing)
   - `Egzekucja / Exploitation` (otwarcie ładunku przez ofiarę, wyzwolenie stacji)
   - `Działania na celach / Actions on Objectives` (botnet, eksfiltracja plików, szyfrowanie, negocjacje)  
   *ZAKAZ*: Nie wolno uzbrajać formularzy, przygotowywać ankiet czy wysyłać maili przed fizycznym skompilowaniem złośliwego ładunku.

2. **No Narrative Spoilers in Guidance (Czystość merytoryczna dialogu):**  
   Kwestie mentora ani gracza w oknie komunikatora (oraz w podpowiedziach T1/T2) **nie mogą** zdradzać bezpośredniej odpowiedzi ani technicznego identyfikatora nadchodzącej decyzji (np. gracz nie może pisać „podmienię jedną literę w domenie”, a mentor nie może podawać gotowego schematu nazwy pliku). Dialog ma nakreślać intencję taktyczną, zmuszając gracza do samodzielnej analizy opcji na pulpicie.

3. **Zero-Clicker Agency (Wymóg zaangażowania poznawczego):**  
   Żaden ekran aplikacji pulpitu nie może być pasywnym sekwencerem przycisków „DALEJ”. Każdy etap musi wymagać od gracza przynajmniej jednego sprawdzalnego elementu dedukcji (np. selekcja wariantu, dopasowanie tagu, analiza fragmentu tekstu, weryfikacja logów, ułożenie pipeline'u instrukcji).

4. **Mandatory Canonical Scenario Spec (Kanoniczny dokument źródłowy):**  
   Warunkiem koniecznym wdrożenia misji do kodu produkcyjnego jest obecność i zatwierdzenie pliku `src/scenarios/mission_XX/scenario.md` sporządzonego w standardzie `RedBlueTeam/docs/scenario-format.md`. Kod misji i testy są wtórne wobec specyfikacji w `scenario.md`.

5. **Kontrakt klocka VpnRouter:**  
   Gdy w konfiguracji klocka `VpnRouter` pominięty jest parametr `decisionNum`, moduł działa w trybie **aktywności nieocenianej (`Flavor` / techniczny warunek konieczny)**. Błędny dobór IP nie skutkuje karą punktową SCORM, lecz blokuje przejście dalej komunikatem błędu. Dopiero poprawne dopasowanie adresu IP odblokowuje wywołanie `onComplete()`. Gdy `decisionNum` jest podany (np. w M4), niepoprawny wybór natychmiast zgłasza decyzję `critical`.

### 10.2. Wnioski z iteracji M4 (UX i Prowadzenie Gracza)

1. **Czat to rozmowa, nie launcher.** BYTE_MASTER nie ma dostępu do komputera gracza — nie podaje aplikacji do otwarcia. Mówi, co zrobić; gracz sam klika podświetlony kafelek.
2. **Aplikacje zablokowane do kwestii gracza.** Kolejny kafelek odblokowuje się dopiero, gdy gracz napisze mentorowi, co chce zrobić (ostatni beat `conversation`). To jego „ja się tym zajmę" jest wyzwalaczem.
3. **`critical` oszczędnie.** Poziom `critical` (ekran „ZOSTAŁEŚ WYKRYTY!" + powtórka) rezerwuj na prawdziwe dekonspiracje / pułapki kończące operację (honeypot, zdradzenie celu, rażąca niespójność). Wybór słaby, ale działający = `suboptimal`: gra toczy się dalej, a werdykt pada w debriefie. Nie blokuj gracza na każdym niedoskonałym wyborze (np. słabe hasło przepuszcza dalej).
4. **Nie podpowiadaj odpowiedzi na ekranie.** Minigra nie wypisuje, które elementy są poprawne (np. nie etykietuj puli plików „cel: Freevolt"). Gracz identyfikuje cele z fikcji i wcześniejszych wskazówek mentora.
5. **Dialogi 1:1 z VR.** Kwestie w czacie (intro i mostki) przepisuj dosłownie ze scenariusza, łącznie z wymianą wielobeatową (np. meldunek: gracz→mentor→gracz→mentor). Tam, gdzie scenariusz milczy na granicy etapów, dołóż krótką kwestię-spójnik gracza (to ona odblokowuje kolejny kafelek) i oznacz ją w kodzie jako spójnik.
6. **Tempo.** Patrz sekcja 9 — loadery, przeskoki czasu, delaye. Nic nie dzieje się natychmiast.

## 11. Architektura budowania i izolacja paczek SCORM

Każda generowana paczka SCORM 2004 (`dist/scorm-mission-X.zip`) jest **fizycznie odizolowanym bundle'em**:

1. **Wirtualny moduł `virtual:active-scenario` w Vite:**
   - Podczas budowania produkcyjnego (`node scripts/package-scorm.js --mission=X`) zmienna środowiskowa `VITE_MISSION_ID` wskazuje kompilatorowi aktywny scenariusz.
   - Plugin w `vite.config.ts` importuje wyłącznie plik `index.ts` wybranej misji. Pozostałe foldery `mission_YY/`, ich minigry, pliki JSON i teksty są całkowicie pomijane i odrzucane przez mechanizm Tree-Shaking.
   - Wynikowy plik JS wewnątrz archiwum `.zip` nie zawiera żadnych danych ani logiki innych misji (ochrona przed spoilerami, brak wycieku odpowiedzi do konsoli przeglądarki, minimalny rozmiar paczki ~130–140 KB).
2. **Kontrakt wejściowy `src/scenarios/mission_XX/index.ts`:**
   Każdy scenariusz wystawia:
   ```ts
   export const scenarioDefinition: MissionDefinition = ...;
   export const scenarioApps: Record<string, React.ComponentType<any>> = ...;
   ```
   Dzięki temu silnik automatycznie podpina minigry pod kafelki i etapy.
3. **Tryb deweloperski i testy:**
   - W trybie dev (`npm run dev`) oraz testach (`npm test`), gdy `VITE_MISSION_ID` nie jest ustawiony, wirtualny moduł udostępnia wszystkie wykryte scenariusze, umożliwiając przełączanie w przeglądarce (`?mission=2`, `?mission=3`, `?mission=4`).
   - W devie można też odpalić izolację konkretnej misji: `VITE_MISSION_ID=4 npm run dev`.
4. **Wyświetlanie w Moodle (pełne okno):**
   - Zalecane ustawienia aktywności SCORM, sekcja „Wygląd”: *Wyświetl pakiet* = **Nowe okno**, szerokość i wysokość = **100%**, *Wyświetl strukturę kursu w odtwarzaczu* (Display course structure in player) = **Ukryty**, *Pokaż nawigację* (Show Navigation) = **Nie**.
   - Silnik dodatkowo sam rozciąga swój iframe na całe okno odtwarzacza i przyciemnia jego tło (`engine/scorm/lmsFrame.ts`, wołane w `main.tsx`), więc białe marginesy i przycisk „>” odtwarzacza znikają nawet przy domyślnych ustawieniach. Działa tylko w trybie **Nowe okno** (`display=popup`) i tylko gdy paczka jest serwowana z tej samej domeny co Moodle (standard dla `mod_scorm`); w trybie osadzonym strona Moodle zostaje nietknięta.
5. **Co gra zapisuje w SCORM (i czego nie):**
   - Zapisywane: `cmi.completion_status`, `cmi.success_status`, `cmi.score.raw/scaled/min/max`, `cmi.session_time`, `cmi.location`, `cmi.exit = normal`. Wynik zapisuje się po ostatniej ocenianej decyzji (bez `Terminate`), a przycisk „ZAKOŃCZ I WRÓĆ DO MOODLE” zapisuje jeszcze raz i kończy sesję.
   - **Brak `cmi.interactions.*`** (decyzja właściciela, ENG-07): odpowiedzi graczy nie są wysyłane do Moodle; szczegóły decyzji widać tylko w raporcie pooperacyjnym w grze.
   - **Brak wznawiania** (ENG-10): gra nie zapisuje `cmi.suspend_data` i nie czyta stanu z LMS — każde uruchomienie aktywności zaczyna misję od zera. `cmi.exit = normal` jest spójne z tym (próba zawsze „zakończona”). Gdy gracz zamknie kartę w trakcie, `pagehide` kończy sesję (`Terminate`), a w LMS zostaje ostatni zapisany wynik (lub brak wyniku, jeśli nic jeszcze nie zapisano); gra nie ustawia wtedy `cmi.exit = suspend`.
   - **Blokada powtórki po wysłaniu** (NEW-01): po udanym zapisie i `Terminate` w prawdziwym LMS LMS odrzuciłby kolejne `Initialize` (błąd 104), więc silnik ustawia `isScormTerminated` w `useMissionStore.ts`. Wtedy `openRetryModal`, `retryFromScratch`, `retryFromChoices`, `resetGame` i `loadMission` nic nie robią, przyciski powtórki w raporcie i na pasku pulpitu znikają (w raporcie jest komunikat „WYNIK ZOSTAŁ WYSŁANY DO MOODLE. ABY ZAGRAĆ PONOWNIE, ZAMKNIJ TO OKNO I URUCHOM AKTYWNOŚĆ W MOODLE JESZCZE RAZ.”), a modal wykrycia nie jest pokazywany. Raport można dalej przeglądać. Bez LMS (tryb `MockSCORM2004`) lub gdy zapis/`Terminate` się nie powiódł, flaga nie jest ustawiana i powtórka działa jak dotąd (dev, podgląd). `MockSCORM2004.strict = true` odtwarza zachowanie LMS: błąd 103 przy drugim `Initialize`, 104 po `Terminate`.

## 12. Backlog audio (TODO dla agentów)

Do zrobienia w przyszłych iteracjach (nie teraz):
- **Ścieżka dźwiękowa w tle** per scenariusz (pętla ambientu/napięcia), z regulacją głośności i wyciszeniem spójnym z `soundEffects.ts`.
- **Dopracowanie dźwięków UI** (kliknięcia, potwierdzenia, alarmy) — spójny, przyjemniejszy zestaw.
