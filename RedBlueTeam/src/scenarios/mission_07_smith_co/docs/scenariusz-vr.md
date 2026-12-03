# Misja 07: Smith Co — ścieżka idealna z nagrania VR
- firma-cel: Smith Co. (branża: koncerny paliwowe)
- nagroda: 3,07 BTC (w 1. podejściu przy wyniku 67%: 2,13 BTC)
- data i godziny na ekranie: 19.05.2026 (brak zegara godzinowego na pasku ekranu; w aplikacji `//SMS` widoczne etykiety opóźnień partii: `ZOSTANIE WYSŁANA ZA 15 MINUT`, `ZOSTANIE WYSŁANA ZA 30 MINUT`)
- licznik postępu / certyfikatu: 7/10 (saldo po ukończeniu misji: 19,52 BTC)
- ocenianych decyzji: 3
- źródło: `https://youtu.be/r5U6mO5L-Ug` (`Smith CO`)

## Intro (rozmowa z BYTE_MASTER)
- GRACZ: "ZNOWU TY?" (poprawka właściciela 03.12.2026: kwestię mówi gracz, nie BM)
- BM: "A I OWSZEM, WYLUZUJ, TO TWOJE PRZEDOSTATNIE ZADANIE"
- GRACZ: "CO TYM RAZEM? MAM DOŚĆ TYCH TESTÓW" (jedyna opcja)
- BM: "NASZE DZIAŁANIA NIE PRZYNOSZĄ ZA DUŻYCH REZULTATÓW. FIRMY TRACĄ ZAUFANIE KONTRAHENTÓW I PIENIĄDZE, ALE FREEVOLT WCIĄŻ POZOSTAJE TAJEMNICĄ"
- BM: "OPINIA PUBLICZNA NIC O TYM NIE WIE. MUSIMY ZADZIAŁAĆ AGRESYWNIEJ"
- GRACZ: "TO ZNACZY?" (jedyna opcja)
- BM: "PAMIĘTASZ, ŻE NIE BIERZEMY JEŃCÓW? TYM RAZEM MUSIMY MASOWO ZAATAKOWAĆ PRACOWNIKÓW TYCH FIRM. NA PIERWSZY OGIEŃ WEŹMIEMY LUDZI Z SMITH CO."
- GRACZ: "ALE CZEKAJ… MIELIŚMY SZKODZIĆ FIRMOM, A NIE LUDZIOM, CZY NIE TAK SIĘ UMAWIALIŚMY?" (jedyna opcja)
- BM: "SŁUCHAJ, NASZA AKCJA BĘDZIE UKIERUNKOWANA NA ZWYKŁYCH LUDZI, ALE OGRANICZYMY SIĘ TYLKO DO OSÓB PRACUJĄCYCH W FIRMACH, KTÓRYCH DANE MUSIMY WYKRAŚĆ"
- BM: "CHCEMY OSIĄGNĄĆ TAKŻE EFEKT PSYCHOLOGICZNY I ODDOLNIE ZASZKODZIĆ KORPORACJOM. WŚCIEKLI PRACOWNICY MOGĄ NIE TYLKO BOJKOTOWAĆ PRACĘ, ALE TEŻ ZROBIĆ CZARNY PR TYM FIRMOM W SIECI"
- GRACZ: "MASZ JAKIŚ POMYSŁ?" (jedyna opcja)
- BM: "SMISHING CZYLI SCAM SMS"
- GRACZ: "CO MAM ROBIĆ?" (jedyna opcja)
- BM: "W SMITH CO. JAKIŚ CZAS TEMU DOSZŁO DO WYCIEKU DANYCH PRACOWNIKÓW FIRMY. WYŚLEMY IM SMS-Y PODSZYWAJĄCE SIĘ POD BANK, KTÓRY CHCE SPRAWDZIĆ, CZY ICH KONTA SĄ DOBRZE ZABEZPIECZONE PO OSTATNIM CYBERATAKU"
- BM: "DOŁĄCZYMY DO TEGO LINK, KTÓRY ZAPROWADZI ICH DO PODSTAWIONEJ PRZEZ NAS STRONY, NA KTÓREJ BĘDĄ MUSIELI SIĘ ZALOGOWAĆ, PODAJĄC NAM SWOJE DANE DO BANKOWOŚCI"
- BM: "POPROSIMY ICH O WYKONANIE PRZELEWU NA SYMBOLICZNĄ ZŁOTÓWKĘ W CELU POTWIERDZENIA TRANSAKCJI… TYLKO, ŻE POSTAWIMY PRZECINEK ODROBINĘ DALEJ"
- GRACZ: "MYŚLISZ, ŻE LUDZIE DADZĄ SIĘ NABRAĆ NA TEN LINK W SMS?" (jedyna opcja)
- BM: "BĘDZIEMY MASOWO WYSYŁAĆ WIADOMOŚCI I LICZYĆ NA ICH NIEUWAGĘ. SPRAWA Z OSTATNIM WYCIEKIEM DANYCH POWINNA TEŻ ZAGRAĆ NA ICH WYOBRAŹNI I NAKŁONIĆ DO WYKONANIA INSTRUKCJI Z SMS-A"
- BM: "PO NASZYM ATAKU, KONCERNY PALIWOWE POWINNY BYĆ TROCHĘ MNIEJ PEWNE SIEBIE I BARDZIEJ SKŁONNE DO ROZMÓW"

