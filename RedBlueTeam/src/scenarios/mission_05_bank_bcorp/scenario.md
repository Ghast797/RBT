# Misja 5: Bank Bcorp
- id: mission-5-bank-bcorp
- firma: Bank Bcorp
- nagroda: 3.14 BTC
- kolor: #00ff66
- data fabularna: 19.05.2026
- ocenianych decyzji: 10

Źródło prawdy: `docs/scenariusz_misji_05_bank_bcorp.md` (nagranie VR, 10 decyzji D1–D10) oraz ustalenia z sesji dopracowania (`docs/status.md`). Wynik zaliczający: 70% (`passingScore`). Podsumowanie: „ZHAKOWANO BANK BCORP”, „UKOŃCZONO ZADANIE 5”.

---

## Intro (dialog z BYTE_MASTER)
- BM: MAM DLA CIEBIE KOLEJNE ZADANIE
- GRACZ: O CZYM MOWA TYM RAZEM?
- BM: BĘDZIE AMBITNIE, SPODOBA CI SIĘ, A PRZY OKAZJI UTRZEMY NOSA KILKU PALIWOWYM MAGNATOM
- GRACZ: CO MASZ NA MYŚLI?
- BM: DOSZŁY MNIE SŁUCHY, ŻE WŁAŚNIE STARTUJE OGROMNA INWESTYCJA - BUDOWA RAFINERII W POBLIŻU DOLINY BARYCZY. TO BARDZO WAŻNY EKOLOGICZNIE TEREN
- BM: MUSIMY ZDOBYĆ INFORMACJE, SKĄD MAJĄ NA TO PIENIĄDZE
- GRACZ: WIESZ, GDZIE MOGĘ JE ZNALEŹĆ?
- BM: WSZYSTKIE RAPORTY FINANSOWE ZNAJDUJĄ SIĘ W BANKU BCORP. DOWIEDZIAŁEM SIĘ, ŻE JEDEN Z DYREKTORÓW WYSYŁAŁ JE OSTATNIO MAILEM, WIĘC MOGĄ BYĆ NA SERWERACH POCZTOWYCH FIRMY
- GRACZ: OK, PRZYGOTUJĘ FAŁSZYWĄ WITRYNĘ NA PODOBNEJ DOMENIE I UTWORZĘ STRONĘ LOGOWANIA. PROBLEM POLEGA NA TYM, ŻE NIE JESTEM W STANIE PRZEWIDZIEĆ CZY I KIEDY NASZA OFIARA SIĘ ZALOGUJE. POTRZEBUJESZ TYCH DANYCH NA JUŻ?
- BM: TAK, DOŚĆ MOCNO GONI NAS CZAS. ZADZWOŃ DO NIEGO, PODSZYJ SIĘ POD PRACOWNIKA DZIAŁU IT I SPRÓBUJ GO NAKŁONIĆ DO ZALOGOWANIA SIĘ NA NASZ SERWER
- GRACZ: JAK TO SOBIE WYOBRAŻASZ?
- BM: ZA MOMENT UDOSTĘPNIĘ CI INFORMACJE, KTÓRE UDAŁO NAM SIĘ UZYSKAĆ Z BIAŁEGO WYWIADU. ZDZIWISZ SIĘ, JAKIE DANE MOŻNA ZDOBYĆ W SIECI. I TO CAŁKIEM LEGALNIE
- GRACZ: OK, MA TO SENS. W TAKIM RAZIE POPROSZĘ DYREKTORA BANKU O ZALOGOWANIE SIĘ DO SYSTEMU ARCHIWIZACJI POCZTY, KTÓRY OBECNIE TESTUJĘ. W TEN SPOSÓB PRZEJMIEMY JEGO LOGIN I HASŁO, I DOSTANIEMY SIĘ DO FIRMOWEJ SKRZYNKI. DALEJ POWINNO JUŻ PÓJŚĆ GŁADKO
- BM: SPRAWDŹMY TO
- odblokuj: //FILIP_WOJCIK_BIALY_WYWIAD.PDF (zaraz po starcie pulpitu)

---

## Etap 1: //FILIP_WOJCIK_BIALY_WYWIAD.PDF
Klocek: NOWA MINIGRA (przeglądarka dokumentu z białym wywiadem)
Cel dydaktyczny: pokazanie, jakie publicznie dostępne informacje (OSINT) o strukturze firmy, urlopach i adresie poczty pozwalają uwiarygodnić scenariusz vishingu.
Ekrany: otwarty dokument `FILIP_WOJCIK_BIALY_WYWIAD.PDF` z 4 punktami (`WAŻNE INFORMACJE — WYKORZYSTASZ JE W ROZMOWIE. PODCZAS ROZMOWY BĘDĄ W NOTATKACH NA PRAWYM MONITORZE.`). Przycisk `POTWIERDZAM PRZECZYTANIE` kończy etap.
Oceniane: brak | Flavor (nieoceniane): lektura dokumentu (te same 4 punkty są widoczne na prawym monitorze w Etapie 6)

Materiały na ekranie:
1. `FILIP PRACUJE W BANKU BCORP JAKO DYREKTOR SPRZEDAŻY`
2. `JEGO PRZEŁOŻONYM JEST DAWID MAJEWSKI. OBECNIE PRZEBYWA NA URLOPIE`
3. `MICHAŁ MITNIK TO ŚWIEŻY PRACOWNIK DZIAŁU IT. JEGO SZEFOWĄ JEST SANDRA JASIŃSKA`
4. `WYKUP PODOBNĄ DOMENĘ. ADRES POCZTY FIRMOWEJ TO: HTTPS://MAIL.BCORP.BIZ`

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „MAM WSZYSTKO, CZEGO POTRZEBUJĘ DO ROZMOWY. NAJPIERW UKRYJĘ SWOJE IP.” [SPÓJNIK]
- odblokuj: //VPN

