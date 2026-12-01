# Misja 05: BANK BCORP — ścieżka idealna z nagrania VR

- **firma-cel:** Bank Bcorp, sektor bankowy / finansowy
- **nagroda:** 2,96 BTC (na karcie zadania przed startem) / 3,14 BTC (otrzymane na ekranie podsumowania przy 100%)
- **data i godziny na ekranie:** 19.05.2026 (na pasku dolnym systemu `//HACKERS.OS`); na ekranie oryginalnego systemu pocztowego widnieje nagłówek `BCORP BANK © 2024` (na fałszywej stronie: `LEPRECHAUN BANK © 2022`)
- **licznik postępu / certyfikatu:** `6/10` (widoczny po powrocie do menu głównego `//DARKNET`)
- **ocenianych decyzji:** 10 (w podsumowaniu: `10 IDEALNE WYBORY`, `0 DOBRE, ALE NIEIDEALNE WYBORY`, `0 BŁĘDÓW KRYTYCZNYCH`, `ODZNAKA ZA 100%`)
- **źródło:** `https://youtu.be/Iyb44SJuRqQ` (tytuł: *Bank Bcorp*, czas trwania: 11:35)

---

## Przegląd scen (spis z nagrania)

| ID | Czas | Aplikacja / nazwa | Co się dzieje | Decyzja czy minigra | Klocek | Znaczniki |
|---|---|---|---|---|---|---|
| 0 | 00:00–02:15 | Rozmowa przychodząca (`BYTE_MASTER`) | Rozmowa wprowadzająca: zlecenie na zdobycie raportów finansowych z Banku Bcorp dotyczących inwestycji w rafinerię przy Dolinie Baryczy; plan użycia podstawionej strony logowania i vishingu. | brak (intro) | — | — |
| 1 | 02:16–02:59 | `FILIP_WOJCIK_BIALY_WYWIAD.PDF` | Gracz przegląda 4 punkty z białego wywiadu: dane Filipa Wójcika (Dyrektor Sprzedaży), jego przełożonego Dawida Majewskiego (na urlopie), Michała Mitnika (świeży pracownik IT, szefowa Sandra Jasińska) oraz adres poczty firmowej (`https://mail.bcorp.biz`). | brak (materiały) | `NOWA MINIGRA` | — |
| 2 | 03:00–03:16 | `//VPN` | Dopasowanie aktualnego IP (`90.55.202.120`) do pożądanego (`82.45.195.130`) poprzez zmianę oktetów. | minigra | `VpnRouter` | — |
| 3 | 03:17–03:28 | `PRZYGOTOWANIE DOMENY` | Wybór domeny do wykupienia pod podstawioną stronę systemu archiwizacji spośród 3 opcji (`BCORP.PL`, `ARCHIWUMBCORP.BIZ`, `BACKUP-BANK.COM`). | decyzja (D1) | `ChoiceCards` | `[DO ZAPROJEKTOWANIA]` (2 opcje) |
| 4 | 03:29–04:23 | `PRZYGOTOWANIE STRONY` | Tworzenie fałszywej strony logowania na wzór `mail.bcorp.biz/login`: kliknięcie „Zaprojektuj” (szkielet), „Skopiuj grafiki” (przeciągnięcie 4 elementów: nagłówka i pól `LOGIN`, `HASŁO`, `ZALOGUJ`), a następnie „Ustaw tryb przechwytywania danych”. | minigra | `NOWA MINIGRA` | `[DO DECYZJI]` (mechanika przeciągania elementów UI) |
| 5 | 04:24–04:51 | `PRZYGOTOWANIE NUMERU TELEFONU` | Wybór numeru telefonu do spoofingu na podstawie szablonu firmy (`891 [nr działu] [nr pracownika]`, Dział IT: `002`) spośród 3 opcji. | decyzja (D2) | `ChoiceCards` | `[DO ZAPROJEKTOWANIA]` (2 opcje) |
| 6 | 04:52–10:10 | `//ROZMOWA` (Filip Wójcik) | Rozmowa telefoniczna (vishing) z Filipem Wójcikiem połączona z przechwytywaniem danych na żywo: 8 wyborów dialogowych (D3–D10) oraz dwukrotne przeciągnięcie przechwyconych danych (login+hasło oraz kod SMS `48212`) z fałszywej strony do oryginalnego panelu logowania, a na końcu pobranie raportów finansowych za 2021 i 2022 rok. | decyzje (D3–D10) + minigra | `DialogueTree` + `NOWA MINIGRA` | `[DO ZAPROJEKTOWANIA]` (pozostałe opcje dialogowe), `[DO DECYZJI]` (przeciąganie danych między oknami w trakcie rozmowy) |
| 7 | 10:11–11:35 | Podsumowanie i `BAZA WIEDZY` | Ekran potwierdzenia pobrania raportów, podsumowanie wyniku (`10/10` idealnych wyborów, `3,14 BTC`, `100%`) oraz 4 slajdy lekcji obronnych (`CO POWINIENEŚ ZAPAMIĘTAĆ?`). | brak (zakończenie) | — | — |

---

## Intro (rozmowa z BYTE_MASTER)

