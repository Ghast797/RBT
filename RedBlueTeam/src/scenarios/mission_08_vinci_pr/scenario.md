# Misja 8: Vinci PR
- id: mission-8-vinci-pr
- firma: Vinci PR (agencja PR) i Greeder (klient agencji)
- nagroda: 2.38 BTC
- kolor: #00ff66
- data fabularna: 28.05.2026
- ocenianych decyzji: 2

Źródło prawdy: `docs/scenariusz-vr.md` (nagranie VR https://youtu.be/mJdhGeq8N2g) oraz decyzje z sesji dopracowania (`docs/status.md`, tabela „Decyzje właściciela”). Teksty z ekranów, których ten plik nie powtarza, idą **1:1 z `docs/scenariusz-vr.md`**, z jedną stałą zamianą: wszędzie, gdzie gracz działa jako konto hakera „Andersona” (menedżer haseł, logowanie, skrzynka hakera, wysyłka faktury), adres to **`T.ANDERSON@VINCI-PR.CLOUD`**. Prawdziwy `T.ANDERSON@VINCIPR.CLOUD` zostaje nadawcą maili w skrzynkach. Wynik zaliczający: 70% (`passingScore`). Podsumowanie: „ZHAKOWANO VINCI PR”, „UKOŃCZONO ZADANIE 8”.

Aplikacje na pulpicie (poza czatem i raportem): `//VPN` (etap 1), `//MAIL` (etapy 2, 3, 5; jedna aplikacja, pamięta stan), `//ŁAMACZ HASEŁ` (etap 2), `//MENEDŻER HASEŁ` (etap 3), `//EDYTOR PDF` (etap 4).

---

## Intro (dialog z BYTE_MASTER)
1:1 z `docs/scenariusz-vr.md`, sekcja „Intro” (z „TO JUŻ CHYBA BĘDZIE OSTATNI TEST” bez zmian — decyzja właściciela 04.12.2026). Każda kwestia gracza ma jedną opcję do kliknięcia. Adres `MARKETING@VINCIPR.CLOUD` z wiadomości BM trafia jako karta na prawy monitor `//MAIL` (etap 2).
- odblokuj: //VPN

---

## Etap 1: //VPN
Klocek: VpnRouter
Cel dydaktyczny: atakujący ukrywa swój prawdziwy adres IP, żeby utrudnić wykrycie i przypisanie włamania.
Oceniane: brak (flavor)

Materiały: 1:1 z VR (pożądany `77.141.195.139`, aktualny `76.129.191.130`, `DOPASUJ W AI`, `POMYŚLNIE DOPASOWANO IP`).
ZADANIE: `DOPASUJ SWÓJ ADRES IP DO POŻĄDANEGO, ABY UNIKNĄĆ WYKRYCIA.` (jak M7)

Mostek: 1:1 z VR (GRACZ „UŻYJĘ METODY BRUTE FORCE…”, BM „MIEJMY NADZIEJĘ…”).
- odblokuj: //MAIL, //ŁAMACZ HASEŁ

---

## Etap 2: //MAIL + //ŁAMACZ HASEŁ
Klocek: NOWA MINIGRA (poczta: logowanie, skrzynka, ustawienia → filtry, podgląd maila z załącznikiem) + NOWA MINIGRA (łamacz haseł); przenoszenie danych przez silnik `TransferField`
Cel dydaktyczny: krótkie hasło bez drugiego składnika pozwala przejąć skrzynkę, a ukryty filtr przekierowania wynosi korespondencję na zewnątrz także po zmianie hasła.
Ekrany: 1:1 z VR (`MAIL — PANEL LOGOWANIA` → `ŁAMACZ HASEŁ 0.9.0` → skrzynka `MARKETING@VINCIPR.CLOUD` → `USTAWIENIA → FILTRY → UTWÓRZ NOWY FILTR → DODAJ PRZEKIEROWANIE KOPII WIADOMOŚCI` (D1) → mail z 25.04 i pobranie załącznika → `SESJA WYGASŁA — ZOSTAŁEŚ WYLOGOWANY`)
Oceniane: D1

Mechanika (decyzja właściciela 04.12.2026): adres `MARKETING@VINCIPR.CLOUD` leży jako karta na prawym monitorze; gracz przeciąga go (albo klik–klik) w pole `LOGIN:` i w pole `ADRES MAILOWY:` łamacza. Skrzynka i jej lista maili 1:1 z VR — nadawcy poprzednich faktur są widoczni przed wejściem w ustawienia.

ZADANIA:
- `//MAIL` logowanie (przed złamaniem): `PRZENIEŚ ADRES SKRZYNKI Z PRAWEGO MONITORA I ZŁAM HASŁO W APLIKACJI //ŁAMACZ HASEŁ.`
- `//ŁAMACZ HASEŁ`: `PRZENIEŚ ADRES MAILOWY Z PRAWEGO MONITORA I URUCHOM ŁAMANIE HASŁA.`
- `//MAIL` logowanie (po złamaniu): `ZALOGUJ SIĘ NA SKRZYNKĘ MARKETING@VINCIPR.CLOUD ZŁAMANYM HASŁEM.`
- `//MAIL` skrzynka (przed filtrem): `OTWÓRZ USTAWIENIA POCZTY I UTWÓRZ FILTR PRZEKIEROWANIA WIADOMOŚCI.`
- `//MAIL` filtry (D1): `WYBIERZ ADRES, NA KTÓRY PRZEKIERUJESZ KOPIE WIADOMOŚCI I Z KTÓREGO WYŚLESZ FAKTURĘ.`
- `//MAIL` skrzynka (po filtrze): `OTWÓRZ STARY MAIL Z FAKTURĄ Z 25.04 I POBIERZ ZAŁĄCZNIK.`

Rozmowa w aplikacji (po wejściu do skrzynki): 1:1 z VR (GRACZ „OK. NIE MA ŻADNYCH DODATKOWYCH ZABEZPIECZEŃ…”).

Pełne treści maili widocznych w VR tylko w podglądzie (skrzynka `MARKETING@VINCIPR.CLOUD`):
- `T.ANDERSON@VINCIPR.CLOUD` (`27.05`, `FAKTURA FV/23/05/26/02412`): „DZIEŃ DOBRY, ZAMYKAMY MIESIĄC I POTRZEBUJEMY PAŃSTWA AKCEPTACJI PODSUMOWANIA KAMPANII PRZED WYSTAWIENIEM FAKTURY FV/23/05/26/02412. PROSZĘ O POTWIERDZENIE, CZY WSZYSTKO SIĘ ZGADZA.” / „TOMASZ ANDERSON, MARKETING”
- `KSIEGOWOSC@GREEDER.CLOUD` (`27.05`, `FAKTURA FV/23/05/26/02412`): „WYGLĄDA TO DOBRZE I ZGODNIE Z PRZEMYŚLENIAMI ZARZĄDU. CZEKAMY NA OSTATECZNE MATERIAŁY DO AKCEPTACJI I INFORMACJĘ O TERMINIE FAKTURY.” / „SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ”
- `GENERAL@VINCIPR.CLOUD` (`21.05`, `SPOTKANIE INTEGRACYJNE`): „HEJ! CHCIAŁBYM ZAPROSIĆ WSZYSTKICH NA SPOTKANIE INTEGRACYJNE ZESPOŁU W PRZYSZŁY PIĄTEK O 18:00. DAJCIE ZNAĆ, KTO BĘDZIE!”
- `ADS@WEBSITE.COM` (`20.04`, `ZAKUPY NA RATY`): „JUŻ TERAZ OFERUJEMY ATRAKCYJNE RATY 0% NA CAŁY ASORTYMENT ELEKTRONIKI. SPRAWDŹ OFERTĘ DO KOŃCA MIESIĄCA!”
- `ADS@WEBSITE.COM` (`19.04`, `ZAREZERWUJ SWOJE WAKACJE!`): „GRECJA? WŁOCHY? A MOŻE FRANCJA? WYBÓR NALEŻY DO CIEBIE — REZERWUJ Z RABATEM FIRST MINUTE!”

Decyzja D1: "POSIADASZ NASTĘPUJĄCE ADRESY. WYBIERZ TEN, Z POMOCĄ KTÓREGO PRZEPROWADZISZ ATAK:" (w raporcie: „JAKI MAIL WYBRANO DO PRZEPROWADZENIA ATAKU?”)
- `K.A.MOSS@VPR.CLOUD` | critical (od razu przy wyborze, tytuł domyślny „ZOSTAŁEŚ WYKRYTY!”) | feedback: `Wybrałeś adres nieznanej osoby i obcej domeny, co szybko zdradziło próbę przejęcia korespondencji.` · `failText`: `Przekierowanie na obcy adres K.A.MOSS@VPR.CLOUD od razu wzbudziło podejrzenia — w Vinci PR i Greeder nikt nie zna takiej osoby ani domeny, więc próba przejęcia poczty została wykryta.`
- `T.ANDERSON@VINCI-PR.CLOUD` | ideal | — · po wyborze: `PRZEKIEROWYWANIE WIADOMOŚCI NA: T.ANDERSON@VINCI-PR.CLOUD`
- `HACKER123@CLOUD.COM` | suboptimal, odrzucany przez mentora (B2): "Z TAKIEGO ADRESU NIKT W GREEDER FAKTURY NIE OPŁACI. WYBIERZ INACZEJ." | feedback: `Adres HACKER123@CLOUD.COM od razu wygląda jak oszustwo — nikt nie potraktuje go jak firmowej poczty.`

Mostek: 1:1 z VR, z jedną zmianą w pierwszej kwestii gracza: „…MAM STARĄ FAKTURĘ, KTÓRĄ WYSYŁALI DO FIRMY OLI…” (zamiast „AGATY”, decyzja właściciela 04.12.2026).
- odblokuj: //MENEDŻER HASEŁ

---

## Etap 3: //MENEDŻER HASEŁ + //MAIL (logowanie 2FA i czekanie na sygnał)
Klocek: NOWA MINIGRA (menedżer haseł) + //MAIL z etapu 2 (logowanie z kodem, skrzynka hakera)
Cel dydaktyczny: menedżer haseł i drugi składnik na osobnym urządzeniu chronią konto; atakujący z przejętą korespondencją czeka na moment wystawienia faktury.
Ekrany: 1:1 z VR (menedżer: lista kont `HACKER123@CLOUD.COM`, `T.ANDERSON@VINCI-PR.CLOUD`, `K.A.MOSS@VPR.CLOUD`, `UZUPEŁNIJ` → `MAIL — PANEL LOGOWANIA` → `PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA` (D2) → `BRAK MAILI` → przeskok → `ODEBRANO NOWE MAILE` → mail „FAKTURA ZOSTANIE WYSŁANA W CIĄGU NASTĘPNYCH DWÓCH DNI.”)
Oceniane: D2

Mechanika (decyzja właściciela 04.12.2026): na ekranie kodu prawy monitor pokazuje tablet hakera z trzema powiadomieniami: aktualny kod logowania do poczty `79513` (`POCZTA (T.ANDERSON@VINCI-PR.CLOUD)` · teraz: `Twój kod logowania: 79513`), kod z innej usługi `43658` (`PORTFEL BTC` · 2 min temu: `Kod autoryzacji logowania: 43658`) oraz wcześniejszy, wygasły kod do poczty `56299` (`POCZTA (T.ANDERSON@VINCI-PR.CLOUD)` · 18 min temu (wygasł): `Twój kod logowania: 56299`). Gracz klika kartę z kodem.

ZADANIA:
- `//MENEDŻER HASEŁ` (hasło główne): `WPROWADŹ HASŁO GŁÓWNE I OTWÓRZ MENEDŻER HASEŁ.`
- `//MENEDŻER HASEŁ` (lista kont): `WYBIERZ KONTO T.ANDERSON@VINCI-PR.CLOUD I UZUPEŁNIJ DANE LOGOWANIA.`
- `//MAIL` ekran 2FA (D2): `SPRAWDŹ POWIADOMIENIA NA TABLECIE I WYBIERZ AKTUALNY KOD LOGOWANIA DO POCZTY.`
- `//MAIL` skrzynka po przeskoku: `OTWÓRZ NAJNOWSZĄ WIADOMOŚĆ OD TOMASZA ANDERSONA Z SYGNAŁEM O WYSYŁCE FAKTURY.`

Decyzja D2: "PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA" (w raporcie: „CZY WYBRANO ODPOWIEDNI KOD SMS DO ZALOGOWANIA SIĘ?”)
- `79513` | ideal | —
- `56299` | suboptimal, odrzucany przez mentora (B2): "TEN KOD JUŻ WYGASŁ — SPRAWDŹ NAJNOWSZE POWIADOMIENIE NA TABLECIE. WYBIERZ INACZEJ." | feedback: `Wpisałeś wygasły kod z wcześniejszego logowania zamiast najnowszego powiadomienia do poczty.`
- `43658` | suboptimal, odrzucany przez mentora (B2): "TO KOD Z INNEJ USŁUGI, NIE DO POCZTY. SPRAWDŹ POWIADOMIENIA NA TABLECIE. WYBIERZ INACZEJ." | feedback: `Wpisałeś kod jednorazowy z innej usługi (PORTFEL BTC) zamiast aktualnego kodu do skrzynki pocztowej.`

Pełne treści maili widocznych w VR tylko w podglądzie (skrzynka `T.ANDERSON@VINCI-PR.CLOUD`, `28.05`, poza otwartym mailem „FAKTURA ZOSTANIE WYSŁANA…” i dwoma z `27.05` powyżej):
- `T.ANDERSON@VINCIPR.CLOUD` (`28.05`, `FAKTURA FV/23/05/26/02412`): „CIESZĘ SIĘ, ŻE WSZYSTKO SIĘ ZGADZA, KAMPANIA PRZEBIEGŁA ZGODNIE Z PLANEM. ZARAZ DOŚLĘ JESZCZE OSTATNI PLIK DO PODGLĄDU.” / „TOMASZ ANDERSON, MARKETING”
- `T.ANDERSON@VINCIPR.CLOUD` (`28.05`, `FAKTURA FV/23/05/26/02412`): „DOKUMENT Z KEY VISUALEM ZNAJDZIESZ W NASZYM KATALOGU WSPÓŁDZIELONYM. DAJCIE ZNAĆ, CZY MOŻEMY ZAMYKAĆ ROZLICZENIE ZA TEN MIESIĄC.” / „TOMASZ ANDERSON, MARKETING”
- `KSIEGOWOSC@GREEDER.CLOUD` (`28.05`, `FAKTURA FV/23/05/26/02412`): „Z MOJEJ STRONY WSZYSTKO SIĘ ZGADZA, MOŻEMY ZAMYKAĆ MIESIĄC. PROSZĘ O INFORMACJĘ, KIEDY POJAWI SIĘ FAKTURA DO OPŁACENIA.” / „SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ”

Mostek:
- PRZESKOK CZASU przed nowymi mailami: sama wirująca tarcza (VR bez zegara).
- GRACZ `[SPÓJNIK]`: "MAM SYGNAŁ — VINCI PR WYŚLE FAKTURĘ W CIĄGU DWÓCH DNI. BIORĘ SIĘ ZA PODMIANĘ DOKUMENTU"
- BM `[ODCHYLENIE]`: "ŚWIETNIE. OTWÓRZ STARĄ FAKTURĘ W EDYTORZE PDF I ZAKTUALIZUJ DATĘ ORAZ NUMER. NUMER KONTA PODAM CI NA CZACIE"
- odblokuj: //EDYTOR PDF

---

## Etap 4: //EDYTOR PDF
Klocek: NOWA MINIGRA
Cel dydaktyczny: fałszywa faktura wygląda jak prawdziwa, bo powstaje z prawdziwego dokumentu — zmienia się data, numer i numer konta.
Ekrany i materiały: 1:1 z VR (dwa `ZAKTUALIZUJ`, pole `NUMER KONTA`, zatwierdzenie).
Oceniane: brak (flavor)

Rozmowa w trakcie: 1:1 z VR (GRACZ prosi o numer konta, BM podaje numer). Mechanika (decyzja właściciela 04.12.2026): numer konta z odpowiedzi BM pojawia się jako karta na prawym monitorze; gracz przeciąga go (albo klik–klik) w pole `NUMER KONTA`.

ZADANIA:
- przed numerem konta: `ZAKTUALIZUJ DATĘ ORAZ NUMER FAKTURY I POPROŚ BYTE_MASTERA O NUMER KONTA.`
- po otrzymaniu numeru: `PRZENIEŚ NUMER KONTA Z PRAWEGO MONITORA NA FAKTURĘ I ZATWIERDŹ DOKUMENT.`

Mostek:
- GRACZ `[SPÓJNIK]`: "FAKTURA GOTOWA I ZAPISANA. WYSYŁAM JĄ DO KSIĘGOWOŚCI GREEDER"
- BM `[ODCHYLENIE]`: "DZIAŁAJ SZYBKO, ZANIM AGENCJA WYŚLE SWOJĄ WERSJĘ"
- odblokuj: wysyłkę w //MAIL

---

## Etap 5: //MAIL (wysyłka i skutki)
Klocek: //MAIL z etapów 2–3 (ekran `NOWY MAIL`, skrzynka po przeskoku)
Cel dydaktyczny: księgowość opłaca fakturę na podstawione konto, a podmiana wychodzi na jaw dopiero po fakcie.
Ekrany i materiały: 1:1 z VR (`NOWY MAIL`, `ZAŁĄCZ FAKTURĘ`, `WYŚLIJ` → przeskok → `ODEBRANO NOWE MAILE` → maile z banku, Greeder i Vinci PR). Konto nadawcy: `T.ANDERSON@VINCI-PR.CLOUD`.
Oceniane: brak

Mechanika (decyzja właściciela 04.12.2026): klik w `TEMAT:` / `TREŚĆ:` — tekst z VR wpisuje się znak po znaku. Ekran `NOWY MAIL` pokazuje wypełnione, zablokowane pola `OD: T.ANDERSON@VINCI-PR.CLOUD` oraz `DO: KSIEGOWOSC@GREEDER.CLOUD` (`[ZMIANA WZGLĘDEM VR]`).
PRZESKOK CZASU po wysyłce: sama wirująca tarcza.

ZADANIA:
- `NOWY MAIL`: `UZUPEŁNIJ TEMAT I TREŚĆ WIADOMOŚCI, ZAŁĄCZ PODMIENIONĄ FAKTURĘ I WYŚLIJ MAILA.`
- skrzynka po przeskoku: `ODCZYTAJ POTWIERDZENIE PRZELEWU Z BANKU ORAZ KORESPONDENCJĘ MIĘDZY GREEDER A VINCI PR.`

Pełne treści maili widocznych w VR tylko w podglądzie (skrzynka po wysłaniu faktury, `28.05`, poza 3 otwartymi z VR):
- `POWIADOMIENIA POCZTY` (`28.05`, `HASŁO POMYŚLNIE ZMIENIONE`): „HASŁO DO KONTA MARKETING@VINCIPR.CLOUD ZOSTAŁO POMYŚLNIE ZMIENIONE PRZEZ ADMINISTRATORA. JEŚLI TO NIE TY WYKONAŁEŚ TĘ OPERACJĘ, SKONTAKTUJ SIĘ Z DZIAŁEM IT.”
- `KSIEGOWOSC@GREEDER.CLOUD` (`28.05`, `ATAK HAKERSKI`): „DZIEŃ DOBRY, PISZĘ W SPRAWIE WŁAMANIA NA PAŃSTWA POCZTĘ I FAŁSZYWEJ FAKTURY. NASZ DZIAŁ PRAWNY ANALIZUJE SYTUACJĘ — DO WYJAŚNIENIA SPRAWY WSTRZYMUJEMY DALSZĄ WSPÓŁPRACĘ.” / „SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ”
- `T.ANDERSON@VINCIPR.CLOUD` (`28.05`, `OSTATNIE OSTRZEŻENIE`): „DZIEŃ DOBRY, MINĄŁ TERMIN ZAPŁACENIA FAKTURY FV/23/05/26/02412 NA KWOTĘ 400 000 USD. PROSIMY O PILNE UREGULOWANIE NALEŻNOŚCI NA NASZ RACHUNEK BANKOWY.” / „TOMASZ ANDERSON, MARKETING”
- `KSIEGOWOSC@GREEDER.CLOUD` (`28.05`, `OSTATNIE OSTRZEŻENIE`): „DZIEŃ DOBRY, FAKTURA ZOSTAŁA ZAPŁACONA NIEZWŁOCZNIE PO JEJ OTRZYMANIU NA NUMER KONTA WSKAZANY W DOKUMENCIE PRZESŁANYM PRZEZ PANA.” / „SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ”

Mostek końcowy: kwestie gracza 1:1 z VR („UDAŁO NAM SIĘ…”, „TO JAK? JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?”, „HALO?”, „JESTEŚ TAM?”; BM rozłącza się bez odpowiedzi — decyzja właściciela 04.12.2026).
- BM po „UDAŁO NAM SIĘ…”, wariant 1 (100%, bez odrzuceń): „DOBRA ROBOTA!” (z VR)
- BM, wariant 2 (słabiej, wynik ≥ 70%): „NIEŹLE, ALE NASTĘPNYM RAZEM NIE POTYKAJ SIĘ NA PODSTAWACH!”
- BM, wariant 3 (wynik < 70%): „PRZELEW POSZEDŁ, ALE ZROBIŁEŚ ZA DUŻO BŁĘDÓW PO DRODZE. PRZEJRZYJ RAPORT”
- odblokuj: //RAPORT POOPERACYJNY

Uwaga do wariantów: obie decyzje mają tylko odrzucenia (B2) i jeden `critical`, więc gracz zawsze kończy na ścieżce idealnej i dalsze teksty nie potrzebują wariantów. Wynik (każde odrzucenie −25 pkt, najwyżej −50 na decyzję): bez odrzuceń 100%, jedno odrzucenie 75%, dwa odrzucenia 50%, trzy 25% — wszystkie trzy warianty BM są osiągalne. Dwa odrzucenia mogą paść w samej D2 (oba błędne kody), co daje niezaliczenie (50%).

---

## Debrief

Lekcje przy decyzjach (format: `mission-standard.md`, „Raport końcowy”; wzorzec M5 D1–D3). Tematy z kart VR: „SIŁA HASEŁ”, „NAJLEPSZE ZABEZPIECZENIA”, „FILTRY NA POCZCIE”.

D1 — PRZEKIEROWANIE I SOBOWTÓR:
- Atak: Przekierowujesz pocztę na adres różniący się myślnikiem, więc w ciszy śledzisz rozmowy i podszywasz się pod pracownika.
- Obrona: Regularnie sprawdzaj filtry i reguły przekierowania w ustawieniach poczty. Przy fakturach ze zmienionym numerem konta sprawdź dokładnie adres nadawcy znak po znaku i potwierdź zmianę telefonicznie.

D2 — DRUGI SKŁADNIK LOGOWANIA:
- Atak: Na własnym koncie potrzebujesz świeżego kodu z osobnego urządzenia, podczas gdy słabe hasło agencji bez 2FA złamałeś w sekundę.
- Obrona: Włącz weryfikację dwuskładnikową (aplikacja lub klucz sprzętowy) na poczcie firmowej i ustaw długie, unikalne hasło w menedżerze haseł. Samo hasło, zwłaszcza krótkie, nie chroni skrzynki przed włamaniem.

Lekcje VR („CO POWINIENEŚ ZAPAMIĘTAĆ?”, „PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ”) trafiają do książki Moodle w kroku 5.

---

## Odchylenia od VR
- `[ZMIANA WZGLĘDEM VR]` **D1, ideal**: sobowtór `T.ANDERSON@VINCI-PR.CLOUD` (konto hakera) zamiast `T.ANDERSON@VINCIPR.CLOUD`; zmiana obejmuje menedżer haseł, logowanie, skrzynkę hakera i wysyłkę faktury. Prawdziwy adres zostaje u nadawców maili.
- `[ZMIANA WZGLĘDEM VR]` **D1, `K.A.MOSS@VPR.CLOUD`**: `critical` od razu przy wyborze, bez dalszej gry i maila `CEO@VINCIPR.CLOUD` „ATAK NA VINCIPR”.
- `[ZMIANA WZGLĘDEM VR]` **D1, `HACKER123@CLOUD.COM`**: odrzucenie przez mentora (B2) — w VR bez skutku.
- `[ZMIANA WZGLĘDEM VR]` **D2**: tablet z trzema powiadomieniami (aktualny, wygasły, z innej usługi `PORTFEL BTC`); błędne kody odrzuca mentor (B2).
- `[ZMIANA WZGLĘDEM VR]` **Dane z czatu**: adres i numer konta jako karta na prawym monitorze (przeciąganie lub klik–klik) zamiast rzutu kostką.
- `[ZMIANA WZGLĘDEM VR]` **Tablet**: na prawym monitorze ekranu kodu zamiast rozejrzenia się po pokoju.
- `[ZMIANA WZGLĘDEM VR]` **VPN**: klocek `VpnRouter` zamiast obręczy.
- `[ZMIANA WZGLĘDEM VR]` **Nowy mail**: tekst wpisuje się sam po kliknięciu pola; widoczne zablokowane pola `OD: T.ANDERSON@VINCI-PR.CLOUD` i `DO: KSIEGOWOSC@GREEDER.CLOUD`.
- `[ZMIANA WZGLĘDEM VR]` **Mostek etapu 2**: „DO FIRMY OLI” zamiast „DO FIRMY AGATY” (kanon M6: Aleksandra Walewska).
- `[ZMIANA WZGLĘDEM VR]` **Spójniki i odpowiedzi mentora**: dodane przejścia po etapach 3 i 4 (gracz + krótka odpowiedź BM, wzorzec M2/M7).
- `[ZMIANA WZGLĘDEM VR]` **Treści maili z podglądu**: dopisane pełne treści 9 maili fabularnych i 3 maili-tła, które w VR nie były otwierane (zgodne z początkami z podglądu).
- `[ZMIANA WZGLĘDEM VR]` **Kanon** (decyzja właściciela 04.12.2026): data `28.05.2026` z VR (M2–M7: `19.05.2026`), nagroda `2.38 BTC`, bez licznika `7/10`.
- `[ZMIANA WZGLĘDEM VR]` **Przeskoki czasu**: sama wirująca tarcza, bez godzin.
- `[ZMIANA WZGLĘDEM VR]` **Mostek końcowy**: BM w 3 wariantach (100% / ≥ 70% / < 70%).
- `[ZMIANA WZGLĘDEM VR]` **Zakończenie**: ekrany VR „TWOJE WYBORY” i „CO POWINIENEŚ ZAPAMIĘTAĆ?” zastępuje raport pooperacyjny silnika; zachęta do „PANELU BAZA WIEDZY W DARKNECIE” pominięta.
- `[ZMIANA WZGLĘDEM VR]` **Kolejność opcji**: w grze karty tasowane.
- `[NIEPEWNE]` Plik z Gemini nie był sprawdzony z nagraniem (jak M6, M7).