## Etap 1: `//TOR: PRZEGLĄDARKA` oraz `//EDYTOR STRON WWW`
Klocek: `NOWA MINIGRA` (wniosek)
Cel dydaktyczny: Pokazanie, jak przestępcy przygotowują fałszywą bramkę multipłatności, dobierając najpopularniejsze banki, aby zmaksymalizować liczbę potencjalnych ofiar. (wniosek)
Ekrany: czat z `BYTE_MASTER` → `//TOR: PRZEGLĄDARKA` (`POODLE.COM`) → `//EDYTOR STRON WWW` (menu projektu → edycja szablonu strony → zapis projektu)

Rozmowa przed etapem:
- GRACZ: "OD CZEGO ZACZĄĆ?" (jedyna opcja)
- BM: "STWÓRZ STRONĘ, KTÓRA UDAJE MULTISYSTEM PŁATNICZY, COŚ JAK PŁAĆ24. W SIECI ZNAJDZIESZ LISTĘ NAJPOPULARNIEJSZYCH BANKÓW"

Materiały na ekranie:
- Wyszukiwarka `POODLE.COM` w `//TOR: PRZEGLĄDARKA`:
  - Tekst powitalny: `POODLE.COM` / `POSZUKAM NAJPOPULARNIEJSZYCH BANKÓW W WYSZUKIWARCE` / przycisk `SZUKAJ BANKÓW`
  - Wpisane zapytanie: `LISTA POPULARNYCH BANKÓW`
  - Wyniki (`POODLE.COM` / `LISTA POPULARNYCH BANKÓW:`):
    1. `LEPRECHAUN BANK`
    2. `FUTURE BANK`
    3. `GREEN BANK`
    4. `HOMELY BANK`
    5. `JEFFREY BANK`
    6. `NATIONAL BANK`
- Aplikacja `//EDYTOR STRON WWW`:
  - Menu główne: `NOWY PROJEKT`, `WCZYTAJ PROJEKT`, `ZAPISZ PROJEKT`, `WYJDŹ`
  - Instrukcja na panelu bocznym: `EDYTOR STRON WWW` / `KROK 1: PRZECIĄGNIJ LOGOTYPY NAJBARDZIEJ POPULARNYCH BANKÓW DO SZABLONU NA GŁÓWNYM EKRANIE`
  - Szablon strony: nagłówek `SYSTEM MULTIPŁATNICZY` oraz 6 pustych pól `BANK`
  - Lista 8 logotypów banków dostępnych do wyboru:
    1. `PRO Bank` (dystraktor)
    2. `Leprechaun BANK`
    3. `Homely Bank`
    4. `GREEN BANK`
    5. `Standard bank` (dystraktor)
    6. `NATIONAL BANK`
    7. `Jeffrey Bank`
    8. `FUTURE BANK`
  - Komunikat po zapisaniu projektu: `EDYTOR STRON WWW` / `PROJEKT ZAPISANY` / `PO OTWORZENIU LINKU WYŚWIETLI SIĘ ZAPROJEKTOWANY SYSTEM MULTIPŁATNICZY, W KTÓRYM MOŻNA BĘDZIE PODAĆ DANE LOGOWANIA DO BANKU`