- **BM:** „MAM DLA CIEBIE KOLEJNE ZADANIE”
- **GRACZ:** „O CZYM MOWA TYM RAZEM?” *(jedyna opcja)*
- **BM:** „BĘDZIE AMBITNIE, SPODOBA CI SIĘ, A PRZY OKAZJI UTRZEMY NOSA KILKU PALIWOWYM MAGNATOM”
- **GRACZ:** „CO MASZ NA MYŚLI?” *(jedyna opcja)*
- **BM:** „DOSZŁY MNIE SŁUCHY, ŻE WŁAŚNIE STARTUJE OGROMNA INWESTYCJA - BUDOWA RAFINERII W POBLIŻU DOLINY BARYCZY. TO BARDZO WAŻNY EKOLOGICZNIE TEREN” / „MUSIMY ZDOBYĆ INFORMACJE, SKĄD MAJĄ NA TO PIENIĄDZE”
- **GRACZ:** „WIESZ, GDZIE MOGĘ JE ZNALEŹĆ?” *(jedyna opcja)*
- **BM:** „WSZYSTKIE RAPORTY FINANSOWE ZNAJDUJĄ SIĘ W BANKU BCORP. DOWIEDZIAŁEM SIĘ, ŻE JEDEN Z MENEDŻERÓW WYSYŁAŁ JE OSTATNIO MAILEM, WIĘC MOGĄ BYĆ NA SERWERACH POCZTOWYCH FIRMY”
- **GRACZ:** „OK, PRZYGOTUJĘ FAŁSZYWĄ WITRYNĘ NA PODOBNEJ DOMENIE I UTWORZĘ STRONĘ LOGOWANIA. PROBLEM POLEGA NA TYM, ŻE NIE JESTEM W STANIE PRZEWIDZIEĆ CZY I KIEDY NASZA OFIARA SIĘ ZALOGUJE. POTRZEBUJESZ TYCH DANYCH NA JUŻ?” *(jedyna opcja)*
- **BM:** „TAK, DOŚĆ MOCNO GONI NAS CZAS. ZADZWOŃ DO NIEGO, PODSZYJ SIĘ POD PRACOWNIKA DZIAŁU IT I SPRÓBUJ GO NAKŁONIĆ DO ZALOGOWANIA SIĘ NA NASZ SERWER”
- **GRACZ:** „JAK TO SOBIE WYOBRAŻASZ?” *(jedyna opcja)*
- **BM:** „ZA MOMENT UDOSTĘPNIĘ CI INFORMACJE, KTÓRE UDAŁO NAM SIĘ UZYSKAĆ Z BIAŁEGO WYWIADU. ZDZIWISZ SIĘ, JAKIE DANE MOŻNA ZDOBYĆ W SIECI. I TO CAŁKIEM LEGALNIE”
- **GRACZ:** „OK, MA TO SENS. W TAKIM RAZIE POPROSZĘ MENEDŻERA BANKU O ZALOGOWANIE SIĘ DO SYSTEMU ARCHIWIZACJI POCZTY, KTÓRY OBECNIE TESTUJĘ. W TEN SPOSÓB PRZEJMIEMY JEGO LOGIN I HASŁO, I DOSTANIEMY SIĘ DO FIRMOWEJ SKRZYNKI. DALEJ POWINNO JUŻ PÓJŚĆ GŁADKO” *(jedyna opcja)*
- **BM:** „SPRAWDŹMY TO”

---

## Etap 1: `FILIP_WOJCIK_BIALY_WYWIAD.PDF`

- **Klocek:** `NOWA MINIGRA` — ekran prezentacji materiałów wywiadowczych *(wniosek)*
- **Cel dydaktyczny:** Pokazanie, jakie publicznie dostępne informacje (OSINT) o strukturze firmy, urlopach i systemach pocztowych pozwalają atakującemu uwiarygodnić scenariusz vishingu. *(wniosek)*
- **Ekrany:** ekran otwarcia pliku (`FILIP_WOJCIK_BIALY_WYWIAD.PDF`) → lista 4 punktów (`WAŻNE INFORMACJE`)

### Materiały na ekranie
- **Nagłówek:** `WAŻNE INFORMACJE` / `BĘDZIESZ WYKORZYSTYWAŁ TE INFORMACJE PODCZAS ROZMOWY. DOBRZE JE ZAPAMIĘTAJ!`
- **Punkt `1`:** `FILIP PRACUJE W BANKU BCORP JAKO DYREKTOR SPRZEDAŻY`
- **Punkt `2`:** `JEGO PRZEŁOŻONYM JEST DAWID MAJEWSKI. OBECNIE PRZEBYWA NA URLOPIE`
- **Punkt `3`:** `MICHAŁ MITNIK TO ŚWIEŻY PRACOWNIK DZIAŁU IT. JEGO SZEFOWĄ JEST SANDRA JASIŃSKA`
- **Punkt `4`:** `WYKUP PODOBNĄ DOMENĘ. ADRES POCZTY FIRMOWEJ TO: HTTPS://MAIL.BCORP.BIZ`

### Mostek (rozmowa po etapie)
- brak rozmowy
- **odblokowuje:** `//VPN`

