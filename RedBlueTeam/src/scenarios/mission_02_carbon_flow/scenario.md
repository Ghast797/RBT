# Misja 2: CarbonFlow
- id: mission-2-carbonflow
- firma: CarbonFlow Inc.
- nagroda: 2.96 BTC
- kolor: #00FF66
- data fabularna: 19.05.2026
- ocenianych decyzji: 4

Źródło prawdy: `docs/Scenariusz Misja 2 - CarbonFlow (Specyfikacja 2D).md` (VR). Kolejność etapów jak w VR: szablon / temat → VPN → wirus → nadawca. Numeracja D1–D4 (VR ma D1–D5; decyzja o rodzaju akcji została usunięta, zob. „Odchylenia”).

## Intro (dialog z BYTE_MASTER)
- BM: MAM DLA CIEBIE KOLEJNE ZADANIE
- GRACZ: HEJ, CO MASZ DLA MNIE TYM RAZEM?
- BM: Z DOKUMENTÓW, KTÓRE DLA NAS ZDOBYŁEŚ WYNIKA, ŻE JEDNĄ Z FIRM, KTÓRA MOŻE POSIADAĆ WIĘCEJ INFORMACJI O TECHNOLOGII FREEVOLT JEST CARBONFLOW INC.
- GRACZ: CO TO ZA FIRMA?
- BM: TO OPERATOR SYSTEMU PRZESYŁOWEGO PALIW, KTÓREGO SZEFEM JEST ROBERT MORIS, WSPÓŁPRACUJĄ Z NAJWIĘKSZYMI KONCERNAMI ZAJMUJĄCYMI SIĘ PRODUKCJĄ I DYSTRYBUCJĄ GAZU ORAZ ROPY
- BM: CHCEMY NAPSUĆ IM TROCHĘ KRWI I SPRAWIĆ, ŻE ICH KLIENCI STRACĄ DO NICH ZAUFANIE. POTRZEBUJEMY TEŻ ZASŁONY DYMNEJ, ŻEBY NA SPOKOJNIE ROZEJRZEĆ SIĘ PO ICH SERWERACH. JAKIEŚ POMYSŁY, SHERLOCKU?
- GRACZ: JAKIE MAJĄ ZABEZPIECZENIA?
- BM: DOŚĆ SŁABE. W MAILACH OD NICH ZAUWAŻYŁEM SYGNATURĘ BEZPŁATNEGO ANTYWIRUSA. OPRÓCZ TEGO, ICH SERWER POCZTOWY DAWNO NIE BYŁ AKTUALIZOWANY, WIĘC NA PEWNO MAJĄ LUKI BEZPIECZEŃSTWA
- GRACZ: CO POWIESZ NA FAŁSZYWĄ ANKIETĘ Z ROBAKIEM, KTÓRY WYKORZYSTA TE LUKI? SKORO NIE INSTALUJĄ ŁATEK, ROBAK SAM ROZEJDZIE SIĘ PO ICH SIECI
- BM: A CO Z TĄ ANKIETĄ?
- GRACZ: ZAREJESTRUJĘ FAŁSZYWĄ DOMENĘ I STWORZĘ ANKIETĘ, KTÓRĄ WYŚLĘ WSZYSTKIM PRACOWNIKOM W FIRMIE. KIEDY TYLKO KLIKNĄ W LINK, ROBAK ZAINFEKUJE ICH KOMPUTERY I ROZEŚLE ZAINFEKOWANE WIADOMOŚCI DO KLIENTÓW Z FIRMOWEJ BAZY KONTAKTÓW
- GRACZ: TO NA 100% PODKOPIE WIARYGODNOŚĆ CARBONFLOW, A NAM DA MOŻLIWOŚĆ ROZEJRZENIA SIĘ PO SERWERACH I ZDOBYCIE DANYCH NA TEMAT FREEVOLT
- BM: CZYLI KLASYCZNY PHISHING?
- GRACZ: CZASEM NAJPROSTSZE ROZWIĄZANIA SĄ NAJLEPSZE
- BM: DOBRZE SIĘ SKŁADA, BO MAM AKURAT DLA CIEBIE LISTĘ MAILINGOWĄ PRACOWNIKÓW CARBONFLOW I ADRESY IP, KTÓRE SĄ NA BIAŁEJ LIŚCIE NADAWCÓW
- GRACZ: CZYLI OD POCZĄTKU WIEDZIAŁEŚ, ŻE BĘDĘ PLANOWAĆ ATAK PHISHINGOWY?
- BM: PAMIĘTAJ, JESTEM ZAWSZE DWA KROKI PRZED TOBĄ. W FIRMOWEJ SKRZYNCE NAJLEPIEJ SPRAWDZI SIĘ COŚ, CO WYGLĄDA NA SŁUŻBOWE. A TERAZ ZABIERAJ SIĘ DO PRACY
- GRACZ: DO ROBOTY. ZACZYNAM OD PRZYGOTOWANIA KAMPANII. [SPÓJNIK]
- odblokuj: //PHISHING

