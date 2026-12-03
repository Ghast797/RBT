# Misja 07: Smith Co — QA (krok 4)

Plik stanu QA (skill `rbt-qa-misji`). Status procesu: [`status.md`](status.md).

## Runda 1 (03.12.2026)

Recenzenci (subagenci, nie pisali kodu misji):
- złe wybory — Opus;
- zgodność ze scenariuszem, treść dydaktyczna, standard i interfejs — Sonnet;
- spójność z kanonem — Haiku.

Złe wybory, zgodność, dydaktyka i spójność sprawdzano z kodu. Standard i interfejs sprawdzano w przeglądarce (1366×768, wybiórczo 1920×1080, `?mission=7&dev=1`).

Koordynator potwierdził:
- w przeglądarce: kolejkę //SCAM, ekran pod modalem 0/5, ZADANIA, ścieżkę słabszego D1 (3/5) i 0/5;
- w `scoring.ts`: wynik ZW-01.

Regresja przed poprawkami: `tsc` 0, 759/759 testów, `package-scorm --all` OK (M7 150,9 KB, bez tekstów innych misji).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R1-ZW-01 | W | złe wybory | `ScamApp.tsx` (skutek D1), `core/scoring.ts`; `status.md` „Decyzje” 03.12 | Słabsze D1, w którym obce logo zastępuje bank z ofiarami (Leprechaun, GREEN, Jeffrey), daje D1 suboptimal. Tej samej ofiary brakuje potem w D3 (najwyżej 3/5 → suboptimal). Wynik: 100 − 16,67 − 16,67 = **66,67% < 70% → misja niezaliczona**, a BM mówi „ZOBACZYMY. ZA DUŻO BŁĘDÓW…”. Raport D3: „LEPIEJ: 4/5”, choć 4/5 było nieosiągalne. | treść | zrobione |  | Właściciel 03.12.2026: ofiary bez banku poza D3. `scamLogic.ts`: `scamReach` + `resolveScamResult` — odpowiedź `udane/mogące się zalogować`, ideal = wszystkie osiągalne; „LEPIEJ” z `scamBetterAnswerVariants` (warianty po id opcji). Testy w `mission7`, `m7-scam`. |
| R1-ZW-02 | S | złe wybory | //SCAM, ofiara bez banku | Ofiara, której banku nie było na stronie, ma kartę z podpisem „PRZECHWYCONE DANE LOGOWANIA” i login w kolejce, a zaraz potem: „BANKU OFIARY NIE BYŁO NA TWOJEJ STRONIE — OFIARA NIE MOGŁA SIĘ ZALOGOWAĆ.” | treść | zrobione |  | Właściciel 03.12.2026: podpis karty ofiary bez banku „OFIARA NIE ZNALAZŁA SWOJEGO BANKU”. |
| R1-ZW-03 | S | złe wybory / zgodność | raport D1 i D2 (`DebriefApp` ukrywa pytanie, gdy decyzja ma tytuł) | D1: „FAŁSZYWA BRAMKA PŁATNOŚCI”, „TWÓJ WYBÓR: NIE”, „LEPIEJ: TAK” — bez pytania nie wiadomo, do czego jest „NIE”. D2: „TWÓJ WYBÓR:” to cały tekst polecenia (VR: `TAK`). | treść | zrobione |  | Właściciel 03.12.2026: odpowiedzi opisowe. D1 = etykieta opcji („6 NAJPOPULARNIEJSZYCH BANKÓW Z LISTY POODLE.COM” / „SZABLON Z LOGOTYPEM PRO BANK LUB STANDARD BANK”); D2 `[NOWY TEKST]` „SMS O RAPORCIE BEZPIECZEŃSTWA PO WYCIEKU” / „SMS O ZWROCIE PIENIĘDZY ZA WPŁATĘ”. |
| R1-ZW-04 | N | złe wybory / standard | //SCAM, brak banku i odmowa | Przy ofierze bez banku ZADANIE „WYBIERZ BANK OFIARY…”, a prawy panel pokazuje bank poprzedniej ofiary. Przy odmowie ZADANIE „WYBIERZ KWOTĘ…”. | kod | zrobione | | Połączone z R1-UI-03. Przy braku banku prawy panel nie pokazuje nagłówka banku. |
| R1-ZW-05 | N | złe wybory | //SCAM, 0/5 | Pod modalem „OPERACJA NIEUDANA” zielony znacznik i „WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” | kod | zrobione | | Połączone z R1-UI-02. |
| R1-ZW-06 | N | złe wybory | //SCAM, `CHERRY_WOLF16` | Ofiara odmawia przy „10 000 zł” — tej samej kwocie, którą ofiara 1 przyjęła. Komunikat jak przy złej kwocie: „OFIARA NIE WYSŁAŁA KODU SMS”. | treść | zrobione |  | Właściciel 03.12.2026: `refusalMessage` ofiary „OFIARA PRZECZYTAŁA KWOTĘ W SMS-IE I NIE PODAŁA KODU”. |
| R1-ZW-07 | N | złe wybory | mostek końcowy | Przy skoku `?dev=1` bez D1/D2 i D3 = 4/5 BM nie ma wariantu | kod | odrzucone | | Tylko tryb dev; w grze i w SCORM 8 kombinacji daje dokładnie jeden wariant. |
| R1-ZS-01 | S | zgodność | raport D2 | „TWÓJ WYBÓR: NAPISZ WIADOMOŚĆ, W KTÓREJ PO WYCIEKU DANYCH…” (VR: `TWOJA ODPOWIEDŹ: TAK`) | treść | zrobione |  | Razem z R1-ZW-03. |
| R1-ZS-02 | N | zgodność | podtytuły aplikacji w `AppHeader`, `mission.subTitle` | „WYSZUKIWARKA POODLE.COM”, „PROJEKT SYSTEMU MULTIPŁATNICZEGO”, „AI DO PISANIA WIADOMOŚCI SMISHINGOWYCH”, „MASOWA WYSYŁKA WIADOMOŚCI”, „PRZEJĘTE LOGOWANIA Z FAŁSZYWEGO SYSTEMU MULTIPŁATNICZEGO” — nie ma ich w scenariuszu ani na liście nowych tekstów | treść | zrobione | | Dopisane do listy nowych tekstów w `status.md`. |
| R1-ZS-03 | N | zgodność | `scamConfig.labels` aria | „Przechwycone dane ofiary”, „Strona logowania banku” (tylko czytnik ekranu) | treść | zrobione | | Na liście nowych tekstów w `status.md` (z przeglądu kroku 3). |
| R1-SP-01 | S | spójność | `mission7.json` intro; kanon „M6 -> M7” | Gracz: „MIELIŚMY SZKODZIĆ FIRMOM, A NIE LUDZIOM”; kanon: „pierwszy atak na zwykłych pracowników”, choć M6 oszukała gości zbiórki | treść | zrobione | | Dialog jest 1:1 z VR i zostaje. Poprawiony wiersz kanonu: „pierwszy masowy atak na prywatne pieniądze pracowników — wcześniej ludzie byli tylko drogą do firmy (M2–M4) albo gośćmi oszukanej zbiórki (M6)”. |
| R1-SP-02 | S | spójność | waluta zł vs `$` w M4 | „KWOTA: $ 200 000” (M4) vs kwoty w zł (M7) | treść | odrzucone | | Decyzja właściciela 03.12.2026, zapisana w kanonie (tabela misji, M7). Sekcja 7 kanonu jest na nierozstrzygnięte sprzeczności. |
| R1-SP-03 | N | spójność | `[NOWY TEKST]` w `stages.ts` | — | treść | odrzucone | | Duplikat listy „Nowe teksty interfejsu” w `status.md`. |
| R1-DY-01 | W | dydaktyka | D3 obrona (`mission7.json`, `scenario.md`) | „Kod 2FA chroni konto tylko na prawdziwej stronie banku — nigdy nie wpisuj go po wejściu z linku w SMS-ie.” | treść | zrobione |  | Właściciel 03.12.2026: przyjęta propozycja. |
| R1-DY-02 | W | dydaktyka | D3 atak | „Oszust loguje się Twoimi danymi na prawdziwej stronie banku i zleca przelew na dużą kwotę, licząc, że wpiszesz kod SMS bez czytania treści wiadomości.” | treść | zrobione |  | Właściciel 03.12.2026: przyjęta propozycja. |
| R1-DY-03 | S | dydaktyka | D3 tytuł | „KOD SMS I KWOTA PRZELEWU” (5 słów; standard 2–4) | treść | zrobione |  | Właściciel 03.12.2026: „PODMIENIONA KWOTA”. |
| R1-DY-04 | S | dydaktyka | D1 obrona | „…otwórz aplikację banku i sprawdź adres przed podaniem hasła.” | treść | zrobione |  | Właściciel 03.12.2026: przyjęta propozycja. |
| R1-DY-05 | S | dydaktyka | D2 obrona | „Bank nie prosi SMS-em o weryfikację konta ani o wpłatę.” | treść | zrobione |  | Właściciel 03.12.2026: przyjęta propozycja (obejmuje R1-DY-06 i R1-DY-13). |
| R1-DY-06 | S | dydaktyka | D2 | Lekcja nie mówi, że SMS napisała AI (bez błędów, „skrojony” pod wyciek) | treść | zrobione |  | W obronie D2 („…nawet gdy jest napisany bez błędów”). |
| R1-DY-07 | S | dydaktyka | D3 „CO BYŁO ŹLE” | „…kwota nie przypominała „symbolicznej złotówki” albo bank ofiary nie był na Twojej stronie.” | treść | zrobione |  | Właściciel 03.12.2026 (po ZW-01): „Część ofiar nie podała kodu, bo kwota w SMS-ie wyraźnie odbiegała od „symbolicznej złotówki”.” |
| R1-DY-08 | N | dydaktyka | D1 „CO BYŁO ŹLE” | „Na stronie zabrakło części najpopularniejszych banków…” | treść | zrobione |  | Właściciel 03.12.2026: „Wstawiłeś mało znany bank zamiast popularnego, więc klienci pominiętego banku nie mieli gdzie się zalogować.” |
| R1-DY-09 | S | dydaktyka | ZADANIE D1 | „PRZECIĄGNIJ LOGOTYPY NAJPOPULARNIEJSZYCH BANKÓW NA SZABLON…” — podpowiada odpowiedź | treść | odrzucone | | 1:1 z VR i zatwierdzone w ZADANIACH etapu 1 (03.12.2026). Trudność D1 to pamiętanie listy z POODLE.COM. |
| R1-DY-10 | N | dydaktyka | D2 B2, kwestia mentora | „ZWROT PIENIĘDZY? BANK NIE ODDAJE KASY ZA WPŁATĘ, TO OD RAZU BRZMI JAK OSZUSTWO.” | treść | zrobione |  | Właściciel 03.12.2026: BM „WPŁATA W ZAMIAN ZA ZWROT TO ZNANY SCHEMAT, LUDZIE GO ROZPOZNAJĄ. WYBIERZ INACZEJ.”; feedback „Wpłata w zamian za zwrot to znany schemat — ofiary szybko go rozpoznają, więc SMS byłby mało wiarygodny.” |
| R1-DY-11 | N | dydaktyka | ZADANIA końcowe | „PROJEKT ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” | treść | odrzucone | | Wzór przyjęty w całej grze (M6 R1-02). |
| R1-DY-12 | N | dydaktyka | VPN | „POPRAW OKTETY.” | treść | odrzucone | | Ten sam tekst w M4 i M5; zmiana tylko w całej grze naraz. |
| R1-DY-13 | N | dydaktyka | treść SMS | Lekcja D2 mogłaby nazwać sygnały z SMS-a widocznego na ekranie | treść | zrobione |  | W obronie D2 (R1-DY-05). |
| R1-UI-01 | S | standard | //SCAM, kolejka na prawym monitorze | Od startu widać ofiary serii 2–3 („JAMES86”, „BLUEBERRYKANGAROO”), zanim „WYKRYTO LOGOWANIA Z DRUGIEJ SERII SMS” | kod | zrobione | | Seria pojawia się w kolejce po swoim komunikacie. Przeglądarka: 2 → 4 → 5 pozycji. Test w `m7-scam`. |
| R1-UI-02 | S | standard | //SCAM, 0/5 | Pod modalem porażki „WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” | kod | zrobione | | Przy critical: czerwony krzyżyk, „PRZELEW ZATWIERDZONY: 0/5”, bez ZADANIA i bez „wróć…”. Test w `m7-scam`. |
| R1-UI-03 | S | standard | //SCAM, baner serii, odmowa, brak banku | ZADANIE nieaktualne przez 1,4–1,8 s automatycznego przejścia | kod | zrobione | | `[NOWY TEKST]` „POCZEKAJ NA KOLEJNE PRZEJĘTE LOGOWANIE.” (baner, odmowa, brak banku, po zatwierdzeniu). |
| R1-UI-04 | S | standard | //TOR, wyniki | Po zaliczeniu dalej „ZNAJDŹ W POODLE.COM LISTĘ…”, brak wskazówki, co dalej | kod | zrobione | | `[NOWY TEKST]` „ZAPAMIĘTAJ BANKI Z LISTY I OTWÓRZ //EDYTOR STRON WWW.” |
| R1-UI-05 | N | standard | //CHAT AI HAKERA, po skopiowaniu | ZADANIE dalej „SKOPIUJ WYGENEROWANĄ WIADOMOŚĆ.” | kod | zrobione | | `[NOWY TEKST]` „WIADOMOŚĆ SKOPIOWANA. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” (wzór //EDYTORA). |
| R1-UI-06 | S | standard | //SMS po wklejeniu (dev) | Czeka opcja „WIADOMOŚĆ SKOPIOWANA. CO DALEJ?” przy ZADANIU „POPROŚ BYTE_MASTERA O NUMERY…” | kod | odrzucone | | Artefakt `?dev=1`: recenzent otworzył //SMS przed mostkiem po //CHAT AI HAKERA. W grze //SMS odblokowuje dopiero ten mostek (przejście w przeglądarce w kroku 3). |
| R1-UI-07 | S | standard | //SMS, ekran listy numerów | ZADANIE „PRZECIĄGNIJ LISTĘ NUMERÓW…” i komunikat „PRZECIĄGNIJ NUMERY TELEFONÓW, NA KTÓRE MA BYĆ WYSŁANA WIADOMOŚĆ SMS”; karta źródła wyższa niż pole | kod | odrzucone | | Komunikat 1:1 z VR. Zasada „pola na jednej wysokości” dotyczy par pól (login ↔ login), a tu jest plik i strefa upuszczenia. |
| R1-UI-08 | N | standard | //CHAT AI HAKERA, blokada VPN | Na ekranie „WŁĄCZ VPN” ZADANIE „DOPASUJ SWÓJ ADRES IP…” | kod | zrobione | | `[NOWY TEKST]` ZADANIE „WŁĄCZ VPN.” Tytuł VPN łamiący się do 2 linii: bez zmian (z VR). |
| R1-UI-09 | N | standard | //EDYTOR, pula | Po przeniesieniu logo zostaje puste miejsce w puli | kod | odrzucone | | Celowo: pozostałe logo nie przeskakują pod kursorem (jak M6). |
| R1-UI-10 | N | standard | //EDYTOR, tasowana pula | Recenzent zapisał projekt ze złymi logo | kod | odrzucone | | Pula jest tasowana celowo (`useShuffled`). Zapis z obcym logo to D1 suboptimal, nie błąd. |