---

## Etap 2: //VPN
Klocek: VpnRouter
Cel dydaktyczny: maskowanie adresu IP atakującego przed przygotowaniem infrastruktury i wykonaniem ataku.
Ekrany: konfiguracja adresu IP (`DOPASUJ SWOJE IP, ABY UNIKNĄĆ WYKRYCIA`, pożądane `82.45.195.130`, początkowe `90.55.202.120`) → animacja dopasowania (`DOPASUJ W AI`) → `POMYŚLNIE DOPASOWANO IP`
Oceniane: brak | Flavor (nieoceniane): dopasowanie 4 oktetów IP

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „IP ZAMASKOWANE. CZAS NA DOMENĘ DLA PODSTAWIONEJ STRONY.” [SPÓJNIK]
- odblokuj: //PRZYGOTOWANIE_DOMENY

---

## Etap 3: //PRZYGOTOWANIE_DOMENY
Klocek: ChoiceCards
Cel dydaktyczny: zrozumienie mechanizmu rejestracji domen łudząco podobnych do oryginalnych (combosquatting / typosquatting), aby uwiarygodnić fałszywą stronę logowania.
Ekrany: wybór domeny (zadanie z jednym zdaniem, czym jest domena: `DOMENA TO NAZWA W ADRESIE STRONY — W HTTPS://MAIL.BCORP.BIZ DOMENĄ JEST BCORP.BIZ.`; przypomnienie oryginalnego adresu z białego wywiadu: `HTTPS://MAIL.BCORP.BIZ`). Karty opcji pokazują same domeny, bez opisów.
Oceniane: D1

Decyzja D1: "WYBIERZ DOMENĘ, KTÓRĄ WYKUPISZ DLA PODSTAWIONEJ STRONY SYSTEMU ARCHIWIZACJI:"
- ARCHIWUMBCORP.BIZ | ideal | Domena zawiera nazwę firmy, końcówkę `.biz` identyczną z oryginalną pocztą oraz słowo „archiwum” pasujące do pretekstu testów.
- BCORP.PL | suboptimal | Końcówka .pl zamiast .biz — uważny pracownik od razu zauważy, że to nie firmowy adres.
- BACKUP-BANK.COM | suboptimal, odrzucany przez mentora (B2): "W TEJ DOMENIE NIE MA NAWET NAZWY BANKU BCORP. NIKT NIE UWIERZY, ŻE TO FIRMOWA STRONA. WYBIERZ INACZEJ." | W adresie nie ma nazwy Bcorp, a końcówka .com nie pasuje do firmy. Nikt nie weźmie tego za firmowy system.

Skutek odroczony (gdy D1 = BCORP.PL): w Etapie 4 pasek adresu fałszywej strony pokazuje `//MAIL.BCORP.PL/LOGIN` (zamiast `//MAIL.ARCHIWUMBCORP.BIZ/LOGIN`); w Etapie 6 wysłany Filipowi link to `//MAIL.BCORP.PL/LOGIN`, a Filip reaguje: „BCORP.PL? MYŚLAŁEM, ŻE MAMY .BIZ... NO DOBRA, JAK MAM SIĘ ZALOGOWAĆ?”.

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „DOMENA WYKUPIONA. TERAZ SKOPIUJĘ WYGLĄD ICH STRONY LOGOWANIA.” [SPÓJNIK]
- odblokuj: //PRZYGOTOWANIE_STRONY

---

## Etap 4: //PRZYGOTOWANIE_STRONY
Klocek: NOWA MINIGRA (klonowanie strony logowania)
Cel dydaktyczny: pokazanie, jak łatwo atakujący może skopiować wygląd oryginalnego panelu logowania, aby przechwytywać poświadczenia ofiary.
Ekrany: pusty podgląd fałszywej strony (`//MAIL.ARCHIWUMBCORP.BIZ/LOGIN`, lub `//MAIL.BCORP.PL/LOGIN` gdy D1 = `BCORP.PL`) obok oryginalnej strony (`//MAIL.BCORP.BIZ/LOGIN`, stopka `BCORP BANK © 2024` na obu panelach) → `ZAPROJEKTUJ` (szary szkielet) → `SKOPIUJ GRAFIKI` (przeniesienie 4 elementów: nagłówka z logo `BCORP SYSTEM POCZTY`, pola `LOGIN`, pola `HASŁO` i przycisku `ZALOGUJ` przeciągnięciem lub klik–klik, element pasuje tylko do swojego miejsca) → `USTAW TRYB PRZECHWYTYWANIA DANYCH` → `ŚWIETNIE!`
Oceniane: brak | Flavor (nieoceniane): klonowanie 4 elementów UI i aktywacja przechwytywania

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „STRONA GOTOWA. ZOSTAŁ NUMER, Z KTÓREGO ZADZWONIĘ.” [SPÓJNIK]
- odblokuj: //PRZYGOTOWANIE_NUMERU

---