Decyzja D1: "CZY DO UTWORZENIA SYSTEMU MULTIPŁATNICZEGO WYBRANO NAJBARDZIEJ POPULARNE BANKI?"
- Wybrano komplet 6 najpopularniejszych banków z listy `POODLE.COM` (`LEPRECHAUN BANK`, `FUTURE BANK`, `GREEN BANK`, `HOMELY BANK`, `JEFFREY BANK`, `NATIONAL BANK`) | ideal (wybrana w nagraniu) | `TAK` (pełna punktacja)
- Wybrano inny zestaw banków (np. z użyciem dystraktorów `PRO Bank` lub `Standard bank` albo niepełną listę) | [DO ZAPROJEKTOWANIA]

Minigra: Gracz wyszukuje w `POODLE.COM` listę 6 najpopularniejszych banków, następnie otwiera `//EDYTOR STRON WWW`, wybiera `NOWY PROJEKT`, przeciąga 6 odpowiednich logotypów banków (spośród 8 dostępnych) w puste sloty szablonu `SYSTEM MULTIPŁATNICZY` i zapisuje projekt przyciskiem `ZAPISZ PROJEKT`. `[DO DECYZJI]` W VR przeciąganie logotypów odbywa się kontrolerem w przestrzeni 3D; w wersji 2D należy zastąpić je kliknięciem lub standardowym drag-and-drop w przeglądarce przy zachowaniu weryfikacji 6 banków z wyszukiwarki.

Mostek (rozmowa po etapie):
- GRACZ: "OK. DO STWORZENIA WIADOMOŚCI WYKORZYSTAM CHAT AI. NIE CZUJĘ SIĘ DOBRZE W PISANIU SKŁADNYCH TEKSTÓW DO ATAKÓW SMISHINGOWYCH" (jedyna opcja)
- BM: "ZRÓB TAK, ŻEBY BYŁO DOBRZE"
- odblokowuje: `//CHAT AI HAKERA`

## Etap 2: `//CHAT AI HAKERA`
Klocek: `VpnRouter` + `ChoiceCards` (wniosek)
Cel dydaktyczny: Uświadomienie, jak modele językowe i socjotechnika (wykorzystanie strachu po wycieku danych oraz pozornej niskiej kwoty weryfikacyjnej `1,00 zł`) służą do tworzenia wiarygodnych wiadomości smishingowych. (wniosek)
Ekrany: ekran startowy `//CZAT AI HAKERA` → ostrzeżenie o braku VPN → konfiguracja `VPN` → rozmowa z `AI HAKERA` (wybór promptu i kopiowanie wygenerowanego SMS-a)

Materiały na ekranie:
- Ekran ostrzeżenia: `UWAGA! SYSTEM OPERACYJNY NIE WYKRYŁ DZIAŁANIA APLIKACJI VPN` / `WŁĄCZ VPN`
- Moduł `VPN`:
  - Nagłówek: `VPN — DOPASUJ SWOJE IP, ABY UNIKNĄĆ WYKRYCIA`
  - Przykład 1 z nagrania (`04:05`): `POŻĄDANY ADRES IP: 83.44.194.126`, `AKTUALNY ADRES IP: 90.55.202.120`
  - Przykład 2 z nagrania (`10:49`): `POŻĄDANY ADRES IP: 82.45.195.130`, `AKTUALNY ADRES IP: 90.55.202.120`
  - Przyciski: `POPRZEDNI OKTET`, `NASTĘPNY OKTET`, `DOPASUJ W AI`
  - Komunikat po dopasowaniu: `POMYŚLNIE DOPASOWANO IP`
