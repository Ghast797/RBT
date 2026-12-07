# Misja 7: Smith Co
- id: mission-7-smith-co
- firma: Smith Co.
- nagroda: 3.07 BTC
- kolor: #00ff66
- data fabularna: 19.05.2026
- ocenianych decyzji: 3

Źródło prawdy: `docs/scenariusz-vr.md` (nagranie VR https://youtu.be/r5U6mO5L-Ug, ścieżka idealna) oraz decyzje z sesji dopracowania (`docs/status.md`, tabela „Decyzje właściciela”). Teksty z ekranów, których ten plik nie powtarza, idą **1:1 z `docs/scenariusz-vr.md`** (z zamianą `$` na `zł`). Wynik zaliczający: 70% (`passingScore`). Podsumowanie: „ZHAKOWANO SMITH CO.”, „UKOŃCZONO ZADANIE 7”.

Aplikacje na pulpicie (poza czatem i raportem): `//TOR: PRZEGLĄDARKA`, `//EDYTOR STRON WWW` (etap 1), `//CHAT AI HAKERA` (etap 2), `//SMS` (etap 3), `//SCAM` (etap 4).

---

## Intro (dialog z BYTE_MASTER)
1:1 z `docs/scenariusz-vr.md`, sekcja „Intro” (z kwestią „…TO TWOJE PRZEDOSTATNIE ZADANIE” bez zmian — decyzja właściciela 03.12.2026). Każda kwestia gracza ma jedną opcję do kliknięcia. Rozmowę zaczyna gracz: „ZNOWU TY?” to jego kwestia (pole `intro.playerOpening`), BM odpowiada „A I OWSZEM, WYLUZUJ…” (ręczne QA właściciela, 03.12.2026).
- odblokuj: //TOR: PRZEGLĄDARKA

---

## Etap 1: //TOR: PRZEGLĄDARKA → //EDYTOR STRON WWW
Klocek: NOWA MINIGRA (wyszukiwarka) + NOWA MINIGRA (szablon z polami; mechanizm pól z M6 do silnika — reguła dwóch, krok 3)
Cel dydaktyczny: fałszywa bramka płatności z logotypami najpopularniejszych banków sprawia, że prawie każdy znajduje na niej „swój” bank.
Ekrany: `//TOR: PRZEGLĄDARKA` (POODLE.COM: `SZUKAJ BANKÓW` → wyniki) → `//EDYTOR STRON WWW` (menu `NOWY PROJEKT` → szablon `SYSTEM MULTIPŁATNICZY` → `ZAPISZ PROJEKT` → `PROJEKT ZAPISANY`)
Oceniane: D1 | Flavor: wyszukiwarka

Rozmowa przed etapem (1:1 z VR):
- GRACZ: „OD CZEGO ZACZĄĆ?”
- BM: „STWÓRZ STRONĘ, KTÓRA UDAJE MULTISYSTEM PŁATNICZY, COŚ JAK PŁAĆ24. W SIECI ZNAJDZIESZ LISTĘ NAJPOPULARNIEJSZYCH BANKÓW”

Materiały na ekranie: 1:1 z VR (wyniki POODLE.COM, menu edytora, 8 logotypów, komunikat po zapisie).
ZADANIA:
- przeglądarka: `ZNAJDŹ W POODLE.COM LISTĘ NAJPOPULARNIEJSZYCH BANKÓW.`
- edytor, menu: `UTWÓRZ NOWY PROJEKT STRONY.`
- edytor, szablon: `PRZECIĄGNIJ LOGOTYPY NAJPOPULARNIEJSZYCH BANKÓW NA SZABLON I ZAPISZ PROJEKT.`
- po zapisie: `PROJEKT ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`

Mechanika: logo przeciągane w pole szablonu albo klik–klik; logo upuszczone na zajęte pole wypiera poprzednie do puli. `ZAPISZ PROJEKT` aktywny, gdy wszystkie 6 pól zajęte. Lista z POODLE.COM **nie** stoi na prawym monitorze (decyzja właściciela) — gracz może wrócić do przeglądarki.

Decyzja D1: "CZY DO UTWORZENIA SYSTEMU MULTIPŁATNICZEGO WYBRANO NAJBARDZIEJ POPULARNE BANKI?" (ocena przy `ZAPISZ PROJEKT`; odpowiedź w raporcie opisowa: `6 NAJPOPULARNIEJSZYCH BANKÓW Z LISTY POODLE.COM` / `SZABLON Z LOGOTYPEM PRO BANK LUB STANDARD BANK` — decyzja właściciela 03.12.2026, QA R1-ZW-03; w VR `TAK`)
- 6 banków z listy POODLE.COM | ideal | —
- szablon z `PRO Bank` lub `Standard bank` | suboptimal | Wstawiłeś mało znany bank zamiast popularnego, więc klienci pominiętego banku nie mieli gdzie się zalogować.

Skutek odroczony (gdy D1 = suboptimal): w etapie 4 opisany tam (ofiara bez swojego banku na stronie nie może się zalogować i nie liczy się do D3 — słabszy D1 karany raz, w D1; QA R1-ZW-01).

Mostek (1:1 z VR):
- GRACZ: „OK. DO STWORZENIA WIADOMOŚCI WYKORZYSTAM CHAT AI. NIE CZUJĘ SIĘ DOBRZE W PISANIU SKŁADNYCH TEKSTÓW DO ATAKÓW SMISHINGOWYCH”
- BM: „ZRÓB TAK, ŻEBY BYŁO DOBRZE”
- odblokuj: //CHAT AI HAKERA

---

## Etap 2: //CHAT AI HAKERA
Klocek: VpnRouter (bramka IP bez oceny) + ChoiceCards (prompt)
Cel dydaktyczny: przestępcy używają AI do pisania wiarygodnych SMS-ów i podpinają je pod prawdziwe wydarzenie (wyciek danych w firmie).
Ekrany: start → ostrzeżenie `UWAGA! SYSTEM OPERACYJNY NIE WYKRYŁ DZIAŁANIA APLIKACJI VPN` / `WŁĄCZ VPN` → VPN (oktety, `DOPASUJ W AI`) → `POMYŚLNIE DOPASOWANO IP` → `AI HAKERA` (`JAK MOGĘ CI POMÓC?`, wybór promptu) → wygenerowany SMS → `SKOPIUJ WIADOMOŚĆ`
Oceniane: D2 | Flavor: VPN

ZADANIA:
- VPN: `DOPASUJ SWÓJ ADRES IP DO POŻĄDANEGO, ABY UNIKNĄĆ WYKRYCIA.`
- prompt: `WYBIERZ POLECENIE DLA AI HAKERA.`
- SMS: `SKOPIUJ WYGENEROWANĄ WIADOMOŚĆ.`

Materiały: adresy IP 1:1 z VR (przykład 1: pożądany `203.0.113.194`, aktualny `198.18.44.90`); treść wygenerowanego SMS-a 1:1 z VR. Karty promptów bez opisów.

Decyzja D2: "CZY UTWORZONO NAJBARDZIEJ PRZEKONUJĄCĄ TREŚĆ SMS?" (na ekranie: `JAK MOGĘ CI POMÓC?`; odpowiedź w raporcie: `SMS O RAPORCIE BEZPIECZEŃSTWA PO WYCIEKU` / `SMS O ZWROCIE PIENIĘDZY ZA WPŁATĘ` — QA R1-ZW-03, w VR `TAK`)
- `NAPISZ WIADOMOŚĆ, W KTÓREJ PO WYCIEKU DANYCH PROSISZ O WERYFIKACJĘ KONTA Z LINKA W CELU OTRZYMANIA RAPORTU BEZPIECZEŃSTWA` | ideal | —
- `NAPISZ SMS, W KTÓRYM PO WYKRADNIĘCIU DANYCH PROSISZ O WPŁATĘ 1,00ZŁ W CELU OTRZYMANIA ZWROTU PIENIĘDZY` | suboptimal, odrzucany przez mentora (B2): "ZWROT PIENIĘDZY NIE MA NIC WSPÓLNEGO Z WYCIEKIEM DANYCH. HISTORIA SIĘ NIE KLEI, LUDZIE NIE UWIERZĄ. WYBIERZ INACZEJ." | Zwrot pieniędzy nie pasuje do historii o wycieku danych w firmie, więc SMS byłby mało wiarygodny.

Mostek:
- GRACZ: „WIADOMOŚĆ SKOPIOWANA. CO DALEJ?” [SPÓJNIK]
- BM: „WYŚLIJ SMS-Y W PARTIACH PO 200 SZTUK. TAK BĘDZIE ŁATWIEJ WYŁAPAĆ OSOBY, KTÓRE ZACZĘŁY JUŻ LOGOWANIE I ZAJĄĆ SIĘ WŁAMYWANIEM NA ICH KONTA BANKOWE” (z VR)
- GRACZ: „PRZYJĄŁEM. PARTIAMI PO 200” [SPÓJNIK]
- odblokuj: //SMS

---

## Etap 3: //SMS
Klocek: NOWA MINIGRA
Cel dydaktyczny: masowa wysyłka w partiach pozwala oszustom obsługiwać ofiary na bieżąco, zanim ktoś zdąży zgłosić SMS.
Ekrany: `SMS` / `TREŚĆ:` (`WKLEJ WIADOMOŚĆ`) → czekanie na numery → odbiorcy (plik na prawym monitorze) → `DODANO 556 NUMERÓW TELEFONÓW` → `ZAKOLEJKUJ WYSYŁANIE WIADOMOŚCI` (3 partie: 200, 200, 156; statusy 1:1 z VR)
Oceniane: brak

ZADANIA:
- `WKLEJ SKOPIOWANĄ WIADOMOŚĆ.`
- po wklejeniu: `POPROŚ BYTE_MASTERA O NUMERY PRACOWNIKÓW SMITH CO.`
- po odebraniu pliku: `PRZECIĄGNIJ LISTĘ NUMERÓW Z PRAWEGO MONITORA DO POLA ODBIORCÓW.`
- kolejka: `ZAKOLEJKUJ WYSYŁKĘ WSZYSTKICH TRZECH PARTII.`

Rozmowa w trakcie (po wklejeniu; 1:1 z VR):
- GRACZ: „WYŚLIJ MI NUMERY DO PRACOWNIKÓW FIRMY”
- BM: „WYSYŁAM NUMERY PRACOWNIKÓW SMITH CO.” (załącznik `LISTA NUMERÓW TELEFONÓW`) [ZMIANA WZGLĘDEM VR: w pliku z Gemini „WYŚLIJ MI NUMERY…” w ustach BM — powtórzona kwestia gracza, poprawione na odpowiedź]
- plik `LISTA NUMERÓW TELEFONÓW` pojawia się na prawym monitorze (przeciąganie albo klik–klik).

Mostek:
- GRACZ: „WYSYŁKA ZAKOLEJKOWANA. CZEKAMY NA PIERWSZE LOGOWANIA” [SPÓJNIK]
- BM: „CIERPLIWOŚCI. LUDZIE CZYTAJĄ SMS-Y W PRZERWIE OD PRACY” [ODCHYLENIE: odpowiedź mentora]
- PRZESKOK CZASU: sama wirująca tarcza (bez godzin)
- odblokuj: //SCAM

---

## Etap 4: //SCAM
Klocek: NOWA MINIGRA (przenoszenie danych między dwiema stronami z M5 → silnik, reguła dwóch, krok 3)
Cel dydaktyczny: kod SMS nie chroni konta, gdy ofiara poda login i hasło na fałszywej stronie i nie przeczyta kwoty w SMS-ie z kodem.
Oceniane: D3

Przebieg, komunikaty, dane ofiar i kwoty: **1:1 z `docs/scenariusz-vr.md`, etap 4**, z kwotami w zł zamiast `$`.
Układ (decyzja właściciela 03.12.2026): jak faza 2 w M5 — po lewej karta ofiary, po prawej strona banku z ikonami banków; pola na tej samej wysokości; przeciąganie albo klik–klik; prawy monitor: kolejka ofiar (serie 1–3).
Poziomy D3, skutek słabszego D1 i ofiara `CHERRY_WOLF16`: **`docs/status.md`, „Decyzje właściciela”, wpisy z 03.12.2026** (źródło prawdy dla kroku 3).

Decyzja D3: "ILE PRZELEWÓW UDAŁO SIĘ PRZECHWYCIĆ?" — liczone z ofiar, które mogły się zalogować (bank na stronie): odpowiedź `udane/mogące się zalogować`; wszystkie osiągalne przelewy = ideal (pełna strona: `4/5`, bo `CHERRY_WOLF16` zawsze odmawia), część = suboptimal (CO BYŁO ŹLE: „Część ofiar nie podała kodu, bo kwota w SMS-ie wyraźnie odbiegała od „symbolicznej złotówki”.”), 0 = critical (`OPERACJA NIEUDANA`, „Żaden przelew nie został zatwierdzony — akcja nie przyniosła grupie nic.”). „LEPIEJ” = osiągalny wynik dla danej strony. Decyzje: `docs/status.md` i `docs/qa.md`.

ZADANIA:
- ekran startowy / powiadomienie: `WYŚWIETL PRZEJĘTE DANE LOGOWANIA.`
- logowanie ofiary: `WYBIERZ BANK OFIARY, PRZENIEŚ LOGIN I HASŁO, A NASTĘPNIE KLIKNIJ ZALOGUJ.`
- wybór kwoty: `OFIARA SPODZIEWA SIĘ KODU DO WPŁATY 1,00 ZŁ. WYBIERZ KWOTĘ, KTÓRA W SMS-IE NAJŁATWIEJ UMKNIE JEJ UWADZE.` (zaznaczenie kwoty pokazuje podgląd SMS-a ofiary, zatwierdzenie przyciskiem `WYŚLIJ ZLECENIE`)
- kod SMS: `PRZENIEŚ PRZECHWYCONY KOD SMS I ZATWIERDŹ PRZELEW.`
- po zakończeniu serii: `OBSŁUŻONO WSZYSTKIE LOGOWANIA. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`

Mostek końcowy:
- GRACZ (gdy D3 = ideal, np. 4/5): „WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ ŻE TO KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ” (z VR)
- GRACZ (gdy D3 nie jest ideal): „NIE WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ, ŻE TO I TAK KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ”
- BM (wariant 1 — 100%, bez odrzuceń): „BĄDŹ DOBREJ MYŚLI” (z VR)
- BM (wariant 2 — słabiej, wynik ≥ 70%): „BĄDŹ DOBREJ MYŚLI. ALE NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW”
- BM (wariant 3 — wynik < 70%): „ZOBACZYMY. ZA DUŻO BŁĘDÓW JAK NA KOGOŚ, KTO CHCE DO NAS DOŁĄCZYĆ. PRZEJRZYJ RAPORT”
- odblokuj: //RAPORT POOPERACYJNY

---

## Debrief

Lekcje przy decyzjach (format: `mission-standard.md`, „Raport końcowy”; wzorzec M5 D1–D3).

D1 — FAŁSZYWA BRAMKA PŁATNOŚCI:
- Atak: Stawiasz na stronie logotypy najpopularniejszych banków, więc prawie każdy znajduje swój bank i nie nabiera podejrzeń.
- Obrona: Nie loguj się do banku z linku w SMS-ie. Wpisz adres banku sam albo użyj aplikacji banku. Strona z logotypami wielu banków naraz to nie jest bank.

D2 — SMS PO WYCIEKU DANYCH:
- Atak: Powołujesz się na prawdziwy wyciek danych w firmie, więc SMS o sprawdzeniu konta wygląda na troskę banku.
- Obrona: Bank nie każe potwierdzać konta przelewem ani linkiem z SMS-a, a „weryfikacja wpłatą 1 zł” to jedno z najczęstszych oszustw. SMS bez nazwy banku, z obcym adresem i prośbą o przelew to oszustwo, nawet gdy jest napisany bez błędów: nie klikaj, zadzwoń do banku na numer z karty, zgłoś go do IT i prześlij na numer 8080 (CERT Polska).

D3 — PODMIENIONA KWOTA:
- Atak: Logujesz się przejętymi danymi na prawdziwej stronie banku i zlecasz przelew na tysiące, a ofiara myśli, że potwierdza złotówkę i wpisuje kod bez czytania kwoty.
- Obrona: Kod z SMS-a wpisuj tylko na stronie, którą sam otworzyłeś. Zanim go podasz, przeczytaj cały SMS: kwota i odbiorca muszą się zgadzać z tym, co zlecasz. Jeśli się nie zgadzają albo już podałeś kod, zadzwoń do banku.

Lekcje VR („CO POWINIENEŚ ZAPAMIĘTAĆ?”, „PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ”) trafiają do książki Moodle w kroku 5.

---

## Odchylenia od VR
- `[ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026]` D2: odrzucenie mentora i feedback opcji „zwrot pieniędzy” uzasadnione tym, że zwrot nie pasuje do historii o wycieku (wcześniej „znany schemat, ludzie go rozpoznają”, sprzeczne ze wzorcowym SMS-em o wpłacie 1 zł). Obrona D2 nazywa schemat „weryfikacja wpłatą 1 zł” i dodaje zgłoszenie SMS-a na 8080 (CERT Polska). Decyzja właściciela 07.12.2026.
- `[ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026]` //SCAM, wybór kwoty (Ś9): kliknięcie kwoty ją zaznacza i pokazuje podgląd SMS-a, który dostanie ofiara: `OFIARA SPODZIEWA SIĘ: WPŁATA 1,00 ZŁ` i dymek `{BANK}: KOD ••• ••• DO PRZELEWU {KWOTA} NA RACHUNEK …0371. NIE PODAWAJ KODU NIKOMU.` z kwotą bez spacji tysięcy (`10000,00 ZŁ`), żeby było widać „przesunięty przecinek”. Przelew rusza po `WYŚLIJ ZLECENIE`. Kwoty akceptowane przez ofiary i punktacja D3 bez zmian. Teksty do akceptacji właściciela.
- `[ZMIANA WZGLĘDEM VR]` **Etap 1**: logotypy przeciągane myszą albo klik–klik; lista z POODLE.COM nie jest pokazywana obok szablonu.
- `[ZMIANA WZGLĘDEM VR]` **D1**: w VR tylko ścieżka idealna; słabszy wybór = suboptimal ze skutkiem odroczonym w etapie 4.
- `[ZMIANA WZGLĘDEM VR]` **D2**: prompt o „zwrocie pieniędzy” odrzuca mentor (B2).
- `[ZMIANA WZGLĘDEM VR]` **Etap 3**: lista numerów jako plik na prawym monitorze zamiast przeciągania z panelu czatu; kwestia BM z załącznikiem poprawiona na odpowiedź („WYSYŁAM…”).
- `[ZMIANA WZGLĘDEM VR]` **Etap 4**: układ jak faza 2 w M5; kwoty w zł zamiast `$` (spójnie z „symboliczną złotówką”); poziomy D3 i skutek D1 według `docs/status.md`.
- `[ZMIANA WZGLĘDEM VR]` **Spójniki i odpowiedzi mentora**: kwestie gracza `[SPÓJNIK]` po etapach 2 i 3; odpowiedź BM `[ODCHYLENIE]` przed przeskokiem czasu.
- `[ZMIANA WZGLĘDEM VR]` **Mostek końcowy**: kwestia gracza w 2 wariantach (zależnie od D3), kwestia BM w 3 wariantach (100% / ≥ 70% / < 70%).
- `[ZMIANA WZGLĘDEM VR]` **Kanon** (decyzja właściciela 03.12.2026): nagroda `3.07 BTC`, data `19.05.2026`; bez licznika `7/10` i salda `19,52`.
- `[ZMIANA WZGLĘDEM VR]` **Przeskok czasu**: sama wirująca tarcza, bez godzin.
- `[ZMIANA WZGLĘDEM VR]` **Zakończenie**: ekrany VR „TWOJE WYBORY” i „CO POWINIENEŚ ZAPAMIĘTAĆ?” zastępuje raport pooperacyjny silnika; zachęta do „PANELU BAZA WIEDZY W DARKNECIE” pominięta (baza wiedzy jest w Moodle).
- `[ZMIANA WZGLĘDEM VR]` **Kolejność opcji**: idealna pierwsza tylko w scenariuszu; w grze karty i logotypy tasowane.
- `[ZMIANA WZGLĘDEM VR]` **QA runda 1** (decyzje właściciela 03.12.2026, `docs/qa.md`): ofiary bez banku na stronie (słabsze D1) nie liczą się do D3 — odpowiedź `udane/ofiary, które mogły się zalogować` (np. `3/3`), „LEPIEJ” liczone z osiągalnych przelewów; odpowiedzi D1 i D2 w raporcie opisowe zamiast `TAK`; nowe brzmienie lekcji D1 (obrona), D2 (obrona), D3 (tytuł `PODMIENIONA KWOTA`, atak, obrona), „CO BYŁO ŹLE” D1 i D3 oraz kwestii BM przy odrzuceniu D2; `CHERRY_WOLF16` ma własny komunikat odmowy `OFIARA PRZECZYTAŁA KWOTĘ W SMS-IE I NIE PODAŁA KODU`; karta ofiary bez banku: `OFIARA NIE ZNALAZŁA SWOJEGO BANKU`.
- `[NIEPEWNE]` Plik z Gemini nie był sprawdzony z nagraniem (jak M6).
