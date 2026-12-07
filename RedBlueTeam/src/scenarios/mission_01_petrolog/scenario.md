# Misja 1: PetroLog
- id: mission-1-petrolog
- firma: PetroLog
- nagroda: 2.52 BTC
- kolor: #00FF66
- data fabularna: 14.01.2025
- ocenianych decyzji: 4

## Intro (dialog z BYTE_MASTER)
- BM: DOSTAŁEM TWOJĄ WIADOMOŚĆ. A WIĘC CHCESZ DO NAS DOŁĄCZYĆ.
- GRACZ: TAK, MAM INFORMACJE, ILE DOBREGO WASZA GRUPA ROBI W SIECI. ZNAM SIĘ NA CYBERBEZPIECZEŃSTWIE, UMIEM ZDOBYWAĆ DANE NIEDOSTĘPNE DLA INNYCH. MOŻE SIĘ PRZYDAM?
- BM: DARKSUN TO NIE ZABAWA. WYKRADAMY INFORMACJE NAJLEPIEJ STRZEŻONYCH FIRM I NIE BIERZEMY JEŃCÓW. MUSISZ BYĆ W PEŁNEJ GOTOWOŚCI.
- GRACZ: JESTEM. W KOŃCU DZIAŁACIE W SŁUŻBIE NAS WSZYSTKICH.
- BM: ZGADZA SIĘ, LUBIMY PSUĆ PLANY TYM, KTÓRZY MYŚLĄ, ŻE SĄ PANAMI TEGO ŚWIATA. ZANIM JEDNAK PRZYJMIEMY CIĘ W SWOJE SZEREGI, MUSISZ SIĘ WYKAZAĆ. TAK SIĘ SKŁADA, ŻE MAM DLA CIEBIE IDEALNE ZADANIE.
- GRACZ: OK, PRZYJMUJĘ WYZWANIE.
- BM: FREEVOLT - MÓWI CI TO COŚ?
- GRACZ: NIE ZA WIELE.
- BM: NO WŁAŚNIE. TO TECHNOLOGIA, KTÓRA POZWOLIŁABY LUDZIOM NA DARMOWY I NIESKOŃCZONY DOSTĘP DO ENERGII. JAK SIĘ DOMYŚLASZ, JEST TO SPRZECZNE Z INTERESAMI WIELKICH KONCERNÓW ENERGETYCZNYCH, KTÓRE WESZŁY W POSIADANIE CAŁEJ DOKUMENTACJI I PILNIE STRZEGĄ, ŻEBY NIKT SIĘ O NIEJ NIE DOWIEDZIAŁ.
- GRACZ: CZYLI MAM WYKRAŚĆ TE DANE?
- BM: DOKŁADNIE, A PRZY OKAZJI MOŻESZ NA TYM NIEŹLE ZAROBIĆ. POTRAKTUJ TO JAKO ZACHĘTĘ DO DZIAŁANIA.
- GRACZ: BRZMI JAK PLAN. TO OD CZEGO ZACZYNAMY?
- BM: PETROLOG. TO FIRMA LOGISTYCZNA, DZIĘKI KTÓREJ POZNAMY DOKŁADNY ŁAŃCUCH DOSTAW I NAZWY FIRM POSIADAJĄCYCH INFORMACJE O FREEVOLT. TO POZWOLI NAM ZAPLANOWAĆ DALSZE RUCHY.
- GRACZ (Wariant A): Z MOJEGO DOŚWIADCZENIA WYNIKA, ŻE NAJSŁABSZYM OGNIWEM SĄ LUDZIE. SPRAWDZĘ PRACOWNIKÓW FIRMY I ZOBACZĘ, KOGO MOŻNA NAJŁATWIEJ ZHAKOWAĆ.
- GRACZ (Wariant B): PRZEJMĘ ICH SOCIAL MEDIA I STWORZĘ WIRUSA, KTÓRY PRZECHWYCI POTRZEBNE DANE.
- BM: BIERZ SIĘ DO PRACY I CZEKAM NA WIADOMOŚĆ.