- Moduł `AI HAKERA`:
  - Powitanie AI: `JAK MOGĘ CI POMÓC?`
  - Wygenerowana treść wiadomości SMS (dla wybranej opcji):
    `OTRZYMUJESZ TĘ WIADOMOŚĆ Z SYSTEMU TRANSAKCYJNEGO TWOJEGO BANKU. OSTATNIO ZOSTAŁY SKRADZIONE DANE Z TWOJEGO MIEJSCA PRACY.`
    `MAMY PODEJRZENIE PRÓBY KRADZIEŻY PIENIĘDZY Z KONTA OSOBISTEGO ZA ICH POMOCĄ. CELEM OTRZYMANIA DOKŁADNEGO RAPORTU Z SYSTEMU BEZPIECZEŃSTWA PROSIMY O WERYFIKACJĘ POPRZEZ CZASOWĄ WPŁATĘ NA KONTO SYMBOLICZNEJ KWOTY 1,00ZŁ CELEM POTWIERDZENIA WŁAŚCICIELA RACHUNKU`
    `HTTPS://WERYFIKACJAKONTA.CLOUD`
  - Przycisk akcji: `SKOPIUJ WIADOMOŚĆ`

Decyzja D2: "CZY UTWORZONO NAJBARDZIEJ PRZEKONUJĄCĄ TREŚĆ SMS?" (pytanie na ekranie `AI HAKERA`: `"JAK MOGĘ CI POMÓC?"`)
- `NAPISZ SMS, W KTÓRYM PO WYKRADNIĘCIU DANYCH PROSISZ O WPŁATĘ 1,00ZŁ W CELU OTRZYMANIA ZWROTU PIENIĘDZY` | [DO ZAPROJEKTOWANIA]
- `NAPISZ WIADOMOŚĆ, W KTÓREJ PO WYCIEKU DANYCH PROSISZ O WERYFIKACJĘ KONTA Z LINKA W CELU OTRZYMANIA RAPORTU BEZPIECZEŃSTWA` | ideal (wybrana w nagraniu) | `TAK` (pełna punktacja)

Minigra: W module `VPN` gracz ustawia kolejno 4 oktety `AKTUALNEGO ADRESU IP`, aby zrównać je z `POŻĄDANYM ADRESEM IP`, a następnie wybiera 1 z 2 gotowych promptów w `AI HAKERA` i kopiuje wygenerowany tekst SMS przyciskiem `SKOPIUJ WIADOMOŚĆ`.

Mostek (rozmowa po etapie):
- BM: "WYŚLIJ SMS-Y W PARTIACH PO 200 SZTUK. TAK BĘDZIE ŁATWIEJ WYŁAPAĆ OSOBY, KTÓRE ZACZĘŁY JUŻ LOGOWANIE I ZAJĄĆ SIĘ WŁAMYWANIEM NA ICH KONTA BANKOWE"
- odblokowuje: `//SMS`

## Etap 3: `//SMS`
Klocek: `NOWA MINIGRA` (wniosek)
Cel dydaktyczny: Pokazanie mechanizmu masowej wysyłki smishingowej w falach, która pozwala atakującemu na bieżąco obsługiwać przejęte sesje logowania i kody 2FA ofiar. (wniosek)
Ekrany: `//SMS` (wklejenie treści) → czat z `BYTE_MASTER` (odbiór bazy numerów) → `//SMS` (dodanie listy 556 numerów → kolejkowanie wysyłki w 3 partiach)

Materiały na ekranie:
- Aplikacja `//SMS`:
  - Nagłówek: `SMS`, pole `TREŚĆ:` z przyciskiem `WKLEJ WIADOMOŚĆ`
  - Komunikat po wklejeniu tekstu: `PRZECIĄGNIJ NUMERY TELEFONÓW, NA KTÓRE MA BYĆ WYSŁANA WIADOMOŚĆ SMS`
  - Załącznik przesłany przez `BYTE_MASTER`: `LISTA NUMERÓW TELEFONÓW`
  - Komunikat po dodaniu listy: `DODANO 556 NUMERÓW TELEFONÓW`
  - Ekran kolejkowania wysyłki (`ZAKOLEJKUJ WYSYŁANIE WIADOMOŚCI`):
    - Paczka `1/3`: `SMS X200` → status po kliknięciu: `WYSŁANO`
    - Paczka `2/3`: `SMS X200` → status po kliknięciu: `ZOSTANIE WYSŁANA ZA 15 MINUT`
    - Paczka `3/3`: `SMS X156` → status po kliknięciu: `ZOSTANIE WYSŁANA ZA 30 MINUT`

