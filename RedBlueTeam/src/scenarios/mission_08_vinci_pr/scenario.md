# Misja 8: Vinci PR
- id: mission-8-vinci-pr
- firma: Vinci PR (agencja PR) i Greeder (klient agencji)
- nagroda: 2.38 BTC
- kolor: #00ff66
- data fabularna: 28.05.2026
- ocenianych decyzji: 1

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

Materiały: 1:1 z VR (pożądany `198.18.141.39`, aktualny `198.51.100.76`, `DOPASUJ W AI`, `POMYŚLNIE DOPASOWANO IP`).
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
- `K.A.MOSS@VPR.CLOUD` | critical (od razu przy wyborze, tytuł domyślny „ZOSTAŁEŚ WYKRYTY!”) | feedback: `Wybrałeś adres nieznanej osoby i obcej domeny, co szybko zdradziło próbę przejęcia korespondencji.` · `failText`: `Dział IT Vinci PR zauważył regułę przekierowującą firmową pocztę na nieznaną domenę VPR.CLOUD i zablokował skrzynkę — próba przejęcia korespondencji została wykryta.` (QA R1, 04.12.2026: HACKER123 jest tak oczywisty, że mentor zatrzymuje go przed zapisem; K.A.MOSS wygląda niewinnie, przechodzi i wyłapuje go IT)
- `T.ANDERSON@VINCI-PR.CLOUD` | ideal | — · po wyborze: `PRZEKIEROWYWANIE WIADOMOŚCI NA: T.ANDERSON@VINCI-PR.CLOUD`
- `HACKER123@CLOUD.COM` | suboptimal, odrzucany przez mentora (B2): "Z TAKIEGO ADRESU NIKT W GREEDER FAKTURY NIE OPŁACI. WYBIERZ INACZEJ." | feedback: `Wybrałeś adres HACKER123@CLOUD.COM, który od razu wygląda jak oszustwo — nikt nie potraktuje go jak firmowej poczty.`

Mostek: 1:1 z VR, z jedną zmianą w pierwszej kwestii gracza: „…MAM STARĄ FAKTURĘ, KTÓRĄ WYSYŁALI DO FIRMY OLI…” (zamiast „AGATY”, decyzja właściciela 04.12.2026).
- odblokuj: //MENEDŻER HASEŁ

---

## Etap 3: //MENEDŻER HASEŁ + //MAIL (logowanie 2FA i czekanie na sygnał)
Klocek: NOWA MINIGRA (menedżer haseł) + //MAIL z etapu 2 (logowanie z kodem, skrzynka hakera)
Cel dydaktyczny: menedżer haseł i drugi składnik na osobnym urządzeniu chronią konto; atakujący z przejętą korespondencją czeka na moment wystawienia faktury.
Ekrany: 1:1 z VR (menedżer: hasło główne, lista kont `HACKER123@CLOUD.COM`, `T.ANDERSON@VINCI-PR.CLOUD`, `K.A.MOSS@VPR.CLOUD` → `MAIL — PANEL LOGOWANIA` z ikoną menedżera haseł → `UZUPEŁNIJ` → kod 2FA z tabletu → `BRAK MAILI` → przeskok → `ODEBRANO NOWE MAILE` → mail „FAKTURA ZOSTANIE WYSŁANA W CIĄGU NASTĘPNYCH DWÓCH DNI.”)
Oceniane: brak (decyzja właściciela 04.12.2026 po QA: logowanie to aktywność bez oceny)

Mechanika (decyzja właściciela 04.12.2026 po QA, zastępuje D2): `//MENEDŻER HASEŁ` odblokowuje się hasłem głównym i pokazuje sejf z trzema kontami (`T.ANDERSON@VINCI-PR.CLOUD` wyróżnione jako `KONTO DO LOGOWANIA`), potem DALEJ. Samo użycie menedżera gracz widzi na stronie logowania `//MAIL`: pola `LOGIN:` i `HASŁO:` są puste, w polu `LOGIN:` jest przycisk z kluczem `MENEDŻER HASEŁ`; po kliknięciu wysuwa się lista zapisanych kont (`MENEDŻER HASEŁ — ZAPISANE KONTA`), a przy `T.ANDERSON@VINCI-PR.CLOUD` jest `UZUPEŁNIJ`. Po kliknięciu login i hasło wpisują się same znak po znaku (`MENEDŻER HASEŁ UZUPEŁNIA DANE LOGOWANIA…` → `DANE LOGOWANIA UZUPEŁNIONE Z MENEDŻERA HASEŁ.`). Potem pojawia się pole `KOD 2FA:`; prawy monitor pokazuje tablet hakera z jednym powiadomieniem jak w VR (`POCZTA (T.ANDERSON@VINCI-PR.CLOUD)` · teraz · `TWÓJ KOD LOGOWANIA` `79513`). Gracz przenosi kod w pole (przeciąganie lub klik–klik) i klika `ZALOGUJ Z KODEM`. Bez złych opcji, bez punktów.