## Etap 1: //PHISHING
Klocek: NOWA MINIGRA (`PhishingCampaignApp`, kreator kampanii: szablon → temat → lista adresatów)
Cel dydaktyczny: dobór rodzaju ataku, serwisu-przykrywki i przynęty socjotechnicznej pod cel operacji (zainfekowanie sieci i zasłona dymna).
Ekrany: „NOWA KAMPANIA PHISHINGOWA” z przyciskiem „KONTYNUUJ” (VR S01) → wybór szablonu → wybór tematu → import listy adresatów od mentora z białą listą IP (flavor)
Oceniane: D1, D2 | Flavor (nieoceniane): import listy adresatów

Decyzja D1: "WYBIERZ SZABLON FORMULARZA:"
- POODLE FORMS (TWOJA ANKIETA | WYPEŁNIJ FORMULARZ) | ideal | Profesjonalny szablon formularza ankietowego idealnie pasuje do planu wysłania fałszywej ankiety pracowniczej.
- Quickgram (OBSERWUJ | SPRAWDŹ TO) | suboptimal | Szablon z portalu społecznościowego w firmowej skrzynce budzi podejrzenia, więc część pracowników nie kliknie.
- Kneenook (TWÓJ POST | ZOBACZ NA KNEENOOK) | suboptimal, odrzucany przez mentora (B2) | Post na forum nie wygląda jak ankieta od firmy, więc nikt go nie wypełni.
  - mentor: POST NA FORUM NIE WYGLĄDA JAK ANKIETA OD FIRMY. NIKT TEGO NIE WYPEŁNI. WYBIERZ INACZEJ.

Decyzja D2: "WYBIERZ TEMAT I PRZYNĘTĘ ANKIETY:"
- OBOWIĄZKOWA ANKIETA DOTYCZĄCA SPOTKANIA INTEGRACYJNEGO | ideal | Przymus w połączeniu z tematem integracji tworzy idealną presję socjotechniczną.
- ANKIETA DOTYCZĄCA ĆWICZEŃ PRZECIWPOŻAROWYCH | suboptimal | Temat jest nudny i formalny, więc część pracowników odłoży ankietę na później.
- ULUBIONE OWOCE Z OWOCOWEGO CZWARTKU | suboptimal, odrzucany przez mentora (B2) | Błahy temat nikogo nie poruszy, więc większość pracowników go zignoruje.
  - mentor: OWOCOWY CZWARTEK NIKOGO NIE PORUSZY. NIE KLIKNĄ W TO, A MY POTRZEBUJEMY KLIKNIĘĆ. WYBIERZ INACZEJ.

Opcje w każdej decyzji wyświetlają się w losowej kolejności (konwencja silnika).