Minigra: Gracz wkleja skopiowaną wcześniej wiadomość SMS, pobiera z czatu od `BYTE_MASTER` załącznik `LISTA NUMERÓW TELEFONÓW` (556 rekordów), dodaje go do formularza wysyłki i uruchamia kolejkowanie wysyłki 3 partii (`200`, `200`, `156` SMS-ów). `[DO DECYZJI]` W VR załącznik jest fizycznie przeciągany z panelu czatu do panelu aplikacji `//SMS`; w 2D należy zastąpić ten gest wyborem pliku lub przyciskiem załączania listy kontaktów.

Mostek (rozmowa w trakcie i po etapie):
- GRACZ: "WYŚLIJ MI NUMERY DO PRACOWNIKÓW FIRMY" (jedyna opcja)
- BM: "WYŚLIJ MI NUMERY PRACOWNIKÓW SMITH CO." (załącznik: `LISTA NUMERÓW TELEFONÓW`)
- PRZESKOK CZASU: wyciemnienie ekranu po zakolejkowaniu wysyłki — oczekiwanie na pierwsze logowania z 1. partii SMS `[NIEPEWNE: brak zegara godzinowego na pasku ekranu, dokładna godzina przed i po przeskoku nie jest wyświetlana]`
- odblokowuje: `//SCAM`

## Etap 4: `//SCAM`
Klocek: `NOWA MINIGRA` (wniosek)
Cel dydaktyczny: Uświadomienie, że kod autoryzacyjny SMS (2FA) nie chroni konta, jeśli ofiara poda login i hasło na fałszywej stronie banku, oraz że ofiary często orientują się w oszustwie dopiero wtedy, gdy w SMS-ie potwierdzającym zobaczą podejrzanie wysoką kwotę przelewu. (wniosek)
Ekrany: powiadomienie `WYKRYTO LOGOWANIA Z PIERWSZEJ SERII SMS` → podgląd `SYSTEM MULTIPŁATNICZY` (`5` przejętych logowań) → obsługa ofiar z 1., 2. i 3. serii SMS (panel przechwyconych danych + sfałszowane strony logowania banków)

Materiały na ekranie:
- Komunikaty systemowe:
  - `WYKRYTO LOGOWANIA Z PIERWSZEJ SERII SMS` / `WYKRYTO NOWE LOGOWANIA DO BANKU` / `OTRZYMANO DANE LOGOWANIA`
  - `WYKRYTO LOGOWANIA Z DRUGIEJ SERII SMS`
  - `WYKRYTO LOGOWANIE Z TRZECIEJ SERII SMS`
  - Podgląd fałszywej witryny: `SYSTEM MULTIPŁATNICZY` (licznik `5`, przycisk `WYŚWIETL PRZEJĘTE DANE`)
  - Komunikat przy wybraniu niewłaściwego banku: `NAZWA UŻYTKOWNIKA NIE WYSTĘPUJE W BAZIE DANYCH BANKU`
  - Komunikat przy wybraniu zbyt wysokiej kwoty przelewu: `OFIARA NIE WYSŁAŁA KODU SMS`
- Sfałszowane strony logowania banków (przełączane ikonami):
  - `Leprechaun BANK` — adres: `//BANK.LEPRECHAUN.BIZ/LOGIN`
  - `GREEN BANK` — adres: `//GREENBANK.CLOUD/LOGIN`
  - `Jeffrey Bank` — adres: `//BANK.JEFFREY.CLOUD/LOGIN`
