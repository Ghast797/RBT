# Misja 08: Vinci PR — status wdrożenia

Plik stanu procesu (skill `rbt-proces-misji`). Każdy krok aktualizuje go na końcu. Ustalenia QA: [`qa.md`](qa.md).

## Kroki

- [x] 1. Scenariusz z VR → `docs/scenariusz-vr.md` (źródło: `Assets/8/Vinci_PR.mp4`, https://youtu.be/mJdhGeq8N2g, narzędzie: Gemini; kopia w `Assets/8/`)
- [x] 2. Dopracowanie → `scenario.md` zatwierdzony przez właściciela (data: 04.12.2026)
- [x] 3. Implementacja → kod, testy, paczka SCORM (commit: `bced840`, poprawka po QA w przeglądarce: `3ab4b29`)
- [ ] 4. QA → `docs/qa.md` bez otwartych W i S (rund: …)
- [ ] 5. Książka i quiz → `docs/moodle-ksiazki/misja_08/`, `quizy.gift`
- [ ] 6. Wdrożenie w Moodle i test w firmie (data: …)

## Czeka na właściciela

| Co | Kontekst (moment w grze, cytat) | Od kroku | Odpowiedź |
|---|---|---|---|
| Logika adresów w D1 | etap 2, filtr przekierowania: „POSIADASZ NASTĘPUJĄCE ADRESY…”; czyj jest `T.ANDERSON@VINCIPR.CLOUD` i czemu `K.A.MOSS@VPR.CLOUD` wpada | 2 | **ZROBIONE**: sobowtór `T.ANDERSON@VINCI-PR.CLOUD` |
| Mechaniki `[DO DECYZJI]` (4) | VPN (obręcz), adres i numer konta „z czatu” (rzut kostką), tablet z kodem 2FA, wpisywanie nowego maila | 2 | **ZROBIONE** (04.12.2026, poniżej) |
| D1 `K.A.MOSS@VPR.CLOUD` — kiedy porażka | VR: wykrycie dopiero po wysłaniu faktury (mail CEO „ATAK NA VINCIPR”); silnik pokazuje `critical` od razu | 2 | **ZROBIONE**: critical od razu |
| D1 `HACKER123@CLOUD.COM`, D2 `56299`, `43658` | opcje bez skutku w nagraniu | 2 | **ZROBIONE** (D1 B2; D2 B2, kody z innych powiadomień) |
| Kanon | data `28.05.2026` (M2–M7: `19.05.2026`); „FIRMY AGATY” w mostku etapu 2 (kanon M6: Aleksandra „Ola” Walewska); „OSTATNI TEST” (M7: „PRZEDOSTATNIE ZADANIE”); licznik `7/10` | 2 | **ZROBIONE** (04.12.2026, poniżej) |
| `TODO_WŁAŚCICIEL` — teksty misji | lista w `scenario.md`, sekcja „TODO_WŁAŚCICIEL”: treść 9 maili z samym podglądem, `failText` K.A.MOSS, kwestie BM przy odrzuceniach D1/D2 (potwierdzenie), CO BYŁO ŹLE, kwestie przejściowe BM, 3 warianty końcowe BM, ZADANIA etapów 2–5, lekcje D1–D2, nowa wersja kwestii z „FIRMY OLI” | 2 | **ZROBIONE** (04.12.2026) |
| Zatwierdzenie scenariusza | `scenario.md` | 2 | **ZATWIERDZONE** (04.12.2026) |

## Decyzje właściciela

| Data | Decyzja | Dotyczy |
|---|---|---|
| 04.12.2026 | VPN: osobny kafelek `//VPN` na starcie, klocek silnika `VpnRouter` (jak M4/M5/M7). | Etap 1 |
| 04.12.2026 | Dane „z czatu” (adres `MARKETING@VINCIPR.CLOUD` → pole `LOGIN:` i `//ŁAMACZ HASEŁ`, numer konta → pole `NUMER KONTA` na fakturze): po wiadomości BM karta z danymi na prawym monitorze aplikacji, przeciąganie albo klik–klik (silnik `TransferField`, jak lista numerów w M7). Bez zmian czatu. | Etapy 2, 4 |
| 04.12.2026 | Tablet 2FA: na ekranie `PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA` prawy monitor pokazuje tablet hakera z powiadomieniem i kodem; gracz klika kartę z kodem. | Etap 3, D2 |
| 04.12.2026 | Nowy mail (wysyłka faktury): klik w pole `TEMAT:` / `TREŚĆ:` — tekst z VR wpisuje się znak po znaku, potem `ZAŁĄCZ FAKTURĘ` i `WYŚLIJ`; bez oceny. | Etap 5 |
| 04.12.2026 | D1, ideal: adres-sobowtór Tomasza Andersona `T.ANDERSON@VINCI-PR.CLOUD` (dopisany myślnik; konto hakera z hasłem w menedżerze i 2FA na tablecie), zamiast prawdziwego `T.ANDERSON@VINCIPR.CLOUD` z VR. Przekierowanie na adres łudząco podobny do firmowego nie rzuca się w oczy w filtrach, a faktura od „Andersona” nie budzi podejrzeń w Greeder. Prawdziwy Anderson zostaje nadawcą maili w skrzynce. `[ZMIANA WZGLĘDEM VR]` | Etapy 2–5, D1 |
| 04.12.2026 | D1 `K.A.MOSS@VPR.CLOUD`: critical od razu przy wyborze (bez opóźnionego wykrycia z VR, bez zmian silnika); wyjaśnienie w `failText`. | Etap 2, D1 |
| 04.12.2026 | D1 `HACKER123@CLOUD.COM`: B2, mentor odrzuca. | Etap 2, D1 |
| 04.12.2026 | D2: tablet hakera pokazuje 3 powiadomienia — aktualny kod logowania do poczty `79513` (ideal), wygasły wcześniejszy kod do poczty `56299` i kod z innej usługi `43658`. Błędny kod: logowanie odrzucone, B2 (mentor odrzuca), kara pół udziału. | Etap 3, D2 |
| 04.12.2026 | Kanon: data `28.05.2026` z VR (pierwsza misja po 19.05; pasuje do „DŁUGO ODKRĘCAŁY” i dat maili). Nagroda `2.38 BTC`, bez licznika `7/10`. | Kanon |
| 04.12.2026 | Mostek etapu 2: „…KTÓRĄ WYSYŁALI DO FIRMY AGATY…” → „…DO FIRMY OLI…”. `[ZMIANA WZGLĘDEM VR]` | Etap 2 |
| 04.12.2026 | Końcówka 1:1 z VR: „TO JUŻ CHYBA BĘDZIE OSTATNI TEST”, BM rozłącza się bez odpowiedzi na „JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?” (zawieszenie przed M9). | Intro, zakończenie |
| 04.12.2026 | Podział pracy: Claude składa szkielet `scenario.md` (struktura, poziomy, decyzje, odchylenia); teksty oznaczone `TODO_WŁAŚCICIEL` pisze właściciel sam (filtr bezpieczeństwa modelu zatrzymał odpowiedź w trakcie sesji). | Krok 2 |
| 04.12.2026 | D1 teksty zatwierdzone (`failText` i `feedback` dla `K.A.MOSS@VPR.CLOUD`, odrzucenie BM i `feedback` dla `HACKER123@CLOUD.COM`). | Etap 2, D1 |
| 04.12.2026 | D2 teksty zatwierdzone (usługa `PORTFEL BTC` dla `43658`, osobne odrzucenia BM i `feedback` dla `56299` i `43658`). | Etap 3, D2 |
| 04.12.2026 | Mostki po etapach 3 i 4 (spójniki gracza + odpowiedzi BM) oraz warianty 2 i 3 końcowej kwestii BM zatwierdzone. | Etapy 3, 4, 5 |
| 04.12.2026 | Lekcje do raportu D1 (`PRZEKIEROWANIE I SOBOWTÓR`) i D2 (`DRUGI SKŁADNIK LOGOWANIA`) zatwierdzone. | Debrief |
| 04.12.2026 | Paski `ZADANIE` dla etapów 2–5 zatwierdzone; ekran `NOWY MAIL` pokazuje zablokowane pola `OD: T.ANDERSON@VINCI-PR.CLOUD` i `DO: KSIEGOWOSC@GREEDER.CLOUD` (`[ZMIANA WZGLĘDEM VR]`). | Etapy 2–5 |
| 04.12.2026 | Pełne treści 9 maili fabularnych z podglądu VR (plus 3 maili-tła w etapie 2) zatwierdzone. | Etapy 2, 3, 5 |
| 04.12.2026 | Scenariusz zatwierdzony w całości („wszystko jest ok”), także kwestia BM przy odrzuceniu `56299` z podpowiedzią o najnowszym powiadomieniu. | `scenario.md` |

## Do dostarczenia przez właściciela

| Rodzaj | Co | Gdzie w kodzie / plik | Status |
|---|---|---|---|

## Notatki z sesji

04.12.2026: start kroku 2. Plik z Gemini skopiowany z `Assets/8/` do `docs/scenariusz-vr.md`. Scenariusz: 5 etapów (`//VPN`, `//MAIL` + `//ŁAMACZ HASEŁ`, `//MENEDŻER HASEŁ` + `//MAIL` z 2FA, `//EDYTOR PDF`, `//MAIL` wysyłka), 2 oceniane decyzje, 4 mechaniki do decyzji, 3 opcje do zaprojektowania, 3 znaczniki `[NIEPEWNE]` (9 maili bez pełnej treści). Folder misji bez `index.ts` — nie trafia jeszcze do gry.

04.12.2026 (cd.): mechaniki, D1, D2 i kanon rozstrzygnięte. Filtr bezpieczeństwa modelu zatrzymał odpowiedź w trakcie sesji — zgodnie z `rbt-kontekst-kursu` treści nie powtarzano innymi słowami. Szkielet `scenario.md` gotowy; teksty `TODO_WŁAŚCICIEL` pisze właściciel. Po jego sygnale „zrobione”: sprawdzić, że w `scenario.md` nie ma `TODO_WŁAŚCICIEL`, `[DO DECYZJI]`, `[DO ZAPROJEKTOWANIA]`, każda decyzja ma jedną `ideal`, i poprosić o zatwierdzenie (koniec kroku 2).

04.12.2026 (cd. 2): wszystkie 8 pozycji `TODO_WŁAŚCICIEL` domknięte z właścicielem i wpisane do `scenario.md` (D1, D2, mostki po etapach 3–4, warianty końcowe BM, lekcje D1–D2, paski ZADANIE, pole `DO:` na ekranie `NOWY MAIL`, pełne treści 9 maili fabularnych + 3 maili-tła). W `scenario.md` brak znaczników `TODO_WŁAŚCICIEL`, `[DO DECYZJI]` i `[DO ZAPROJEKTOWANIA]`, każda z 2 decyzji ma dokładnie jedną opcję `ideal`. Czeka na końcowe zatwierdzenie scenariusza przez właściciela (koniec kroku 2).

04.12.2026 (cd.): właściciel dopisał teksty `TODO_WŁAŚCICIEL`. Kontrola: brak `TODO_WŁAŚCICIEL`, `[DO DECYZJI]`, `[DO ZAPROJEKTOWANIA]`; D1 i D2 mają po jednej `ideal`. Uwagi do kroku 3: przeskok czasu w etapie 3 dzieje się wewnątrz //MAIL (przed mailem z sygnałem), a nie w mostku po kwestii gracza; kwestia BM przy odrzuceniu `56299` („SPRAWDŹ NAJNOWSZE POWIADOMIENIE”) wskazuje miejsce, gdzie leży dobra odpowiedź. Czeka na zatwierdzenie scenariusza.

04.12.2026: właściciel zatwierdził scenariusz — krok 2 zamknięty. Następny krok: `rbt-implementacja-misji` (uwagi do kroku 3 w notatce wyżej: przeskok w etapie 3 wewnątrz //MAIL; nowe minigry //MAIL, //ŁAMACZ HASEŁ, //MENEDŻER HASEŁ, //EDYTOR PDF; karta danych na prawym monitorze przez `TransferField`).

04.12.2026 (krok 3): zaimplementowano Misję 8 (`mission-8-vinci-pr`, commity `bced840`, `3ab4b29`; bez zmian silnika `src/engine/`).
- Utworzono `data/mission8.json`, `stages.ts` (11 etapów: `vpn`, `cracker`, `mail_login`, `mail_agency`, `pass_manager`, `mail_2fa`, `mail_signal`, `pdf_fields`, `pdf_account`, `mail_compose`, `mail_dispute`), `index.ts`, minigry (`PasswordCrackerApp`, `PasswordManagerApp`, `PdfEditorApp`, `MailApp`, `mailLogic`), testy (`tests/mission8.test.ts`, `tests/m8-minigames.test.tsx`) oraz wpis w `MISSION_CATALOG` (`scripts/package-scorm.js`) i `build:scorm:m8` (`package.json`).
- Brakujące grafiki: brak (wszystkie ekrany zrealizowane komponentami UI bez zewnętrznych bitmap).
- Zweryfikowano: `tsc -p tsconfig.app.json --noEmit` (kod 0), pełny zestaw testów Vitest (`tests/mission8.test.ts` 16/16, `tests/m8-minigames.test.tsx` 5/5 + regresja M1–M7), budowanie paczek SCORM (`node scripts/package-scorm.js --all` i `--mission=8`, `dist/scorm-mission-8-vinci-pr.zip` 148,7 KB — potwierdzona izolacja wyłącznie z `mission-8-vinci-pr`).
- Przeglądarka (`?mission=8&dev=1` w 1366×768 i 1920×1080): sprawdzono pełną ścieżkę idealną (100%, `+2.38 ₿`, `DOBRA ROBOTA!` + 3 kwestie końcowe bez odpowiedzi BM), wariant 75% (1 odrzucenie `HACKER123@CLOUD.COM` w D1, `+1.78 ₿`), wariant 25% (odrzucenia B2 `HACKER123@CLOUD.COM`, `56299`, `43658`, `+0.59 ₿`), błąd krytyczny D1 (`K.A.MOSS@VPR.CLOUD` → `ZOSTAŁEŚ WYKRYTY!` z `failText`), brak pionowego przewijania w głównych oknach aplikacji oraz brak błędów React/JS w konsoli po poprawce `PasswordCrackerApp.tsx`. Następny krok: `rbt-qa-misji`.