ZADANIA:
- `//MENEDŻER HASEŁ` (hasło główne): `WPROWADŹ HASŁO GŁÓWNE I OTWÓRZ MENEDŻER HASEŁ.`
- `//MENEDŻER HASEŁ` (sejf odblokowany): `SEJF ODBLOKOWANY. KLIKNIJ DALEJ I OTWÓRZ //MAIL — TAM MENEDŻER UZUPEŁNI DANE LOGOWANIA.`
- `//MAIL` logowanie (przed uzupełnieniem): `KLIKNIJ IKONĘ MENEDŻERA HASEŁ W POLU LOGIN I UZUPEŁNIJ DANE KONTA T.ANDERSON@VINCI-PR.CLOUD.`
- `//MAIL` logowanie (kod): `PRZENIEŚ KOD 2FA Z TABLETU NA PRAWYM MONITORZE DO POLA KOD 2FA I ZALOGUJ SIĘ.`
- `//MAIL` skrzynka po przeskoku: `OTWÓRZ NAJNOWSZĄ WIADOMOŚĆ OD TOMASZA ANDERSONA Z SYGNAŁEM O WYSYŁCE FAKTURY.`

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
- `T.ANDERSON@VINCIPR.CLOUD` (`28.05`, `OSTATNIE OSTRZEŻENIE`): „DZIEŃ DOBRY, NIE OTRZYMALIŚMY JESZCZE PŁATNOŚCI ZA FAKTURĘ FV/23/05/26/02412 NA KWOTĘ 400 000 USD. PROSIMY O PILNE UREGULOWANIE NALEŻNOŚCI NA NASZ RACHUNEK BANKOWY.” (QA R1: zamiast „MINĄŁ TERMIN ZAPŁACENIA…” z VR — termin nie mógł minąć w dniu wystawienia faktury) / „TOMASZ ANDERSON, MARKETING”
- `KSIEGOWOSC@GREEDER.CLOUD` (`28.05`, `OSTATNIE OSTRZEŻENIE`): „DZIEŃ DOBRY, FAKTURA ZOSTAŁA ZAPŁACONA NIEZWŁOCZNIE PO JEJ OTRZYMANIU NA NUMER KONTA WSKAZANY W DOKUMENCIE PRZESŁANYM PRZEZ PANA.” / „SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ”

Mostek końcowy: kwestie gracza 1:1 z VR („UDAŁO NAM SIĘ…”, „TO JAK? JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?”, „HALO?”, „JESTEŚ TAM?”; BM rozłącza się bez odpowiedzi — decyzja właściciela 04.12.2026).
- BM po „UDAŁO NAM SIĘ…”, wariant 1 (100%, bez odrzuceń): „DOBRA ROBOTA!” (z VR)
- BM, wariant 2 (słabiej, wynik ≥ 70%): „NIEŹLE, ALE NASTĘPNYM RAZEM NIE POTYKAJ SIĘ NA PODSTAWACH!”
- BM, wariant 3 (wynik < 70%): „PRZELEW POSZEDŁ, ALE ZROBIŁEŚ ZA DUŻO BŁĘDÓW PO DRODZE. PRZEJRZYJ RAPORT”
- odblokuj: //RAPORT POOPERACYJNY

Uwaga do wariantów: jedyna oceniana decyzja D1 ma tylko odrzucenie (B2) i jeden `critical`, więc gracz zawsze kończy na ścieżce idealnej i dalsze teksty nie potrzebują wariantów. Wynik (odrzucenie −50 pkt, jedna decyzja = 100 pkt): bez odrzucenia 100% (wariant 1), odrzucenie `HACKER123@CLOUD.COM` 50% (wariant 3, poniżej progu 70% — misja niezaliczona, powtórka). Wariant 2 jest nieosiągalny; zostaje w danych bez zmian. Decyzja właściciela 04.12.2026 po QA: kod 2FA bez oceny, a próg 70% bez zmian, więc odrzucenie w D1 oznacza powtórkę.