Mostek (rozmowa do kolejnego etapu):
- BM: "NIE ZAPOMNIJ, ŻE MAJĄ BIAŁĄ LISTĘ NADAWCÓW. JEDEN Z TYCH ADRESÓW TO SERWER ICH DOSTAWCY, KTÓRY PRZEJĘLIŚMY. WYŚLIJ MAILE PRZEZ NIEGO, INACZEJ NIKT ICH NIE ZOBACZY"
- GRACZ: "WIEM, ZESTAWIĘ TUNEL VPN DO TEGO SERWERA"
- odblokuj: //TUNEL_VPN

## Etap 2: //TUNEL_VPN
Klocek: VpnRouter
Cel dydaktyczny: ominięcie filtrów antyspamowych (biała lista adresów nadawców) przez zmianę adresu wyjściowego.
Ekrany: dopasowanie oktetów IP (ręcznie lub „DOPASUJ W AI”) → potwierdzenie „POMYŚLNIE DOPASOWANO IP”
Oceniane: Flavor (zadanie techniczne, bez oceny; błędny adres tylko blokuje przejście dalej)

Mostek (rozmowa do kolejnego etapu):
- BM: "STWÓRZ ROBAKA. MA WYKORZYSTAĆ ICH NIEZAŁATANE LUKI I SAM ROZEJŚĆ SIĘ PO SIECI"
- GRACZ: "ROBI SIĘ"
- odblokuj: //BAZA_WIRUSÓW

## Etap 3: //BAZA_WIRUSÓW
Klocek: NOWA MINIGRA (`WormBuilderApp`: wybór wirusa → modyfikacja kodu → kompilacja)
Cel dydaktyczny: rozróżnienie typów malware i dobór tego, który tworzy sieć zainfekowanych komputerów (botnet).
Ekrany: wybór wirusa → modyfikacja kodu (5 instrukcji przeciąganych na ekran kodu; przycisk „KOMPILUJ ŁADUNEK”) → kompilacja → „WIRUS GOTOWY!” z tekstem „AKTYWUJE SIĘ, GDY OFIARA GO OTWORZY” (VR S04)
Oceniane: D3 | Flavor (nieoceniane): modyfikacja kodu i kompilacja

Decyzja D3: "WYBIERZ ODPOWIEDNIEGO WIRUSA:"
- ROBAK | ideal | Robak samodzielnie powiela się w sieci i formuje botnet.
- KEYLOGGER | suboptimal, odrzucany przez mentora (B2) | Keylogger zbiera dane tylko z jednej stacji i nie tworzy botnetu, którego potrzebujesz.
  - mentor: KEYLOGGER ZBIERA DANE Z JEDNEJ STACJI, NIE DA NAM BOTNETU, A POTRZEBUJEMY ZASŁONY DYMNEJ. WYBIERZ INACZEJ.
- RANSOMWARE | critical (wykrycie) | Szyfrowanie plików natychmiast alarmuje administratorów CarbonFlow: operacja zostaje wykryta i spalona.

Mostek (rozmowa do kolejnego etapu):
- BM: "WIESZ JUŻ, Z JAKIEGO ADRESU WYŚLESZ ZAINFEKOWANĄ ANKIETĘ?"
- GRACZ: "SPOKOJNA TWOJA ZAKAPTURZONA. PODMIENIĘ JEDNĄ LITERĘ W DOMENIE FIRMOWEJ. NIKT NIE ZWRÓCI NA TO UWAGI"
- odblokuj: //PHISHING (WYSYŁKA)

## Etap 4: //PHISHING (WYSYŁKA)
Klocek: NOWA MINIGRA (`PhishingDispatchApp`: nadawca → podgląd → wysyłka)
Cel dydaktyczny: dobór adresu nadawcy, któremu pracownicy zaufają, i egzekucja wysyłki kampanii.
Ekrany: wybór nadawcy → podgląd maila (temat, szablon i nadawca z wcześniejszych wyborów) i przycisk „WYŚLIJ” (VR S05) → wysyłka SMTP → potwierdzenie „KAMPANIA PHISHINGOWA ZOSTAŁA WYSŁANA” (prawy monitor wraca wtedy do czatu)
Oceniane: D4 | Flavor (nieoceniane): podgląd i wysyłka