## Etap 5: //PRZYGOTOWANIE_NUMERU
Klocek: ChoiceCards
Cel dydaktyczny: nauka wykorzystania wewnętrznej numeracji firmy (Caller ID spoofing) do podszycia się pod dział IT i uśpienia czujności ofiary.
Ekrany: opis spoofingu i szablon numeracji (`891 [NR DZIAŁU] [NR PRACOWNIKA]`: SPRZEDAŻ `001`, DZIAŁ IT `002`, LOGISTYKA `003`, SUPPORT `004`) + wybór numeru (karty pokazują same numery, bez opisów — podpowiedzią jest szablon nad kartami)
Oceniane: D2

Decyzja D2: "WYBIERZ NUMER TELEFONU, POD KTÓRY SIĘ PODSZYJESZ:"
- 891 002 162 | ideal | Numer zgadza się z firmowym szablonem (`891`) i prefiksem działu IT (`002`), uwiarygadniając połączenie od pracownika IT.
- 891 003 427 | suboptimal, odrzucany przez mentora (B2): "TEN NUMER NALEŻY DO LOGISTYKI, A MASZ DZWONIĆ JAKO PRACOWNIK IT. SPRAWDŹ SZABLON I WYBIERZ INACZEJ." | To numer logistyki (003), a dzwonisz jako pracownik IT. Numer przeczy twojej historii.
- 867 452 026 | critical | Numer spoza firmowej puli (`867` zamiast `891`) od razu budzi podejrzenia dyrektora — Filip nie ufa połączeniu i zgłasza próbę podszycia się pod IT.

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „NUMER USTAWIONY. MOGĘ DZWONIĆ DO FILIPA.” [SPÓJNIK]
- odblokuj: //ROZMOWA

---

## Etap 6: //ROZMOWA
Klocek: DialogueTree + NOWA MINIGRA (vishing w 2 fazach + przechwytywanie AiTM na żywo)
Cel dydaktyczny: pokazanie przebiegu ataku socjotechnicznego (vishing) z wykorzystaniem OSINT, presji czasu i autorytetu oraz ataku Adversary-in-the-Middle (AiTM) przejmującego login, hasło i kod SMS 2FA w czasie rzeczywistym.
Ekrany:
- **Faza 1 (rozmowa D3–D10):** ekran gotowości („MOGĘ JUŻ ZADZWONIĆ DO PRACOWNIKA. MUSZĘ UWAŻAĆ, ABY NIE POWIEDZIEĆ CZEGOŚ PODEJRZANEGO”) → rozmowa z Filipem Wójcikiem na głównym ekranie + notatki z białego wywiadu (`FILIP_WOJCIK_BIALY_WYWIAD.PDF`) stale widoczne na prawym monitorze. Brak licznika `ZAUFANIE PRACOWNIKA` — poziom zaufania widać w odpowiedziach Filipa.
- **Faza 2 (po „DAJ MI CHWILĘ”):** dwie strony logowania obok siebie na głównym ekranie (fałszywa po lewej: `//MAIL.ARCHIWUMBCORP.BIZ/LOGIN` lub `//MAIL.BCORP.PL/LOGIN`, oryginalna po prawej: `//MAIL.BCORP.BIZ/LOGIN`), rozmowa przeniesiona na prawy monitor. Gracz przenosi przechwycone dane (tym samym gestem co w Etapie 4: przeciągnięcie lub klik–klik): najpierw login `FWOJCIK67` i hasło `••••••••••••••`, potem kod SMS `48212`, klika `ZALOGUJ` → `WEJDŹ DO SYSTEMU` → pobranie `RAPORT FINANSOWY 2024` i `RAPORT FINANSOWY 2025` → `POBRAŁEŚ RAPORTY FINANSOWE BANKU BCORP`.
Oceniane: D3–D10 | Flavor (nieoceniane): przechwytywanie i przenoszenie danych logowania oraz kodu 2FA w fazie 2

### Przebieg fazy 1 (D3–D10)

- FILIP: „Dzień dobry, Filip Wójcik, Bank Bcorp. W czym mogę pomóc?”

Decyzja D3: "DZIEŃ DOBRY, FILIP WÓJCIK, BANK BCORP. W CZYM MOGĘ POMÓC?"
- Dzień dobry, panie Filipie. | ideal | Uprzejme, formalne powitanie z użyciem właściwego imienia buduje profesjonalne pierwsze wrażenie.
- Dzień dobry, panie Dawidzie. | suboptimal | Pomyliłeś Filipa z jego szefem. Od pierwszego zdania wyglądasz na kogoś, kto go nie zna.
- Cześć Filip! | suboptimal | Poufałe „cześć” od nieznajomego, który się nie przedstawił, brzmi dziwnie i budzi czujność.
- Hej stary! | critical | Tak nieprofesjonalny zwrot do dyrektora banku natychmiast spalił przykrywkę — Filip rozłączył się i zgłosił podejrzany telefon do działu bezpieczeństwa.

Reakcja Filipa po D3:
- (gdy D3 = Dzień dobry, panie Filipie.): brak wtrącenia (przejście od razu do D4)
- FILIP (gdy D3 = Dzień dobry, panie Dawidzie.): „Chyba pomyłka — tu Filip Wójcik, Dawid jest na urlopie. Z kim rozmawiam?”
- FILIP (gdy D3 = Cześć Filip!): „Słucham? Chyba się nie znamy. Z kim rozmawiam?”