## Runda 2 (03.12.2026)

Zakres: zmiany z rundy 1 (commity `13e89b6`, `2335c40`) plus regresja.

Recenzent (subagent Sonnet, nie pisał zmian) sprawdzał z kodu. Przeliczył regułę D3 dla wszystkich 7 możliwych stron ze słabszego D1 i dla każdej liczby przelewów. Teksty decyzji właściciela są wdrożone 1:1, starych kopii nie ma.

Koordynator sprawdził w przeglądarce (1366×768, `?mission=7&dev=1`):
- strona bez Leprechaun: dwie ofiary z podpisem „OFIARA NIE ZNALAZŁA SWOJEGO BANKU”;
- `CHERRY_WOLF16`: „OFIARA PRZECZYTAŁA KWOTĘ W SMS-IE I NIE PODAŁA KODU”;
- podsumowanie: „PRZELEW ZATWIERDZONY: 1/3”;
- mostek: BM „BĄDŹ DOBREJ MYŚLI. ALE NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW”;
- raport D1: „TWÓJ WYBÓR: 6 NAJPOPULARNIEJSZYCH BANKÓW Z LISTY POODLE.COM” i nowa obrona;
- raport D3: „PODMIENIONA KWOTA”, „TWÓJ WYBÓR: 1/3”, „LEPIEJ: 2/3”, nowe CO BYŁO ŹLE, atak i obrona;
- przy 0/5: kolejka 2 → 4 → 5, ZADANIE „POCZEKAJ NA KOLEJNE PRZEJĘTE LOGOWANIE.”, brak „wróć do rozmowy”.