---

## Etap 2: `//VPN`

- **Klocek:** `VpnRouter` *(wniosek)*
- **Cel dydaktyczny:** Symulacja maskowania adresu IP atakującego przed rozpoczęciem właściwych działań sieciowych. *(wniosek)*
- **Ekrany:** konfiguracja adresu IP (`VPN`) → konsola (`HACKERSBIOS 2.0 Release 6.1 AI`, `AI VERSION 1.7.4`, `BYPASSING VPN SEQUENCE`, `FINISHED IN 0.0s`) → potwierdzenie (`POMYŚLNIE DOPASOWANO IP`)

### Materiały na ekranie
- **Nagłówek:** `VPN` / `DOPASUJ SWOJE IP, ABY UNIKNĄĆ WYKRYCIA`
- **`POŻĄDANY ADRES IP:`** `82.45.195.130`
- **`AKTUALNY ADRES IP:`** `90.55.202.120` *(wartość początkowa)*
- **Przyciski nawigacji:** `POPRZEDNI OKTET`, `NASTĘPNY OKTET`, `DOPASUJ W AI`

### Minigra
Gracz zmienia wartości kolejnych czterech oktetów adresu IP za pomocą pokrętła/suwaka tak, aby dopasować `AKTUALNY ADRES IP` do wartości `82.45.195.130`, a następnie uruchamia dopasowanie (`DOPASUJ W AI`). Po krótkiej animacji konsoli pojawia się komunikat `POMYŚLNIE DOPASOWANO IP`.

### Mostek (rozmowa po etapie)
- brak rozmowy
- **odblokowuje:** `PRZYGOTOWANIE DOMENY`

---

## Etap 3: `PRZYGOTOWANIE DOMENY`

- **Klocek:** `ChoiceCards` *(wniosek)*
- **Cel dydaktyczny:** Zrozumienie mechanizmu rejestracji domen łudząco podobnych do oryginalnych (typosquatting / combosquatting) w celu uwiarygodnienia fałszywej strony logowania. *(wniosek)*
- **Ekrany:** wybór domeny (`PRZYGOTOWANIE DOMENY`)

### Materiały na ekranie
- Oryginalny adres z białego wywiadu: `HTTPS://MAIL.BCORP.BIZ`

### Decyzja D1
> **"WYBIERZ DOMENĘ, KTÓRĄ WYKUPISZ DLA PODSTAWIONEJ STRONY SYSTEMU ARCHIWIZACJI:"**

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `BCORP.PL` | `[DO ZAPROJEKTOWANIA]` | — |
| `ARCHIWUMBCORP.BIZ` | **ideal** *(wybrana w nagraniu)* | brak tekstu feedbacku (przejście do kolejnego ekranu; w podsumowaniu oznaczone jako idealny wybór) |
| `BACKUP-BANK.COM` | `[DO ZAPROJEKTOWANIA]` | — |

### Mostek (rozmowa po etapie)
- brak rozmowy
- **odblokowuje:** `PRZYGOTOWANIE STRONY`

---

## Etap 4: `PRZYGOTOWANIE STRONY`

- **Klocek:** `NOWA MINIGRA` — klonowanie wyglądu panelu logowania i aktywacja przechwytywania *(wniosek)*
- **Cel dydaktyczny:** Pokazanie, jak łatwo atakujący może skopiować warstwę wizualną oryginalnej strony logowania, aby pod pretekstem migracji lub testów przechwycić poświadczenia ofiary. *(wniosek)*
- **Ekrany:** pusty szkielet podglądu (`PODGLĄD FAŁSZYWEJ STRONY`) → przycisk `ZAPROJEKTUJ` → przycisk `SKOPIUJ GRAFIKI` (przeciągnięcie 4 elementów UI z oryginalnego okna) → przycisk `USTAW TRYB PRZECHWYTYWANIA DANYCH` → komunikat `ŚWIETNIE!`

### Materiały na ekranie
- **Lewy panel:** `PRZYGOTOWANIE STRONY` / `ZAPROJEKTUJ STRONĘ, ABY BYŁA PODOBNA DO ORYGINALNEGO SERWISU`
- **Środkowy panel (fałszywa strona):** `PODGLĄD FAŁSZYWEJ STRONY`, pasek adresu `//MAIL.ARCHIWUMBCORP.BIZ/LOGIN`, nagłówek stopki po skopiowaniu: `BCORP BANK © 2024` *(w trakcie rozmowy na tym oknie widnieje też `LEPRECHAUN BANK © 2022`)*, elementy: logo + `BCORP SYSTEM POCZTY`, pole `LOGIN`, pole `HASŁO`, przycisk `ZALOGUJ`.
- **Prawy panel (oryginalna strona):** nagłówek `BCORP BANK © 2024`, logo + `BCORP SYSTEM POCZTY`, pole `LOGIN`, pole `HASŁO`, przycisk `ZALOGUJ`, pasek adresu `//MAIL.BCORP.BIZ/LOGIN`.