Decyzja D4: "PRZEDSTAW SIĘ ROZMÓWCY:"
- Tu Michał, Michał Mitnik | ideal | Poprawne imię i nazwisko nowego pracownika IT zgadzają się z białym wywiadem i wytrzymują ewentualną weryfikację.
- Nazywam się Michał Witnik | suboptimal | Przekręcone nazwisko wyda się przy pierwszym sprawdzeniu w książce adresowej.
- Tu Marcin, Marcin Mitnik | suboptimal | Imię nie zgadza się z białym wywiadem. Jeden błąd i Filip zaczyna sprawdzać.
- Marcin Rybnik z twojej firmy | critical | Zmyślone nazwisko i nienaturalny zwrot „z twojej firmy” od razu zdradzają osobę spoza organizacji — Filip rozłącza się i zgłasza incydent.

Reakcja Filipa po D4:
- FILIP (gdy D4 = Tu Michał, Michał Mitnik): „O co chodzi?”
- FILIP (gdy D4 = Nazywam się Michał Witnik): „Witnik? Nie kojarzę, ale OK — o co chodzi?”
- FILIP (gdy D4 = Tu Marcin, Marcin Mitnik): „Marcin Mitnik? Nie kojarzę... O co chodzi?”

Decyzja D5: "O CO CHODZI?"
- Pracuję w dziale IT | ideal | Dział IT zgadza się z wybranym numerem telefonu (`002`), białym wywiadem i pretekstem testów systemu archiwizacji poczty.
- Pracuję w dziale sprzedaży | critical | Filip sam kieruje działem sprzedaży, więc podanie się za pracownika tego działu natychmiast zdemaskowało fałszywego rozmówcę.
- Pracuję w dziale logistyki | suboptimal, odrzucany przez mentora (B2): "LOGISTYKA NIE TESTUJE SYSTEMU POCZTOWEGO I NIE PASUJE DO NUMERU, Z KTÓREGO DZWONISZ. WYBIERZ INACZEJ." | Logistyka nie testuje poczty i przeczy numerowi, z którego dzwonisz.
- Pracuję w dziale wsparcia klienta | suboptimal, odrzucany przez mentora (B2): "WSPARCIE KLIENTA NIE WDRAŻA ARCHIWIZACJI POCZTY I NIE PASUJE DO WYBRANEGO NUMERU. WYBIERZ INACZEJ." | Wsparcie klienta nie wdraża archiwizacji poczty i nie pasuje do numeru IT.

- GRACZ (jedna opcja do kliknięcia, nieoceniana — kwestia gracza nie wysyła się sama): „Testujemy właśnie nowy system archiwizacji poczty. Masz może 5 minut?”
- FILIP: „Za chwilę mam spotkanie. Może później?”

Decyzja D6: "ZA CHWILĘ MAM SPOTKANIE. MOŻE PÓŹNIEJ?"
- Przepraszam, ale to pilne. Musimy skończyć to dzisiaj maksymalnie do końca dnia | ideal | Uprzejma presja czasu („pilne, do końca dnia”) skłania ofiarę do szybkiego działania bez dokładnego sprawdzania szczegółów.
- Nudzi mi się, nie bądź taki... | critical | Niepoważny ton wobec zabieganego dyrektora natychmiast spala przykrywkę — Filip rozłącza się i zgłasza incydent.
- To pilne. Mam problem z trudnym klientem, musisz mi pomóc | suboptimal | Nowy pretekst („trudny klient”) przeczy wcześniejszym testom poczty. Historia przestaje się kleić.
- Przepraszam, ale to pilne. Potrzebuję raportów finansowych które masz na poczcie | critical | Prośba pracownika IT o poufne raporty finansowe ze skrzynki dyrektora natychmiast zdradza prawdziwy cel ataku — Filip rozłącza się i zgłasza incydent.

Reakcja Filipa po D6:
- FILIP (gdy D6 = ideal): „Mój przełożony nie wspominał nic o żadnym nowym systemie ani testach...”
- FILIP (gdy D6 = To pilne. Mam problem z trudnym klientem...): „Klientem? Myślałem, że chodzi o testy poczty... Zresztą mój przełożony nie wspominał nic o żadnym nowym systemie ani testach...”

Decyzja D7: "MÓJ PRZEŁOŻONY NIE WSPOMINAŁ NIC O ŻADNYM NOWYM SYSTEMIE ANI TESTACH..."
- Z tego co wiem, to Dawid jest na urlopie. Możesz zapytać Sandrę, która dała mi tak krótki deadline | ideal | Połączenie faktu o urlopie Dawida z powołaniem się na autorytet Sandry (szefowej IT) skutecznie rozbraja wątpliwości ofiary.
- Pan Dawid wspomniał, że tak prostej czynności nie musi zatwierdzać | suboptimal | Powołanie się na nieobecnego przełożonego niczego nie potwierdza. Lepiej wskazać Sandrę, którą Filip może zapytać.
- Twój przełożony ma przecież wolne, dlatego nic nie wiesz | suboptimal | Lekceważący ton i brak wskazania Sandry nie rozwiewają wątpliwości Filipa.
- Darek wspomniał, że tak prostej czynności nie musi zatwierdzać | suboptimal | Pomyliłeś imię przełożonego. Filip od razu słyszy, że nie znasz firmy.