Wyniki z ostatniej przeglądarki: //TOR „ZAPAMIĘTAJ BANKI Z LISTY I OTWÓRZ //EDYTOR STRON WWW.”, //CHAT AI HAKERA „WŁĄCZ VPN.”. Konsola bez błędów w bieżącym wczytaniu.

Regresja: `tsc` 0, 760/760 testów, `package-scorm --all` OK (M7 151,7 KB).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R2-01 | S | spójność | `scenario.md` (D1 skutek, D3), `status.md` „Decyzje” | Dokumenty nadal mówią „Słabszy D1 ogranicza więc D3 — świadomie”, „`4/5` = ideal; `1/5`–`3/5` = suboptimal”, a także podają starą kwestię BM i stare CO BYŁO ŹLE | treść | zrobione | | `scenario.md`: reguła D3 opisana wprost (etap 4) i skutek D1 poprawiony. `status.md`: stare wpisy oznaczone „Zastąpione QA R1”. Ważne dla kroku 5 (książka, quiz). |
| R2-02 | N | spójność | `scenario.md`, mostek końcowy | „GRACZ (gdy D3 = 4/5)” / „(gdy D3 < 4/5)”: przy stronie bez banku ideał to np. `3/3` | treść | zrobione | | „gdy D3 = ideal, np. 4/5” / „gdy D3 nie jest ideal” (tak działa kod). |
| R2-03 | N | testy | `tests/mission7.test.ts` | Test „LEPIEJ” sprawdzał tylko stronę bez Leprechaun; wynik misji był stałą, a nie wynikiem silnika | kod | zrobione | | Nowy test: każda strona (brak 0–2 banków ofiar) i każda liczba przelewów. Sprawdza poziom, odpowiedź, „LEPIEJ”, wariant gracza, dokładnie jeden wariant BM (punkty z `pointsForTier`) oraz to, że samo słabsze D1 daje ≥ 70%. |

