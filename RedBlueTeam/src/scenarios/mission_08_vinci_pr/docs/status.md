# Misja 08: Vinci PR — status wdrożenia

Plik stanu procesu (skill `rbt-proces-misji`). Każdy krok aktualizuje go na końcu. Ustalenia QA: [`qa.md`](qa.md).

## Kroki

- [x] 1. Scenariusz z VR → `docs/scenariusz-vr.md` (źródło: `Assets/8/Vinci_PR.mp4`, https://youtu.be/mJdhGeq8N2g, narzędzie: Gemini; kopia w `Assets/8/`)
- [x] 2. Dopracowanie → `scenario.md` zatwierdzony przez właściciela (data: 04.12.2026)
- [x] 3. Implementacja → kod, testy, paczka SCORM (commit: `bced840`, poprawka po QA w przeglądarce: `3ab4b29`)
- [x] 4. QA → `docs/qa.md` bez otwartych W i S (rund: 2, zamknięte 04.12.2026, commity `c337ebf`, `3cc49b7`, `0792d7c`)
- [x] 5. Książka i quiz → `docs/moodle-ksiazki/robocze/misja_8.md` → `misja_8/` (8 rozdz., `ksiazka-misja-8.zip`, teksty właściciela 09.12.2026), `quizy.gift` (5 pyt., kategoria „Misja 8”) — quiz zatwierdzony wstępnie 09.12.2026, uwagi po próbie w Moodle
- [ ] 6. Wdrożenie w Moodle i test w firmie (data: …)

## Czeka na właściciela

| Co | Kontekst (moment w grze, cytat) | Od kroku | Odpowiedź |
|---|---|---|---|
| Logika adresów w D1 | etap 2, filtr przekierowania: „POSIADASZ NASTĘPUJĄCE ADRESY…”; czyj jest `T.ANDERSON@VINCIPR.CLOUD` i czemu `K.A.MOSS@VPR.CLOUD` wpada | 2 | **ZROBIONE**: sobowtór `T.ANDERSON@VINCI-PR.CLOUD` |
| Mechaniki `[DO DECYZJI]` (4) | VPN (obręcz), adres i numer konta „z czatu” (rzut kostką), tablet z kodem 2FA, wpisywanie nowego maila | 2 | **ZROBIONE** (04.12.2026, poniżej) |
| D1 `K.A.MOSS@VPR.CLOUD` — kiedy porażka | VR: wykrycie dopiero po wysłaniu faktury (mail CEO „ATAK NA VINCIPR”); silnik pokazuje `critical` od razu | 2 | **ZROBIONE**: critical od razu |
| D1 `HACKER123@CLOUD.COM`, D2 `56299`, `43658` | opcje bez skutku w nagraniu | 2 | **ZROBIONE** (D1 B2; D2 B2, kody z innych powiadomień). QA R1 (04.12.2026): `43658` usunięty, D2 ma jedną złą opcję `56299`. |
| Kanon | data `28.05.2026` (M2–M7: `19.05.2026`); „FIRMY AGATY” w mostku etapu 2 (kanon M6: Aleksandra „Ola” Walewska); „OSTATNI TEST” (M7: „PRZEDOSTATNIE ZADANIE”); licznik `7/10` | 2 | **ZROBIONE** (04.12.2026, poniżej) |
| `TODO_WŁAŚCICIEL` — teksty misji | lista w `scenario.md`, sekcja „TODO_WŁAŚCICIEL”: treść 9 maili z samym podglądem, `failText` K.A.MOSS, kwestie BM przy odrzuceniach D1/D2 (potwierdzenie), CO BYŁO ŹLE, kwestie przejściowe BM, 3 warianty końcowe BM, ZADANIA etapów 2–5, lekcje D1–D2, nowa wersja kwestii z „FIRMY OLI” | 2 | **ZROBIONE** (04.12.2026) |
| Zatwierdzenie scenariusza | `scenario.md` | 2 | **ZATWIERDZONE** (04.12.2026) |
| Nowe teksty interfejsu z kroku 3 i QA R1 | Teksty spoza `scenario.md`. //ŁAMACZ HASEŁ: `DANE Z CZATU BYTE_MASTERA`, `ADRES CELU`, `PRZECIĄGNIJ LUB KLIKNIJ ADRES I WSTAW GO DO ŁAMACZA HASEŁ.`, `PRZECIĄGNIJ LUB WSTAW ADRES MAILOWY`, `URUCHOM ŁAMANIE HASŁA`, `ZŁAMANE HASŁO:`, `DALEJ`, logi z hasłami `ADMIN123`, `VINCI2026`, `QWERTY`, ZADANIA `URUCHOM ŁAMANIE HASŁA METODĄ BRUTE-FORCE.`, `TRWA ŁAMANIE HASŁA…`, `HASŁO ZŁAMANE. KLIKNIJ DALEJ I ZALOGUJ SIĘ W //MAIL.`. //MAIL: `KLIENT POCZTY ELEKTRONICZNEJ`, `ADRES SKRZYNKI`, `PRZECIĄGNIJ LUB KLIKNIJ ADRES I WSTAW GO W POLE LOGIN.`, `BRAK HASŁA — UŻYJ //ŁAMACZ HASEŁ`, `WRÓĆ DO SKRZYNKI`, `POBIERZ ZAŁĄCZNIK`, `POBIERANIE ZAŁĄCZNIKA…`, `NAJPIERW UTWÓRZ FILTR PRZEKIEROWANIA W USTAWIENIACH POCZTY.`, `WYBIERZ WIADOMOŚĆ Z LISTY PO LEWEJ.`, `WYBIERZ ADRES PRZEKIEROWANIA`, `ZAPISZ FILTR`, ekran `SESJA WYGASŁA`: `ADMINISTRATOR ZMIENIŁ HASŁO DO SKRZYNKI. POBRANA FAKTURA ZAPISANA NA PULPICIE.`, ekran 2FA (po QA, zastąpione): `UŻYJ MENEDŻERA HASEŁ (IKONA KLUCZA)`, `MENEDŻER HASEŁ`, `MENEDŻER HASEŁ — ZAPISANE KONTA`, `UZUPEŁNIJ`, `MENEDŻER HASEŁ UZUPEŁNIA DANE LOGOWANIA…`, `DANE LOGOWANIA UZUPEŁNIONE Z MENEDŻERA HASEŁ.`, `KOD 2FA:`, `PRZENIEŚ KOD Z TABLETU HAKERA`, `TABLET HAKERA`, `PRZECIĄGNIJ LUB KLIKNIJ KOD I WSTAW GO W POLE KOD 2FA.`, `TWÓJ KOD LOGOWANIA`, `ZALOGUJ Z KODEM`, skrzynka: `OCZEKIWANIE NA PRZEKIEROWANE WIADOMOŚCI…`, `ODŚWIEŻANIE SKRZYNKI…`, `BRAK MAILI — CZEKAMY NA SYGNAŁ O FAKTURZE…`, `WYSYŁANIE WIADOMOŚCI DO KSIĘGOWOŚCI GREEDER…`, chipy `BANK: PRZELEW` / `GREEDER` / `VINCI PR`. //MENEDŻER HASEŁ: `SEJF DANYCH LOGOWANIA`, `ODSZYFROWYWANIE BAZY KONT…`, `ZAPISANE KONTA`, (po QA) `KONTO DO LOGOWANIA`, `SEJF ODBLOKOWANY. DANE KONTA T.ANDERSON@VINCI-PR.CLOUD UZUPEŁNISZ NA STRONIE LOGOWANIA //MAIL.`, `SEJF ODBLOKOWANY. KLIKNIJ DALEJ I OTWÓRZ //MAIL — TAM MENEDŻER UZUPEŁNI DANE LOGOWANIA.`. //EDYTOR PDF: `EDYTOR DOKUMENTÓW KSIĘGOWYCH`, `ZAKTUALIZOWANO`, `NUMER KONTA OD BYTE_MASTERA`, `PRZECIĄGNIJ LUB KLIKNIJ NUMER KONTA I WSTAW GO NA FAKTURĘ.`, `ZATWIERDŹ DOKUMENT`, `FAKTURA ZATWIERDZONA`, `DALEJ`, ZADANIA `ODPOWIEDZ BYTE_MASTEROWI NA CZACIE, ABY OTRZYMAĆ NUMER KONTA.`, `FAKTURA ZATWIERDZONA. KLIKNIJ DALEJ I WYŚLIJ JĄ W //MAIL.`. //VPN: `ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.` (jak M5/M7). Opis misji: `Przejęcie skrzynki bez 2FA, filtr przekierowania poczty i podmiana faktury (BEC)`. | 3–4 | **ZATWIERDZONE** (04.12.2026, QA R1) |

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
| 04.12.2026 | QA R1: nowe lekcje raportu. D1 atak „Ustawiasz w skrzynce ukryty filtr, który kopiuje pocztę na adres różniący się od firmowego jednym myślnikiem (VINCI-PR zamiast VINCIPR).”, obrona „Każdą zmianę numeru konta na fakturze potwierdź telefonicznie pod numerem, który już znasz, nie z maila. Regularnie przeglądaj filtry i przekierowania w poczcie i usuwaj obce.” D2 atak „Skrzynka agencji miała proste hasło VINCIPR123 i nie miała drugiego składnika, więc złamałeś ją w kilka sekund.”, obrona „Włącz na poczcie firmowej weryfikację dwuskładnikową (aplikacja lub klucz sprzętowy). Hasło ustaw długie i unikalne, bez nazwy firmy i roku — najlepiej w menedżerze haseł.” | Debrief |
| 04.12.2026 | QA R1: do książki i quizu (krok 5), nie do raportu: zmiana hasła nie usuwa obcych filtrów, reakcja na alert o zmianie hasła, po wpłacie na złe konto natychmiast telefon do banku i IT. | Krok 5 |
| 04.12.2026 | QA R1: D1 poziomy bez zmian; nowy `failText` K.A.MOSS „Dział IT Vinci PR zauważył regułę przekierowującą firmową pocztę na nieznaną domenę VPR.CLOUD i zablokował skrzynkę — próba przejęcia korespondencji została wykryta.”; feedback HACKER123 w 2. osobie. | Etap 2, D1 |
| 04.12.2026 | QA R1: D2 tylko jedna zła opcja — usunięty kod `43658` (`PORTFEL BTC`) z kart i tabletu, żeby D2 sama nie dawała niezaliczenia. Po błędnym kodzie poczta pokazuje `NIEPRAWIDŁOWY KOD 2FA — LOGOWANIE ODRZUCONE.` | Etap 3, D2 |
| 04.12.2026 | Po QA (uwagi właściciela): menedżer haseł pokazany na stronie logowania //MAIL (ikona klucza → lista kont → UZUPEŁNIJ → login i hasło wpisują się same); //MENEDŻER HASEŁ tylko odblokowuje sejf. Kod 2FA bez oceny: jeden kod `79513` z tabletu przenoszony w pole `KOD 2FA:`. M8 ma 1 decyzję (D1, 100 pkt); lekcja o haśle i 2FA wcielona do lekcji D1 (obrona: 3 zdania). Próg 70% bez zmian: odrzucenie `HACKER123@CLOUD.COM` = 50%, misja niezaliczona; wariant 2 mostka nieosiągalny. | Etap 3, D1, D2, raport |
| 04.12.2026 | QA R1: mail Vinci „OSTATNIE OSTRZEŻENIE”: „DZIEŃ DOBRY, NIE OTRZYMALIŚMY JESZCZE PŁATNOŚCI ZA FAKTURĘ…” zamiast „MINĄŁ TERMIN ZAPŁACENIA…”; łamacz „TRWA ŁAMANIE HASŁA…” (bez „SŁOWNIKOWEGO”); ekran `SESJA WYGASŁA` i nowe teksty interfejsu zatwierdzone. | Etapy 2, 5 |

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

04.12.2026 (krok 4): QA w 2 rundach (`docs/qa.md`).
- Runda 1: 5 recenzentów (złe wybory, zgodność, kanon, dydaktyka, standard/UI w przeglądarce).
  - Poprawki kodu: lista maili bez przewijania, DALEJ w //EDYTOR PDF, tablet, adres w jednej linii, podgląd „…CLOU...”, odnośniki w kanonie (`c337ebf`).
  - Decyzje właściciela (`3cc49b7`): nowe lekcje D1–D2, `failText` K.A.MOSS, D2 bez `43658`, komunikat poczty po złym kodzie 2FA, mail „NIE OTRZYMALIŚMY JESZCZE PŁATNOŚCI…”, drobne teksty.
- Runda 2: zmienione miejsca, tylko N.
- Regresja: `tsc` 0, 782/782, SCORM M8 148,8 KB.
- Do kroku 5: w książce i quizie omówić zmianę hasła a filtry, alerty o zmianie hasła, wstrzymanie płatności i reakcję po wpłacie na złe konto.

04.12.2026 (po QA, uwagi właściciela, `bf38b71`): menedżer haseł na stronie logowania //MAIL z animacją wpisywania, kod 2FA bez oceny (przeniesienie z tabletu), M8 z jedną decyzją i scaloną lekcją D1. Sprawdzone w przeglądarce 1366×768 (lista kont, wpisywanie, przeniesienie kodu, `BRAK MAILI`, sejf w //MENEDŻER HASEŁ). Krok 5: quiz nie może pytać o wybór kodu 2FA jako decyzję z gry.

Następny krok: `rbt-moodle-ksiazka-quiz`.

07.12.2026 (audyt merytoryczny, `docs/audyt-merytoryczny-m8-m9.md`): obrona D1 poprawiona (M8-Ś1–Ś3). Do książki Moodle (krok 5): biała lista podatników VAT przed opłaceniem faktury (M8-S1); po przelewie na złe konto od razu telefon do banku z prośbą o wstrzymanie, potem policja i CERT Polska (M8-S2).
