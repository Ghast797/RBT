# Misja 07: Smith Co — status wdrożenia

Plik stanu procesu (skill `rbt-proces-misji`). Każdy krok aktualizuje go na końcu.

## Kroki

- [x] 1. Scenariusz z VR → `docs/scenariusz-vr.md` (źródło: https://youtu.be/r5U6mO5L-Ug, narzędzie: Gemini; niezweryfikowany z nagraniem, jak M6)
- [x] 2. Dopracowanie → `scenario.md` zatwierdzony przez właściciela (data: 03.12.2026)
- [ ] 3. Implementacja → kod, testy, paczka SCORM
- [ ] 4. QA → `docs/qa.md` bez otwartych W i S
- [ ] 5. Książka i quiz → `docs/moodle-ksiazki/misja_07/`, `quizy.gift`
- [ ] 6. Wdrożenie w Moodle i test w firmie (data: …)

## Czeka na właściciela

| Co | Kontekst (moment w grze, cytat) | Od kroku | Odpowiedź |
|---|---|---|---|
| Mechaniki `[DO DECYZJI]` (3) | etap 1 edytor, etap 3 SMS, etap 4 SCAM | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| D1, D2, kanon, waluta, przeskok | | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| Skutek słabszego D1 w etapie 4 | | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| Ofiara `CHERRY_WOLF16` | | 2 | **ZROBIONE**: zawsze odmawia |
| D3 „ILE PRZELEWÓW UDAŁO SIĘ PRZECHWYCIĆ?” | | 2 | **ZROBIONE** (03.12.2026, poniżej) |
| `TODO_WŁAŚCICIEL` — lekcja D3 | raport, D3: tytuł, „Atak” (1 zdanie), „Obrona” (1–3 zdania); temat z kart VR „ZABEZPIECZENIA 2FA” i „BANKI” | 2 | właściciel |
| `TODO_WŁAŚCICIEL` — ZADANIA etapu 4 | szczegółowe polecenia na ekranach `//SCAM` (dopisać w kroku 3 albo właściciel) | 2 | właściciel / krok 3 |
| Nowe teksty do akceptacji | `scenario.md`: spójniki gracza i odpowiedź BM przed przeskokiem, poprawiona kwestia BM z załącznikiem („WYSYŁAM…”), 2 warianty kwestii gracza i 3 warianty BM w mostku końcowym, ZADANIA etapów 1–3, lekcje D1–D2 | 2 | **ZATWIERDZONE** (03.12.2026) |
| Zatwierdzenie scenariusza | `scenario.md` | 2 | **ZATWIERDZONE** (03.12.2026) |

## Decyzje właściciela

| Data | Decyzja | Dotyczy |
|---|---|---|
| 03.12.2026 | Scenariusz zatwierdzony w całości z nowymi tekstami (spójniki, odpowiedź BM przed przeskokiem, mostek końcowy w wariantach, ZADANIA etapów 1–3, lekcje D1–D2). Lekcja D3 zostaje `TODO_WŁAŚCICIEL` (przed krokiem 5). | `scenario.md` |
| 03.12.2026 | Logotypy banków: przeciąganie logo w pole szablonu (plus klik–klik), logo w zajętym polu wraca do puli, ocena D1 przy `ZAPISZ PROJEKT`. Lista z POODLE.COM **nie** stoi na prawym monitorze — gracz ją zapamiętuje albo wraca do przeglądarki (świadome odejście od standardu „nie każ zapamiętywać”, M7 to późna misja). | Etap 1, D1 |
| 03.12.2026 | Lista numerów: po wiadomości mentora plik `LISTA NUMERÓW TELEFONÓW` pojawia się na prawym monitorze jako pobrany załącznik; gracz przeciąga go (albo klik–klik) w pole odbiorców aplikacji `//SMS`. Bez zmiany czatu w silniku. | Etap 3 |
| 03.12.2026 | SCAM jak faza 2 w M5: główny ekran — po lewej karta ofiary, po prawej fałszywa strona banku z ikonami banków u góry; pola login/hasło/kod na tej samej wysokości, przeciąganie albo klik–klik. Prawy monitor: kolejka ofiar (serie 1–3, obsłużone, wynik). Mechanizm przenoszenia z M5 do silnika w kroku 3 (reguła dwóch; zmiana silnika do zatwierdzenia). | Etap 4 |
| 03.12.2026 | D1: 6 banków z listy POODLE.COM = ideal; szablon z `PRO Bank` lub `Standard bank` = suboptimal ze skutkiem odroczonym w etapie 4. Szczegóły skutku: `TODO_WŁAŚCICIEL`. | Etap 1, D1 |
| 03.12.2026 | Skutek słabszego D1: ofiara, której banku nie ma na stronie, wypada automatycznie jako nieudany przelew (widać to w podsumowaniu etapu i w wyniku D3). Gdy obce logo zastąpiło bank bez ofiar w etapie 4, skutek jest tylko w raporcie D1. Słabszy D1 ogranicza więc D3 — świadomie. | Etap 1→4, D1, D3 |
| 03.12.2026 | Ofiara `CHERRY_WOLF16` zawsze odmawia (każda kwota → `OFIARA NIE WYSŁAŁA KODU SMS`); maksimum to 4/5 — nie wszyscy dają się nabrać. | Etap 4, D3 |
| 03.12.2026 | D3: `4/5` = ideal; `1/5`–`3/5` = suboptimal, CO BYŁO ŹLE: „Część przelewów przepadła: kwota nie przypominała „symbolicznej złotówki” albo bank ofiary nie był na Twojej stronie.”; `0/5` = critical, `failTitle` „OPERACJA NIEUDANA”, `failText`: „Żaden przelew nie został zatwierdzony — akcja nie przyniosła grupie nic.” | Etap 4, D3 |
| 03.12.2026 | D2: prompt o weryfikacji konta i raporcie bezpieczeństwa = ideal; prompt o „ZWROCIE PIENIĘDZY” = B2, mentor odrzuca: „ZWROT PIENIĘDZY? BANK NIE ODDAJE KASY ZA WPŁATĘ, TO OD RAZU BRZMI JAK OSZUSTWO. WYBIERZ INACZEJ.” CO BYŁO ŹLE: „Obietnica zwrotu pieniędzy za wpłatę brzmi jak oszustwo — SMS byłby mało wiarygodny.” Dalsza fabuła bez wariantów. | Etap 2, D2 |
| 03.12.2026 | Kanon: nagroda `3.07 BTC`, data `19.05.2026`; bez licznika `7/10` i salda `19,52` (jak M5, M6). Kwestia BM „…TO TWOJE PRZEDOSTATNIE ZADANIE” zostaje 1:1 z VR mimo misji 8–10. | Kanon |
| 03.12.2026 | Waluta: wszystko w zł — kwoty na stronach banków i karty ofiar w zł (te same liczby), SMS i mentor bez zmian. Odchylenie od VR. | Etap 4 |
| 03.12.2026 | Przeskok czasu po wysyłce SMS: sama wirująca tarcza, bez godzin (VR nie pokazuje zegara). | Etap 3→4 |

## Notatki z sesji

03.12.2026: start kroku 2. Plik z Gemini przeniesiony z katalogu misji do `docs/scenariusz-vr.md` (kopia zostaje w `Assets/7/`). Scenariusz: 4 etapy w 5 aplikacjach (`//TOR: PRZEGLĄDARKA` + `//EDYTOR STRON WWW`, `//CHAT AI HAKERA` z VPN, `//SMS`, `//SCAM`), 3 oceniane decyzje, 3 mechaniki do decyzji, 3 decyzje z opcjami do zaprojektowania, 2 znaczniki `[NIEPEWNE]`.

Reguła dwóch (do kroku 3): `//EDYTOR STRON WWW` był w M6 (`mission_06_greeder/minigames/WebEditorApp.tsx`, układanka z polami `termsLogic.ts`); `//TOR: PRZEGLĄDARKA` w M3 (`OsintBrowserApp.tsx`); przenoszenie loginu, hasła i kodu SMS między stronami w M5 (`VishingApp.tsx`, faza 2). VPN to gotowy klocek `engine/blocks/VpnRouter.tsx`.

03.12.2026: właściciel zatwierdził scenariusz. Etap 4 w `scenario.md` odsyła do `docs/scenariusz-vr.md` (dane ofiar, kwoty w zł) i do decyzji w tym pliku (D3, skutek D1, `CHERRY_WOLF16`). Następny krok: `rbt-implementacja-misji` — najpierw zmiany silnika do zatwierdzenia: mechanizm pól szablonu z M6 (`termsLogic.ts`) i przenoszenie danych między stronami z M5 (`VishingApp.tsx`, faza 2) do `engine/`; rozważyć wspólną przeglądarkę z M3 (`//TOR: PRZEGLĄDARKA`). Otwarte: lekcja D3, ZADANIA etapu 4.