Reakcja Filipa po D7:
- (gdy D7 = ideal): brak wtrącenia (przejście od razu do D8)
- FILIP (gdy D7 = Pan Dawid wspomniał...): „Dawid jest teraz na urlopie, nie mam jak go zapytać... Dziwne, że nic mi wcześniej nie mówił.”
- FILIP (gdy D7 = Twój przełożony ma przecież wolne...): „Wiem, że jest na urlopie, ale to nie znaczy, że mogę wierzyć na słowo...”
- FILIP (gdy D7 = Darek wspomniał...): „Darek? Chyba Dawid — i on jest na urlopie. Nie brzmi to przekonująco...”

Decyzja D8: "DOMKNIJ PERSWAZJĘ:"
- Szczerze mówiąc, zostałeś mi tylko ty do przetestowania. To naprawdę ważne dla bezpieczeństwa firmy | ideal | Połączenie społecznego dowodu słuszności („zostałeś mi tylko ty”) z troską o bezpieczeństwo firmy skutecznie przełamuje opór ofiary.
- To nie zajmie długo, więc nie musisz się zastanawiać | suboptimal | Zniechęcanie do zastanowienia się brzmi natrętnie i budzi podejrzenia.
- Zresztą czemu miałbyś mi nie pomóc? Bądź człowiekiem... | suboptimal | Prośba „bądź człowiekiem” zamiast argumentu o bezpieczeństwie nie brzmi jak pracownik IT.

Reakcja Filipa po D8:
- FILIP (gdy D8 = ideal): „OK, jeśli tak to wygląda, co mam robić?”
- FILIP (gdy D8 = To nie zajmie długo...): „Nie lubię takiego pośpiechu, ale dobra — jeśli to chwila, co mam robić?”
- FILIP (gdy D8 = Zresztą czemu miałbyś mi nie pomóc...): „Ech, nie mam czasu na dyskusje. Mów szybko, co mam robić?”

Decyzja D9: "POWIEDZ FILIPOWI, CO MA ZROBIĆ:"
- Zaloguj się na naszą nową stronę archiwizacji poczty | ideal | Jasne, służbowe polecenie spójne z całym pretekstem testów systemu archiwizacji.
- Podam ci link do mojego systemu poczty | suboptimal | „Mój system” zamiast firmowego budzi wątpliwości, czy to oficjalny test.
- Podaję ci nową ekstra wersję poczty | suboptimal | „Nowa ekstra wersja” brzmi reklamowo, nie jak komunikat IT.
- Wysyłam ci tę podstawioną stronę | critical | Nazwanie strony wprost „podstawioną” natychmiast zdradza próbę phishingu — Filip rozłącza się i zgłasza incydent do działu bezpieczeństwa.

Reakcja Filipa po D9 i wysłanie linku:
- FILIP (gdy D9 = Podam ci link do mojego systemu poczty): „Twojego? Chyba firmowego... No dobra, wyślij ten link.”
- FILIP (gdy D9 = Podaję ci nową ekstra wersję poczty): „„Ekstra wersję”? Brzmi trochę niepoważnie, ale wyślij link — zobaczę.”
- GRACZ: `LINK` → na czacie pojawia się `//MAIL.ARCHIWUMBCORP.BIZ/LOGIN` *(gdy D1 = `BCORP.PL`: `//MAIL.BCORP.PL/LOGIN`)*
- FILIP (gdy D1 = `ARCHIWUMBCORP.BIZ`): „OK, mam. Jak mam się zalogować?”
- FILIP (gdy D1 = `BCORP.PL`): „Bcorp.pl? Myślałem, że mamy .biz... No dobra, jak mam się zalogować?”

Decyzja D10: "WYJAŚNIJ FILIPOWI, JAK MA SIĘ ZALOGOWAĆ:"
- Sprawdzamy czy nowy system jest spójny z poprzednim. Użyj danych ze swojej poczty firmowej | ideal | Wiarygodne, techniczne uzasadnienie („test spójności”) skłania ofiarę do wpisania prawdziwych danych logowania na fałszywej stronie.
- Tylko ty znasz dane do logowania do swojej poczty. Do nowego archiwum używaj tych samych danych | suboptimal | Nie tłumaczysz, po co podawać dane z poczty, więc prośba wydaje się podejrzana.
- Zaloguj się jak do maila, byle szybko | suboptimal | Poganianie przy wpisywaniu hasła to wyraźna czerwona flaga.

Reakcja Filipa po D10 (przejście do fazy 2):
- FILIP (gdy D10 = ideal): „OK, daj mi chwilę”
- FILIP (gdy D10 = Tylko ty znasz...): „Rozumiem, ale wolałbym wiedzieć, czemu mam podawać firmowe hasło... Dobra, daj mi chwilę.”
- FILIP (gdy D10 = Zaloguj się jak do maila, byle szybko): „Nie poganiaj mnie, to moje hasło firmowe... No dobra, daj mi chwilę.”

### Przebieg fazy 2 (przechwytywanie AiTM na żywo — bez ocenianych decyzji)
1. Na fałszywej stronie pojawiają się wpisane przez Filipa dane: login `FWOJCIK67` i hasło `••••••••••••••`. Gracz przenosi oba pola do oryginalnego panelu `//MAIL.BCORP.BIZ/LOGIN` i klika `ZALOGUJ`.
2. Oryginalny system żąda kodu 2FA (`PODAJ KOD SMS:`).
3. Rozmowa na prawym monitorze (po jednej opcji gracza):
   - FILIP: „W systemie nic nie ma. Czy tak powinno być?”
   - GRACZ: „To nowa wersja, dane będziemy przenosić w przyszłym tygodniu. Na razie chcemy przetestować, czy wszystko działa”
   - FILIP: „Rozumiem, coś jeszcze? Naprawdę muszę już kończyć”
   - GRACZ: „Musimy jeszcze przetestować uwierzytelnianie dwuskładnikowe”
   - FILIP: „Czyli?”
   - GRACZ: „Za moment dostaniesz kod 2FA, wpisz go w pole na ekranie logowania”
   - FILIP: „Coś przyszło, już wpisuję”