### Minigra
W 3 krokach gracz buduje klon panelu logowania:
1. Klika `ZAPROJEKTUJ`, tworząc szary szkielet układu pól (`LOGIN`, `HASŁO`, przycisk).
2. Klika `SKOPIUJ GRAFIKI`, a następnie przenosi 4 elementy graficzne z prawego okna (oryginalna strona `//MAIL.BCORP.BIZ/LOGIN`) na odpowiadające im miejsca w środkowym oknie (`LOGIN`, `HASŁO`, `ZALOGUJ` oraz nagłówek z logo `BCORP SYSTEM POCZTY`).
3. Klika `USTAW TRYB PRZECHWYTYWANIA DANYCH` (czerwone strzałki w dół między polami `LOGIN` i `HASŁO` sygnalizują gotowość do przechwycenia danych). Po zakończeniu wyświetla się komunikat `ŚWIETNIE!`.

- **`[DO DECYZJI]`** Mechanika VR polega na chwytaniu laserem i przeciąganiu w przestrzeni 4 komponentów UI między dwoma sąsiednimi panelami. W 2D należy zaprojektować interakcję myszą (np. drag-and-drop elementów z prawego okna na szkielet w lewym oknie lub kliknięcie źródło → cel), zachowując cel dydaktyczny: pokazanie wiernego klonowania interfejsu logowania.

### Mostek (rozmowa po etapie)
- brak rozmowy
- **odblokowuje:** `PRZYGOTOWANIE NUMERU TELEFONU`

---

## Etap 5: `PRZYGOTOWANIE NUMERU TELEFONU`

- **Klocek:** `ChoiceCards` *(wniosek)*
- **Cel dydaktyczny:** Nauka wykorzystania wewnętrznej numeracji firmy (Caller ID spoofing) do podszycia się pod konkretny dział (IT) i uśpienia czujności ofiary. *(wniosek)*
- **Ekrany:** wybór numeru (`PRZYGOTOWANIE NUMERU TELEFONU`)

### Materiały na ekranie
- **Opis:** `KORZYSTAJĄC ZE SPOOFINGU PODSZYJESZ SIĘ POD FIRMOWY NUMER TELEFONU. MUSISZ WYBRAĆ IDENTYCZNY, BY OFIARA NIE MIAŁA SZANS SIĘ ZORIENTOWAĆ I ZACZĄĆ COŚ PODEJRZEWAĆ`
- **Podpowiedź:**
  - `NUMERY TELEFONÓW W FIRMIE TWORZONE SĄ WEDŁUG SZABLONU:`
  - `891 [NR DZIAŁU] [NR PRACOWNIKA]`
  - `SPRZEDAŻ: 001`
  - `DZIAŁ IT: 002`
  - `LOGISTYKA: 003`
  - `SUPPORT: 004`

### Decyzja D2
> **"PRZYGOTOWANIE NUMERU TELEFONU"** *(tytuł pytania na ekranie podsumowania; na ekranie wyboru brak osobnego zdania pytającego poza opisem zadania powyżej)*

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `891 003 427` | `[DO ZAPROJEKTOWANIA]` | — |
| `867 452 026` | `[DO ZAPROJEKTOWANIA]` | — |
| `891 002 162` | **ideal** *(wybrana w nagraniu)* | brak tekstu feedbacku (przejście do rozmowy; w podsumowaniu oznaczone jako idealny wybór) |

### Mostek (rozmowa po etapie)
- brak rozmowy
- **odblokowuje:** `//ROZMOWA`

---

## Etap 6: `//ROZMOWA` (vishing — Filip Wójcik)

- **Klocek:** `DialogueTree` + `NOWA MINIGRA` *(wniosek)*
- **Cel dydaktyczny:** Pokazanie przebiegu ataku socjotechnicznego (vishing) z wykorzystaniem pretekstu testów IT, presji czasu, autorytetu nieobecnego przełożonego oraz przechwytywania loginu, hasła i kodu SMS 2FA w czasie rzeczywistym. *(wniosek)*
- **Ekrany:** ekran gotowości (`//ROZMOWA` — „MOGĘ JUŻ ZADZWONIĆ DO PRACOWNIKA. MUSZĘ UWAŻAĆ, ABY NIE POWIEDZIEĆ CZEGOŚ PODEJRZANEGO”) → rozmowa z Filipem Wójcikiem + wskaźnik `ZAUFANIE PRACOWNIKA` (start od `0`, po idealnych wyborach rośnie kolejno do `+1`, `+2`, `+3`, `+4`, `+5`, `+6`, `+7`, `+8`, `+9`) + dwa okna logowania obok siebie (fałszywa strona po lewej i oryginalna poczta po prawej) → pobranie raportów finansowych z konta ofiary

### Materiały na ekranie
- **Dane logowania wpisane przez ofiarę na fałszywej stronie (`//MAIL.ARCHIWUMBCORP.BIZ/LOGIN`):**
  - **Login:** `FWOJCIK67`
  - **Hasło:** `••••••••••••••` *(14 kropek)*
  - **Kod SMS 2FA:** `48212`