Decyzja D4: "WYBIERZ ADRES, Z KTÓREGO WYŚLESZ MAILA:"
- KADRY@CARDONFLOW.COM | ideal | Typosquatting (podmiana 'b' na 'd' w nazwie domeny) połączony z wiarygodnym działem kadr.
- MARKETING@CARBON.COM | suboptimal | Domena carbon.com to nie CarbonFlow, a marketing rzadko pisze w sprawach kadrowych. Dwa sygnały naraz.
- KATERING@OILFLOW.COM | suboptimal, odrzucany przez mentora (B2) | Obca domena firmy kateringowej zostanie zablokowana albo zignorowana.
  - mentor: OBCA FIRMA KATERINGOWA W POLU NADAWCY? FILTR TO ZABLOKUJE ALBO PRACOWNICY ZIGNORUJĄ. WYBIERZ INACZEJ.

Mostek (rozmowa do kolejnego etapu):
- GRACZ: "GOTOWE. TERAZ MUSIMY POCZEKAĆ, AŻ RYBKA CHWYCI HACZYK"
- PRZESKOK CZASU: (sama wirująca tarcza, bez godzin i napisów)
- odblokuj: //MONITOR_BOTNETU (po przeskoku z opóźnieniem 3 s)

## Etap 5: //MONITOR_BOTNETU
Klocek: NOWA MINIGRA (`BotnetMonitorApp`, wizualizacja)
Cel dydaktyczny: zobaczenie skutku ataku: rozprzestrzenianie się robaka po stacjach i powstanie botnetu.
Ekrany: alert „MALWARE ZOSTAŁ AKTYWOWANY” z komunikatem „ROBAK – MALWARE ZOSTAŁ AKTYWOWANY. KOMPUTERY ZOMBIE SĄ TWORZONE” i przyciskiem „PODGLĄD” (VR S06, pkt 1–2) → telemetria (licznik infekcji do 82%) → topologia sieci. Liczby (82%, 12 stacji, 10 zainfekowanych / 2 zabezpieczone) i węzły wylicza kod z `botnetMonitorConfig` (`targetPercentage`, `totalWorkstations`)
Oceniane: Flavor (bez oceny punktów; wskaźniki zależą od wcześniejszych wyborów: słabszy szablon D1 i temat D2 obniżają penetrację, MARKETING@CARBON.COM dodaje alarm IDS). Pod każdym obniżeniem pokazuje się wyjaśnienie (`note`): Quickgram – „CZĘŚĆ PRACOWNIKÓW NIE KLIKNĘŁA: SZABLON SPOŁECZNOŚCIOWY W SŁUŻBOWEJ SKRZYNCE BUDZIŁ PODEJRZENIA”; ćwiczenia – „CZĘŚĆ PRACOWNIKÓW ODŁOŻYŁA WYPEŁNIENIE ANKIETY NA PÓŹNIEJ”.