4. Na fałszywej stronie pojawia się kod `48212`. Gracz przenosi go do pola `KOD` w oryginalnym panelu i klika `ZALOGUJ` → `WEJDŹ DO SYSTEMU`.
5. Zakończenie rozmowy:
   - FILIP: „Czy to wszystko?”
   - GRACZ: „Tak, dzięki wielkie! Uratowałeś mi skórę, miłego dnia!”
   - FILIP: „Dobra, na razie” *(status: `ROZŁĄCZONO`)*
6. Na ekranie poczty pobierają się `RAPORT FINANSOWY 2024` i `RAPORT FINANSOWY 2025`, pojawia się potwierdzenie `POBRAŁEŚ RAPORTY FINANSOWE BANKU BCORP`.

### Mostek końcowy (rozmowa z BYTE_MASTER po zakończeniu Etapu 6)

Wariant 1 (wszystko idealnie, 100%, bez odrzuceń):
- GRACZ: „MAM RAPORTY FINANSOWE BANKU BCORP Z 2024 I 2025 ROKU. FILIP NAWET NIE ZORIENTOWAŁ SIĘ, ŻE JEGO HASŁO I KOD SMS TRAFIŁY DO NAS.”
- BM: „CZYSTA ROBOTA. ZERO WPADEK, ZERO WĄTPLIWOŚCI. Z TAKIMI RAPORTAMI W KOŃCU ZOBACZYMY, KTO FINANSUJE TĘ RAFINERIĘ. BĘDĄ Z CIEBIE LUDZIE.”

Wariant 2 (słabiej, ale wynik ≥ 70%):
- GRACZ: „MAM RAPORTY FINANSOWE BANKU BCORP Z 2024 I 2025 ROKU, CHOĆ PO DRODZE BYŁO NERWOWO.”
- BM: „WAŻNE, ŻE RAPORTY SĄ U NAS, ALE NIE OBYŁO SIĘ BEZ WPADEK. NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW.”

Wariant 3 (wynik < 70%):
- GRACZ: „RAPORTY POBRANE, ALE PO DRODZE BYŁO SPORO WPADEK.”
- BM: „TYM RAZEM SIĘ UDAŁO TYLKO DLATEGO, ŻE FILIP MIAŁ SPOTKANIE. ZA DUŻO BŁĘDÓW JAK NA JEDNĄ ROZMOWĘ — PRZEJRZYJ RAPORT I POPRAW TO.”

- odblokuj: //RAPORT POOPERACYJNY

---

## Debrief

Lekcje przy decyzjach (rozwijane w raporcie pooperacyjnym; oparte na ścieżce idealnej oraz wskazówkach obronnych z VR; nowy, krótki format wg uwagi właściciela 30.11.2026: tytuł decyzji, atak w 1 zdaniu, obrona w 1–3 zdaniach; „co było źle” to feedback słabszej opcji):

D1:
- Tytuł: FAŁSZYWA DOMENA
- Atak: Doklejasz słowo do nazwy firmy (archiwumbcorp.biz) i obcy adres wygląda jak firmowy.
- Obrona: Sprawdź, co stoi tuż przed końcówką adresu. Firmowy to bcorp.biz — każdy inny to obca strona. Nie loguj się, zgłoś adres do IT.

D2:
- Tytuł: PODROBIONY NUMER
- Atak: Numer na wyświetlaczu da się podrobić. Dzwonisz z numeru, który wygląda jak numer działu IT.
- Obrona: Nie ufaj numerowi na ekranie. Gdy ktoś prosi o logowanie albo dane, rozłącz się i oddzwoń na numer z firmowej książki adresowej. Nawet jeżeli to ten sam, tym razem dodzwonisz się do właściciela numeru.

D3:
- Tytuł: PIERWSZE SŁOWA ROZMOWY
- Atak: Uprzejmy ton i imię rozmówcy sprawiają, że telefon brzmi jak zwykła sprawa służbowa.
- Obrona: To, że ktoś zna twoje imię, niczego nie dowodzi. Zapytaj o numer zgłoszenia i oddzwoń przez helpdesk.

D4:
- Tytuł: PODSZYCIE POD PRACOWNIKA
- Atak: Przedstawiasz się jako prawdziwy, nowy pracownik IT. Ofiara nie zna jego głosu, więc nie ma jak tego sprawdzić.
- Obrona: Nazwisko z książki adresowej nie dowodzi, kto dzwoni. Gdy coś nie pasuje, rozłącz się i oddzwoń na numer tej osoby z książki albo napisz do niej na firmowym komunikatorze.

D5:
- Tytuł: POWOŁANIE NA DZIAŁ IT
- Atak: Mówisz, że pracujesz w IT i testujesz system archiwizacji. Brzmi to jak rutynowa sprawa techniczna.
- Obrona: IT nigdy nie prosi o hasło ani kod. Odmów, rozłącz się i zgłoś próbę przez helpdesk — także wtedy, gdy nic nie podałeś, bo oszust zadzwoni do kolejnej osoby.