## Etap 1: //BAZA_CELU: PETROLOG
Klocek: NOWA MINIGRA (Rozpoznanie celu w 3 krokach: Poznaj → Zbadaj → Zdecyduj)
Cel dydaktyczny: gracz sam sprawdza, które miejsca w firmie są dobrze chronione, a które słabe, i na tej podstawie wybiera drogę ataku (podstępny mail vs atak na serwery vs włamanie do budynku). Język prosty, bez żargonu — termin „spear-phishing” pada dopiero po trafnej decyzji, jako wyjaśnienie.
Ekrany (kolejno, oddzielone ekranem ładowania, bez cofania):
1. POZNAJ CEL — 3 zaszyfrowane karty z odprawy VR, odkrywane kliknięciem: „MAJĄ DOKUMENTY O FREEVOLT”, „PRACUJE TAM 150 OSÓB”, „PRACOWNICY DUŻO PUBLIKUJĄ W SIECI”. Dalej po odkryciu wszystkich trzech.
2. ZBADAJ FIRMĘ — plan firmy z 4 miejscami: Budynek centrali, Serwerownia, Dział sprzedaży, Księgowość. Każde miejsce to 2 krótkie zdania obserwacji i pytanie „Słaby punkt czy dobrze chronione?”. Trafna ocena dopisuje trop do notatnika (notatnik śledczy zajmuje prawy monitor od tego kroku do końca etapu, zamiast czatu); nietrafna pokazuje naprowadzenie i pozwala ocenić ponownie. Dalej po ocenieniu wszystkich 4 miejsc. Bez imion pracowników (gracz pozna je w etapie 2).
   - Budynek centrali: chronione (karty wejściowe, ochrona, kamery).
   - Serwerownia: chronione (zewnętrzna ochrona 24/7 widzi każdy atak na sieć).
   - Dział sprzedaży: chronione (sprawdzają każdego nowego klienta).
   - Księgowość: słaby punkt (pośpiech, dziesiątki faktur w załącznikach, nikt nie sprawdza nadawcy maila).
3. ZDECYDUJ — notatnik z tropami gracza + 3 drogi ataku: „Zaatakować serwery firmy”, „Włamać się do budynku”, „Wysłać podstępnego maila do pracownika”. Nietrafny wybór odsyła do konkretnego tropu z notatnika: trop miga w notatniku na prawym monitorze, a komunikat mówi, gdzie go szukać.
Flavor (nieoceniane): trafny wybór (podstępny mail) odblokowuje przycisk przejścia do kolejnego etapu; pozostałe opcje pokazują ostrzeżenie DarkSun i pozwalają wybrać ponownie.

Mostek (rozmowa do kolejnego etapu):
- BM: "150 OSÓB TO SPORO. ZACZNIJ OD WYSZUKANIA PRACOWNIKÓW PETROLOG W SIECI."
- GRACZ: "SPRAWDZĘ, CZY KTOŚ Z NICH MA PUBLICZNE PROFILE W MEDIACH SPOŁECZNOŚCIOWYCH."
- odblokuj: //WYSZUKIWARKA: OSINT

## Etap 2: //WYSZUKIWARKA: OSINT
Klocek: NOWA MINIGRA (Wyszukiwarka OSINT i selekcja celu)
Cel dydaktyczny: weryfikacja dostępności profili pracowników i wybór ofiary z publicznym profilem (bramka logiczna).
Ekrany: wyszukiwanie frazy "PETROLOG PRACOWNICY" → wyniki (Marcelina Sojka vs Anita Klimek). Kliknięcie karty tylko ją zaznacza; wybór zatwierdza osobny przycisk „ZATWIERDŹ WYBÓR CELU” (tak samo dla obu profili). Zatwierdzenie Anity Klimek pokazuje komunikat „DOBRY WYBÓR!” z uzasadnieniem i przycisk przejścia dalej. Zatwierdzenie Marceliny Sojki wyzwala komunikat błędu z wyraźną wskazówką edukacyjną T2 (dlaczego profil prywatny stanowi skuteczną barierę przed białym wywiadem OSINT).
Flavor (nieoceniane): selekcja celu z publicznym profilem (bramka OSINT)