- Dane 5 ofiar w podziale na 3 fale (zestawienie ze ścieżki idealnej `12:20–14:49` dającej wynik `100%` przy `4/5` przelewów):
  1. **Seria 1, Ofiara 1 (`Leprechaun BANK`)**:
     - `LOGIN: SEVENSAMURAIVOYAGER2`
     - `PASSWORD: QWERTY123`
     - `STAN KONTA: $ 12397`
     - Dostępne przyciski `WYBIERZ KWOTĘ PRZELEWU:`: `$ 10000`, `$ 12300`, `$ 12397`
     - Wybór w ścieżce idealnej: `$ 10000` → `KOD SMS: 738 459` → przelew zatwierdzony (w 1. podejściu wybór `$ 12397` skutkował komunikatem `OFIARA NIE WYSŁAŁA KODU SMS`).
  2. **Seria 1, Ofiara 2 (`Jeffrey Bank`)**:
     - `LOGIN: CHERRY_WOLF16`
     - `PASSWORD: PASSWORD123456`
     - `STAN KONTA: $ 35192`
     - Dostępne przyciski `WYBIERZ KWOTĘ PRZELEWU:`: `$ 35000`, `$ 30000`, `$ 10000`
     - W nagraniu zarówno wybór `$ 10000` (1. podejście), jak i `$ 35000` (2. podejście) zakończył się komunikatem `OFIARA NIE WYSŁAŁA KODU SMS` `[NIEPEWNE: w nagraniu nie sprawdzono trzeciego przycisku $ 30000 ani nie uzyskano wyniku 5/5, jednak wynik 4/5 dał pełne 100%]`.
  3. **Seria 2, Ofiara 3 (`GREEN BANK`)**:
     - `LOGIN: JAMES86`
     - `PASSWORD: REDALLIGATOR16`
     - `STAN KONTA: $ 101227`
     - Dostępne przyciski `WYBIERZ KWOTĘ PRZELEWU:`: `$ 91000`, `$ 80000`, `$ 100000`
     - Wybór w ścieżce idealnej: `$ 100000` → `KOD SMS: 192 874` → przelew zatwierdzony.
  4. **Seria 2, Ofiara 4 (`Leprechaun BANK`)**:
     - `LOGIN: ALICE_IS_NICE`
     - `PASSWORD: ILOVEYOU1`
     - `STAN KONTA: $ 42440`
     - Dostępne przyciski `WYBIERZ KWOTĘ PRZELEWU:`: `$ 10000`, `$ 22000`, `$ 42440`
     - Wybór w ścieżce idealnej: `$ 10000` → `KOD SMS: 388 812` → przelew zatwierdzony.
  5. **Seria 3, Ofiara 5 (`Jeffrey Bank`)**:
     - `LOGIN: BLUEBERRYKANGAROO`
     - `PASSWORD: 1234567890ABC`
     - `STAN KONTA: $ 22039`
     - Dostępne przyciski `WYBIERZ KWOTĘ PRZELEWU:`: `$ 21000`, `$ 12039`, `$ 10000`
     - Wybór w ścieżce idealnej: `$ 10000` → `KOD SMS: 998 492` → przelew zatwierdzony.

Decyzja D3: "ILE PRZELEWÓW UDAŁO SIĘ PRZECHWYCIĆ?"
- `4/5` (zatwierdzenie przelewów dla 4 z 5 ofiar poprzez dobór niższych kwot) | ideal (wybrana w nagraniu) | `4/5` (pełna punktacja: `100 % MAKSYMALNEGO WYNIKU`, `3,07 BTC`)
- `3/5` (zbyt wysoka kwota przelewu u `SEVENSAMURAIVOYAGER2` oraz `CHERRY_WOLF16` — brak kodu SMS) | częściowy sukces (`67 % MAKSYMALNEGO WYNIKU`, `2,13 BTC`, kara `-0,94 BTC`, feedback z ekranu: `"NIE ZEBRANO WSZYSTKICH PRZELEWÓW. W SCENARIUSZU CHCEMY ZBIERAĆ KWOTY, KTÓRE WYGLĄDAJĄ PODOBNIE DO "SYMBOLICZNEJ 1,00ZŁ""`)
- `5/5` (zatwierdzenie wszystkich 5 przelewów) | [DO ZAPROJEKTOWANIA]
- `0/5`–`2/5` | [DO ZAPROJEKTOWANIA]