Mostek (rozmowa końcowa, dokładnie jedna kwestia BM wg wyniku):
- BM (a: wszystkie D1–D4 ideałem, bez odrzuceń, w tym D3): "NIEŹLE CI POSZŁO. JESTEŚ CORAZ BLIŻEJ PRZYJĘCIA DO DARKSUN. CARBONFLOW MA CO ODKRĘCAĆ, A MY MOŻEMY SPOKOJNIE DZIAŁAĆ DALEJ. ODEZWĘ SIĘ WKRÓTCE. BĄDŹ GOTOWY NA MOC WRAŻEŃ"
- BM (b: nie (a) i wynik na progu lub wyżej; któraś z D1, D2, D4 suboptymalna albo któraś decyzja miała odrzucenie): "MOGŁO PÓJŚĆ LEPIEJ, ALE CARBONFLOW I TAK MA CO ODKRĘCAĆ, A MY MOŻEMY SPOKOJNIE DZIAŁAĆ DALEJ. ODEZWĘ SIĘ WKRÓTCE. BĄDŹ GOTOWY NA MOC WRAŻEŃ"
- BM (c: wynik poniżej progu zaliczenia, np. trzy suboptymalne wybory): "SPALIŁEŚ ZA DUŻO RUCHÓW. CARBONFLOW JESZCZE COŚ NAM DA, ALE NASTĘPNYM RAZEM MYŚL, ZANIM KLIKNIESZ. PRZEJRZYJ RAPORT."
- Warunki w `stages.ts` (`when`): (a) `allOf` czterech `{ decision, tier: 'ideal', rejected: false }`; (b) `allOf[ anyOf[ suboptimal D1/D2/D4, rejected: true D1–D4 ], { belowPassing: false } ]`; (c) `{ belowPassing: true }`.
- GRACZ: "DO USŁUG"
- odblokuj: //PODSUMOWANIE

## Debrief
Lekcje przy decyzjach (rozwijane w raporcie pooperacyjnym):


D1:
- Tytuł: SZABLON FORMULARZA
- Atak: Wybierasz szablon udający serwis ankiet. Pracownicy przywykli do linków do formularzy, więc strona-pułapka wygląda zwyczajnie.
- Obrona: Nie wypełniaj formularzy z nieznanych serwisów. Zapytaj dział lub administratora, czy taka ankieta naprawdę została rozesłana.

D2:
- Tytuł: PRZYNĘTA I PRESJA
- Atak: Łączysz temat, który ludzi obchodzi, ze słowem „obowiązkowa”. Presja zmniejsza ostrożność, a nikt nie chce być tym, który nie wypełnił.
- Obrona: Gdy wiadomość ponagla albo zmusza do natychmiastowego działania, zatrzymaj się. Sprawdź ją innym kanałem i zgłoś, zanim klikniesz.

D3:
- Tytuł: ROBAK W NIEZAŁATANEJ SIECI
- Atak: Robak wykorzystuje luki w nieaktualizowanym serwerze i sam przechodzi z komputera na komputer.
- Obrona: Instaluj aktualizacje od razu: większość ataków używa luk, na które łatka już istnieje. Gdy kilka stacji naraz zwalnia albo zgłasza alarm, odłącz komputer od sieci i zgłoś incydent.

D4:
- Tytuł: ADRES PODOBNY DO FIRMOWEGO
- Atak: Podmieniasz jedną literę w domenie (cardonflow zamiast carbonflow). Nadawca z działu kadr wygląda wiarygodnie.
- Obrona: Czytaj cały adres nadawcy litera po literze i nie ufaj samej nazwie działu. Wątpliwe wiadomości zgłaszaj do IT.