Mostek (rozmowa do kolejnego etapu):
- BM: "ANITA KLIMEK Z DZIAŁU KSIĘGOWOŚCI. JEJ PROFIL JEST CAŁKOWICIE PUBLICZNY. PRZEŚWIETL JEJ MEDIA SPOŁECZNOŚCIOWE."
- GRACZ: "PRZEANALIZUJĘ JEJ WPISY I ZBIORĘ INFORMACJE POTRZEBNE DO ATAKU."
- odblokuj: //SOCIAL_MEDIA

## Etap 3: //SOCIAL_MEDIA
Klocek: NOWA MINIGRA (Symulator platform społecznościowych i aktywna dedukcja faktów)
Cel dydaktyczny: OSINT na portalach społecznościowych, wyciąganie poprawnych wniosków wywiadowczych pod presją Wskaźnika Precyzji Wywiadu (Intel Precision Meter, min. 70%).
Ekrany:
1. PROFILE — 3 grafiki platform (Kneenook → Quickgram → Joinin), odblokowywane po kolei: następna dopiero po przejrzeniu wszystkich wpisów poprzedniej. Notatnik z 8 polami na fakty zajmuje prawy monitor przez cały etap (zamiast czatu), więc ekran platform mieści się bez przewijania.
2. Wejście w platformę (krótkie ładowanie) → wpisy jeden po drugim (11 wpisów łącznie), każdy z miejscem na grafikę. Pod wpisem aktywna dedukcja (pytanie: „Jaki fakt wywiadowczy wynika z tego wpisu?” + 3 kafle wyboru: 1 poprawny, 2 zmyłki; kolejność kafli losowana przy każdym podejściu, żeby przy powtórce trzeba było czytać). „Następny wpis” odblokowuje się po trafnej odpowiedzi; po ostatnim wpisie powrót do ekranu profili.
Spadek precyzji poniżej 70% pokazuje ekran ostrzegawczy z przyciskiem resetu (powrót do ekranu profili, postęp od zera).
Układ wpisu: po lewej wpis jak w aplikacji platformy (kwadratowe zdjęcie, format Instagrama), po prawej osobny panel analizy (pytanie, odpowiedzi, przejście dalej).
Grafiki: `assets/social/<id>.png` — id platformy (kneenook, quickgram, joinin) albo id wpisu (kn_1…ji_3); grafiki wpisów kwadratowe (1:1).
Flavor (nieoceniane): zebranie wszystkich 8 wymaganych faktów przy precyzji ≥ 70% odblokowuje przycisk przejścia do kreatora spear-phishingu.

Mostek (rozmowa do kolejnego etapu):
- BM: "MAMY KOMPLET INFORMACJI O OFIERZE. ANITA JEST ZAPALONĄ BIEGACZKĄ DŁUGODYSTANSOWĄ I SZUKA PORAD TRENINGOWYCH. CZAS NA PRZYGOTOWANIE STRONY-PUŁAPKI."
- GRACZ: "STWORZĘ STRONĘ-PUŁAPKĘ SKROJONĄ IDEALNIE POD JEJ ZAINTERESOWANIA."
- odblokuj: //KREATOR_STRONY

## Etap 4: //KREATOR_STRONY
Klocek: NOWA MINIGRA (Kreator fałszywej witryny z podglądem na żywo)
Cel dydaktyczny: dobór domeny pułapki, wiarygodnego załącznika oraz wstrzyknięcie złośliwego kodu do przycisku pobierania z podglądem na żywo.
Ekrany: D1 (domena) → D2 (przynęta) → Flavor (wstrzyknięcie wirusa metodą drag-and-drop do przycisku na podglądzie strony) → podsumowanie strony
Oceniane: D1, D2  |  Flavor (nieoceniane): przeciągnięcie ładunku malware