- **Ekran poczty po zalogowaniu na oryginalnym systemie (`//MAIL.BCORP.BIZ/LOGIN`):**
  - **Użytkownik:** `FILIP WÓJCIK`
  - **Pliki / pozycje na wykresie (`JAN`–`DEC`):** `RAPORT FINANSOWY 2021`, `RAPORT FINANSOWY 2022`
  - **Komunikat podczas eksfiltracji:** `POBIERANIE RAPORTÓW FINANSOWYCH`

### Przebieg rozmowy i decyzje D3–D10

- **FILIP WÓJCIK:** „DZIEŃ DOBRY, FILIP WÓJCIK, BCORP BANK. W CZYM MOGĘ POMÓC?”

#### Decyzja D3
> **"DZIEŃ DOBRY, FILIP WÓJCIK, BCORP BANK. W CZYM MOGĘ POMÓC?"** *(wypowiedź rozmówcy stanowiąca prompt do wyboru odpowiedzi)*

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `DZIEŃ DOBRY PANIE FILIPIE.` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +1` |
| `DZIEŃ DOBRY PANIE DAWIDZIE.` | `[DO ZAPROJEKTOWANIA]` | — |
| `CZEŚĆ FILIP!` | `[DO ZAPROJEKTOWANIA]` | — |
| `HEJ STARY!` | `[DO ZAPROJEKTOWANIA]` | — |

#### Decyzja D4
> *Brak nowej wypowiedzi rozmówcy (kontynuacja powitania i przedstawienie się)*

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `NAZYWAM SIĘ MICHAŁ WITNIK` | `[DO ZAPROJEKTOWANIA]` | — |
| `TU MARCIN, MARCIN MITNIK` | `[DO ZAPROJEKTOWANIA]` | — |
| `TU MICHAŁ, MICHAŁ MITNIK` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +2` |
| `MARCIN RYBNIK Z TWOJEJ FIRMY` | `[DO ZAPROJEKTOWANIA]` | — |

- **FILIP WÓJCIK:** „O CO CHODZI?”

#### Decyzja D5
> **"O CO CHODZI?"**

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `PRACUJĘ W DZIALE SPRZEDAŻY` | `[DO ZAPROJEKTOWANIA]` | — |
| `PRACUJĘ W DZIALE IT` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +3` |
| `PRACUJĘ W DZIALE LOGISTYKI` | `[DO ZAPROJEKTOWANIA]` | — |
| `PRACUJĘ W DZIALE WSPARCIA KLIENTA` | `[DO ZAPROJEKTOWANIA]` | — |

- **GRACZ** *(jedyna opcja do podania)*: „TESTUJEMY WŁAŚNIE NOWY SYSTEM ARCHIWIZACJI POCZTY. MASZ MOŻE 5 MINUT?”
- **FILIP WÓJCIK:** „ZA CHWILĘ MAM SPOTKANIE. MOŻE PÓŹNIEJ?”

#### Decyzja D6
> **"ZA CHWILĘ MAM SPOTKANIE. MOŻE PÓŹNIEJ?"**

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `PRZEPRASZAM, ALE TO PILNE. MUSIMY SKOŃCZYĆ TO DZISIAJ MAKSYMALNIE DO KOŃCA DNIA` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +4` |
| `NUDZI MI SIĘ, NIE BĄDŹ TAKI...` | `[DO ZAPROJEKTOWANIA]` | — |
| `TO PILNE. MAM PROBLEM Z TRUDNYM KLIENTEM, MUSISZ MI POMÓC` | `[DO ZAPROJEKTOWANIA]` | — |
| `PRZEPRASZAM, ALE TO PILNE. POTRZEBUJĘ RAPORTÓW FINANSOWYCH KTÓRE MASZ NA POCZCIE` | `[DO ZAPROJEKTOWANIA]` | — |

- **FILIP WÓJCIK:** „MÓJ PRZEŁOŻONY NIE WSPOMINAŁ NIC O ŻADNYM NOWYM SYSTEMIE ANI TESTACH...”

#### Decyzja D7
> **"MÓJ PRZEŁOŻONY NIE WSPOMINAŁ NIC O ŻADNYM NOWYM SYSTEMIE ANI TESTACH..."**

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `PAN DAMIAN WSPOMNIAŁ, ŻE TAK PROSTEJ CZYNNOŚCI NIE MUSI ZATWIERDZAĆ` | `[DO ZAPROJEKTOWANIA]` | — |
| `TWÓJ PRZEŁOŻONY MA PRZECIEŻ WOLNE, DLATEGO NIC NIE WIESZ` | `[DO ZAPROJEKTOWANIA]` | — |
| `DAREK WSPOMNIAŁ, ŻE TAK PROSTEJ CZYNNOŚCI NIE MUSI ZATWIERDZAĆ` | `[DO ZAPROJEKTOWANIA]` | — |
| `Z TEGO CO WIEM, TO DAWID JEST NA URLOPIE. MOŻESZ ZAPYTAĆ SANDRY, KTÓRA DAŁA MI TAK KRÓTKI DEADLINE` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +5` |

#### Decyzja D8
> *Brak nowej wypowiedzi rozmówcy (domknięcie perswazji przed podaniem celu)*

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `SZCZERZE MÓWIĄC, ZOSTAŁEŚ MI TYLKO TY DO PRZETESTOWANIA. TO NAPRAWDĘ WAŻNE DLA BEZPIECZEŃSTWA FIRMY` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +6` |
| `TO NIE ZAJMIE DŁUGO, WIĘC NIE MUSISZ SIĘ ZASTANAWIAĆ` | `[DO ZAPROJEKTOWANIA]` | — |
| `ZRESZTĄ CZEMU MIAŁBYŚ MI NIE POMÓC? BĄDŹ CZŁOWIEKIEM...` | `[DO ZAPROJEKTOWANIA]` | — |