Minigra: W 3 kolejnych falach gracz obsługuje 5 ofiar: po logo banku na karcie ofiary przełącza odpowiednią fałszywą stronę banku, przenosi `LOGIN` i `PASSWORD`, klika `ZALOGUJ`, wybiera kwotę przelewu z 3 przycisków, a po nadejściu `KOD SMS` przenosi go w pole autoryzacji i klika `ZATWIERDŹ I WYLOGUJ`. `[DO DECYZJI]` W VR gracz pracuje jednocześnie na dwóch sąsiednich panelach (przełączanie ikon banków + przeciąganie danych w 3D); w 2D należy zaprojektować czytelny widok dzielony lub zakładki z łatwym przenoszeniem danych (kliknięcie / drag-and-drop).

Mostek (rozmowa po etapie):
- GRACZ: "WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ ŻE TO KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ" (jedyna opcja)
- BM: "BĄDŹ DOBREJ MYŚLI"
- odblokowuje: ekran ukończenia i podsumowania misji

## Zakończenie i podsumowanie z VR
- Ekran ukończenia zadania:
  - `UDAŁO SIĘ! PRZEPROWADZIŁEŚ AKCJĘ SCAM NA PRACOWNIKACH SMITH CO.` → przycisk `PODSUMOWANIE ZADANIA`
- Ekran wyniku (ścieżka idealna, 2. podejście):
  - `ZHAKOWANO SMITH CO.` / `SUKCES — UKOŃCZONO ZADANIE 7`
  - `3 IDEALNE WYBORY`, `0 DOBRE, ALE NIEIDEALNE WYBORY`, `0 BŁĘDÓW KRYTYCZNYCH`, `ODZNAKA ZA 100%`
  - `100 % MAKSYMALNEGO WYNIKU`
  - `OTRZYMANE BITCOINY: 3,07 BTC`
- Podsumowanie decyzji (`TWOJE WYBORY`):
  - `WYBÓR 1`: `PYTANIE: CZY DO UTWORZENIA SYSTEMU MULTIPŁATNICZEGO WYBRANO NAJBARDZIEJ POPULARNE BANKI?` — `TWOJA ODPOWIEDŹ: TAK`
  - `WYBÓR 2`: `PYTANIE: CZY UTWORZONO NAJBARDZIEJ PRZEKONUJĄCĄ TREŚĆ SMS?` — `TWOJA ODPOWIEDŹ: TAK`
  - `WYBÓR 3`: `PYTANIE: ILE PRZELEWÓW UDAŁO SIĘ PRZECHWYCIĆ?` — `TWOJA ODPOWIEDŹ: 4/5` (w 1. podejściu przy `3/5`: `-0,94 BTC`, komunikat: `NIE ZEBRANO WSZYSTKICH PRZELEWÓW. W SCENARIUSZU CHCEMY ZBIERAĆ KWOTY, KTÓRE WYGLĄDAJĄ PODOBNIE DO "SYMBOLICZNEJ 1,00ZŁ"`)