Decyzja D1: "OSZUKAĆ OFIARĘ – WYBIERZ ADRES STRONY, KTÓRY MOŻE JĄ ZAINTERESOWAĆ"
- DALEKBIEG.INFO | ideal | Bezpośrednie odwołanie do pasji do biegów długodystansowych i poszukiwania porad przez ofiarę.
- MUFINA.ORG.PL | suboptimal | Anita szukała porad do biegania, a nie przepisów, więc kulinarna przynęta jej nie zainteresuje.
- MEDIKARZ.IQ | suboptimal (odrzucone przez mentora: „MEDYCYNA? ANITA NIE SZUKA LEKARZA, TYLKO PORAD DO SWOJEJ PASJI…”, gracz wybiera ponownie) | Anita nie szuka porad lekarskich, więc portal medyczny jej nie przyciągnie.

Decyzja D2: "OSZUKAĆ OFIARĘ – WYBIERZ PLIK, KTÓRY OFIARA BĘDZIE MOGŁA POBRAĆ ZE STRONY. NIECH BĘDZIE ZACHĘCAJĄCY."
(Drzewo decyzyjne – zestaw opcji dopasowany do domeny wybranej w D1)

Wariant dla DALEKBIEG.INFO (portal biegowy):
- PORADNIK DLA BIEGACZY DŁUGODYSTANSOWYCH - 10 PORAD JAK POPRAWIĆ SWÓJ WYNIK | ideal | Precyzyjna odpowiedź na publiczne zapytanie Anity z portalu Joinin.
- TAPETY DLA BIEGACZY NA TELEFON | suboptimal | Tapety nie odpowiadają na pytanie Anity o porady treningowe, więc kuszą słabo.
- KOD ŹRÓDŁOWY STRONY | suboptimal (odrzucone przez mentora: „KOD ŹRÓDŁOWY? ANITA NIE BĘDZIE PRZEGLĄDAĆ SZABLONU STRONY…”, gracz wybiera ponownie) | Księgowa szuka porad, a nie kodu strony. Nikt nie pobierze takiego pliku.

Wariant dla MUFINA.ORG.PL (serwis kulinarny z muffinkami):
- PORADNIK KULINARNY - 10 SPRAWDZONYCH PRZEPISÓW NA DOMOWE MUFFINKI | ideal | Trafny dobór pliku dla serwisu kulinarnego – merytoryczny e-book z przepisami nawiązuje do pasji pieczenia ciast i wzbudza zaufanie.
- TAPETY ZE SŁODKIMI MUFFINKAMI NA TELEFON | suboptimal | Same zdjęcia babeczek nie dają nic praktycznego, więc plik kusi słabo.
- KOD ŹRÓDŁOWY BLOGA KULINARNEGO | suboptimal (odrzucone przez mentora: „KOD ŹRÓDŁOWY BLOGA? OFIARA NIE POBIERA SZABLONÓW, TYLKO COŚ DO UŻYCIA…”, gracz wybiera ponownie) | Miłośniczka wypieków chce przepisów, a nie szablonu strony.

Mostek (rozmowa do kolejnego etapu):
- BM: "STRONA-PUŁAPKA JEST GOTOWA I ZAWIRUSOWANA. TERAZ MUSISZ PRZYGOTOWAĆ MAILA DO ANITY I WYBRAĆ TOŻSAMOŚĆ NADAWCY."
- GRACZ: "OTWIERAM KLIENTA POCZTY I PRZYGOTOWUJĘ KAMPANIĘ SPEAR-PHISHINGOWĄ."
- odblokuj: //WYSYŁANIE_MAILA

## Etap 5: //WYSYŁANIE_MAILA
Klocek: NOWA MINIGRA (Konfigurator i wysyłka wiadomości spear-phishing)
Cel dydaktyczny: dobór tożsamości współpracownika oraz domena-sobowtór (typosquatting) z podglądem wiadomości e-mail na żywo.
Ekrany: D3 (tożsamość nadawcy) → D4 (adres w domenie-sobowtórze) → podgląd i wysyłka maila
Oceniane: D3, D4