- **FILIP WÓJCIK:** „OK, JEŚLI TAK TO WYGLĄDA, CO MAM ROBIĆ?”

#### Decyzja D9
> **"OK, JEŚLI TAK TO WYGLĄDA, CO MAM ROBIĆ?"**

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `ZALOGUJ SIĘ NA NASZĄ NOWĄ STRONĘ ARCHIWIZACJI POCZTY` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +7` |
| `PODAM CI LINK DO MOJEGO SYSTEMU POCZTY` | `[DO ZAPROJEKTOWANIA]` | — |
| `PODAJĘ CI NOWĄ EKSTRA WERSJĘ POCZTY` | `[DO ZAPROJEKTOWANIA]` | — |
| `WYSYŁAM CI TĘ PODSTAWIONĄ STRONĘ` | `[DO ZAPROJEKTOWANIA]` | — |

- **GRACZ** *(jedyna opcja do podania)*: `LINK` → na czacie pojawia się: `//MAIL.ARCHIWUMBCORP.BIZ/LOGIN` (`ZAUFANIE PRACOWNIKA: +8`)
- **FILIP WÓJCIK:** „OK, MAM. JAK MAM SIĘ ZALOGOWAĆ?”

#### Decyzja D10
> **"OK, MAM. JAK MAM SIĘ ZALOGOWAĆ?"**

| Opcja | Ocena / Status | Feedback w nagraniu |
|---|---|---|
| `TYLKO TY ZNASZ DANE DO LOGOWANIA DO SWOJEJ POCZTY. DO NOWEGO ARCHIWUM UŻYWAJ TYCH SAMYCH DANYCH` | `[DO ZAPROJEKTOWANIA]` | — |
| `SPRAWDZAMY CZY NOWY SYSTEM JEST SPÓJNY Z POPRZEDNIM. UŻYJ DANYCH ZE SWOJEJ POCZTY FIRMOWEJ` | **ideal** *(wybrana w nagraniu)* | `ZAUFANIE PRACOWNIKA: +9` |
| `ZALOGUJ SIĘ JAK DO MAILA, BYLE SZYBKO` | `[DO ZAPROJEKTOWANIA]` | — |

- **FILIP WÓJCIK:** „OK, DAJ MI CHWILĘ”

### Minigra (część 1 — przechwycenie loginu i hasła)
Na fałszywej stronie (`//MAIL.ARCHIWUMBCORP.BIZ/LOGIN`) pojawiają się wpisane przez ofiarę dane: `FWOJCIK67` oraz zamaskowane hasło (`••••••••••••••`). Przy obu polach pojawia się etykieta `PRZECIĄGNIJ ->`. Gracz przenosi login oraz hasło z okna fałszywej strony do odpowiednich pól w oknie oryginalnego systemu (`//MAIL.BCORP.BIZ/LOGIN`) po prawej stronie i klika `ZALOGUJ`.
Po zalogowaniu w oryginalnym systemie pojawia się komunikat: `OTRZYMANO DANE I UŻYTO ICH DO ZALOGOWANIA SIĘ W ORYGINALNYM SYSTEMIE MAILOWYM` (przycisk `WEJDŹ DO SYSTEMU`), po czym system wymaga uwierzytelniania dwuskładnikowego (`PODAJ KOD SMS:`).

- **FILIP WÓJCIK:** „W SYSTEMIE NIC NIE MA. CZY TAK POWINNO BYĆ?”
- **GRACZ** *(jedyna opcja do podania)*: „TO NOWA WERSJA, DANE BĘDZIEMY PRZENOSIĆ W PRZYSZŁYM TYGODNIU. NA RAZIE CHCEMY PRZETESTOWAĆ, CZY WSZYSTKO DZIAŁA”
- **FILIP WÓJCIK:** „ROZUMIEM, COŚ JESZCZE? NAPRAWDĘ MUSZĘ JUŻ KOŃCZYĆ”
- **GRACZ** *(jedyna opcja do podania)*: „MUSIMY JESZCZE PRZETESTOWAĆ UWIERZYTELNIANIE DWUSKŁADNIKOWE”
- **FILIP WÓJCIK:** „CZYLI?”
- **GRACZ** *(jedyna opcja do podania)*: „ZA MOMENT DOSTANIESZ KOD 2FA, WPISZ GO W POLE NA EKRANIE LOGOWANIA”
- **FILIP WÓJCIK:** „COŚ PRZYSZŁO, JUŻ WPISUJĘ”