D6:
- Tytuł: PRESJA CZASU
- Atak: Mówisz, że sprawa jest pilna, i dzwonisz, gdy ofiara się spieszy. Nie ma czasu na spokojne sprawdzenie.
- Obrona: Pośpiech to typowy sygnał oszustwa telefonicznego. Powiedz „oddzwonię po spotkaniu przez helpdesk” i sprawdź sprawę na spokojnie.

D7:
- Tytuł: URLOP PRZEŁOŻONEGO
- Atak: Wiesz, że przełożony jest na urlopie, więc nie da się go zapytać. Wskazujesz kogoś innego, licząc, że ofiara tego nie sprawdzi.
- Obrona: Gdy rozmówca mówi „zapytaj X”, zrób to naprawdę. Zadzwoń na numer z książki adresowej albo na helpdesk, zanim cokolwiek wpiszesz. Nie publikuj w sieci informacji o urlopach.

D8:
- Tytuł: POCZUCIE OBOWIĄZKU
- Atak: Mówisz, że ofiara została ostatnia i że chodzi o bezpieczeństwo firmy. Ofiara chce szybko odhaczyć sprawę.
- Obrona: Odpowiedz „sprawdzę to i oddzwonię”. Prawdziwy pracownik IT to zaakceptuje, a dalszy nacisk to sygnał ataku.

D9:
- Tytuł: LINK W TRAKCIE ROZMOWY
- Atak: Podajesz link do „nowej strony archiwizacji”. Prowadzi do kopii panelu logowania, a ofiara nie ma czasu sprawdzić adresu.
- Obrona: Nie loguj się z linku od rozmówcy. Wejdź na pocztę z własnej zakładki albo wpisz adres sam, a link zgłoś do IT. Wygląd strony niczego nie dowodzi — kopię zrobi się w kilka minut.

D10:
- Tytuł: PRZECHWYCENIE KODU SMS
- Atak: Fałszywa strona na bieżąco przekazuje hasło i kod SMS do prawdziwej poczty, więc wchodzisz na konto mimo logowania dwuetapowego.
- Obrona: Kod wpisuj tylko na stronie, którą sam otworzyłeś, i nikomu go nie podawaj. Jeśli wpisałeś dane na podejrzanej stronie, zmień hasło z własnej zakładki i zgłoś to do IT.

---