Decyzja D3: "WYBIERZ, KTO BĘDZIE NADAWCĄ WIADOMOŚCI. ANITA ZOBACZY TO IMIĘ W POLU „OD:”, WIĘC PODSZYJ SIĘ POD NAJBARDZIEJ WIARYGODNĄ OSOBĘ."
- JAKUB KWIATKOWSKI | ideal | Zaufany współpracownik z tego samego pokoju oraz partner z wieczornych biegów.
- PREZES BUCZEK | suboptimal | Prezes nie pisze do księgowej o takich sprawach, więc wiadomość wyda się podejrzana.
- TWÓJ SYNEK | suboptimal (odrzucone przez mentora: „DZIECKO NIE PISZE DO KSIĘGOWEJ MAILI Z WEWNĘTRZNEJ DOMENY…”, gracz wybiera ponownie) | Dziecko nie pisze na służbowy adres w PetroLog, więc Anita nie uzna wiadomości za wiarygodną.

Decyzja D4: "WYSŁAĆ MAILA – WYBIERZ ADRES EMAIL, Z KTÓREGO WYŚLESZ WIADOMOŚĆ."
- K.KWIATKOWSKI@PETR0LOG.COM | ideal | Fałszywa domena łudząco podobna do firmowej PetroLog (zero zamiast litery „o”): adres wygląda jak służbowy adres pracownika i usypia czujność ofiary.
- K.KWIATKOWSKI@HACK.COM | suboptimal | Domena HACK.COM nie ma nic wspólnego z PetroLog, więc uważna ofiara od razu to zauważy.
- K.KWIATKOWSKI@HACK.COM | suboptimal | Domena HACK.COM nie ma nic wspólnego z PetroLog, więc uważna ofiara od razu to zauważy.
- DARKSUN.JAKUB@GMAIL.COM | suboptimal (odrzucone przez mentora, bez karty „wykryty”) | Gmail z nazwą grupy hakerskiej nie wygląda na służbowy adres i od razu zwróci uwagę ofiary.

Adresy dla PREZES BUCZEK (D3 = suboptimal, te same poziomy):
- P.BUCZEK@PETR0LOG.COM | ideal | Fałszywa domena łudząco podobna do firmowej PetroLog (zero zamiast litery „o”) – adres wygląda jak służbowy adres prezesa.
- P.BUCZEK@HACK.COM | suboptimal | Prezes nie pisze z obcej domeny HACK.COM, więc adres zdradza podróbkę.
- DARKSUN.BUCZEK@GMAIL.COM | suboptimal (odrzucone przez mentora: „PREZES PISZE Z FIRMOWEJ POCZTY, A NIE Z GMAILA POD NAZWĄ GRUPY HAKERSKIEJ…”, bez karty „wykryty”) | Prezes nie pisze z Gmaila pod nazwą grupy hakerskiej, więc Anita od razu nabierze podejrzeń.

Podpowiedź w raporcie (D4): dla JAKUB KWIATKOWSKI „K.KWIATKOWSKI@PETR0LOG.COM”, dla PREZES BUCZEK „P.BUCZEK@PETR0LOG.COM”.

Mostek (rozmowa do kolejnego etapu):
- BM: "MAIL ZOSTAŁ WYSŁANY DO ANITY KLIMEK. PRZEŁĄCZ SIĘ NA MONITOR OFIARY I SPRAWDŹ, CZY POŁKNIE PRZYNĘTĘ."
- GRACZ: "PODGLĄDAM JEJ SKRZYNKĘ I RUCH W SIECI."
- odblokuj: //MONITOR_OFIARY

## Etap 6: //MONITOR_OFIARY
Klocek: NOWA MINIGRA (Symulacja reakcji ofiary i eksfiltracja)
Cel dydaktyczny: obserwacja łańcucha infekcji (klikanie w link, pobranie złośliwego pliku, przejęcie sieci).
Ekrany: poczta Anity → przeglądarka dalekbieg.info → infekcja i mapa sieci PetroLog
Flavor (nieoceniane): egzekucja ataku i przejęcie dokumentacji Freevolt