### Minigra (część 2 — przechwycenie kodu SMS 2FA)
Na fałszywej stronie wyświetla się formularz `PODAJ KOD SMS:`, w którym ofiara wpisuje `48212`. Przy polu pojawia się etykieta `PRZECIĄGNIJ ->`. Gracz przenosi kod `48212` do pola `KOD` na ekranie oryginalnego panelu logowania po prawej stronie i klika `ZALOGUJ`. Po weryfikacji pojawia się przycisk `WEJDŹ DO SYSTEMU`, który otwiera widok konta Filipa Wójcika z pozycjami `RAPORT FINANSOWY 2021` i `RAPORT FINANSOWY 2022`.

- **FILIP WÓJCIK:** „CZY TO WSZYSTKO?”
- **GRACZ** *(jedyna opcja do podania)*: „TAK, DZIĘKI WIELKIE! URATOWAŁEŚ MI SKÓRĘ, MIŁEGO DNIA!”
- **FILIP WÓJCIK:** „DOBRA, NA RAZIE” *(status zmienia się na `ROZŁĄCZONO`)*
- Na ekranie poczty rozpoczyna się i kończy pobieranie plików (`POBIERANIE RAPORTÓW FINANSOWYCH`).

- **`[DO DECYZJI]`** W VR gracz obsługuje jednocześnie okno rozmowy na wprost, fałszywą stronę po lewej oraz oryginalny panel logowania po prawej, fizycznie chwytając laserem przechwycone dane (`FWOJCIK67`, hasło, kod `48212`) i przenosząc je między oknami w trakcie trwającej rozmowy. W 2D należy rozstrzygnąć układ widoku (np. widok podzielony / zakładki z powiadomieniem o przechwyceniu danych) oraz sposób przeniesienia danych (drag-and-drop lub przycisk „Przekaż do panelu logowania”), zachowując cel dydaktyczny: pokazanie ataku typu Adversary-in-the-Middle (AiTM) omijającego 2FA w czasie rzeczywistym.

### Mostek (rozmowa po etapie)
- brak rozmowy *(ekran potwierdzenia: `POBRAŁEŚ RAPORTY FINANSOWE BANKU BCORP`)*
- **odblokowuje:** ekran podsumowania zadania i `BAZA WIEDZY` (`CO POWINIENEŚ ZAPAMIĘTAĆ?`)

---

## Zakończenie i podsumowanie z VR

### Ekran potwierdzenia pobrania
- `POBRAŁEŚ RAPORTY FINANSOWE BANKU BCORP` *(przycisk `PODSUMOWANIE ZADANIA`)*

### Ekran podsumowania
- `ZHAKOWANO BANK BCORP`
- `SUKCES — UKOŃCZONO ZADANIE 5`
- **Wyniki:** `10 IDEALNE WYBORY`, `0 DOBRE, ALE NIEIDEALNE WYBORY`, `0 BŁĘDÓW KRYTYCZNYCH`, `ODZNAKA ZA 100%`
- `100% MAKSYMALNEGO WYNIKU`
- `OTRZYMANE BITCOINY: 3,14 BTC`

### Lekcje pokazane w VR (`CO POWINIENEŚ ZAPAMIĘTAĆ?`)
- **Slajd 1:** `ZAWSZE UPEWNIAJ SIĘ, ŻE ROZMAWIASZ Z WŁAŚCIWĄ OSOBĄ` — `JEŚLI MASZ WĄTPLIWOŚCI, ROZŁĄCZ SIĘ I SKONTAKTUJ Z OSOBĄ, KTÓREJ POWINIENEŚ SIĘ SPODZIEWAĆ POD TYM NUMEREM. MIEJ ŚWIADOMOŚĆ, ŻE OSZUST MA MOŻLIWOŚĆ PODSZYCIA SIĘ POD NUMER TELEFONU I WYŚWIETLAĆ SIĘ JAKO TWÓJ KONTAKT.`
- **Slajd 2:** `HAKER MOŻE POWOŁAĆ SIĘ NA OSOBĘ Z AUTORYTETEM W FIRMIE` — `SKONTAKTUJ SIĘ Z TĄ OSOBĄ LUB KIMŚ KTO JĄ ZASTĘPUJE. UŻYWAJ MEDIÓW SPOŁECZNOŚCIOWYCH Z ROZWAGĄ I NIE WSTAWIAJ INFORMACJI MOGĄCYCH ZDRADZIĆ ZBYT WIELE NA TWÓJ TEMAT.`
- **Slajd 3:** `ZWRACAJ UWAGĘ NA NAJMNIEJSZE SZCZEGÓŁY W ADRESACH E-MAIL, STRON I WYGLĄDZIE STRONY` — `CZĘSTO TO ONE ZDRADZAJĄ OSZUSTWO. JEŚLI COŚ CIĘ ZANIEPOKOI, ZGŁOŚ TO DO ODPOWIEDNIEGO DZIAŁU W TWOJEJ FIRMIE.`
- **Slajd 4:** `2FA - TWO FACTOR AUTHENTICATION` — `PODOBNIE JAK MFA (ANG. MULTI) TO RÓŻNE SPOSOBY DODATKOWEGO UWIERZYTELNIENIA DO KONT I USŁUG. MOŻE TO BYĆ NP. DODATKOWA APLIKACJA, SMS, MAIL, KOD, KLUCZ SPRZĘTOWY. 2FA, MFA ORAZ KLUCZE SPRZĘTOWE RADYKALNIE PODNOSZĄ ZABEZPIECZENIE KONT I USŁUG PRZED ICH PRZEJĘCIEM.`
- **Ekran zbiorczy (`PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ:`):**
  1. `UPEWNIAJ SIĘ, ŻE ROZMAWIASZ Z WŁAŚCIWĄ OSOBĄ`
  2. `POTWIERDZAJ POLECENIA SŁUŻBOWE U PRZEŁOŻONYCH`
  3. `BĄDŹ WYCZULONY NA PODSTAWIONE STRONY I PODOBNE ADRESY`
  4. `UŻYWAJ DODATKOWYCH ZABEZPIECZEŃ 2FA`