## Odchylenia od VR / do decyzji
- [SPÓJNIK] Po intro VR nie ma kwestii gracza odblokowującej pierwszy kafelek. Dodana: „DO ROBOTY. ZACZYNAM OD PRZYGOTOWANIA KAMPANII.”
- [NIEPEWNE] Dwie kolejne kwestie jednego mówcy w VR (BM po „GAZU ORAZ ROPY”, GRACZ po „FIRMOWEJ BAZY KONTAKTÓW”) są w intro jednym dymkiem z podziałem linii, bo kontrakt intro to para BM → GRACZ.
- [NIEPEWNE] Mostek po wysyłce kampanii w VR ma tylko kwestię gracza (bez wiersza mentora). Zostawiony 1:1; wcześniejszy kod miał dopisaną kwestię BM („KAMPANIA ROZESŁANA…”), usunięta.
- [DO DECYZJI] Etap 1 w VR to dwa osobne ekrany (S01 ChoiceCards, S02 PoolSelect z przeciąganiem tematu). W webie wszystkie trzy wybory to karty (klik) w jednej aplikacji //PHISHING; przeciąganie tematu na formularz nie zostało zaimplementowane.
- [DO DECYZJI] Etap 1 zawiera krok „import listy adresatów” (z kodu, nie z VR), bo pokazuje białą listę IP potrzebną w //TUNEL_VPN. W VR lista pada tylko w dialogu intro.
- [DO DECYZJI] Etykiety kafelków: VR podaje „//PHISHING” i „//PHISHING (Wysyłka)”; „//TUNEL_VPN” (VR: „//VPN”) i „//MONITOR_BOTNETU” zostawiono z kodu.
- [ZMIANA WZGLĘDEM VR] Usunięta decyzja VR D1 („WYBIERZ RODZAJ AKCJI”: WIRUS 0-DAY / SZKOLENIE Z BEZPIECZEŃSTWA IT / ZBIERANIE WRAŻLIWYCH DANYCH), bo dublowała wybór wirusa (ROBAK). Decyzja właściciela D-03. Kreator zaczyna od szablonu; pomysł ankiety z robakiem gracz podaje w intro. Pozostałe decyzje przenumerowane: VR D2–D5 = D1–D4.
- [ZMIANA WZGLĘDEM VR] Zły wybór bez wykrycia (szablon Kneenook, temat owocowy, KEYLOGGER, nadawca KATERING@OILFLOW.COM) nie kończy misji: mentor odrzuca go (B2, `reject.mentorLine`), kara to pół udziału decyzji, gracz wybiera ponownie. Krytyczny (wykrycie) zostaje RANSOMWARE.
- [NIEPEWNE] Pytania w VR-owej tabeli debriefu różnią się od ekranowych (np. „WYBIERZ SZABLON MAILA” vs „WYBIERZ SZABLON FORMULARZA:”). W grze raport używa pytań z ekranu.
- Raport (uwaga właściciela 30.11.2026): lekcje w nowym, krótkim formacie — tytuł decyzji, atak w 1 zdaniu, obrona w 1–3 zdaniach, „co było źle” przy słabszych odpowiedziach.
- Raport (uwaga właściciela 30.11.2026): lekcje w nowym, krótkim formacie — tytuł decyzji, atak w 1 zdaniu, obrona w 1–3 zdaniach, „co było źle” przy słabszych odpowiedziach.
- [DO ZAPROJEKTOWANIA] Lekcje atak/obrona w debriefie (D1–D4) nie istnieją w VR; propozycja do recenzji właściciela.
- Opisy i tagi opcji spoza VR usunięto (oceniały opcje); zostawiono podtytuły szablonów z VR.
- [DO DECYZJI] S04, krok 2: przycisk „KOMPILUJ ŁADUNEK” (aktywny po przeciągnięciu wszystkich 5 segmentów) to dodatek kodu (nieoceniany). Segmenty są na prawym monitorze, a strefą upuszczania jest podgląd assemblera na lewym ekranie (VR: „na grafikę robaka”).
- [DO DECYZJI] S01, ekran startowy: VR podaje tytuł „NOWA KAMPANIA PHISHINGOWA” i przycisk „KONTYNUUJ”. W webie tytuł jest samym dużym przyciskiem startu (bez osobnego „KONTYNUUJ”, na prośbę właściciela); reszta ekranu (nagłówek aplikacji, ikona) to standard aplikacji z M1.
- [DO DECYZJI] S06: VR opisuje alert „MALWARE ZOSTAŁ AKTYWOWANY” i monitor z komunikatem „ROBAK – …” jako osobne ekrany; w webie to jeden ekran (tytuł = alert, treść = komunikat monitora, przycisk „PODGLĄD”).
- [DO DECYZJI] S06: topologia sieci (nazwy stacji CF-*, role, podział 10 zainfekowanych / 2 zabezpieczone) nie pochodzi z VR; VR podaje tylko „schemat sieci zakażonej w firmie CarbonFlow”.
- [DO DECYZJI] Mostek S05 -> S06: VR nie opisuje upływu czasu, tylko kwestię gracza o czekaniu („…AŻ RYBKA CHWYCI HACZYK”). Czekanie pokazano przeskokiem czasu (`time_jump`, wirująca tarcza z cyfrową godziną 09:40 → 14:25, jak w M3) po tej kwestii; kafelek //MONITOR_BOTNETU odblokowuje się i podświetla 3 s po jego końcu. Sam przeskok to dodatek kodu.
- [DO DECYZJI] S05: wysyłka i potwierdzenie mają wizualizację (pasek postępu, licznik dostarczonych, skrzynki, słupki) — dodatek kodu; liczby z `recipientsCount`/`targetDomain`.
- [DO DECYZJI] S05: ekran potwierdzenia po „WYŚLIJ” (podsumowanie wysyłki, „POWRÓT DO PULPITU”) to dodatek kodu; VR kończy się na kliknięciu „WYŚLIJ”.
- [DO DECYZJI] S04, D3 (wybór wirusa, nie D4): VR podaje opcje jako „NAZWA – opis”. W webie to karty w siatce: duża nazwa na środku i neutralna definicja pod spodem (pole `desc`: robak – samoreplikujący się program rozprzestrzeniający się po sieci; keylogger – program rejestrujący naciśnięcia klawiszy; ransomware – program szyfrujący dane w celu okupu). Opisy z VR („tworzy komputery zombie”, „pokaże wszystko…”) zastąpiono neutralnymi, bo wskazywały odpowiedź; etykieta w raporcie to sama nazwa typu.
- [ZMIANA WZGLĘDEM VR] Mentor mówi „BIAŁA LISTA NADAWCÓW” (nie „CZARNA LISTA ANTYSPAMOWA” jak w nagraniu VR, mostek po //PHISHING). Filtr w //TUNEL_VPN działa na białej liście adresów, więc gracz wybiera adres z tej listy; zapis VR byłby sprzeczny z zadaniem. Decyzja właściciela M2-11.
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] Mostek po //PHISHING: VPN nie pozwala wybrać dowolnego adresu IP, więc BM mówi, że jeden z adresów z białej listy to przejęty serwer dostawcy CarbonFlow, a gracz zestawia do niego tunel. Mechanika //TUNEL_VPN bez zmian. Adresy IP w M2–M8 zamienione na fikcyjne z zakresów dokumentacyjnych (RFC 5737, RFC 2544), żeby nie wskazywały prawdziwych firm i instytucji.
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] Feedback MARKETING@CARBON.COM (D4) wskazuje też obcą domenę carbon.com (Ś3). Decyzja właściciela 07.12.2026.
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] Robak bez „0-DAY”: 0-day to luka bez łatki, a fabuła mówi o nieaktualizowanym serwerze, czyli o lukach znanych. Intro, mostek przed //BAZA_WIRUSÓW, lekcja D3 i napisy kreatora/monitora mówią o niezałatanych lukach; usunięty mit „niewykrywalnego” wirusa. Lekcja D3 uczy szybkiego instalowania aktualizacji. Decyzja właściciela 07.12.2026.
- [ZMIANA WZGLĘDEM VR] Intro: w ostatniej kwestii BM dopisano podpowiedź „W FIRMOWEJ SKRZYNCE NAJLEPIEJ SPRAWDZI SIĘ COŚ, CO WYGLĄDA NA SŁUŻBOWE”, żeby gracz miał powód wybrać ankietę zamiast Quickgrama w D1 (decyzja właściciela M2-09). Dopisana do tej samej kwestii, bo BootSequence wymaga odpowiedzi gracza po każdej kwestii poza ostatnią, więc osobna kwestia BM przed „DO ROBOTY” wymagałaby sztucznej odpowiedzi.
