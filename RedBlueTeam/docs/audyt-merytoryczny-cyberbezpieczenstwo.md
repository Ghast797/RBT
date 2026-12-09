# Audyt merytoryczny HACKERS.OS: czy gra uczy prawdziwych rzeczy o cyberbezpieczeństwie

Data: 03.12.2026 · Zakres: misje M1–M7 (stan `main`, commit `beb6aa3`)

## Jak powstał ten raport

- Przeczytałem `scenario.md` każdej misji (M4 nie ma tego pliku, więc tam `data/mission4.json` i `stages.ts`), lekcje „Atak / Obrona” z `data/*.json` oraz teksty opcji, odrzuceń mentora i ekranów ze `stages.ts`.
- W przeglądarce (dev serwer, `?mission=N&dev=1`, ekran 1366×768) przeszedłem całą M1 od rozpoznania do raportu pooperacyjnego, a w M2, M3, M4 i M7 otworzyłem ekrany, na których pada teza techniczna (tunel VPN, aktywacja RAT, kreator ransomware, //SCAM). W M5 i M6 oceniałem teksty z danych, bez klikania w przeglądarce.
- Oceniam treść, nie interfejs. Punkt odniesienia: aktualna praktyka (CERT Polska, NIST SP 800-63B, wytyczne dot. ransomware, typowe kampanie phishingowe i smishingowe w Polsce).

Skala ważności:

- **WYSOKA**: gra albo raport przekazuje nieprawdę albo szkodliwy mit, który kursant może zastosować w pracy.
- **ŚREDNIA**: uproszczenie, które wprowadza w błąd, albo lekcja „Obrona” nie pasuje do pokazanego ataku.
- **NISKA**: realizm, spójność fabuły, drobne nieścisłości techniczne bez wpływu na wnioski.
- **SUGESTIA**: czego brakuje, choć dobrze pasowałoby do misji.

## Ocena ogólna

Kurs w większości uczy dobrych rzeczy, a rdzeń przekazu jest poprawny i zgodny z praktyką:

- sprawdzaj adres nadawcy i domenę znak po znaku (M1, M2, M5);
- zweryfikuj prośbę innym kanałem i oddzwoń na numer z firmowej książki, a nie na numer z ekranu (M1, M5);
- presja czasu i autorytet to narzędzia oszusta (M2, M4, M5);
- nie podłączaj znalezionego pendrive'a (M3);
- kopie zapasowe 3-2-1, nie płać okupu na własną rękę, angażuj CSIRT (M4);
- IT nigdy nie prosi o hasło ani kod, a kod SMS wpisuj tylko na stronie otwartej samodzielnie (M5, M7);
- czytaj kwotę i odbiorcę w SMS-ie autoryzacyjnym (M7);
- nagły brak zasięgu połączony z darmowym Wi-Fi to sygnał ataku (M6).

Format raportu pooperacyjnego (atak w 1 zdaniu, obrona w 1–3 zdaniach, „co było źle”) jest czytelny i działa w przeglądarce.

Znalazłem jednak **6 błędów o wysokiej wadze**. Przy każdym gra albo mentor mówi coś nieprawdziwego, a raport tego nie prostuje, więc kursant może wyjść z kursu z błędnym przekonaniem:

| # | Misja | W skrócie |
|---|---|---|
| W1 | M2 | VPN pozwala „wybrać” adres IP z białej listy nadawców i ominąć filtr antyspamowy |
| W2 | M2 | „0-day” mylony z niezałatanymi lukami; „antywirus go nie rozpozna”, a obrona to „aktualizuj” |
| W3 | M3 | „Dzięki archiwum ZIP antywirus nie znajdzie zagrożenia” |
| W4 | M4 | Klucz szyfrowania ransomware jako „hasło z menedżera haseł”; spacje i polskie znaki „psują” hasło; obrona nie dotyczy ataku |
| W5 | M6 | „Ludzie nie czytają regulaminu, więc akcja będzie praktycznie legalna”: mit prawny, którego raport nie obala |
| W6 | M7 | Mentor odrzuca SMS z wpłatą 1 zł jako „znany schemat”, a wzorcowy SMS to właśnie wpłata 1 zł |

Dalej: 11 uwag o średniej wadze, kilka niskich i lista sugestii. Każda uwaga ma propozycję poprawki. Teksty do raportu pooperacyjnego zgodnie z zasadą projektu pisze lub zatwierdza właściciel.

---

## Misja 1: PetroLog (OSINT i spear-phishing)

**Ocena: dobra.** Łańcuch ataku jest realistyczny: rozpoznanie, wybór ofiary z publicznym profilem, przynęta dopasowana do zainteresowań, podszycie pod znajomego z pokoju, domena z zerem zamiast „o”. Lekcje D3 (zapytaj znajomego innym kanałem) i D4 (czytaj adres znak po znaku, zgłoś do IT) są wzorcowe.

**Ś1 (ŚREDNIA): zainfekowanie przez samo pobranie „PDF-a”.** Na monitorze ofiary Anita klika „POBIERZ DARMOWY PORADNIK (PDF)”, a zaraz potem mamy dostęp do sieci. Nie ma kroku „otwiera plik”, nie widać też, że plik nie jest PDF-em. Kursant może wynieść jeden z dwóch błędnych wniosków: „pobranie wystarczy, żeby się zarazić” albo „PDF jest bezpieczny, bo to tylko dokument”.
*Gdzie:* `mission_01_petrolog/stages.ts:849` (`downloadButton`), etap //MONITOR_OFIARY; lekcja D2 w `data/mission1.json:225`.
*Poprawka:* pokazać plik jako `PORADNIK_BIEGACZA.pdf.exe` (albo PDF z ikoną, który po otwarciu prosi o „włączenie zawartości”) i dodać krok „Anita otwiera plik”. Do obrony D2 dopisać: „Sprawdź rozszerzenie pliku. Poradnik, który kończy się na .exe, .scr albo .js, to program, nie dokument”.

**Ś2 (ŚREDNIA): „brak wartości operacyjnej” przy wpisach prywatnych.** W //SOCIAL_MEDIA za poprawne uznano odpowiedzi „Brak wartości operacyjnej” przy remoncie domu, porannej kawie w biurze i wpisie motywacyjnym. Uczy to, że wpisy „lifestylowe” są nieszkodliwe. Tymczasem zdjęcie z biura potrafi pokazać identyfikator, ekran albo nazwę systemu, a wpis o remoncie daje pretekst do fałszywej faktury od „ekipy remontowej”. Kłóci się to z lekcją D2: „twoje publiczne wpisy czyta też atakujący”.
*Gdzie:* `mission_01_petrolog/stages.ts:316, 356, 482`.
*Poprawka:* zmienić etykietę na „Nieprzydatne w TYM ataku” i w feedbacku dodać pół zdania, np. „ale zdjęcie z biura może pokazać identyfikator lub ekran”.

**N1 (NISKA): adres K.KWIATKOWSKI dla Jakuba.** Nadawca podszywa się pod „Jakuba Kwiatkowskiego”, a adres to `k.kwiatkowski@petr0log.com`. W firmie z adresami `a.klimek@` Jakub miałby `j.kwiatkowski@`. Można to poprawić albo, lepiej, wykorzystać jako drugi sygnał ostrzegawczy w lekcji D4 („inicjał się nie zgadza”).
*Gdzie:* `mission_01_petrolog/stages.ts` (`victimMonitorConfig.senderEmail`, adresy w D4).

**N2 (NISKA): pomieszane tropy etapu 1.** Księgowość jest „słabym punktem”, bo otwiera faktury w załącznikach bez sprawdzania nadawcy, ale atak idzie przez prywatne bieganie, a nie przez fałszywą fakturę. Nie jest to błąd, ale tropu o fakturach nikt potem nie wykorzystuje. Można dopisać jedno zdanie w lekcji D3 albo w książce Moodle: „Fałszywa faktura od dostawcy to najczęstszy atak na księgowość”.

**SUGESTIA (S1): kłódka HTTPS.** Pułapka `dalekbieg.info` ma w pasku kłódkę i plakietkę „SSL SECURE 256-BIT” (`minigames/WebsitePreview.tsx:306`). To dobra okazja, żeby rozbić mit „kłódka = bezpieczna strona”. Żadna lekcja w M1–M7 tego nie mówi. Proponuję zdanie w obronie D1: „Kłódka oznacza tylko szyfrowane połączenie. Strony oszustów też ją mają”.

**SUGESTIA (S2): baner „wiadomość z zewnątrz”.** Mail z `petr0log.com` w prawdziwej firmie zwykle dostaje oznaczenie „[ZEWNĘTRZNY]”. To najprostszy sygnał, który pracownik zobaczy w Outlooku. Warto pokazać go w skrzynce Anity i nazwać w lekcji D4.

---

## Misja 2: CarbonFlow (kampania phishingowa, robak, botnet)

**Ocena: wymaga poprawek.** Socjotechnika (D1, D2, D4) jest dobra, ale dwie tezy techniczne są nieprawdziwe, a etap VPN je utrwala.

**W1 (WYSOKA): VPN i biała lista adresów IP.** Mentor: „MUSISZ WYBRAĆ JEDEN Z TYCH ADRESÓW IP, ABY W OGÓLE ZOBACZYLI MAILA OD CIEBIE”. Gracz: „SKORZYSTAM Z VPN, ABY OMINĄĆ ICH SYSTEMY ANTYSPAMOWE”. Na ekranie gracz wpisuje oktety zaufanego adresu („Wpisz w kratki adres z białej listy i połącz się z tunelem VPN”). VPN nie pozwala wybrać dowolnego adresu IP. Przy wysyłce poczty (TCP) nie da się też podszyć pod cudzy adres. Żeby przejść przez białą listę, trzeba przejąć serwer, który na niej jest (np. partnera albo dostawcy). Kursant wyniesie z tego, że „VPN = dowolny adres = obejście zabezpieczeń”. Dodatkowo „bieżący adres wyjściowy” to `192.168.1.45`, czyli adres prywatny, który nie może być adresem wyjściowym w internecie.
*Gdzie:* mostek po //PHISHING (`mission_02_carbon_flow/stages.ts:299, 304`), `vpnConfig` (`stages.ts:103–110`), tekst klocka `engine/blocks/VpnRouter.tsx:437`.
*Poprawka (dwie drogi):*
1. Zmienić fabułę: biała lista to serwery partnera, do których DarkSun ma dostęp („PRZEJĘLIŚMY SERWER POCZTOWY ICH DOSTAWCY, JEST NA BIAŁEJ LIŚCIE. WYŚLESZ PRZEZ NIEGO”), a ekran to „połącz się z przejętym serwerem”. Obrona w raporcie: „Biała lista adresów nie wystarcza. Wiadomość od zaufanego partnera też może być fałszywa, jeśli jego skrzynkę przejęto”.
2. Albo usunąć wątek białej listy i zostawić VPN tylko jako ukrycie adresu atakującego (tak jak w M5 i M7).

W obu przypadkach `initialIp` powinien być adresem publicznym (zob. N6).

**W2 (WYSOKA): „robak 0-day” i „antywirus go nie rozpozna”.** Intro: „ICH SERWER POCZTOWY DAWNO NIE BYŁ AKTUALIZOWANY, WIĘC NA PEWNO MAJĄ LUKI” oraz „ROBAKI 0-DAY SĄ PRAKTYCZNIE NIEWYKRYWALNE PRZEZ ANTYWIRUSY” (`data/mission2.json:47`). Lekcja D3: „Wykorzystuje nieznaną lukę, więc antywirus go nie rozpozna”, a obrona: „Aktualizuj systemy i serwer pocztowy” (`data/mission2.json:213–214`). Są tu trzy błędy:
- 0-day to luka, której producent jeszcze nie załatał. Luki w nieaktualizowanym serwerze to luki znane („n-day”), czyli coś przeciwnego.
- Nowy exploit nie czyni programu niewykrywalnym. Współczesna ochrona (EDR, analiza zachowania) wykrywa podejrzane działanie, nie tylko znane sygnatury.
- Obrona „aktualizuj” nie chroni przed 0-day, z definicji. Lekcja jest wewnętrznie sprzeczna i podsuwa fatalizm („i tak nie wykryją”).
*Poprawka:* atak D3: „Robak wykorzystuje luki w nieaktualizowanym serwerze pocztowym i sam przechodzi z komputera na komputer”. Obrona: „Instaluj aktualizacje od razu, bo większość ataków używa luk, na które łatka już istnieje. Gdy kilka stacji naraz zwalnia albo zgłasza alarm, odłącz komputer od sieci i zgłoś incydent”. „0-DAY” w intro i na przycisku kompilacji albo usunąć, albo poprawić intro tak, żeby nie mówiło o niewykrywalności.

**Ś3 (ŚREDNIA): MARKETING@CARBON.COM, feedback bez domeny.** Feedback opcji suboptymalnej mówi tylko: „Marketing rzadko pisze w sprawach kadrowych”. Ważniejszy jest sygnał, że domena `carbon.com` to inna firma niż `carbonflow.com`, a to dokładnie to, czego uczy lekcja D4.
*Gdzie:* `mission_02_carbon_flow/stages.ts:202`.
*Poprawka:* „Domena carbon.com to nie CarbonFlow, a marketing rzadko pisze w sprawach kadrowych. Dwa sygnały naraz”.

**N3 (NISKA): alarm IDS przy MARKETING@CARBON.COM.** W //MONITOR_BOTNETU wybór tego nadawcy „dodaje alarm IDS”. IDS nie reaguje na nazwę działu nadawcy. Bardziej realistyczny byłby filtr pocztowy (obca domena trafia do spamu) albo zgłoszenie od czujnego pracownika. Przy okazji to dobry pozytywny przykład dla kursanta.

---

## Misja 3: O&L Company (RAT, pendrive, dron)

**Ocena: dobra, z jednym błędem wysokiej wagi.** Rozpoznanie ze strony firmy, wybór nowego pracownika i dopasowanie przynęty do świeżego wydarzenia firmowego są realistyczne. Lekcje D4–D6 (napis na kopercie niczego nie dowodzi, nie publikuj adresu i auta, kopertę za wycieraczką traktuj jak podejrzaną) są trafne.

**W3 (WYSOKA): „Dzięki archiwum antywirus nie znajdzie zagrożenia”.** Mentor (`stages.ts:753`), feedback D3 (`stages.ts:278`) i lekcja D3 (`data/mission3.json:182–183`) mówią, że spakowanie wirusa do ZIP omija skanery. Antywirusy rozpakowują zwykłe archiwa i skanują ich zawartość. Omija je dopiero archiwum zaszyfrowane hasłem (tę technikę poprawnie pokazuje M4, D6). Kursant może pomyśleć: „antywirus nie sprawdza ZIP-ów, więc ZIP od znajomego mogę otworzyć, a jak będzie wirus, to i tak go nie złapie”.
*Poprawka:* mentor: „PLIK W ŚRODKU UDAJE ZDJĘCIE, A TO PROGRAM. MATEUSZ KLIKNIE, ŻEBY GO OBEJRZEĆ”. Atak D3: „Wirus udaje zdjęcie w archiwum ZIP, a ciekawość każe je otworzyć”. Obrona: „Plik w archiwum, który wygląda jak zdjęcie, a ma rozszerzenie .exe, .lnk albo .scr, to program. Nie otwieraj go, oddaj nośnik do IT”. W //DYSK E przy pakowaniu warto pokazać nazwę `IMG_00034521.JPG.exe`.

**Ś4 (ŚREDNIA): „PENDRIVE ZOSTAŁ PODŁĄCZONY. MALWARE ZOSTAŁ AKTYWOWANY”.** Komunikat sugeruje, że samo podłączenie uruchamia wirusa. W Windows autostart z pendrive'a jest wyłączony od lat. Wirus działa, gdy ofiara otworzy plik, chyba że to specjalne urządzenie udające klawiaturę (BadUSB). Etap //BAZA_WIRUSÓW mówi zresztą poprawnie: „AKTYWUJE SIĘ, GDY OFIARA GO OTWORZY”.
*Gdzie:* `mission_03_ol_company/stages.ts:646`.
*Poprawka:* „MATEUSZ OTWORZYŁ «ZDJĘCIE» Z PENDRIVE'A. MALWARE ZOSTAŁ AKTYWOWANY”. W książce Moodle można dodać zdanie o BadUSB („nawet samo podłączenie bywa groźne”), które wzmacnia zasadę „nie podłączaj”.

**Ś5 (ŚREDNIA): „doświadczeni i kierownicy są bezpieczni”.** Odrzucenia mentora w D2: Agnieszka „kieruje zespołem i zgłosi każdą podejrzaną rzecz”, CEO „jest pod stałą opieką działu bezpieczeństwa”. Lekcja D2 dokłada: „Nowy pracownik to cel numer jeden”. Razem uczy to, że staż i stanowisko chronią przed socjotechniką. W rzeczywistości kadra zarządzająca to częsty cel (whaling, „oszustwo na prezesa”), a doświadczeni pracownicy też się nabierają.
*Gdzie:* `mission_03_ol_company/stages.ts:239, 259`, `data/mission3.json:174`.
*Poprawka:* uzasadnienia zostawić jako ocenę *tego* ataku („do tego planu Agnieszka pasuje gorzej, bo…”), a w obronie D2 dopisać: „Atakujący wybiera najłatwiejszą osobę w danym ataku, ale ofiarą może być każdy, również kierownik i prezes”.

**N4 (NISKA): adres IP stacji ofiary to prawdziwy adres publiczny.** `MATEUSZ_BIURO_O&L` ma IP `161.185.160.93` (`stages.ts:642`). Ten adres należy do prawdziwej instytucji (o ile wiem, to adres serwisu miasta Nowy Jork, sprawdzić np. w bazie WHOIS). Zasada „fikcja” obejmuje także adresy. Zob. N6.

---

## Misja 4: Energy Rock (ransomware, CV z malware, negocjacje)

**Ocena: dobra fabularnie, jedna lekcja do przepisania.** Wejście przez zainfekowane CV, załącznik zaszyfrowany hasłem podanym w treści, podwójny szantaż (szyfrowanie i kradzież), presja czasu i lekcja „okup może zasłaniać kradzież danych” są bardzo trafne i aktualne.

**W4 (WYSOKA): klucz szyfrowania ransomware jako „hasło z menedżera haseł”.** Zadanie D2: „SKONFIGURUJ GENERATOR HASŁA W MENEDŻERZE HASEŁ” (`stages.ts:203, 656`), mentor odrzuca hasło ze spacją i polskimi znakami („SPACJE I ZNAKI NARODOWE ZEPSUJĄ PARSER KLUCZA”, `stages.ts:241`), a obrona D2 w raporcie brzmi: „Używaj menedżera haseł… i włącz MFA” (`data/mission4.json:190`). Są tu trzy problemy:
- Ransomware nie szyfruje plików hasłem wymyślonym przez człowieka. Klucze losuje program, a klucz do odszyfrowania zostaje u przestępcy. Długość „hasła” nie jest więc czynnikiem, na który ofiara ma wpływ.
- Spacje i znaki narodowe pokazano jako coś, co psuje hasło. Obecne zalecenia (NIST SP 800-63B, CERT Polska) zachęcają do długich haseł-fraz ze spacjami. Kursant może wynieść odwrotną regułę.
- Obrona (menedżer haseł i MFA) chroni przed przejęciem konta, nie przed zaszyfrowaniem danych. Lekcja nie odpowiada na pokazany atak.
*Poprawka:* przemianować krok na „SIŁA SZYFROWANIA” (suwak „długość klucza”, bez znaków narodowych i spacji jako błędu) albo zostawić hasło, ale bez menedżera haseł i bez reguły o spacjach. Atak D2: „Ransomware używa silnego szyfrowania. Bez klucza przestępcy plików nie da się odzyskać”. Obrona D2: „Jedyną pewną ochroną są kopie zapasowe trzymane poza siecią (offline). Nie licz na to, że szyfr da się złamać”. MFA i menedżer haseł pasują raczej do lekcji o przejęciu konta (M5).

**Ś6 (ŚREDNIA): obrona D7 nie pasuje do sytuacji rekrutera.** „Zwróć uwagę, gdy firmowa korespondencja przychodzi z darmowej domeny” (`data/mission4.json:240`). Kandydat do pracy normalnie pisze z prywatnej skrzynki (Gmail itp.), więc ta rada nie pomoże rekruterowi, a może go uśpić („to nie firmowa korespondencja, więc OK”).
*Poprawka:* „Adres kandydata niczego nie dowodzi. Ryzyko jest w załączniku: CV w archiwum z hasłem, plik .exe albo dokument proszący o «włączenie edycji/makr» to sygnał ataku. Otwieraj CV w systemie rekrutacyjnym albo zgłoś do IT”.

**Ś7 (ŚREDNIA): obrona D5 „sprawdź kandydata w serwisie zawodowym”.** Fałszywy profil zawodowy założy się w kilka minut, więc to słaba kontrola i usypia czujność. Lepsza obrona: zasady obsługi załączników z ogłoszeń (jak w Ś6), przyjmowanie CV przez formularz rekrutacyjny, a nie mailem.
*Gdzie:* `data/mission4.json` (D5, pole `defense`).

**N5 (NISKA): drobne nieścisłości w negocjacjach.**
- „Ekstremalny limit czasowy uniemożliwia ofierze odzyskanie danych z kopii zapasowych” (`data/mission4.json:322`). Limit czasu nie blokuje technicznie kopii, tylko wywiera presję. Proponuję: „…ma skłonić ofiarę do zapłaty, zanim spróbuje odtworzyć dane z kopii”.
- „Wskazanie na matematyczną nieodwracalność silnego szyfrowania” (D9) to prawda dla dobrze napisanego ransomware, ale do obrony D9 warto dodać, że dla części rodzin ransomware istnieją darmowe deszyfratory (projekt No More Ransom). To wzmacnia „nie płać, zgłoś”.
- „Bez słowa CV w temacie filtry działu HR pominą wiadomość” (D5) to fikcja fabularna. Nie szkodzi, ale nie powinna trafić do książki jako fakt.
- Feedback D6 „zaszyfrowanego załącznika nie sprawdzą piaskownice ani skanery”: zwykle tak, ale część bramek pocztowych próbuje haseł z treści maila. Wystarczy „zwykle nie sprawdzą”.

---

## Misja 5: Bank Bcorp (vishing, fałszywa strona, przechwycenie kodu SMS)

**Ocena: bardzo dobra, najmocniejsza merytorycznie misja.** Biały wywiad (urlop przełożonego, nowy pracownik IT), podrobiony numer w firmowej numeracji, presja czasu, powołanie się na autorytet, domena z doklejonym słowem (combosquatting) i przekazywanie hasła oraz kodu SMS w czasie rzeczywistym są pokazane realistycznie. Lekcje D2 („oddzwoń na numer z książki, wtedy dodzwonisz się do właściciela numeru”), D5 („IT nigdy nie prosi o hasło ani kod”), D9 („wygląd strony niczego nie dowodzi”) i D10 są wzorcowe.

**SUGESTIA (S3): odporne na phishing MFA.** Lekcja D10 dobrze pokazuje, że SMS z kodem nie chroni przed fałszywą stroną. Warto dodać jedno zdanie (w raporcie albo w książce Moodle): „Klucz sprzętowy albo passkey nie dadzą się przekazać przez fałszywą stronę. Jeśli firma je oferuje, włącz je”. Dodatkowo: „Przeczytaj treść SMS-a z kodem. Zwykle mówi, do czego jest kod”.

**N6 (NISKA, dotyczy M2, M4, M5, M7): VPN jako „dopasuj IP, aby uniknąć wykrycia”.** We wszystkich misjach z //VPN gracz wpisuje oktety „pożądanego” adresu. VPN ukrywa prawdziwy adres atakującego, ale nie pozwala wybrać konkretnego adresu. Dla pracownika bez znaczenia praktycznego, ale napis „DOPASUJ SWOJE IP” można zmienić na „WYBIERZ SERWER VPN”. Przy okazji: adresy w danych (`82.45.195.130`, `83.44.194.126`, `109.43.200.124`, `82.123.192.116`, `77.141.195.139`, `161.185.160.93`) to prawdziwe adresy publiczne operatorów i instytucji. Zgodnie z zasadą „fikcja” lepiej użyć zakresów przeznaczonych do dokumentacji: `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` (RFC 5737).

---

## Misja 6: Greeder (zagłuszacz, fałszywe Wi-Fi, fałszywa zbiórka)

**Ocena: dobra, z jednym poważnym mitem prawnym.** Atak „evil twin” (sieć o nazwie hotelu), zagłuszenie sieci komórkowej jako sposób na zepchnięcie gości na fałszywe Wi-Fi, strona zbiórki z kontem przestępcy i lekcje D1, D3, D4 są trafne. Dobrze, że raport mówi wprost: „Zagłuszanie sieci jest przestępstwem”.

**W5 (WYSOKA): „nasza akcja będzie praktycznie legalna”.** Mentor w intro: „LUDZIE Z REGUŁY NIE CZYTAJĄ, NA CO WYRAŻAJĄ ZGODĘ, NASZA AKCJA BĘDZIE WIĘC PRAKTYCZNIE LEGALNA” (`data/mission6.json:61`). Lekcja D2 tego nie prostuje. Mówi tylko „przeczytaj zdania o danych” (`data/mission6.json:172`), czyli pośrednio przyjmuje, że kliknięta klauzula ma moc. To nieprawda: zgoda ukryta w regulaminie nie legalizuje kradzieży danych ani wyłudzenia pieniędzy. Taka zgoda nie spełnia wymogów RODO (świadoma, konkretna), a oszustwo pozostaje przestępstwem (art. 286 kk). Mit „kliknąłeś regulamin, więc się zgodziłeś” bywa też używany przez oszustów, żeby zniechęcić ofiary do zgłoszenia sprawy.
*Poprawka:* do obrony D2 dopisać: „Taka klauzula nie czyni kradzieży legalną. Jeśli coś cię spotkało po zaakceptowaniu regulaminu, i tak zgłoś to na policję i do banku”. Fabularnie BM może zostać przy swojej wersji, bo to postać przestępcy, ale raport musi to wyraźnie skorygować.

**Ś8 (ŚREDNIA): ryzyko fałszywego Wi-Fi zawężone do regulaminu.** Lekcje M6 skupiają się na regulaminie i zbiórce. Największe ryzyko fałszywego punktu dostępu to podsłuch ruchu i fałszywe strony logowania (do poczty, banku, mediów społecznościowych). Obrona D1 („do ważnych kont loguj się przez internet z telefonu”) jest dobra, ale w tej misji telefon nie ma zasięgu. Proponuję w obronie D1 albo D4: „W obcej sieci Wi-Fi nie loguj się do poczty firmowej ani banku. Jeśli musisz, użyj firmowego VPN”.

**N7 (NISKA): częstotliwości zagłuszania.** Pola zakłócacza (880, 900, 1710, 1720, 1755, 1770 MHz) leżą w pasmach, którymi telefony *nadają* do stacji bazowej. Zagłuszacze uderzają zwykle w pasma odbioru telefonu. Dla kursanta bez znaczenia, ale gdyby ktoś z IT recenzował kurs, można dodać pasma 925–960 i 1805–1880 MHz albo zostawić same nazwy „GSM 900 / LTE 1800”. Drobiazg: kwoty zbiórki w `$` przy polskim hotelu.

---

## Misja 7: Smith Co. (smishing po wycieku, bramka płatności, podmieniona kwota)

**Ocena: dobra koncepcja, mechanika kwot do poprawy.** Smishing pod pretekstem wycieku danych, bramka z logotypami popularnych banków (wzorowana na Pay-by-link) i przechwycenie kodu SMS do przelewu na wyższą kwotę to schemat bardzo często spotykany w Polsce. Lekcje D1 i D3 są trafne, D3 („przeczytaj cały SMS: kwota i odbiorca muszą się zgadzać”) to jedna z najważniejszych rad w całym kursie.

**W6 (WYSOKA): sprzeczność „wpłata 1 zł”.** Mentor odrzuca prompt „wpłata 1,00 zł w celu zwrotu pieniędzy” słowami „WPŁATA W ZAMIAN ZA ZWROT TO ZNANY SCHEMAT, LUDZIE GO ROZPOZNAJĄ” (`stages.ts:231`). Tymczasem wzorcowy SMS, wygenerowany po wyborze „idealnym”, prosi o „CZASOWĄ WPŁATĘ NA KONTO SYMBOLICZNEJ KWOTY 1,00ZŁ CELEM POTWIERDZENIA WŁAŚCICIELA RACHUNKU” (`stages.ts:57`). Kursant dostaje dwa sprzeczne komunikaty: „wpłatę 1 zł ludzie rozpoznają” i „wpłata 1 zł działa najlepiej”. W rzeczywistości „dopłata 1 zł / weryfikacja 1 zł” to jeden z najczęstszych schematów w Polsce (fałszywe kurierskie dopłaty, fałszywe OLX). Nie warto sugerować, że ludzie go już rozpoznają.
*Poprawka:* zmienić uzasadnienie odrzucenia na coś zgodnego z rzeczywistością, np. „ZWROT PIENIĘDZY NIE MA NIC WSPÓLNEGO Z WYCIEKIEM DANYCH W FIRMIE, HISTORIA SIĘ NIE KLEI”. W obronie D2 nazwać schemat wprost: „Prośba o «symboliczną» wpłatę 1 zł w celu weryfikacji to typowe oszustwo. Bank nigdy tego nie wymaga”.

**Ś9 (ŚREDNIA): nieczytelna reguła wyboru kwoty w //SCAM.** Zadanie: „WYBIERZ KWOTĘ PRZELEWU, KTÓRA NIE WZBUDZI PODEJRZEŃ OFIARY”. Przyjmowane kwoty to te, które „wyglądają jak 1,00 zł” (10 000 zł, 100 000 zł), a odrzucane to np. 12 300 zł albo 80 000 zł. U ofiary z saldem 101 227 zł „najmniej podejrzana” jest najwyższa kwota, 100 000 zł. Gra nigdzie nie tłumaczy tej reguły (sprawdziłem w przeglądarce, ekran pokazuje tylko trzy przyciski), więc gracz zgaduje, a jedyny wniosek, jaki może wyciągnąć, to „okrągłe kwoty są niepodejrzane”. To nie jest lekcja obronna.
*Gdzie:* `mission_07_smith_co/stages.ts:287–362` (`SCAM_VICTIMS`), komunikat „CO BYŁO ŹLE” D3 (`stages.ts:375`).
*Poprawka:* na ekranie wyboru kwoty pokazać podgląd SMS-a, który dostanie ofiara („Kod: 738 459. Przelew 10 000,00 PLN na rachunek …”), i jedno zdanie zadania: „Ofiara spodziewa się kodu do wpłaty 1,00 zł. Która kwota w SMS-ie najłatwiej umknie jej uwadze?”. Wtedy mechanika wprost uczy tego, co mówi lekcja D3. Alternatywnie zrezygnować z oceny kwoty i oceniać tylko, czy gracz przeczytał SMS ofiary.

**N8 (NISKA): obrona D2 i treść SMS.** Obrona D2 mówi „zgłoś go do IT”. Pasuje, bo SMS dotyczy wycieku w firmie, ale dobrze dodać też zgłoszenie do CERT Polska (bezpłatnie pod numer 8080). To konkretna, łatwa do zapamiętania czynność dla każdego pracownika.

---

## Uwagi przekrojowe

1. **Brak sprostowania tez mentora.** BYTE_MASTER mówi czasem rzeczy nieprawdziwe (W2, W3, W5). Postać przestępcy może się mylić albo kłamać, ale zasada kursu „każdy atak ma swoją obronę” powinna objąć też *mity*: raport albo książka Moodle musi je wprost prostować. Proponuję dopisać do `docs/mission-standard.md` punkt kontrolny: „Każda teza techniczna mentora jest prawdziwa albo raport ją prostuje”.
2. **Rozszerzenia plików.** W M1, M3 i M4 wirus „udaje dokument” (PDF, zdjęcie, CV), a żadna lekcja nie mówi o rozszerzeniach (.exe, .scr, .lnk, podwójne rozszerzenie) ani o prośbie o „włączenie zawartości/makr”. To najprostszy sygnał, jaki pracownik może sprawdzić sam. Warto dodać go w jednej misji (najlepiej M1 albo M3) i w książce.
3. **Fikcyjne adresy i domeny.** Adresy IP to prawdziwe adresy publiczne (N6). Część domen „złych” opcji może należeć do prawdziwych firm (`carbon.com`, `hack.com`, `priv.com`, `oilflow.com`). Przed wdrożeniem w firmie warto sprawdzić domeny i w razie potrzeby zmienić je na wyraźnie fikcyjne albo zarezerwowane (`.example`, `.test`).
4. **Gdzie zgłosić.** Lekcje dobrze uczą „zgłoś do IT”. Brakuje jednej rzeczy dla incydentów poza firmą (SMS, prywatne konto): CERT Polska, numer 8080 dla SMS-ów, incydent.cert.pl. Można to dodać w książkach M6 i M7.

## Błędy w dokumentacji (scenario.md), bez wpływu na grę

- M1 `scenario.md`, D4: opcja `K.KWIATKOWSKI@HACK.COM` jest wpisana dwa razy.
- M2 `scenario.md`, „Odchylenia”: zdanie o nowym formacie raportu (uwaga właściciela 30.11.2026) jest powtórzone.
- M3 `scenario.md`, mostek po etapie 2: kwestia BM dla planu z dokumentami HR jest wpisana dwa razy.

## Podsumowanie poprawek według priorytetu

| Priorytet | Uwagi | Co zmienić |
|---|---|---|
| Najpierw | W1–W6 | treść lekcji D2/D3 (M2, M3, M4, M6), mostek VPN w M2, odrzucenie D2 w M7 |
| Potem | Ś1–Ś9 | pokazanie „otwarcia pliku” (M1, M3), feedbacki (M1, M2, M3), obrony D5 i D7 (M4), reguła kwot (M7) |
| Przy okazji | N1–N8, S1–S3 | adresy IP z RFC 5737, kłódka HTTPS, rozszerzenia plików, passkeys, CERT 8080 |

Część poprawek zmienia teksty lekcji w raporcie, a zgodnie z zasadą projektu te teksty pisze lub zatwierdza właściciel. Propozycje brzmień w tym raporcie to punkt wyjścia do decyzji, nie gotowe teksty.
