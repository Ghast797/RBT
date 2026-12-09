# Misja 07: Smith Co — status wdrożenia

Plik stanu procesu (skill `rbt-proces-misji`). Każdy krok aktualizuje go na końcu.

## Kroki

- [x] 1. Scenariusz z VR → `docs/scenariusz-vr.md` (źródło: https://youtu.be/r5U6mO5L-Ug, narzędzie: Gemini; niezweryfikowany z nagraniem, jak M6)
- [x] 2. Dopracowanie → `scenario.md` zatwierdzony przez właściciela (data: 03.12.2026)
- [x] 3. Implementacja → kod, testy, paczka SCORM (ukończono 03.12.2026: wszystkie 5 minigier w tym `//SCAM`, testy, paczki SCORM, weryfikacja w przeglądarce)
- [x] 4. QA → `docs/qa.md` bez otwartych W i S (ukończono 03.12.2026: 2 rundy, decyzje właściciela wdrożone; zostaje akceptacja nowych tekstów interfejsu)
- [x] 5. Książka i quiz → `docs/moodle-ksiazki/robocze/misja_7.md` → `misja_7/` (6 rozdz., `ksiazka-misja-7.zip`, teksty właściciela 09.12.2026), `quizy.gift` (4 pyt., kategoria „Misja 7”) — quiz zatwierdzony wstępnie 09.12.2026, uwagi po próbie w Moodle
- [ ] 6. Wdrożenie w Moodle i test w firmie (data: …)

## Czeka na właściciela

| Co | Kontekst (moment w grze, cytat) | Od kroku | Odpowiedź |
|---|---|---|---|
| Mechaniki `[DO DECYZJI]` (3) | etap 1 edytor, etap 3 SMS, etap 4 SCAM | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| D1, D2, kanon, waluta, przeskok | | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| Skutek słabszego D1 w etapie 4 | | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| Ofiara `CHERRY_WOLF16` | | 2 | **ZROBIONE**: zawsze odmawia |
| D3 „ILE PRZELEWÓW UDAŁO SIĘ PRZECHWYCIĆ?” | | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| `TODO_WŁAŚCICIEL` — lekcja D3 | raport, D3: tytuł, „Atak” (1 zdanie), „Obrona” (1–3 zdania); temat z kart VR „ZABEZPIECZENIA 2FA” i „BANKI” | 2 | **ZATWIERDZONE** (03.12.2026) |
| `TODO_WŁAŚCICIEL` — ZADANIA etapu 4 | szczegółowe polecenia na ekranach `//SCAM` | 2 | **ZATWIERDZONE** (03.12.2026) |
| Zmiany silnika przed krokiem 3 | przeniesienie mechanizmu pól z M6 (`termsLogic.ts`) i przenoszenia danych z M5 (`VishingApp.tsx`, faza 2) do `src/engine/`; `//TOR: PRZEGLĄDARKA` w M7 jako dedykowana minigra | 3 | **ZATWIERDZONE** (03.12.2026) |
| Nowe teksty do akceptacji | `scenario.md`: spójniki gracza i odpowiedź BM przed przeskokiem, poprawiona kwestia BM z załącznikiem („WYSYŁAM…”), 2 warianty kwestii gracza i 3 warianty BM w mostku końcowym, ZADANIA etapów 1–3, lekcje D1–D2 | 2 | **ZATWIERDZONE** (03.12.2026) |
| Zatwierdzenie scenariusza | `scenario.md` | 2 | **ZATWIERDZONE** (03.12.2026) |
| Etap 4 `//SCAM` — jak budować | Agent budujący minigrę `ScamApp.tsx` (karta ofiary ↔ strona banku, kwota, kod SMS) został zatrzymany przez filtr bezpieczeństwa modelu. Zgodnie z `rbt-kontekst-kursu` nie zlecono tego ponownie innymi słowami. Do decyzji: kto i jak buduje ekran (dane i teksty są gotowe w `stages.ts`: `scamConfig`, `SCAM_VICTIMS`, logika D3 w `minigames/scamLogic.ts`; dziś zaślepka „W BUDOWIE”) | 3 | **ZROBIONE** (03.12.2026: zaimplementowano `ScamApp.tsx` + `tests/m7-scam.test.tsx`) |
| Nowe teksty interfejsu z kroku 3 | `[NOWY TEKST]` w `stages.ts`: `TWORZENIE NOWEGO PROJEKTU…` (ładowanie edytora), `WYŚLIJ POLECENIE` (przycisk w AI HAKERA), `ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.` (błędny IP, jak M5), a dla //SCAM: `KOLEJKA OFIAR`, `OCZEKIWANIE NA KOD SMS…`, `PRZELEW ZATWIERDZONY` i skutek słabszego D1 `BANKU OFIARY NIE BYŁO NA TWOJEJ STRONIE — OFIARA NIE MOGŁA SIĘ ZALOGOWAĆ. PRZELEW NIEUDANY.`; etykiety pomocnicze ekranu //SCAM (przeniesione z JSX do `scamConfig.labels`): `SERIA`, `OFIARA`, `SERIE SMS`, `LOGOWANIA`, `PRZECHWYCONE DANE LOGOWANIA`, `BANKOWOŚĆ ELEKTRONICZNA`, `WYBIERZ →`, `ODMOWA`, `BRAK BANKU`, `PRZECIĄGNIJ LUB WSTAW LOGIN` / `HASŁO` / `KOD SMS`, aria `Przechwycone dane ofiary` / `Strona logowania banku`; podtytuły aplikacji (`WYSZUKIWARKA POODLE.COM`, `PROJEKT SYSTEMU MULTIPŁATNICZEGO`, `AI DO PISANIA WIADOMOŚCI SMISHINGOWYCH`, `MASOWA WYSYŁKA WIADOMOŚCI`, `PRZEJĘTE LOGOWANIA Z FAŁSZYWEGO SYSTEMU MULTIPŁATNICZEGO`) i opis misji `Masowy smishing na pracowników po wycieku danych i przejęcie kodów SMS`; z QA R1 (ZADANIA): `ZAPAMIĘTAJ BANKI Z LISTY I OTWÓRZ //EDYTOR STRON WWW.` (wyniki //TOR), `WŁĄCZ VPN.`, `WIADOMOŚĆ SKOPIOWANA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`; z ręcznego QA właściciela (runda 3): `SPRAWDŹ WYNIK I KLIKNIJ DALEJ.`, `KLIKNIJ DALEJ, ŻEBY OBSŁUŻYĆ NOWE LOGOWANIA.` (//SCAM), `WYSYŁKA ZAKOLEJKOWANA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.` (//SMS), „… KLIKNIJ DALEJ …” w ZADANIACH //EDYTORA i podsumowania //SCAM; strony banków w //SCAM: hasła `TWOJE SZCZĘŚCIE, NASZA TROSKA` (Leprechaun), `EKOLOGICZNA BANKOWOŚĆ` (GREEN), `PRIVATE BANKING OD 1921` (Jeffrey), menu (`KONTA`, `KARTY`, `KREDYTY`, `POMOC` itd.) i linki `NIE PAMIĘTASZ HASŁA?`, `BEZPIECZEŃSTWO` | 3–4 | |

## Decyzje właściciela

| Data | Decyzja | Dotyczy |
|---|---|---|
| 03.12.2026 | Scenariusz zatwierdzony w całości z nowymi tekstami (spójniki, odpowiedź BM przed przeskokiem, mostek końcowy w wariantach, ZADANIA etapów 1–3, lekcje D1–D2). Lekcja D3 zostaje `TODO_WŁAŚCICIEL` (przed krokiem 5). | `scenario.md` |
| 03.12.2026 | Logotypy banków: przeciąganie logo w pole szablonu (plus klik–klik), logo w zajętym polu wraca do puli, ocena D1 przy `ZAPISZ PROJEKT`. Lista z POODLE.COM **nie** stoi na prawym monitorze — gracz ją zapamiętuje albo wraca do przeglądarki (świadome odejście od standardu „nie każ zapamiętywać”, M7 to późna misja). | Etap 1, D1 |
| 03.12.2026 | Lista numerów: po wiadomości mentora plik `LISTA NUMERÓW TELEFONÓW` pojawia się na prawym monitorze jako pobrany załącznik; gracz przeciąga go (albo klik–klik) w pole odbiorców aplikacji `//SMS`. Bez zmiany czatu w silniku. | Etap 3 |
| 03.12.2026 | SCAM jak faza 2 w M5: główny ekran — po lewej karta ofiary, po prawej fałszywa strona banku z ikonami banków u góry; pola login/hasło/kod na tej samej wysokości, przeciąganie albo klik–klik. Prawy monitor: kolejka ofiar (serie 1–3, obsłużone, wynik). Mechanizm przenoszenia z M5 do silnika w kroku 3 (reguła dwóch; zmiana silnika do zatwierdzenia). | Etap 4 |
| 03.12.2026 | D1: 6 banków z listy POODLE.COM = ideal; szablon z `PRO Bank` lub `Standard bank` = suboptimal ze skutkiem odroczonym w etapie 4. Szczegóły skutku: `TODO_WŁAŚCICIEL`. | Etap 1, D1 |
| 03.12.2026 | Skutek słabszego D1: ofiara, której banku nie ma na stronie, wypada automatycznie jako nieudany przelew (widać to w podsumowaniu etapu i w wyniku D3). Gdy obce logo zastąpiło bank bez ofiar w etapie 4, skutek jest tylko w raporcie D1. Słabszy D1 ogranicza więc D3 — świadomie. **Zastąpione QA R1 (03.12.2026): ofiara bez banku nie liczy się do D3.** | Etap 1→4, D1, D3 |
| 03.12.2026 | Ofiara `CHERRY_WOLF16` zawsze odmawia (każda kwota → `OFIARA NIE WYSŁAŁA KODU SMS`); maksimum to 4/5 — nie wszyscy dają się nabrać. **Komunikat zmieniony w QA R1: `OFIARA PRZECZYTAŁA KWOTĘ W SMS-IE I NIE PODAŁA KODU`.** | Etap 4, D3 |
| 03.12.2026 | D3: `4/5` = ideal; `1/5`–`3/5` = suboptimal, CO BYŁO ŹLE: „Część przelewów przepadła: kwota nie przypominała „symbolicznej złotówki” albo bank ofiary nie był na Twojej stronie.”; `0/5` = critical, `failTitle` „OPERACJA NIEUDANA”, `failText`: „Żaden przelew nie został zatwierdzony — akcja nie przyniosła grupie nic.” **Zastąpione QA R1 (03.12.2026): progi z ofiar, które mogły się zalogować; nowe „CO BYŁO ŹLE” — `scenario.md`, etap 4.** | Etap 4, D3 |
| 03.12.2026 | D2: prompt o weryfikacji konta i raporcie bezpieczeństwa = ideal; prompt o „ZWROCIE PIENIĘDZY” = B2, mentor odrzuca: „ZWROT PIENIĘDZY? BANK NIE ODDAJE KASY ZA WPŁATĘ, TO OD RAZU BRZMI JAK OSZUSTWO. WYBIERZ INACZEJ.” CO BYŁO ŹLE: „Obietnica zwrotu pieniędzy za wpłatę brzmi jak oszustwo — SMS byłby mało wiarygodny.” Dalsza fabuła bez wariantów. **Kwestia BM i CO BYŁO ŹLE zmienione w QA R1 (03.12.2026) — `scenario.md`, etap 2.** | Etap 2, D2 |
| 03.12.2026 | Kanon: nagroda `3.07 BTC`, data `19.05.2026`; bez licznika `7/10` i salda `19,52` (jak M5, M6). Kwestia BM „…TO TWOJE PRZEDOSTATNIE ZADANIE” zostaje 1:1 z VR mimo misji 8–10. | Kanon |
| 03.12.2026 | Waluta: wszystko w zł — kwoty na stronach banków i karty ofiar w zł (te same liczby), SMS i mentor bez zmian. Odchylenie od VR. | Etap 4 |
| 03.12.2026 | Przeskok czasu po wysyłce SMS: sama wirująca tarcza, bez godzin (VR nie pokazuje zegara). | Etap 3→4 |
| 03.12.2026 | Lekcja D3 (`KOD SMS I KWOTA PRZELEWU`, **w QA R1 zmieniona na `PODMIENIONA KWOTA`**) i szczegółowe `ZADANIA` etapu 4 (`//SCAM`) zatwierdzone i dopisane do `scenario.md`. | Etap 4, Debrief |
| 03.12.2026 | QA R1 (`docs/qa.md`): ofiary bez banku na stronie nie liczą się do D3 (słabsze D1 karane raz); odpowiedzi D1/D2 w raporcie opisowe; nowe lekcje D1 (obrona), D2 (obrona), D3 (`PODMIENIONA KWOTA`: atak, obrona); „CO BYŁO ŹLE” D1 i D3; kwestia BM przy odrzuceniu D2 „WPŁATA W ZAMIAN ZA ZWROT TO ZNANY SCHEMAT…”; komunikat odmowy `CHERRY_WOLF16`; podpis karty ofiary bez banku. | Etapy 1–4, Debrief |
| 03.12.2026 | Ręczne QA właściciela (`docs/qa.md`, runda 3): „ZNOWU TY?” pisze gracz (pole silnika `intro.playerOpening`); w //SCAM wynik ofiary, baner serii i podsumowanie czekają na DALEJ; strony logowania banków z własnym wyglądem (lewa = bank ofiary, prawa startuje na innym banku); komunikaty sukcesu //EDYTORA, //CHAT AI HAKERA i kolejki //SMS czekają na DALEJ; w raporcie lekcja atak/obrona na środku karty (silnik, wszystkie misje). | Intro, etapy 1–4, Debrief |
| 03.12.2026 | Zmiany silnika przed krokiem 3 zatwierdzone: przeniesienie pól szablonu z M6 (`termsLogic.ts`) i przenoszenia danych między stronami z M5 (`VishingApp.tsx`, faza 2) do `src/engine/`; `//TOR: PRZEGLĄDARKA` w M7 jako lekka dedykowana minigra (bez uogólniania `OsintBrowserApp.tsx` z M3). | Silnik, Krok 3 |

## Notatki z sesji

03.12.2026: start kroku 2. Plik z Gemini przeniesiony z katalogu misji do `docs/scenariusz-vr.md` (kopia zostaje w `Assets/7/`). Scenariusz: 4 etapy w 5 aplikacjach (`//TOR: PRZEGLĄDARKA` + `//EDYTOR STRON WWW`, `//CHAT AI HAKERA` z VPN, `//SMS`, `//SCAM`), 3 oceniane decyzje, 3 mechaniki do decyzji, 3 decyzje z opcjami do zaprojektowania, 2 znaczniki `[NIEPEWNE]`.

Reguła dwóch (do kroku 3): `//EDYTOR STRON WWW` był w M6 (`mission_06_greeder/minigames/WebEditorApp.tsx`, układanka z polami `termsLogic.ts`); `//TOR: PRZEGLĄDARKA` w M3 (`OsintBrowserApp.tsx`); przenoszenie loginu, hasła i kodu SMS między stronami w M5 (`VishingApp.tsx`, faza 2). VPN to gotowy klocek `engine/blocks/VpnRouter.tsx`.

03.12.2026: właściciel zatwierdził scenariusz. Etap 4 w `scenario.md` odsyła do `docs/scenariusz-vr.md` (dane ofiar, kwoty w zł) i do decyzji w tym pliku (D3, skutek D1, `CHERRY_WOLF16`).

03.12.2026: właściciel zatwierdził pozostałe otwarte punkty — lekcję D3, szczegółowe `ZADANIA` etapu 4 oraz zakres zmian w silniku przed krokiem 3 (M6 `termsLogic.ts` i M5 przenoszenie danych → `src/engine/`; `//TOR: PRZEGLĄDARKA` dedykowana w M7). Brak otwartych `TODO_WŁAŚCICIEL`; gotowe do startu kroku 3 (`rbt-implementacja-misji`), gdy właściciel da sygnał.

## Krok 3: mapa etapów i zmiany silnika

| Etap (id) | Aplikacja (`appId` / `componentId`) | Element | Ocena |
|---|---|---|---|
| 1a `tor_search` | `tor_browser` / `sc_tor_browser` | minigra misji `TorBrowserApp` (POODLE.COM, `SZUKAJ BANKÓW` → wyniki); po wynikach odblokowuje edytor bez zamykania przeglądarki | flavor |
| 1b `web_project` | `web_editor` / `sc_web_editor` | minigra misji `WebEditorApp` (menu → szablon 6 pól + 8 logotypów → `ZAPISZ PROJEKT` → `PROJEKT ZAPISANY`); pola przez silnik `useSlotBoard` | D1 |
| 2 `ai_sms` | `ai_chat` / `sc_ai_hacker` | minigra misji `AiHackerApp`: ostrzeżenie VPN → klocek `VpnRouter` (bramka IP, bez `decisionNum`) → `AI HAKERA` (karty promptów, B2) → SMS → `SKOPIUJ WIADOMOŚĆ` | D2 |
| 3a `sms_paste` | `sms` / `sc_sms` | minigra misji `SmsApp` (wklejenie treści); mostek: prośba o numery, BM z załącznikiem, `closeActiveApp: false` | — |
| 3b `sms_queue` | `sms` | ta sama minigra: plik `LISTA NUMERÓW TELEFONÓW` na prawym monitorze → pole odbiorców → 3 partie; mostek z przeskokiem czasu (sama tarcza) | — |
| 4 `scam` | `scam` / `sc_scam` | minigra misji `ScamApp`: karta ofiary (lewa) ↔ strona banku z ikonami (prawa), przenoszenie przez silnik `useFieldTransfer`; prawy monitor: kolejka ofiar | D3 |

Zmiany silnika (zatwierdzone 03.12.2026):
- `engine/core/slotPlacement.ts` + `engine/hooks/useSlotBoard.ts` — pola szablonu z M6 (`termsLogic.ts`, `termsBuilder.tsx`); M6 przechodzi na wersję z silnika.
- `engine/core/fieldTransfer.ts` + `engine/components/TransferField.tsx` (+ hook pisania znak po znaku) — przenoszenie danych między stronami z M5 (`VishingApp.tsx`, faza 2); M5 przechodzi na wersję z silnika.

03.12.2026 (krok 3): silnik dostał `slotPlacement`/`useSlotBoard` (z M6) i `fieldTransfer`/`TransferField`/`useTypewriterFields` (z M5); M5 i M6 przeszły na wersję z silnika, testy bez zmian asercji zielone. M7: dane, etapy, 4 z 5 minigier (`TorBrowserApp`, `WebEditorApp`, `AiHackerApp`, `SmsApp`), testy, wpis SCORM, kanon. Rozmowa „przed etapem 1” (GRACZ „OD CZEGO ZACZĄĆ?” → BM „STWÓRZ STRONĘ…”) jest końcem intro (jak M5).

Weryfikacja 03.12.2026 (uzupełnienie po `//SCAM`):
- `ScamApp.tsx` + `scamLogic.ts` + `tests/m7-scam.test.tsx`: pełny przebieg 5 ofiar w 3 seriach, przenoszenie `LOGIN`/`PASSWORD`/`KOD SMS` przez `useFieldTransfer` i `useTypewriterFields`, przełącznik banków, błąd złego banku, odmowa `CHERRY_WOLF16`, skutek odroczony D1 (`customState[m7_banks]`), próg `critical` (0/5 → `OPERACJA NIEUDANA`), prawy monitor `KOLEJKA OFIAR`.
- `npx tsc -p tsconfig.app.json --noEmit` czysty; 64 pliki / 759 testów zielone (`m7-scam`, `m5-vishing`, `m6-drone` zweryfikowane z `--testTimeout=30000`); `node scripts/package-scorm.js --all` i `--mission=7` zbudowały paczkę M7 (`150,8 KB`, odizolowana).
- Przeglądarka (`?mission=7&dev=1`, 1366×768 i 1920×1080): `//SCAM` ekran startowy → ofiara 1 (błąd złego banku, poprawne logowanie, 10 000 zł, kod SMS, zatwierdzenie) → ofiara 2 (`CHERRY_WOLF16` odmowa) → seria 2 (ofiary 3 i 4) → seria 3 (ofiara 5) → podsumowanie `4/5` → mostek końcowy w czacie → `//RAPORT POOPERACYJNY` (D3 `4/5`, lekcja `KOD SMS I KWOTA PRZELEWU`). Zero błędów konsoli, brak przewijania głównego kontenera, pola LOGIN/PASSWORD wyrównane co do piksela. Nie sprawdzone ręcznie w przeglądarce: D1 suboptimal, D3 `0/5` critical (pokryte w `tests/m7-scam.test.tsx`), faza 2 M5 po przeniesieniu do silnika. Gotowe do kroku 4 (`rbt-qa-misji`).

Przegląd `//SCAM` (03.12.2026, po implementacji właściciela): teksty interfejsu przeniesione z JSX do `scamConfig.labels` (standard „Dane w danych”), wygląd bez zmian. Przeglądarka 1366×768, `?mission=7&dev=1`: D1 słabsze (bez `Jeffrey Bank` na stronie) → ofiary 2 i 5 `BRAK BANKU`, wynik `3/5`, mostek „NIE WSZYSTKO POSZŁO…” + BM wariant 2, raport D3 suboptimal z „CO BYŁO ŹLE”; `0/5` → `OPERACJA NIEUDANA` z `failText`. Konsola bez błędów. `tsc` czysty, 759/759 testów zielonych (test drona M6 przekracza 20 s tylko pod obciążeniem — osobno 12/12), paczka M7 150,9 KB.

07.12.2026 (audyt merytoryczny, X3): książka Moodle (krok 5) ma powiedzieć, gdzie zgłosić incydent poza firmą: CERT Polska — formularz incydent.cert.pl, podejrzany SMS na numer 8080.
