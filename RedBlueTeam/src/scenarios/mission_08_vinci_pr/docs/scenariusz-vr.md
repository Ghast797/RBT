# Misja 08: Vinci PR — scenariusz z nagrania VR
- firma-cel: Vinci PR (agencja PR-owa) oraz Greeder (firma Aleksandry Walewskiej / rafineria)
- nagroda: 2,38 BTC
- data i godziny na ekranie: 28.05.2026 (w skrzynce mailowej widoczne także daty wiadomości: 25.04, 21.05, 27.05, 28.05; brak zegara godzinowego)
- licznik postępu / certyfikatu: 7/10 (po ukończeniu Zadania 7: Smith Co; Zadanie 8: Vinci PR; Zadanie 9: YourFuel; Zadanie 10: zablokowane/tajne)
- ocenianych decyzji: 2
- nagranie pokazuje: ścieżkę idealną i złe wybory: D1 (03:54)
- źródło: Vinci_PR.mp4 (https://youtu.be/mJdhGeq8N2g)

## Intro (rozmowa z BYTE_MASTER)
- BM: "TO JUŻ CHYBA BĘDZIE OSTATNI TEST. MOŻEMY ZACZYNAĆ?"
- GRACZ: "W KOŃCU, NIE MOGĘ SIĘ JUŻ DOCZEKAĆ" (jedyna opcja)
- BM: "NASZA OSTATNIA AKCJA SPRAWIŁA, ŻE KONCERNY PALIWOWE MIAŁY CIĘŻKI ORZECH DO ZGRYZIENIA I DŁUGO ODKRĘCAŁY CAŁĄ SYTUACJĘ Z WYCIEKIEM I KRADZIEŻĄ DANYCH"
- BM: "JEDNAK NAWET JEŚLI UDA NAM SIĘ UPUBLICZNIĆ FREEVOLT, LUDZIE MOGĄ NIE BYĆ PRZEKONANI DO CAŁEJ IDEI WOLNEJ ENERGII"
- GRACZ: "JAK TO?" (jedyna opcja)
- BM: "WSZYSTKO PRZEZ AGENCJE TAKIE JAK VINCI PR"
- GRACZ: "CO TO ZA FIRMA?" (jedyna opcja)
- BM: "TO AGENCJA PR-OWA ZAJMUJĄCA SIĘ GREENWASHINGIEM, WSPIERAJĄCA DZIAŁANIA ALEKSANDRY WALEWSKIEJ I JEJ RAFINERII. OSTATNIO PRZEPROWADZALI DUŻĄ KAMPANIĘ PR-OWĄ Z TYM ZWIĄZANĄ"
- BM: "Z MOICH ŹRÓDEŁ WYNIKA, ŻE ZA CHWILĘ AGENCJA WYSTAWI OLI GRUBĄ FAKTURĘ ZA TE DZIAŁANIA. MUSIMY ZEPSUĆ TE RELACJE. ZNAMY ICH ADRESY MAILOWE W TEJ TRANSAKCJI"
- GRACZ: "ROZUMIEM. MYŚLĘ, ŻE MOŻEMY PRZEJĄĆ NIEPOSTRZEŻENIE KONTROLĘ NAD SKRZYNKĄ AGENCJI I DOKŁADNIE PRZYJRZEĆ SIĘ TEMU PROCESOWI" (jedyna opcja)
- BM: "RACZEJ NIE BĘDZIE Z NIMI PROBLEMU. AGENCJA UŻYWA SŁABEGO SERWERA POCZTY BEZ PODWÓJNYCH ZABEZPIECZEŃ. ZARAZ CI PRZEŚLĘ ADRES EMAIL, NA KTÓRY POWINIENEŚ SIĘ WŁAMAĆ"
- uruchomienie systemu: `//HACKERS.OS` (data na pasku: `28.05.2026`)
- BM: "WBIJ SIĘ NA TEN ADRES:"
- BM: "MARKETING@VINCIPR.CLOUD"
- GRACZ: "ZABIERAM SIĘ ZA PRACĘ. JAK SIĘ UDA, ZNAJDĘ MAILE DOTYCZĄCE TEJ KAMPANII I STARE FAKTURY. DAJ MI TYLKO CHWILĘ NA ZMIANĘ IP" (jedyna opcja)

## Etap 1: //VPN (01:56–02:14)
Klocek: VpnRouter (wniosek)
Cel dydaktyczny: Uświadomienie, że cyberprzestępcy maskują swoje prawdziwe IP przed atakiem na infrastrukturę firmy, aby utrudnić wykrycie i przypisanie włamania. (wniosek)
Ekrany: ekran konfiguracji VPN z docelowym i aktualnym adresem IP → ekran konsoli `HACKERSBIOS 2.0 Release 6.1 AI` (`AI VERSION 1.7.4`, `BYPASSING VPN SEQUENCE`, `FINISHED IN 0.0s`) → komunikat `POMYŚLNIE DOPASOWANO IP`

Materiały na ekranie:
- Nagłówek: `VPN — DOPASUJ SWOJE IP, ABY UNIKNĄĆ WYKRYCIA`
- `POŻĄDANY ADRES IP: 77.141.195.139`
- `AKTUALNY ADRES IP: 76.129.191.130` (startowy adres IP przed zmianą oktetów)
- Przyciski na ekranie: `DOPASUJ W AI`, `POPRZEDNI OKTET`, `NASTĘPNY OKTET`

Dialog w aplikacji:
- brak

Minigra: Gracz ustawia cztery oktety adresu IP z `76.129.191.130` na `77.141.195.139` (w VR za pomocą obrotowego pierścienia i przycisków zmiany oktetu). Po dopasowaniu wszystkich czterech oktetów uruchamia się sekwencja `BYPASSING VPN SEQUENCE` i pojawia się komunikat `POMYŚLNIE DOPASOWANO IP`.
- `[DO DECYZJI]` W VR gracz kręci wirtualną obręczą trzymaną przyciskiem Grip (`ZŁAP OBRĘCZ ZA POMOCĄ PRZYCISKU GRIP I ZAKRĘĆ NIĄ TAK, ABY WYBRAĆ NUMER ZGODNY Z NUMEREM WSKAZANYM W POŻĄDANYM ADRESIE IP`), aby ustawić wartości oktetów. Mechanika obrotowa nie przenosi się bezpośrednio na mysz — w wersji 2D zastępuje ją gotowy klocek `VpnRouter`.

Mostek (rozmowa po etapie, cała):
- GRACZ: "UŻYJĘ METODY BRUTE FORCE Z WYKORZYSTANIEM AI. TAK BĘDZIE NAJSZYBCIEJ" (jedyna opcja)
- BM: "MIEJMY NADZIEJĘ, ŻE NIE UŻYWAJĄ SKOMPLIKOWANYCH HASEŁ I ZAJMIE NAM TO TYLKO CHWILĘ"
- odblokowuje: `//MAIL` oraz `//ŁAMACZ HASEŁ`

## Etap 2: //MAIL i //ŁAMACZ HASEŁ (02:28–04:36)
Klocek: ChoiceCards (wniosek)
Cel dydaktyczny: Pokazanie ryzyka stosowania prostych, słownikowych haseł (podatnych na atak brute-force) oraz braku uwierzytelniania dwuskładnikowego na współdzielonych skrzynkach firmowych, co pozwala atakującemu ustawić niewidoczne reguły przekierowania poczty. (wniosek)
Ekrany: `MAIL — PANEL LOGOWANIA` → `ŁAMACZ HASEŁ 0.9.0` (atak brute-force) → zalogowanie do `MARKETING@VINCIPR.CLOUD` → `USTAWIENIA → FILTRY → UTWÓRZ NOWY FILTR → DODAJ PRZEKIEROWANIE KOPII WIADOMOŚCI` (wybór adresu D1) → podgląd starego maila i pobranie załącznika `FV/24/04/26/...` → komunikat `SESJA WYGASŁA — ZOSTAŁEŚ WYLOGOWANY`

Materiały na ekranie:
- Panel logowania `//MAIL`: pola `LOGIN:` (`MARKETING@VINCIPR.CLOUD`), `HASŁO:` (`VINCIPR123` po złamaniu), napis `ODNAJDŹ ADRES NA CZACIE I PRZECIĄGNIJ GO`, przycisk `ZALOGUJ`.
- Aplikacja `//ŁAMACZ HASEŁ 0.9.0`: pole `ADRES MAILOWY:` (`MARKETING@VINCIPR.CLOUD`), logi ataku: `[BRUTE-FORCE] TARGET 193.17.41.255 LOGIN "KSIEGOWOSC" PASS "..."`, wynik: `SUKCES!`, złamane hasło: `VINCIPR123`.
- Skrzynka odbiorcza `MARKETING@VINCIPR.CLOUD` (lista maili):
  1. `T.ANDERSON@VINCIPR.CLOUD` | `27.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `DZIEŃ DOBRY, ZAMYKAMY MIESIĄC I POTRZEB...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  2. `KSIEGOWOSC@GREEDER.CLOUD` | `27.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `WYGLĄDA TO DOBRZE I ZGODNIE Z PRZEM...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  3. `GENERAL@VINCIPR.CLOUD` | `21.05` | Temat: `SPOTKANIE INTEGRACYJNE` | Podgląd: `HEJ! CHCIAŁBYM ZAPROSIĆ WSZYSTKICH NA S...`
  4. `ADS@WEBSITE.COM` | `20.04` | Temat: `ZAKUPY NA RATY` | Podgląd: `JUŻ TERAZ OFERUJEMY ATRAKCYJNE RATY 0...`
  5. `T.ANDERSON@VINCIPR.CLOUD` | `25.04` | Temat: `FAKTURA FV/24/04/26/02412` | Treść otwartego maila:
     - Od: `T.ANDERSON@VINCIPR.CLOUD`
     - Data: `25.04`
     - Temat: `FAKTURA FV/24/04/26/02412`
     - Treść:
       `DZIEŃ DOBRY,`
       `WYSYŁAM FAKTURĘ ZA POPRZEDNI MIESIĄC. OBEJMUJE RUTYNOWE DZIAŁANIA MARKETINGOWE.`
       `TOMASZ ANDERSON, MARKETING`
     - Załącznik: `FV/24/04/26/... (2.1 MB)`
  6. `ADS@WEBSITE.COM` | `19.04` | Temat: `ZAREZERWUJ SWOJE WAKACJE!` | Podgląd: `GRECJA? WŁOCHY? A MOŻE FRANCJA? WYBÓ...`
- Ustawienia poczty (`USTAWIENIA`): kafelki `OGÓLNE`, `ETYKIETY`, `KONTA`, `FILTRY`, `DODATKI`, `ZAAWANSOWANE` → po wejściu w `FILTRY`: `BRAK AKTYWNYCH FILTRÓW` + przycisk `UTWÓRZ NOWY FILTR` → przycisk `DODAJ PRZEKIEROWANIE KOPII WIADOMOŚCI`.

Dialog w aplikacji:
- Po wejściu do skrzynki `MARKETING@VINCIPR.CLOUD` (03:12):
  - GRACZ: "OK. NIE MA ŻADNYCH DODATKOWYCH ZABEZPIECZEŃ. MAM CAŁKOWITY DOSTĘP DO MAILA. ZAKŁADAM FILTRY, A POTEM PRZEJRZĘ WSZYSTKIE STARE WIADOMOŚCI" (jedyna opcja)

Decyzja D1: "POSIADASZ NASTĘPUJĄCE ADRESY. WYBIERZ TEN, Z POMOCĄ KTÓREGO PRZEPROWADZISZ ATAK:"
- `K.A.MOSS@VPR.CLOUD` | ZŁY WYBÓR W NAGRANIU (03:54) | poziom (wniosek): critical
- `T.ANDERSON@VINCIPR.CLOUD` | ideal | Ustawia regułę `PRZEKIEROWYWANIE WIADOMOŚCI NA: T.ANDERSON@VINCIPR.CLOUD`, co pozwala przejąć korespondencję i później wysłać podrobioną fakturę bezpośrednio z konta pracownika agencji obsługującego rozliczenia.
- `HACKER123@CLOUD.COM` | `[DO ZAPROJEKTOWANIA]`

Zły wybór D1 w nagraniu (03:54):
- wybrana opcja: `K.A.MOSS@VPR.CLOUD`
- reakcja na ekranie: W ustawieniach pojawia się komunikat `PRZEKIEROWYWANIE WIADOMOŚCI NA: K.A.MOSS@VPR.CLOUD`. Gra pozwala kontynuować misję aż do wysłania sfałszowanej faktury z konta `K.A.MOSS@VPR.CLOUD` (w Etapie 3 gracz loguje się przez Menedżer Haseł właśnie na `K.A.MOSS@VPR.CLOUD`, a w Etapie 5 wysyła stamtąd fakturę). Po wysłaniu faktury w skrzynce pojawia się nowa wiadomość:
  - Od: `CEO@VINCIPR.CLOUD` (`28.05`)
  - Temat: `ATAK NA VINCIPR`
  - Podgląd: `CHCIAŁBYM CIĘ POINFORMOWAĆ, ŻE TWOJA P...`
- kwestie po wyborze (po ujawnieniu ataku, 07:12–07:28):
  - GRACZ: "MAMY PROBLEM. ZORIENTOWALI SIĘ CO PRÓBOWAŁEM ZROBIĆ"
  - BM: "MYŚLAŁEM, ŻE PRACUJĘ Z PROFESJONALISTĄ"
  - BM: "CÓŻ, TERAZ TO TWÓJ PROBLEM. CZEŚĆ!"
- ekran porażki (07:30–07:46):
  - Nagłówek: `NIEUDANE HAKOWANIE` | `PORAŻKA — ZADANIE 8`
  - Statystyki: `1 IDEALNE WYBORY`, `0 DOBRE, ALE NIEIDEALNE WYBORY`, `1 BŁĘDÓW KRYTYCZNYCH` (dymek podpowiedzi: `Wybory, które powodują niepowodzenie zadania`), `ODZNAKA ZA 100%` (zablokowana)
  - Komunikat centralny: `NIEPOWODZENIE - BŁĄD KRYTYCZNY` | `0 % MAKSYMALNEGO WYNIKU` | `OTRZYMANE BITCOINY: 0,00 BTC`
  - Szczegóły na ekranie `TWOJE WYBORY`:
    - `WYBÓR 1 [X]` (`POWODUJE PORAŻKĘ`) — `PYTANIE: JAKI MAIL WYBRANO DO PRZEPROWADZENIA ATAKU?` — `TWOJA ODPOWIEDŹ: K.A.MOSS@VPR.CLOUD`
    - `WYBÓR 2 [V]` — `PYTANIE: CZY WYBRANO ODPOWIEDNI KOD SMS DO ZALOGOWANIA SIĘ?` — `TWOJA ODPOWIEDŹ: TAK`
  - Okno `POWTÓRKA`: `TWOJA PRÓBA ZAKOŃCZYŁA SIĘ NIEPOWODZENIEM. POWTÓRZ ZADANIE, ABY POPRAWIĆ BŁĘDY. TYLKO NAJLEPSZY WYNIK ZOSTANIE ZAPISANY.` (przyciski: `POWTÓRZ ZADANIE OD POCZĄTKU`, `POWTÓRZ ZADANIE DO WYBORÓW`, `NIEPOWODZENIE - SPRÓBUJ PONOWNIE`).
- co dalej: gracz klika `POWTÓRZ ZADANIE DO WYBORÓW` i wraca bezpośrednio do ekranu wyboru adresu w ustawieniach poczty (07:50), gdzie wybiera `T.ANDERSON@VINCIPR.CLOUD`.
- wpływ na późniejsze teksty: W Etapie 3 i 5 gracz loguje się i wysyła fakturę jako `T.ANDERSON@VINCIPR.CLOUD` zamiast `K.A.MOSS@VPR.CLOUD`, dzięki czemu atak nie zostaje od razu wykryty przez CEO Vinci PR, a faktura zostaje opłacona.

Minigra (w ramach Etapu 2):
1. Przeciągnięcie adresu `MARKETING@VINCIPR.CLOUD` z okna czatu w pole `LOGIN:` w `//MAIL` oraz uruchomienie łamania hasła w `//ŁAMACZ HASEŁ 0.9.0` (po wpisaniu `MARKETING@VINCIPR.CLOUD` program automatycznie łamie hasło metodą brute-force i uzupełnia `VINCIPR123`).
2. Otwarcie starego maila z `25.04` od `T.ANDERSON@VINCIPR.CLOUD` (`FAKTURA FV/24/04/26/02412`) i pobranie załącznika `FV/24/04/26/... (2.1 MB)` na pulpit jako plik `//FAKTURA FV/24/04/26...`. Po pobraniu następuje automatyczne wylogowanie z komunikatem `SESJA WYGASŁA — ZOSTAŁEŚ WYLOGOWANY` (administrator zorientował się i zmienił hasło).
- `[DO DECYZJI]` W VR gracz fizycznie chwyta kostkę z adresem e-mail z okna czatu (`ODNAJDŹ ADRES NA CZACIE I PRZECIĄGNIJ GO`) i rzuca ją w pole `LOGIN:`. W wersji 2D mechanikę tę należy zastąpić wyborem z listy lub automatycznym uzupełnieniem po kliknięciu.

Mostek (rozmowa po etapie, cała):
- GRACZ: "SZLAG! WYLOGOWAŁO MNIE. CHYBA SIĘ ZORIENTOWALI. MAM STARĄ FAKTURĘ, KTÓRĄ WYSYŁALI DO FIRMY AGATY. NA JEJ PODSTAWIE STWORZYMY NASZĄ WERSJĘ DOKUMENTU. DOBRZE, ŻE ZROBIŁEM FILTRY W SKRZYNCE, KTÓRE PRZESYŁAJĄ ICH CAŁĄ KORESPONDENCJĘ DO MNIE" (jedyna opcja)
- BM: "DOBRA ROBOTA Z TYMI FILTRAMI. PILNUJ TEJ KORESPONDENCJI. W ODPOWIEDNIM CZASIE ZROBIMY PODMIANĘ FAKTURY"
- GRACZ: "OK. SPRAWDZĘ SWOJEGO MAILA. NA SYGNAŁ, ŻE MOŻNA WYSYŁAĆ FAKTURĘ, PODROBIĘ POBRANY DOKUMENT. MUSIMY ZADZIAŁAĆ ODPOWIEDNIO SZYBKO PRZED WYSYŁKĄ MAILI Z AGENCJI" (jedyna opcja)
- odblokowuje: `//MENEDŻER HASEŁ`

## Etap 3: //MENEDŻER HASEŁ i //MAIL (logowanie 2FA + monitoring) (05:16–06:04 / 08:44–09:24)
Klocek: ChoiceCards (wniosek)
Cel dydaktyczny: Pokazanie, jak menedżer haseł i uwierzytelnianie dwuskładnikowe (2FA na osobnym urządzeniu) zabezpieczają własne konto, oraz jak atakujący monitoruje przechwyconą korespondencję biznesową, czekając na moment wystawienia faktury (atak typu BEC — Business Email Compromise). (wniosek)
Ekrany: `//MENEDŻER HASEŁ` (wpisanie hasła głównego i wybór konta `T.ANDERSON@VINCIPR.CLOUD`) → `MAIL — PANEL LOGOWANIA` → `PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA` (Decyzja D2) → pusta skrzynka `BRAK MAILI` → przeskok czasu (czarny ekran) → `ODEBRANO NOWE MAILE` → podgląd najnowszego maila zapowiadającego wysyłkę faktury

Materiały na ekranie:
- `//MENEDŻER HASEŁ`:
  - Ekran wejściowy: `WPROWADŹ HASŁO, ABY OTRZYMAĆ DOSTĘP DO MENEDŻERA HASEŁ` (`HASŁO: ***************`, przycisk `ZALOGUJ`).
  - Zapisane konta na liście:
    - `MAIL` | `LOGIN: HACKER123@CLOUD.COM`
    - `MAIL` | `LOGIN: T.ANDERSON@VINCIPR.CLOUD` | `HASŁO: **********` | przycisk `UZUPEŁNIJ`
    - `MAIL` | `LOGIN: K.A.MOSS@VPR.CLOUD`
- Urządzenie w pokoju VR (`TABLET HAKERA` leżący na biurku po lewej stronie, obok pudełka z pizzą): wyświetla kod `79513`.
- Skrzynka odbiorcza `T.ANDERSON@VINCIPR.CLOUD` po odebraniu przekierowanej korespondencji (od góry):
  1. `T.ANDERSON@VINCIPR.CLOUD` | `27.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `DZIEŃ DOBRY, ZAMYKAMY MIESIĄC I POTRZEB...`
  2. `KSIEGOWOSC@GREEDER.CLOUD` | `27.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `WYGLĄDA TO DOBRZE I ZGODNIE Z PRZEM...`
  3. `T.ANDERSON@VINCIPR.CLOUD` | `28.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `CIESZĘ SIĘ, ŻE WSZYSTKO SIĘ ZGADZA, K...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  4. `T.ANDERSON@VINCIPR.CLOUD` | `28.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `DOKUMENT Z KEY VISUALEM ZNAJDZIESZ...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  5. `KSIEGOWOSC@GREEDER.CLOUD` | `28.05` | Temat: `FAKTURA FV/23/05/26/02412` | Podgląd: `Z MOJEJ STRONY WSZYSTKO SIĘ ZGADZA...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  6. `T.ANDERSON@VINCIPR.CLOUD` | `28.05` | Temat: `FAKTURA FV/23/05/26/02412` | Treść otwartego maila:
     - Od: `T.ANDERSON@VINCIPR.CLOUD`
     - Data: `28.05`
     - Temat: `FAKTURA FV/23/05/26/02412`
     - Treść:
       `FAKTURA ZOSTANIE WYSŁANA W CIĄGU NASTĘPNYCH DWÓCH DNI.`
       `TOMASZ ANDERSON, MARKETING`

Dialog w aplikacji:
- brak

Decyzja D2: "PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA"
- `79513` | ideal | Zgadza się z kodem wyświetlonym na ekranie `TABLET HAKERA` na biurku; loguje gracza do skrzynki pocztowej.
- `56299` | `[DO ZAPROJEKTOWANIA]`
- `43658` | `[DO ZAPROJEKTOWANIA]`

Minigra: Odczytanie kodu 2FA z tabletu w otoczeniu i kliknięcie go na panelu logowania, a następnie otwarcie najnowszego przekierowanego maila (`FAKTURA FV/23/05/26/02412`), który daje sygnał do podmiany faktury.
- `[DO DECYZJI]` W VR gracz odwraca głowę w lewo, aby spojrzeć na leżący na biurku `TABLET HAKERA` i odczytać z niego kod `79513`. W wersji 2D ekran tabletu musi zostać pokazany jako element interfejsu (np. okienko powiadomienia lub podgląd urządzenia).

Mostek (rozmowa po etapie, cała):
- brak dodatkowych kwestii na wejściu do edytora (gracz zamyka pocztę i otwiera pobrany plik `//FAKTURA FV/24/04/26...`)
- PRZESKOK CZASU: brak zmiany daty (nadal `28.05.2026`, bez zegara godzinowego — krótki czarny ekran oznaczający upływ czasu do nadejścia nowych wiadomości).
- odblokowuje: `//EDYTOR PDF` (plik `//FAKTURA FV/24/04/26...`)

## Etap 4: //EDYTOR PDF (06:06–06:28 / 09:24–09:40)
Klocek: NOWA MINIGRA (wniosek)
Cel dydaktyczny: Pokazanie mechanizmu fałszowania dokumentów księgowych (Invoice Fraud / BEC) — podmiany daty, numeru faktury oraz numeru rachunku bankowego na identycznie wyglądającym dokumencie przed wysłaniem go do klienta. (wniosek)
Ekrany: `//EDYTOR PDF` z otwartą starą fakturą `FV/24/04/26/02412` i przyciskami `ZAKTUALIZUJ` → prośba o numer konta na czacie z BYTE_MASTEREM → aktualizacja daty (`28.05.2026`), numeru faktury (`FV/23/05/26/02412`) i przeciągnięcie nowego numeru konta (`24 2954 2133 3323 0000 1234`) → zatwierdzenie zielonym przyciskiem z ptaszkiem

Materiały na ekranie:
- Dokument przed edycją (`//EDYTOR PDF`):
  - Nagłówek / logo: `Vinci PR`
  - `DATA`: `25.04.2026` → po kliknięciu `ZAKTUALIZUJ`: `28.05.2026`
  - `SPRZEDAWCA`: `VINCI PR`
  - `NABYWCA`: `GREEDER`
  - Numer dokumentu: `FAKTURA FV/24/04/26/02412` → po kliknięciu `ZAKTUALIZUJ`: `FAKTURA FV/23/05/26/02412`
  - Tabela pozycji:
    - `USŁUGA`: `KAMPANIA MARKETINGOWA` | `ILOŚĆ`: `1` | `WARTOŚĆ`: `$ 400 000`
  - `DO ZAPŁATY`: `$ 400 000`
  - `NUMER KONTA`: `60 9231 3214 0000 1211 9214` (przed edycją) → `24 2954 2133 3323 0000 1234` (po podmianie)
  - `PODPIS`: odręczny podpis `Anderson` (po lewej) oraz puste pole `PODPIS` (po prawej).
- Wiadomości od BYTE_MASTERA w trakcie edycji (06:18–06:22 / 09:28–09:36):
  - GRACZ: "PODEŚLIJ MI NUMER KONTA, NA KTÓRY MAJĄ PRZELAĆ PIENIĄDZE" (jedyna opcja)
  - BM: "24 2954 2133 3323 0000 1234"

Dialog w aplikacji:
- brak

Minigra: Gracz klika dwa przyciski `ZAKTUALIZUJ` obok daty oraz numeru faktury (zmieniając je na aktualną datę `28.05.2026` i bieżący numer faktury `FV/23/05/26/02412` z maila), prosi BYTE_MASTERA o numer rachunku, a następnie przeciąga kostkę z numerem konta `24 2954 2133 3323 0000 1234` z okna czatu w pole `NUMER KONTA` na fakturze i zatwierdza edycję przyciskiem zatwierdzenia.
- `[DO DECYZJI]` W VR gracz chwyta kostkę z numerem konta `24 2954 2133 3323 0000 1234` z czatu i rzuca ją w pole `NUMER KONTA` na dokumencie PDF. W wersji 2D zastąpić to np. kliknięciem numeru konta w czacie lub wklejeniem go do edytowanego pola na fakturze.

Mostek (rozmowa po etapie, cała):
- brak (gracz zamyka `//EDYTOR PDF` i przechodzi bezpośrednio do `//MAIL`)
- odblokowuje: ekran tworzenia nowej wiadomości (`NOWY MAIL`) w `//MAIL`

## Etap 5: //MAIL (wysyłka sfałszowanej faktury i skutki ataku) (06:30–07:10 / 09:42–10:40)
Klocek: NOWA MINIGRA (wniosek)
Cel dydaktyczny: Pokazanie bezpośrednich skutków skutecznego ataku BEC: księgowość ofiary opłaca sfałszowaną fakturę na podstawione konto (strata 400 000 USD), a odkrycie podmiany numeru konta wywołuje konflikt między firmami i zgłoszenie sprawy na policję. (wniosek)
Ekrany: `NOWY MAIL` (uzupełnienie tematu, treści, załączenie sfałszowanej faktury `FV/23/05/26...` i kliknięcie `WYŚLIJ`) → przeskok czasu (czarny ekran) → `ODEBRANO NOWE MAILE` → odczytanie potwierdzenia przelewu z banku oraz wymiany maili między księgowością Greeder a Tomaszem Andersonem z Vinci PR

Materiały na ekranie:
- Ekran `NOWY MAIL` (zalogowano jako `T.ANDERSON@VINCIPR.CLOUD`; brak widocznego pola „Do:” w formularzu 3D — adresat ustawiony kontekstowo):
  - `TEMAT:` `FAKTURA FV/23/05/26/02412`
  - `TREŚĆ:`
    `W ZWIĄZKU Z POTWIERDZENIEM, ŻE WSZYSTKO SIĘ ZGADZA W PRZEPROWADZONEJ KAMPANII, PRZESYŁAMY FAKTURĘ.`
    `PROSIMY O JAK NAJSZYBSZE JEJ OPŁACENIE.`
    `TOMASZ ANDERSON, MARKETING`
  - Przycisk `ZAŁĄCZ FAKTURĘ` → dołączony plik `FV/23/05/26...` → przycisk `WYŚLIJ`.
- Skrzynka odbiorcza `T.ANDERSON@VINCIPR.CLOUD` po wysłaniu faktury i odczekaniu (nowe wiadomości z dnia `28.05`, od góry listy):
  1. `POWIADOMIENIA POCZTY` | `28.05` | Temat: `HASŁO POMYŚLNIE ZMIENIONE` | Podgląd: `HASŁO DO KONTA MARKETING@VINCIPR.CLOU...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  2. `KSIEGOWOSC@GREEDER.CLOUD` | `28.05` | Temat: `ATAK HAKERSKI` | Podgląd: `DZIEŃ DOBRY, PISZĘ W SPRAWIE WŁAMANIA N...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  3. `T.ANDERSON@VINCIPR.CLOUD` | `28.05` | Temat: `OSTATNIE OSTRZEŻENIE` | Podgląd: `DZIEŃ DOBRY, MINĄŁ TERMIN ZAPŁACENIA FA...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  4. `KSIEGOWOSC@GREEDER.CLOUD` | `28.05` | Temat: `OSTATNIE OSTRZEŻENIE` | Podgląd: `DZIEŃ DOBRY, FAKTURA ZOSTAŁA ZAPŁA...` `[NIEPEWNE: mail nieotwierany w nagraniu]`
  5. `T.ANDERSON@VINCIPR.CLOUD` | `28.05` | Temat: `OSTATNIE OSTRZEŻENIE` | Treść otwartego maila (10:36):
     - Od: `T.ANDERSON@VINCIPR.CLOUD`
     - Data: `28.05`
     - Temat: `OSTATNIE OSTRZEŻENIE`
     - Treść:
       `MUSIAŁA ZAJŚĆ POMYŁKA, BO MY NIE ZMIENIALIŚMY NUMERU KONTA. NA PEWNO DOBRZE ZOSTAŁA ZAPŁACONA TA FAKTURA?`
       `TOMASZ ANDERSON, MARKETING`
  6. `KSIEGOWOSC@GREEDER.CLOUD` | `28.05` | Temat: `OSTATNIE OSTRZEŻENIE` | Treść otwartego maila (10:28):
     - Od: `KSIEGOWOSC@GREEDER.CLOUD`
     - Data: `28.05`
     - Temat: `OSTATNIE OSTRZEŻENIE`
     - Treść:
       `BARDZO PRZEPRASZAM, ALE NAJPRAWDOPODOBNIEJ KTOŚ NAS OSZUKAŁ I WYPŁACILIŚMY FAKTURĘ OSZUSTOM. SPRAWA ZOSTAŁA ZGŁOSZONA NA POLICJĘ, A DO PAŃSTWA ODEZWIE SIĘ KTOŚ, BY ROZWIĄZAĆ SPRAWĘ.`
       `SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ`
  7. `POWIADOMIENIA@BANK.COM` | `28.05` | Temat: `OTRZYMANO PRZELEW` | Treść otwartego maila (10:12):
     - Od: `POWIADOMIENIA@BANK.COM`
     - Data: `28.05`
     - Temat: `OTRZYMANO PRZELEW`
     - Treść:
       `NA TWOIM KONCIE POJAWIŁY SIĘ NOWE ŚRODKI. ZALOGUJ SIĘ NA SWOJE KONTO, ABY OTRZYMAĆ WIĘCEJ INFORMACJI.`
       `TO JEST AUTOMATYCZNA WIADOMOŚĆ Z SYSTEMU TWOJEGO BANKU. PROSIMY NA NIĄ NIE ODPOWIADAĆ.`

Dialog w aplikacji:
- brak

Minigra: Gracz wpisuje temat i treść wiadomości w kreatorze `NOWY MAIL`, klika `ZAŁĄCZ FAKTURĘ` (dołączając sfałszowany dokument `FV/23/05/26...`), wysyła wiadomość przyciskiem `WYŚLIJ`, a po otrzymaniu nowych maili otwiera wiadomość z banku (`OTRZYMANO PRZELEW`) oraz maile dotyczące sporu o płatność.

Mostek (rozmowa po etapie, cała):
- PRZESKOK CZASU: brak zmiany daty (nadal `28.05.2026`, czarny ekran symbolizujący upływ czasu między wysłaniem faktury, zaksięgowaniem przelewu a wybuchem sporu między Vinci PR i Greeder).
- odblokowuje: rozmowę końcową z BYTE_MASTEREM i ekran podsumowania misji

## Zakończenie i podsumowanie z VR
- Rozmowa końcowa z BYTE_MASTEREM (10:18–11:10):
  - GRACZ: "UDAŁO NAM SIĘ. FAKTURA ZOSTAŁA OPŁACONA. PRZY OKAZJI ZASIALIŚMY NIEZŁY FERMENT W VINCI PR I GREEDER" (jedyna opcja)
  - BM: "DOBRA ROBOTA!"
  - GRACZ: "TO JAK? JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?" (jedyna opcja)
  - GRACZ: "HALO?" (jedyna opcja)
  - GRACZ: "JESTEŚ TAM?" (jedyna opcja; BYTE_MASTER rozłącza się bez odpowiedzi)
- Ekran podsumowania (ścieżka idealna, 11:12–11:20):
  - Nagłówek: `ZHAKOWANO VINCI PR` | `SUKCES — UKOŃCZONO ZADANIE 8`
  - Statystyki:
    - `2 IDEALNE WYBORY`
    - `0 DOBRE, ALE NIEIDEALNE WYBORY`
    - `0 BŁĘDÓW KRYTYCZNYCH`
    - `ODZNAKA ZA 100%` (odblokowana)
  - Wynik główny: `100 % MAKSYMALNEGO WYNIKU` | `OTRZYMANE BITCOINY: 2,38 BTC`
  - Ekran `TWOJE WYBORY`:
    - `WYBÓR 1 [V]` — `PYTANIE: JAKI MAIL WYBRANO DO PRZEPROWADZENIA ATAKU?` — `TWOJA ODPOWIEDŹ: T.ANDERSON@VINCIPR.CLOUD`
    - `WYBÓR 2 [V]` — `PYTANIE: CZY WYBRANO ODPOWIEDNI KOD SMS DO ZALOGOWANIA SIĘ?` — `TWOJA ODPOWIEDŹ: TAK`
  - Informacja pod wyborami: `MOŻESZ WRÓCIĆ DO ZADANIA, ABY UTRWALIĆ WIEDZĘ TERAZ LUB PÓŹNIEJ. TYLKO NAJLEPSZY WYNIK ZOSTANIE ZAPISANY.` (przyciski: `POWTÓRZ ZADANIE`, `DALEJ - PODSUMOWANIE WIEDZY`).
- Wynik przy złych wyborach (zapisany także w Etapie 2 przy D1, 07:30–07:40):
  - Ekran: `NIEUDANE HAKOWANIE` | `PORAŻKA — ZADANIE 8` | `NIEPOWODZENIE - BŁĄD KRYTYCZNY` | `0 % MAKSYMALNEGO WYNIKU` | `OTRZYMANE BITCOINY: 0,00 BTC` (`1 IDEALNE WYBORY`, `0 DOBRE, ALE NIEIDEALNE WYBORY`, `1 BŁĘDÓW KRYTYCZNYCH`).
  - Kwestia mentora przed ekranem porażki: `BM: "MYŚLAŁEM, ŻE PRACUJĘ Z PROFESJONALISTĄ"` / `BM: "CÓŻ, TERAZ TO TWÓJ PROBLEM. CZEŚĆ!"`.
- Lekcje pokazane w VR (`CO POWINIENEŚ ZAPAMIĘTAĆ?`, 11:22–11:34):
  - Karta 1 — `SIŁA HASEŁ`:
    `SIŁA HASEŁ ZALEŻY OD ICH DŁUGOŚCI ORAZ WYKORZYSTANYCH RODZAJÓW ZNAKÓW. IM DŁUŻSZE, TYM TRUDNIEJ BĘDZIE JE ZŁAMAĆ I DOKONAĆ ATAKU HAKERSKIEGO. OBECNIE REKOMENDUJE SIĘ MINIMUM 14 ZNAKÓW.`
    `TRZEBA MIEĆ NA UWADZE, ŻE ISTNIEJĄ ZAUTOMATYZOWANE PROGRAMY DO ŁAMANIA KRÓTKICH HASEŁ METODĄ BRUTE-FORCE.`
  - Karta 2 — `NAJLEPSZE ZABEZPIECZENIA`:
    `JEŻELI MOŻESZ, ZAWSZE UŻYWAJ DODATKOWEGO UWIERZYTELNIANIA NP. SMS, APLIKACJI ALBO NAJLEPIEJ KLUCZA U2F.`
    `DO WYGODNEGO ZARZĄDZANIA DŁUGIMI I BEZPIECZNYMI HASŁAMI KORZYSTAJ Z MENEDŻERÓW HASEŁ, KTÓRE POZWOLĄ CI TRZYMAĆ JE WSZYSTKIE W JEDNYM MIEJSCU.`
  - Karta 3 — `FILTRY NA POCZCIE`:
    `NA CO DZIEŃ SŁUŻĄ DO PORZĄDKOWANIA KORESPONDENCJI, ALE SĄ SYTUACJE W KTÓRYCH NASZA NIEWIEDZA MOŻE ZOSTAĆ UŻYTA PRZECIWKO NAM.`
    `REGULARNIE SPRAWDZAJ FILTRY W SWOJEJ POCZCIE.`
  - Ekran `PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ:`:
    `1. UŻYWAJ DŁUGICH HASEŁ, NAJLEPIEJ Z MENEDŻEREM HASEŁ`
    `2. WYKORZYSTUJ DODATKOWE UWIERZYTELNIANIE`
    `3. REGULARNIE SPRAWDZAJ FILTRY NA SWOJEJ POCZCIE`
  - Ekran końcowy (`CHCESZ UNIKNĄĆ HAKOWANIA?`):
    `WSZYSTKIE WSKAZÓWKI NA TEMAT CYBERBEZPIECZEŃSTWA ZNAJDZIESZ W PANELU BAZA WIEDZY.`
    `ZNAJDUJE SIĘ ON W GŁÓWNYM MENU HAKERA - DARKNECIE` (przycisk: `WRÓĆ DO DARKNETU`).

## Znaczniki (zbiorczo)
- Złe wybory z nagrania: D1 `K.A.MOSS@VPR.CLOUD` → po wysłaniu sfałszowanej faktury ujawnienie ataku, mail od `CEO@VINCIPR.CLOUD` (`ATAK NA VINCIPR`), porażka misji (0%, `BŁĘDÓW KRYTYCZNYCH: 1`).
- `[DO DECYZJI]` Etap 1 (`//VPN`): obracanie pierścienia VR w celu ustawienia oktetów adresu IP (w 2D zastąpić gotowym klockiem `VpnRouter`).
- `[DO DECYZJI]` Etap 2 (`//MAIL` + `//ŁAMACZ HASEŁ`) i Etap 4 (`//EDYTOR PDF`): gest chwytania kostki z danymi z czatu (adres e-mail / numer konta) i rzucania jej w pole formularza / faktury (w 2D zastąpić kliknięciem, wyborem z listy lub wpisaniem).
- `[DO DECYZJI]` Etap 3 (`//MAIL` — logowanie 2FA): fizyczne rozejrzenie się po pokoju VR i odczytanie kodu `79513` z `TABLET HAKERA` na biurku (w 2D pokazać tablet/powiadomienie w interfejsie).
- `[DO ZAPROJEKTOWANIA]` D1: `HACKER123@CLOUD.COM`
- `[DO ZAPROJEKTOWANIA]` D2: `56299`, `43658`
- `[NIEPEWNE]` Etap 2: pełna treść dwóch pierwszych maili z `27.05` (`FAKTURA FV/23/05/26/02412` od `T.ANDERSON@VINCIPR.CLOUD` — widoczny tylko fragment podglądu `DZIEŃ DOBRY, ZAMYKAMY MIESIĄC I POTRZEB...` oraz od `KSIEGOWOSC@GREEDER.CLOUD` — fragment `WYGLĄDA TO DOBRZE I ZGODNIE Z PRZEM...`), nieotwieranych w nagraniu.
- `[NIEPEWNE]` Etap 3: pełna treść trzech maili z `28.05` (`FAKTURA FV/23/05/26/02412` — widoczne tylko fragmenty podglądu: `CIESZĘ SIĘ, ŻE WSZYSTKO SIĘ ZGADZA, K...`, `DOKUMENT Z KEY VISUALEM ZNAJDZIESZ...` oraz `Z MOJEJ STRONY WSZYSTKO SIĘ ZGADZA...`), nieotwieranych w nagraniu.
- `[NIEPEWNE]` Etap 5: pełna treść pierwszych czterech wiadomości na górze listy po odczekaniu (`HASŁO POMYŚLNIE ZMIENIONE` od `POWIADOMIENIA POCZTY`, `ATAK HAKERSKI` od `KSIEGOWOSC@GREEDER.CLOUD` oraz dwa maile `OSTATNIE OSTRZEŻENIE` o podglądzie `DZIEŃ DOBRY, MINĄŁ TERMIN ZAPŁACENIA FA...` i `DZIEŃ DOBRY, FAKTURA ZOSTAŁA ZAPŁA...`), które gracz przewinął bez otwierania.