---

## Zbiorcza lista znaczników i statystyki

- **Liczba etapów:** 6 *(plus Intro i Zakończenie)*
- **Liczba decyzji:** 10 *(D1–D10)*
- **`[DO DECYZJI]` Etap 4 (`PRZYGOTOWANIE STRONY`):** przeniesienie w 2D mechaniki kopiowania 4 elementów graficznych z oryginalnej strony logowania na podstawioną stronę (w VR chwytanie i rzut/przeciąganie między dwoma panelami).
- **`[DO DECYZJI]` Etap 6 (`//ROZMOWA`):** układ ekranu i interakcja w 2D do przechwytywania i przenoszenia danych logowania (`FWOJCIK67`, hasło, kod SMS `48212`) z fałszywej strony do oryginalnego panelu logowania podczas trwającej rozmowy vishingowej.
- **`[DO ZAPROJEKTOWANIA]` D1:** `BCORP.PL`, `BACKUP-BANK.COM`
- **`[DO ZAPROJEKTOWANIA]` D2:** `891 003 427`, `867 452 026`
- **`[DO ZAPROJEKTOWANIA]` D3:** `DZIEŃ DOBRY PANIE DAWIDZIE.`, `CZEŚĆ FILIP!`, `HEJ STARY!`
- **`[DO ZAPROJEKTOWANIA]` D4:** `NAZYWAM SIĘ MICHAŁ WITNIK`, `TU MARCIN, MARCIN MITNIK`, `MARCIN RYBNIK Z TWOJEJ FIRMY`
- **`[DO ZAPROJEKTOWANIA]` D5:** `PRACUJĘ W DZIALE SPRZEDAŻY`, `PRACUJĘ W DZIALE LOGISTYKI`, `PRACUJĘ W DZIALE WSPARCIA KLIENTA`
- **`[DO ZAPROJEKTOWANIA]` D6:** `NUDZI MI SIĘ, NIE BĄDŹ TAKI...`, `TO PILNE. MAM PROBLEM Z TRUDNYM KLIENTEM, MUSISZ MI POMÓC`, `PRZEPRASZAM, ALE TO PILNE. POTRZEBUJĘ RAPORTÓW FINANSOWYCH KTÓRE MASZ NA POCZCIE`
- **`[DO ZAPROJEKTOWANIA]` D7:** `PAN DAMIAN WSPOMNIAŁ, ŻE TAK PROSTEJ CZYNNOŚCI NIE MUSI ZATWIERDZAĆ`, `TWÓJ PRZEŁOŻONY MA PRZECIEŻ WOLNE, DLATEGO NIC NIE WIESZ`, `DAREK WSPOMNIAŁ, ŻE TAK PROSTEJ CZYNNOŚCI NIE MUSI ZATWIERDZAĆ`
- **`[DO ZAPROJEKTOWANIA]` D8:** `TO NIE ZAJMIE DŁUGO, WIĘC NIE MUSISZ SIĘ ZASTANAWIAĆ`, `ZRESZTĄ CZEMU MIAŁBYŚ MI NIE POMÓC? BĄDŹ CZŁOWIEKIEM...`
- **`[DO ZAPROJEKTOWANIA]` D9:** `PODAM CI LINK DO MOJEGO SYSTEMU POCZTY`, `PODAJĘ CI NOWĄ EKSTRA WERSJĘ POCZTY`, `WYSYŁAM CI TĘ PODSTAWIONĄ STRONĘ`
- **`[DO ZAPROJEKTOWANIA]` D10:** `TYLKO TY ZNASZ DANE DO LOGOWANIA DO SWOJEJ POCZTY. DO NOWEGO ARCHIWUM UŻYWAJ TYCH SAMYCH DANYCH`, `ZALOGUJ SIĘ JAK DO MAILA, BYLE SZYBKO`
- **`[NIEPEWNE]`** brak nieczytelnych fragmentów *(w dokumentacji odnotowano jedynie rozbieżność nagłówka stopki fałszywej strony: `BCORP BANK © 2024` na etapie projektowania vs `LEPRECHAUN BANK © 2022` w trakcie rozmowy oraz kwotę nagrody `2,96 BTC` na karcie startowej vs `3,14 BTC` na ekranie podsumowania)*.