## Runda 3: ręczne QA właściciela (03.12.2026)

Właściciel przeszedł misję sam. Pięć uwag, wszystkie wdrożone.

| ID | waga | wymiar | gdzie | co widzi gracz | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R3-01 | S | spójność z VR | intro, rozmowa z BM | „ZNOWU TY?” pisze BYTE_MASTER, a w VR to kwestia gracza; BM odpowiada drugą linijką | kod | zrobione | | Nowe pole silnika `intro.playerOpening`: gracz wysyła kwestię, zanim rozmówca coś napisze. Kwestia trafia też do historii czatu. M7: `playerOpening: "ZNOWU TY?"`, pierwszy dymek BM to „A I OWSZEM, WYLUZUJ…”. |
| R3-02 | S | tempo | //SCAM, wynik ofiary | Po odmowie („ofiara przeczytała i nie podała kodu”), zatwierdzeniu i braku banku ekran sam przechodzi do następnej ofiary, zanim gracz doczyta | kod | zrobione | | Wynik ofiary, baner serii i podsumowanie czekają na przycisk DALEJ. ZADANIE: `SPRAWDŹ WYNIK I KLIKNIJ DALEJ.` / `KLIKNIJ DALEJ, ŻEBY OBSŁUŻYĆ NOWE LOGOWANIA.` |
| R3-03 | S | UI | //SCAM, strony logowania | Lewa i prawa strona to same pola login/hasło, bez wyglądu strony banku; nie ma czego dopasować | kod | zrobione | | Nowy `BankLoginPage`: każdy bank ma własne kolory, wzór tła, nagłówek z logotypem i hasłem, menu, ilustrację i linki pod formularzem (dane w `scamConfig.banks[].skin`). Lewa strona = wygląd banku ofiary; prawa zaczyna na innym banku — gracz przełącza zakładki, aż wygląda tak samo. Grafiki zastępcze (SVG), docelowe mogą je zastąpić. |
| R3-04 | S | tempo | komunikaty po wykonaniu zadania (//EDYTOR, //CHAT AI HAKERA, //SMS kolejka, //SCAM podsumowanie) | Komunikat sukcesu znika po 1,5–2 s razem z aplikacją, np. po zebraniu pieniędzy w //SCAM | kod | zrobione | | Każdy z tych ekranów ma przycisk DALEJ, który dopiero zalicza etap (silnik zamyka aplikację i zaczyna rozmowę). ZADANIA: „… KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” |
| R3-05 | N | UI | raport, przegląd decyzji | Bloki ATAK / OBRONA stoją tuż pod „TWÓJ WYBÓR” | kod | zrobione | | Silnik (`DebriefApp`, widok przeglądu): lekcja atak/obrona na środku wolnego miejsca karty, z odstępem od wyboru. Zmiana dotyczy wszystkich misji. |

## Warunek końca

Po rundzie 2 w `qa.md` nie ma otwartych pozycji W ani S. Każda pozycja „czeka na właściciela” ma decyzję z 03.12.2026. Krok 4 zamknięty.

Do akceptacji właściciela zostają nowe teksty interfejsu (lista w `status.md`, wiersz „Nowe teksty interfejsu z kroku 3”). Nie blokują QA: to etykiety i ZADANIA oznaczone `[NOWY TEKST]`.