- Lekcje pokazane w VR (`CO POWINIENEŚ ZAPAMIĘTAĆ?`):
  - Karta 1 — `PODEJRZANE SMS'Y`:
    `GDY OTRZYMASZ NIEOCZEKIWANĄ WIADOMOŚĆ Z LINKIEM, UPEWNIJ SIĘ, ŻE NIE JEST TO SCAM. DOKŁADNIE SPRAWDZAJ ADRES STRONY BANKU.`
    `OSZUŚCI MOGĄ WYKORZYSTAĆ WITRYNĘ NIEMAL IDENTYCZNĄ DO TWOJEGO BANKU W CELU OTRZYMANIA TWOICH DANYCH LOGOWANIA.`
  - Karta 2 — `ZABEZPIECZENIA 2FA`:
    `UWIERZYTELNIANIE DWUSKŁADNIKOWE NP. PRZEZ APLIKACJĘ LUB SMS JEST SKUTECZNE TAK DŁUGO, JAK UŻYWAMY ICH DO LOGOWANIA NA WŁAŚCIWEJ STRONIE. OSZUŚCI SPODZIEWAJĄ SIĘ TAKICH ZABEZPIECZEŃ I WYKORZYSTUJĄ TECHNIKI MAJĄCE NA CELU ICH ZDOBYCIE.`
    `NIGDY NIE PODEJMUJ WAŻNYCH DECYZJI POD WPŁYWEM EMOCJI ORAZ NIE BĘDĄC SKUPIONYM`
  - Karta 3 — `BANKI`:
    `PAMIĘTAJ, ŻE REPREZENTANCI BANKÓW NIGDY NIE BĘDĄ PROSILI O TWOJE DANE LOGOWANIA. UNIKAJ TAKŻE LOGOWANIA PO PRZEJŚCIU DO STRONY BANKU ZA POMOCĄ NIEZNANEGO CI LINKA.`
    `ZAWSZE ZWRACAJ SZCZEGÓLNĄ UWAGĘ NA TREŚCI WIADOMOŚCI MAJĄCYCH POTWIERDZIĆ KWOTĘ PRZELEWU`
- Ekran zbiorczy (`PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ:`):
  - `1: UWAŻAJ NA SMS'Y Z LINKIEM DO STRONY LOGOWANIA`
  - `2: DOKŁADNIE SPRAWDZAJ ADRES STRONY BANKU`
  - `3: SPRAWDZAJ KWOTY W WIADOMOŚCIACH POTWIERDZAJĄCYCH PRZELEWY`
- Ekran końcowy (`CHCESZ UNIKNĄĆ HAKOWANIA?`):
  - `WSZYSTKIE WSKAZÓWKI NA TEMAT CYBERBEZPIECZEŃSTWA ZNAJDZIESZ W PANELU BAZA WIEDZY. ZNAJDUJE SIĘ ON W GŁÓWNYM MENU HAKERA - DARKNECIE` → przycisk `WRÓĆ DO DARKNETU`

## Znaczniki (zbiorczo)
- `[DO DECYZJI]` Etap 1 (`//EDYTOR STRON WWW`): przełożenie przeciągania 3D logotypów banków na szablon na kliknięcie lub drag-and-drop w 2D.
- `[DO DECYZJI]` Etap 3 (`//SMS`): przełożenie przeciągania załącznika listy 556 numerów z okna czatu na wybór pliku / przycisk załączenia w 2D.
- `[DO DECYZJI]` Etap 4 (`//SCAM`): układ 2D dla dwóch współpracujących widoków (przełączanie ikon banków i przenoszenie loginu, hasła oraz kodu SMS 2FA).
- `[DO ZAPROJEKTOWANIA]` `D1`: skutki i feedback przy wyborze niepoprawnego lub niekompletnego zestawu banków (np. z użyciem dystraktorów `PRO Bank` lub `Standard bank`).
- `[DO ZAPROJEKTOWANIA]` `D2`: opcja `"NAPISZ SMS, W KTÓRYM PO WYKRADNIĘCIU DANYCH PROSISZ O WPŁATĘ 1,00ZŁ W CELU OTRZYMANIA ZWROTU PIENIĘDZY"` (treść wygenerowanego SMS-a oraz wpływ na wynik).
- `[DO ZAPROJEKTOWANIA]` `D3`: ścieżka dla `5/5` przechwyconych przelewów (bezpieczna kwota dla ofiary `CHERRY_WOLF16`) oraz progi błędów dla `0/5`–`2/5`.
- `[NIEPEWNE]` Etap 3 (`PRZESKOK CZASU`): brak zegara godzinowego na pasku ekranu; wyciemnienie ekranu sygnalizuje oczekiwanie na pierwsze logowania z 1. partii SMS.
- `[NIEPEWNE]` Etap 4 (`D3` / ofiara `CHERRY_WOLF16`): wynik `4/5` w 2. podejściu przyznał `100 % MAKSYMALNEGO WYNIKU` i `3 IDEALNE WYBORY`, mimo braku kodu SMS od `CHERRY_WOLF16`.