Mostek (rozmowa do kolejnego etapu):
- BM (wszystkie decyzje ideal): "DOSKONAŁA ROBOTA! OFIARA POBRAŁA PLIK, A MY MAMY DOSTĘP DO WEWNĘTRZNEJ SIECI PETROLOG. DANE O ŁAŃCUCHU DOSTAW FREEVOLT SĄ NASZE. ZASŁUŻYŁEŚ NA SWOJĄ DOLĘ W BITCOINACH."
- BM (dowolna decyzja poniżej ideału): "UDAŁO SIĘ, ALE NIE IDEALNIE. OFIARA POBRAŁA PLIK, A MY MAMY DOSTĘP DO SIECI PETROLOG. DANE O ŁAŃCUCHU DOSTAW FREEVOLT SĄ NASZE. W RAPORCIE SPRAWDŹ, CO MOGŁO PÓJŚĆ LEPIEJ."
- GRACZ: "DZIĘKI. CZAS NA ANALIZĘ WYNIKÓW I RAPORT POOPERACYJNY."
- odblokuj: //PODSUMOWANIE

## Debrief
Lekcje przy decyzjach (rozwijane w raporcie pooperacyjnym):

D1:
- Atak: Zakładasz stronę o bieganiu, bo Anita sama szuka takich porad. Wygląda jak zwykły blog, więc nie budzi podejrzeń.
- Obrona: Przed kliknięciem najedź kursorem na link i sprawdź adres. Porad szukaj sam w wyszukiwarce lub na znanych serwisach, a nie przez link z maila. Kłódka w pasku adresu oznacza tylko szyfrowane połączenie, strony oszustów też ją mają.

D2:
- Atak: Dajesz plik, o który Anita sama prosiła na portalu Joinin. Kto dostaje dokładnie to, czego szukał, rzadko pyta, skąd plik pochodzi.
- Obrona: Nie pobieraj plików z nieznanych stron na komputer służbowy. Włącz pokazywanie rozszerzeń plików: poradnik, który kończy się na .exe, to program, nie dokument. Pamiętaj, że twoje publiczne wpisy czyta też atakujący.

D3:
- Atak: Podszywasz się pod Kubę, kolegę z pokoju, z którym Anita biega po pracy. Wiadomości od „swoich” zwykle się nie sprawdza.
- Obrona: Jeśli znajomy wysyła dziwny link, zapytaj go innym kanałem (telefon, rozmowa przy biurku), czy to on. Nie odpisuj na podejrzany mail.

D4:
- Atak: Rejestrujesz adres PETR0LOG.COM z zerem zamiast litery „o”. Na pierwszy rzut oka wygląda jak firmowy, więc mail od „kolegi” nie budzi podejrzeń.
- Obrona: Czytaj adres nadawcy znak po znaku. Sygnałem jest domena różna od firmowej choćby jedną literą lub cyfrą, ale też inicjał, który nie pasuje do imienia nadawcy. Wtedy nie klikaj i zgłoś mail do IT.

Baza wiedzy (kurs Moodle, poza paczką SCORM): `docs/moodle-baza-wiedzy.md`.

## Odchylenia od VR
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] //MONITOR_OFIARY (Ś1): po „OFIARA KLIKA POBIERZ” nowy krok „EKSPLORATOR PLIKÓW // POBRANE”: plik wygląda jak dokument/obraz (np. `PORADNIK_BIEGACZA.pdf`, ikona PDF), a komunikat ujawnia pełną nazwę `PORADNIK_BIEGACZA.pdf.exe` (Windows ukrywa znane rozszerzenia); infekcja rusza po „OFIARA OTWIERA PLIK”. Pobranie samo nie zaraża. Obrona D2: dopisane zdanie o pokazywaniu rozszerzeń. Teksty do akceptacji właściciela.
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] Raport (N1, S1): obrona D4 mówi też o inicjale, który nie pasuje do imienia nadawcy; obrona D1 dopisuje, że kłódka w pasku adresu oznacza tylko szyfrowane połączenie. Teksty zatwierdzone przez właściciela.
- D3: polecenie przeredagowane (w VR: „WYSŁAĆ MAILA – WYŚLIJ MAILA DO SWOJEJ OFIARY. PODSZYJ SIĘ POD NAJBARDZIEJ WIARYGODNĄ OSOBĘ.”), bo nie mówiło wprost, że gracz wybiera nadawcę wiadomości.
- Raport (uwaga właściciela 30.11.2026): lekcje w nowym, krótkim formacie — tytuł decyzji, atak w 1 zdaniu, obrona w 1–3 zdaniach, „co było źle” przy słabszych odpowiedziach.