---

## Debrief

Lekcje przy decyzjach (format: `mission-standard.md`, „Raport końcowy”; wzorzec M5 D1–D3). Tematy z kart VR: „SIŁA HASEŁ”, „NAJLEPSZE ZABEZPIECZENIA”, „FILTRY NA POCZCIE”.

D1 — PRZEKIEROWANIE I SOBOWTÓR (jedyna lekcja raportu; po usunięciu oceny kodu 2FA zawiera też lekcję o haśle i 2FA — decyzja właściciela 04.12.2026):
- Atak: Złamałeś proste hasło VINCIPR123 do skrzynki agencji bez drugiego składnika i ustawiłeś w niej ukryty filtr, który kopiuje pocztę na adres różniący się od firmowego jednym myślnikiem (VINCI-PR zamiast VINCIPR).
- Obrona: Włącz na poczcie 2FA i ustaw długie, unikalne hasło. Każde przekierowanie poczty poza firmę jest podejrzane, także na adres łudząco podobny do firmowego — po włamaniu sama zmiana hasła go nie usunie, więc usuń je i ostrzeż kontrahentów. Faktura od stałego dostawcy z innej domeny albo z innym kontem niż poprzednio? Przed przelewem zadzwoń pod numer z umowy.

Lekcje VR („CO POWINIENEŚ ZAPAMIĘTAĆ?”, „PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ”) trafiają do książki Moodle w kroku 5. Tam też (decyzja QA R1, 04.12.2026): zmiana hasła nie usuwa obcych filtrów, reakcja na alert o zmianie hasła, po wpłacie na złe konto natychmiast telefon do banku i IT.

---

## Odchylenia od VR
- `[ZMIANA WZGLĘDEM VR]` **D1, ideal**: sobowtór `T.ANDERSON@VINCI-PR.CLOUD` (konto hakera) zamiast `T.ANDERSON@VINCIPR.CLOUD`; zmiana obejmuje menedżer haseł, logowanie, skrzynkę hakera i wysyłkę faktury. Prawdziwy adres zostaje u nadawców maili.
- `[ZMIANA WZGLĘDEM VR]` **D1, `K.A.MOSS@VPR.CLOUD`**: `critical` od razu przy wyborze, bez dalszej gry i maila `CEO@VINCIPR.CLOUD` „ATAK NA VINCIPR”.
- `[ZMIANA WZGLĘDEM VR]` **D1, `HACKER123@CLOUD.COM`**: odrzucenie przez mentora (B2) — w VR bez skutku.
- `[ZMIANA WZGLĘDEM VR]` **Kod 2FA bez oceny** (decyzja właściciela 04.12.2026 po QA): w VR to decyzja D2; tu gracz przenosi jedyny kod `79513` z tabletu w pole `KOD 2FA:`. Raport ma jedną decyzję (D1).
- `[ZMIANA WZGLĘDEM VR]` **Menedżer haseł na stronie logowania**: `UZUPEŁNIJ` jest w podpowiedzi menedżera w polu `LOGIN:` `//MAIL` (login i hasło wpisują się na oczach gracza), a `//MENEDŻER HASEŁ` tylko odblokowuje sejf.
- `[ZMIANA WZGLĘDEM VR]` **Mail Vinci „OSTATNIE OSTRZEŻENIE”**: „NIE OTRZYMALIŚMY JESZCZE PŁATNOŚCI…” zamiast „MINĄŁ TERMIN ZAPŁACENIA…” (wszystkie maile mają datę 28.05).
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
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] Obrona D1 (M8-Ś1–Ś3, `docs/audyt-merytoryczny-m8-m9.md`): każde przekierowanie poza firmę jest podejrzane, także na sobowtóra domeny; sama zmiana hasła go nie usuwa; faktura z innej domeny lub z innym kontem → telefon pod numer z umowy. Zatwierdzone przez właściciela.
- `[NIEPEWNE]` Plik z Gemini nie był sprawdzony z nagraniem (jak M6, M7).