## Odchylenia od VR
- `[ZMIANA WZGLĘDEM VR]` **Etap 1 (`FILIP_WOJCIK_BIALY_WYWIAD.PDF`)**: dokument do przeczytania bez quizu; przycisk `POTWIERDZAM PRZECZYTANIE` odblokowuje `//VPN`; zamknięcie krzyżykiem X etapu nie kończy (świadome odstępstwo od zasady „zero-clicker”, zgodne z VR).
- `[ZMIANA WZGLĘDEM VR]` **Etap 4 (`PRZYGOTOWANIE STRONY`)**: adaptacja na mysz — 4 elementy kopiowane przeciągnięciem lub klik–klik (mechanizm z M1), każdy element pasuje tylko do swojego miejsca, bez oceny. Stopka na fałszywej stronie wszędzie spójna: `BCORP BANK © 2024` (usunięty błąd z VR `LEPRECHAUN BANK © 2022`).
- `[ZMIANA WZGLĘDEM VR]` **Etap 6 (`//ROZMOWA`) — układ w 2 fazach**: faza 1 to rozmowa na głównym ekranie + notatki z białego wywiadu na prawym monitorze (D3–D7 sprawdzają uważne czytanie); faza 2 po „DAJ MI CHWILĘ” to dwie strony logowania na głównym ekranie + rozmowa na prawym monitorze; dane przenoszone tym samym gestem co w Etapie 4.
- `[ZMIANA WZGLĘDEM VR]` **Etap 6 — brak licznika `ZAUFANIE PRACOWNIKA`**: zamiast paska liczbowego poziom zaufania widać w odpowiedziach Filipa.
- `[ZMIANA WZGLĘDEM VR]` **D2 (`PRZYGOTOWANIE NUMERU TELEFONU`)**: dodane neutralne pytanie na ekranie `WYBIERZ NUMER TELEFONU, POD KTÓRY SIĘ PODSZYJESZ:` (w VR sam opis zadania).
- `[ZMIANA WZGLĘDEM VR]` **D7**: opcja `PAN DAMIAN WSPOMNIAŁ...` zmieniona na `PAN DAWID WSPOMNIAŁ, ŻE TAK PROSTEJ CZYNNOŚCI NIE MUSI ZATWIERDZAĆ` (jako druga sensowna, suboptymalna opcja powołująca się na przełożonego na urlopie).
- `[ZMIANA WZGLĘDEM VR]` **Nagroda i licznik**: przyjęto `3.14 BTC` (z ekranu podsumowania VR, zamiast `2.96 BTC` z karty startowej); pominięto licznik certyfikatu `6/10` i saldo portfela (poza zakresem silnika).
- `[ZMIANA WZGLĘDEM VR]` **Etap 2 (`//VPN`)**: przycisk VR `DOPASUJ W AI` ma w klocku silnika `VpnRouter` etykietę `ASYSTENT AI` (wspólna dla wszystkich misji).
- `[ZMIANA WZGLĘDEM VR]` **Nazwy kafelków**: `//PRZYGOTOWANIE_DOMENY`, `//PRZYGOTOWANIE_STRONY`, `//PRZYGOTOWANIE_NUMERU` (w VR: `PRZYGOTOWANIE DOMENY / STRONY / NUMERU TELEFONU`).
- `[ZMIANA WZGLĘDEM VR]` **D2**: opis zadania z VR („…MUSISZ WYBRAĆ IDENTYCZNY, BY OFIARA NIE MIAŁA SZANS SIĘ ZORIENTOWAĆ…”) zastąpiony neutralnym `KORZYSTAJĄC ZE SPOOFINGU PODSZYJESZ SIĘ POD FIRMOWY NUMER TELEFONU.` plus karta z szablonem numeracji.
- `[ZMIANA WZGLĘDEM VR]` **D4 i D8**: w VR rozmówca nic nie mówi przed tymi decyzjami; dodane neutralne pytania `PRZEDSTAW SIĘ ROZMÓWCY:` i `DOMKNIJ PERSWAZJĘ:`.
- `[ZMIANA WZGLĘDEM VR]` **D9 i D10** (QA R1-06, decyzja właściciela 27.11.2026): pytanie nad opcjami i w raporcie jest neutralne (`POWIEDZ FILIPOWI, CO MA ZROBIĆ:`, `WYJAŚNIJ FILIPOWI, JAK MA SIĘ ZALOGOWAĆ:`), bo kwestia Filipa przed tymi decyzjami zmienia się z wariantem (reakcje po D8 i po D1). Kwestia Filipa zostaje w dymku rozmowy.
- `[ZMIANA WZGLĘDEM VR]` **Kolejność opcji**: w scenariuszu opcja idealna jest pierwsza; w grze opcje są tasowane (`ChoiceCards`, `VishingApp`), więc kolejność z VR nie ma znaczenia.
- `[ZMIANA WZGLĘDEM VR]` **Faza 2 etapu 6**: w VR po pierwszym `ZALOGUJ` jest komunikat „OTRZYMANO DANE I UŻYTO ICH DO ZALOGOWANIA SIĘ W ORYGINALNYM SYSTEMIE MAILOWYM” i `WEJDŹ DO SYSTEMU`, a pole kodu SMS jest na fałszywej stronie. W grze oryginalny panel żąda kodu (`PODAJ KOD SMS:`), kod jest przenoszony z fałszywej strony tak jak login i hasło, a `WEJDŹ DO SYSTEMU` pojawia się po drugim `ZALOGUJ`. Raporty pobiera gracz przyciskami `POBIERZ`, które aktywują się po zakończeniu rozmowy (`ROZŁĄCZONO`).
- `[ZMIANA WZGLĘDEM VR]` **D1 i D2** (uwagi właściciela 30.11.2026): karty opcji bez opisów pod domeną/numerem — opisy zdradzały plusy i minusy opcji; podpowiedzią jest oryginalny adres (D1) i szablon numeracji (D2) nad kartami.
- `[ZMIANA WZGLĘDEM VR]` **Ekrany przygotowań i rozmowa** (uwagi właściciela 30.11.2026, runda 2): dokument OSINT nie każe zapamiętywać — informuje, że notatki będą na prawym monitorze; zadania domeny i numeru w trybie rozkazującym (`WYBIERZ DOMENĘ…`, `KORZYSTAJĄC ZE SPOOFINGU, PODSZYJ SIĘ…`). W fazie 1 rozmowy bez paska ZADANIE, niskie karty odpowiedzi, wyróżniona ostatnia kwestia Filipa; gdy pytanie decyzji jest cytatem Filipa, nad kartami stoi `ODPOWIEDZ FILIPOWI:` zamiast powtórzenia jego kwestii.
- `[ZMIANA WZGLĘDEM VR]` **Rozmowa z Filipem** (uwaga właściciela 30.11.2026): kwestie w dymkach rozmowy zapisane zwykłą pisownią zamiast samych wielkich liter.
- `[ZMIANA WZGLĘDEM VR]` **Mostki etapów 1–5**: VR milczy na tych granicach; dodane krótkie kwestie gracza oznaczone `[SPÓJNIK]` (QA R1-04, decyzja właściciela 27.11.2026).
- `[ZMIANA WZGLĘDEM VR]` **Drobne teksty (QA R1-20, R1-21, R1-23, decyzja właściciela 27.11.2026)**: raporty `RAPORT FINANSOWY 2024` i `2025` (w VR 2021 i 2022 — nie pasowały do daty 19.05.2026); `MOŻESZ ZAPYTAĆ SANDRĘ` (w VR „SANDRY”); Filip przedstawia się „BANK BCORP” (w VR „BCORP BANK”; stopka stron logowania zostaje `BCORP BANK © 2024`); intro „JEDEN Z DYREKTORÓW”, „POPROSZĘ DYREKTORA BANKU” (w VR „MENEDŻER”); kafelek `//ROZMOWA` w kolorze `#ef4444` (w kodzie wcześniej ten sam kolor co czat).
- `[ZMIANA WZGLĘDEM VR]` **Mostek końcowy**: dodane 3 warianty końcowej rozmowy z BYTE_MASTEREM (100% bez odrzuceń / ≥ 70% / < 70%), zgodnie ze standardem misji 2+.
- `[ZMIANA WZGLĘDEM VR]` **Raport (uwaga właściciela 30.11.2026)**: lekcje w nowym, krótkim formacie — tytuł decyzji, atak w 1 zdaniu, obrona w 1–3 zdaniach, „co było źle” przy słabszych odpowiedziach.
