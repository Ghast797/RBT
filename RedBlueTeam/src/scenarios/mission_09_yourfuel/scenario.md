# Misja 9: YourFuel
- id: mission-9-yourfuel
- firma: YourFuel
- nagroda: 2.38 BTC
- kolor: #00ff66
- data fabularna: 28.05.2026 (ta sama co M8 — decyzja właściciela 04.12.2026; VR M9: 19.05.2026)
- ocenianych decyzji: 5

Źródło prawdy: `docs/scenariusz-vr.md` (nagranie VR https://youtu.be/7rAoNLgWnBI, ścieżka idealna; wybory 2–5 i mówcy w czacie zweryfikowani z klatek nagrania 04.12.2026) oraz decyzje z sesji dopracowania (`docs/status.md`, tabela „Decyzje właściciela”). Teksty z ekranów, których ten plik nie powtarza, idą **1:1 z `docs/scenariusz-vr.md`**. Wynik zaliczający: 70% (`passingScore`). Podsumowanie: „DANE ZABEZPIECZONE PRZED YOURFUEL”, „UKOŃCZONO ZADANIE 9” (decyzja właściciela 04.12.2026; VR: „ZHAKOWANO YOURFUEL”).

Fabuła w skrócie: misja obronna. YourFuel śledzi BYTE_MASTERA, bo nie podobają się im jego plany z Freevolt. Gracz przejmuje kamery z fabrycznymi hasłami w okolicy BM (podgląd okolicy) i robi kopię zapasową danych według zasady 3-2-1: kopia w chmurze u Kevina ze skryptem niszczącym na wypadek przejęcia, kopia na zaszyfrowanym dysku zewnętrznym w samoniszczącej się obudowie, dostarczona dronem kurierowi BM.

Aplikacje na pulpicie (poza czatem i raportem): `//TOR: PRZEGLĄDARKA` (etap 1), `//MAPY` (etap 2), `//BAZA_WIRUSÓW` (etap 3), `//ZAKŁÓCACZ: SUN-03` (etap 4), `//DRON: CONDOR MIT63` (etap 5). Kafelków VR bez roli w misji (`//DYSK E: PENDRIVE`, `//MAIL`) nie ma.

---

## Intro (dialog z BYTE_MASTER)
1:1 z `docs/scenariusz-vr.md`, sekcja „Intro” (od „HEJ, PRZEPRASZAM ZA OSTATNIĄ ROZMOWĘ. MAM DUŻE PROBLEMY” do „DZIĘKI”). Każda kwestia gracza ma jedną opcję do kliknięcia.

Rozmowa po starcie systemu (czat, przed etapem 1; mówcy wg klatek nagrania):
- GRACZ: „ŻEBY NAMIERZYĆ KAMERY, POTRZEBUJĘ TWOJEJ LOKALIZACJI”
- BM: „W DARKSUN WSZYSCY JESTEŚMY ANONIMOWI”
- GRACZ: „JAK CIĘ ZNAJDĄ TO I TAK CAŁĄ TĘ SWOJĄ ANONIMOWOŚĆ MOŻESZ SOBIE... SAM WIESZ NAJLEPIEJ, CO MOŻESZ SOBIE Z NIĄ ZROBIĆ”
- BM: „DOBRA. MIESZKAM NA ULICY ZEGARMISTRZÓW 14, DZIELNICA ŚRÓDMIEŚCIE” [ZMIANA WZGLĘDEM VR 07.12.2026: adres zamiast współrzędnych, żeby gracz wiedział, gdzie szukać na mapie]
- GRACZ: „MAM. POSZUKAM LISTY KAMER Z TWOJEJ OKOLICY” [SPÓJNIK]
- odblokuj: //TOR: PRZEGLĄDARKA

---

## Etap 1: //TOR: PRZEGLĄDARKA
Klocek: przeglądarka POODLE.COM z M7 (`TorBrowserApp`) — druga misja z tą minigrą → przeniesienie do silnika (reguła dwóch, krok 3)
Cel dydaktyczny: listy podatnych urządzeń IoT krążą w sieci; atakujący dobiera je do lokalizacji celu.
Ekrany: POODLE.COM (fraza `LISTY KAMER` wpisana w pole wyszukiwania, przycisk SZUKAJ) → 2 wyniki z `KUP ZA ₿` → `ZAKUPIONO LISTĘ KAMER` (przycisk DALEJ)
Oceniane: D1

ZADANIA:
- wyszukiwarka: `ZNAJDŹ W POODLE.COM LISTĘ KAMER Z OKOLICY BYTE_MASTERA I KUP JĄ.`
- po zakupie (ekran `ZAKUPIONO LISTĘ KAMER` z DALEJ): `LISTA KUPIONA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`
- po dokupieniu Śródmieścia (wariant Tarnogaju; czat nie ma tu kwestii, następna jest //MAPY): `LISTA KUPIONA. KLIKNIJ DALEJ I WRÓĆ DO //MAPY.`

Decyzja D1: "KTÓRA LISTA KAMER ZOSTAŁA ZAKUPIONA?" (karty z opisami 1:1 z VR)
- LISTA KAMER ŚRÓDMIEŚCIE — „NAJPOPULARNIEJSZE PUBLICZNE I PRYWATNE KAMERY” | ideal | —
- LISTA KAMER TARNOGAJ — „TUTAJ ZNAJDZIESZ KAMERY Z FABRYCZNYMI ZABEZPIECZENIAMI” | suboptimal | Kupiłeś listę kamer z innej dzielnicy, niż podał BYTE_MASTER, i musiałeś dokupić właściwą.

Skutek odroczony (gdy D1 = Tarnogaj): w etapie 2 mapa pokazuje kamery z Tarnogaju, gracz wraca do //TOR i dokupuje listę Śródmieście (opis w etapie 2).

Mostek:
- GRACZ: „MAM LISTĘ. SPRAWDZĘ NA MAPIE, KTÓRE KAMERY SĄ W TWOJEJ OKOLICY” [SPÓJNIK]
- odblokuj: //MAPY

---

## Etap 2: //MAPY
Klocek: NOWA MINIGRA (mapa + siatka kamer; hasła przeciągane mechanizmem pól z silnika `useSlotBoard`)
Cel dydaktyczny: kamery i inne urządzenia IoT z fabrycznym hasłem otwiera każdy, kto zna instrukcję producenta.
Ekrany: oddalony plan miasta (kilka dzielnic, rzeka, parki, podpisy ulic) z pinezką pod adresem BM `UL. ZEGARMISTRZÓW 14` (`WCZYTAJ LOKALIZACJE KAMER` → 23 kamery z listy: 9 nieregularnie wokół adresu, reszta rozrzucona po mieście; zmiana 07.12.2026) → zaznaczenie obszaru prostokątem (obszar musi objąć 9 kamer najbliżej adresu; inaczej krótki komunikat i ponowne zaznaczenie) → siatka 9 zablokowanych kamer + panel `DOMYŚLNE HASŁA PRODUCENTÓW KAMER` (8 producentów 1:1 z VR) → podglądy → wysyłka 3 podglądów na czat
Oceniane: brak (jak w VR)

Mechanika (decyzja właściciela 04.12.2026): kafelek hasła przeciągany na kamerę albo klik–klik. Hasło właściwego producenta: 6 kamer pokazuje podgląd na żywo, 3 (`BESTVISION DS-CD1020`, `DARAGSON V-720`, `DARAGSON PRO V-800 HD`) komunikat `UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO`. Hasło innego producenta: `NIEPRAWIDŁOWE HASŁO`, kafelek wraca do panelu (bez oceny). Na każdym przejętym podglądzie przycisk `WYŚLIJ NA CZAT`; podgląd spoza prośby BM: krótki komunikat `BYTE_MASTER PROSIŁ O INNE KAMERY` (bez oceny). Lista kamer i stany 1:1 z VR.

Wariant (gdy D1 = Tarnogaj): po `WCZYTAJ LOKALIZACJE KAMER` punkty pojawiają się daleko od znacznika, w Tarnogaju; przy znaczniku komunikat `BRAK KAMER Z LISTY W POBLIŻU`. Na czacie:
- BM: „TO KAMERY Z TARNOGAJU. JA JESTEM W ŚRÓDMIEŚCIU. DOKUP WŁAŚCIWĄ LISTĘ, BITCOINY Z TAMTEJ POSZŁY W BŁOTO”
- GRACZ: „JUŻ DOKUPUJĘ” [SPÓJNIK]
Gracz wraca do //TOR, karta Tarnogaju ma napis `KUPIONO`, kupuje listę Śródmieście (bez ponownej oceny, ZADANIE `KUP LISTĘ KAMER Z OKOLICY BYTE_MASTERA.`), mapa wczytuje się od nowa z kamerami wokół znacznika.

ZADANIA:
- `WCZYTAJ LOKALIZACJE KAMER Z ZAKUPIONEJ LISTY.`
- `ZAZNACZ NA MAPIE OBSZAR Z 9 KAMERAMI NAJBLIŻEJ ADRESU BYTE_MASTERA.`
- `PRZECIĄGNIJ NA KAŻDĄ KAMERĘ DOMYŚLNE HASŁO JEJ PRODUCENTA.`
- po rozmowie: `WYŚLIJ BYTE_MASTEROWI PODGLĄD KAMER, O KTÓRE PROSI.`
- po wysyłce (komunikat `PODGLĄDY PRZECHWYCONE` z DALEJ; dopiero DALEJ zamyka etap): `PODGLĄDY WYSŁANE. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`

Rozmowa w trakcie (po próbie wszystkich 9 kamer; 1:1 z VR, mówcy wg klatek nagrania):
- GRACZ: „WSZYSTKO POKRYWA SIĘ Z MOIMI PODEJRZENIAMI. NIEKTÓRE KAMERY W TWOJEJ OKOLICY MAJĄ WCIĄŻ USTAWIENIA FABRYCZNE. TO ZABAWNE, ŻE LUDZIE CHCĄ MIEĆ NAJLEPSZE TECHNOLOGIE, SMART DOMY I INNE SZMERY BAJERY, A ZAPOMINAJĄ O TAK PROSTYCH RZECZACH JAK ZMIANA DOMYŚLNEGO HASŁA”
- GRACZ: „OK. KTÓRY OBRAZ PRZECHWYCIĆ?”
- BM: „CHCĘ DOSTĘP DO DAHILA DH-P 500, NOVA GO B-8070 ORAZ HOVIS 1.2. WYŚLIJ MI JE NA CZACIE”

Mostek (1:1 z VR + odpowiedź mentora):
- BM: „TERAZ JESZCZE MUSIMY ZABEZPIECZYĆ ZEBRANE PRZEZ NAS DANE. POTRZEBUJEMY 3 KOPII ZAPASOWYCH, W TYM JEDNEJ NA DYSKU ZEWNĘTRZNYM, A DRUGIEJ W CHMURZE”
- GRACZ: „CO DO BACKUPU W CHMURZE, MAM ZNAJOMEGO, KTÓRY SIĘ TYM ZAJMUJE”
- BM: „MYŚLISZ, ŻE MOŻEMY MU ZAUFAĆ?”
- GRACZ: „TO KEVIN. SKONTAKTOWAŁ NAS ZE SOBĄ. MYŚLĘ, ŻE TO RACZEJ OSOBA GODNA ZAUFANIA :)”
- BM: „SKORO TAK MÓWISZ. ALE NA WSZELKI WYPADEK MIEJ PLAN B” [ODCHYLENIE: odpowiedź mentora]
- GRACZ: „DLA BEZPIECZEŃSTWA STWORZĘ SKRYPT NISZCZĄCY, GDYBY JEDNAK LUDZIE Z YOURFUEL ZNALEŹLI SPOSÓB, JAK DOSTAĆ SIĘ DO TYCH DANYCH”
- odblokuj: //BAZA_WIRUSÓW

---

## Etap 3: //BAZA_WIRUSÓW
Klocek: ChoiceCards (D2) + składanie skryptu z M2 (`WormBuilderApp`, krok modyfikacji kodu) — druga misja z tą mechaniką → przeniesienie do silnika (reguła dwóch, krok 3)
Cel dydaktyczny: własny skrypt nie ma sygnatury, więc antywirus go nie rozpozna; gotowy wirus z bazy — rozpozna.
Ekrany: `BAZA WIRUSÓW — WYBIERZ RODZAJ PLIKU DO STWORZENIA:` (D2) → `PRZECIĄGNIJ CZĘŚCI SKRYPTU NA EKRAN:` (5 bloków, każdy odsłania kawałek kodu klasy `DESTROYER`; kod 1:1 z VR) → `ZAPISZ SKRYPT` → `ZABEZPIECZ HASŁEM` (hasło `HJ3105081#@!*S` widoczne w polu — gracz je poznaje; zmiana 07.12.2026 na prośbę właściciela) → `POMYŚLNIE UTWORZONO SKRYPT, KTÓRY ZNISZCZY KOPIE ZAPASOWE` (DALEJ)
Oceniane: D2 | Flavor: składanie skryptu, hasło

ZADANIA:
- wybór: `WYBIERZ RODZAJ PLIKU, KTÓRY ZNISZCZY KOPIE ZAPASOWE.`
- składanie: `PRZECIĄGNIJ WSZYSTKIE CZĘŚCI SKRYPTU NA EKRAN.`
- po złożeniu: `ZAPISZ SKRYPT I ZABEZPIECZ GO HASŁEM.`
- po zapisie: `SKRYPT GOTOWY. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`

Decyzja D2: "WYBIERZ RODZAJ PLIKU DO STWORZENIA:" (karty z opisami 1:1 z VR)
- NIESTANDARDOWY — „UTWÓRZ NIESTANDARDOWY SKRYPT” | ideal | —
- MALWARE — „WYBIERZ DOWOLNY RODZAJ WIRUSA” | critical (wykrycie) | Gotowy wirus ma znaną sygnaturę, więc antywirus w chmurze podniósł alarm, który zauważyli ludzie YourFuel.
  - wyjaśnienie na ekranie wykrycia: „Gotowy wirus z bazy ma znaną sygnaturę. Gdy trafił do chmury z kopiami, antywirus podniósł alarm i zablokował konto, a ludzie YourFuel, którzy monitorują komputer BYTE_MASTERA, dowiedzieli się, gdzie są kopie.”

Rozmowa po skrypcie (1:1 z VR, mówcy wg klatek nagrania):
- GRACZ: „SKRYPT ZABEZPIECZYŁEM HASŁEM. PODAM CI JE INNĄ DROGĄ, NIE PRZEZ CZAT” [ZMIANA WZGLĘDEM VR: bez hasła w treści]
- BM: „OK. W TYM CZASIE PRZERZUCĘ I ZASZYFRUJĘ DANE NA DYSK ZEWNĘTRZNY, ALE DO TEGO TEŻ MOGĄ SIĘ DOBRAĆ”
- GRACZ: „MAM SPECJALNĄ SAMONISZCZĄCĄ SIĘ OBUDOWĘ. USTAWIĘ TYLKO SZYFR AUTODESTRUKCJI KŁADĄC JĄ NA TABLECIE. PRZYGOTUJ SWOJEGO KURIERA PO ODBIÓR PRZESYŁKI W PARKU POŁUDNIOWYM”
- odblokuj: //ZAKŁÓCACZ: SUN-03

---

## Etap 4: //ZAKŁÓCACZ: SUN-03
Klocek: NOWA MINIGRA (lekka: przeciągnięcie obudowy na urządzenie) + wybór wiadomości na czacie (D3)
Cel dydaktyczny: kopia na nośniku zewnętrznym ma być zaszyfrowana i chroniona przed odczytem przez obcych.
Ekrany: zakłócacz SUN-03 (wygląd jak w M6) i obok niebiesko-czerwona obudowa dysku → obudowa przeciągnięta na urządzenie (albo klik–klik) → na wyświetlaczu kod `473 849`, który zostaje widoczny do końca etapu → wybór wiadomości na czacie (D3)
Oceniane: D3

Mechanika (decyzja właściciela 04.12.2026): wybór kodu to dwie kwestie gracza na czacie, jak w VR, z wyświetlaczem widocznym obok. Jeśli silnik nie pozwoli na ocenianą decyzję w czacie, te same dwie opcje jako karty pod wyświetlaczem (do ustalenia w kroku 3, bez zmiany treści).

ZADANIA:
- `POŁÓŻ OBUDOWĘ DYSKU NA ZAKŁÓCACZU SUN-03.`
- po odczycie: `WYŚLIJ BYTE_MASTEROWI KOD AUTODESTRUKCJI Z WYŚWIETLACZA.`
- po wysłaniu poprawnego kodu: `SZYFR USTAWIONY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`

Decyzja D3: "CZY WYSŁANO POPRAWNY KOD AUTODESTRUKCJI OBUDOWY DYSKU?" (na czacie; odpowiedź w raporcie: `TAK — 473 849` / `NIE — 418 350`)
- „KOD DO AUTODESTRUKCJI OBUDOWY TO 473 849” | ideal | —
- „KOD DO AUTODESTRUKCJI OBUDOWY TO 418 350” | suboptimal, odrzucany przez mentora (B2): "OBUDOWA ODRZUCIŁA TEN SZYFR. SPRAWDŹ JESZCZE RAZ, CO POKAZUJE WYŚWIETLACZ. WYBIERZ INACZEJ." | Wysłałeś kod inny niż na wyświetlaczu, więc obudowa nie przyjęła szyfru autodestrukcji.

Mostek:
- BM: „SZYFR USTAWIONY. KURIER JUŻ JEDZIE DO PARKU” [ODCHYLENIE: odpowiedź mentora]
- GRACZ: „NO TO LECIMY. ZOSTAWIĘ PRZESYŁKĘ NA CZERWONEJ ŁAWCE” (z VR)
- odblokuj: //DRON: CONDOR MIT63

---

## Etap 5: //DRON: CONDOR MIT63
Klocek: `DroneFlight` z silnika (aktywacja, ładunek, plan miasta z D4, lot) + NOWA MINIGRA po przylocie (sterowanie dronem nad parkiem, D5)
Cel dydaktyczny: jedna kopia zapasowa trafia offline w inne, umówione miejsce (zasada 3-2-1).
Ekrany: aktywacja (`ZLOKALIZOWANO DRONA` / `STOI W POKOJU HAKERA`) → `PRZYGOTUJ DO WYLOTU` (bez `DEZAKTYWUJ`, jak M3 i M6) → ładunek: przeciągnięcie obudowy dysku na drona (`CZEKA NA ŁADUNEK`, `ZATWIERDŹ`) → plan miasta z 4 parkami (`CZEKA NA WSPÓŁRZĘDNE`, D4) → lot (`LECI Z WYSOKĄ PRĘDKOŚCIĄ`) → `URUCHOM KAMERĘ` → widok z kamery nad Parkiem Południowym, sterowanie → `ZRZUĆ ŁADUNEK` (D5) → komunikat → `DRON WRACA DO POKOJU HAKERA` (`WYŁĄCZ APLIKACJĘ DRONA`)
Oceniane: D4, D5 | Flavor: aktywacja, ładunek, lot

Specyfikacja drona 1:1 z VR: `STAŁE PRZEKAZYWANIE WIDEO`, `MAKSYMALNA PRĘDKOŚĆ 25 KM/H`, `POŁĄCZONY Z ODBIORNIKIEM HAKERA`.

ZADANIA:
- `AKTYWUJ DRONA.` → `PRZYGOTUJ DRONA DO WYLOTU I PODWIEŚ ŁADUNEK: PRZECIĄGNIJ OBUDOWĘ DYSKU NA DRONA.` → `WSKAŻ NA PLANIE MIASTA PARK, W KTÓRYM CZEKA KURIER.`
- kamera: `ZRZUĆ OBUDOWĘ DYSKU W UMÓWIONYM MIEJSCU.` (w VR: „ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU” — złagodzone decyzją właściciela po QA 07.12.2026, żeby ZADANIE nie wskazywało celu; pytanie D5 zostaje z VR)

Decyzja D4: "WSKAŻ DRONOWI UMÓWIONE MIEJSCE:" (piny 1:1 z VR)
- 4 PARK POŁUDNIOWY | ideal | —
- 1 PARK PÓŁNOCNY | critical, failTitle: "OPERACJA NIEUDANA" | Dron poleciał do innego parku niż umówiony, więc kopia offline nie trafiła do kuriera.
  failText: "Dron zostawił obudowę w Parku Północnym, a kurier BYTE_MASTERA czekał w Parku Południowym. Kurier jej nie odebrał, więc kopia offline przepadła i z trzech kopii zostały dwie. Miejsce odbioru ustaliłeś z BYTE_MASTEREM na czacie."
- 2 PARK SZCZYTNICKI | critical, failTitle: "OPERACJA NIEUDANA" | jak wyżej
  failText: jak wyżej z „Parku Szczytnickim”
- 3 PARK GRABISZYŃSKI | critical, failTitle: "OPERACJA NIEUDANA" | jak wyżej
  failText: jak wyżej z „Parku Grabiszyńskim”

Sterowanie (decyzja właściciela 04.12.2026): dron prowadzony strzałkami/WASD; na ekranie także strzałki do klikania myszą. Widok z góry: alejki, plac z czerwoną ławką i kilka ławek w innych kolorach (zielone, brązowe) przy alejkach. `ZRZUĆ ŁADUNEK` działa w każdym miejscu, interfejs nie ocenia (przycisk nie zmienia koloru nad ławką). HUD jak w M3 (bateria, zegar transmisji, `KAMERA AKTYWNA`).

Decyzja D5: "ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU" (odpowiedź w raporcie wg miejsca zrzutu)
- CZERWONA ŁAWKA - UMÓWIONE MIEJSCE | ideal | —
- INNA ŁAWKA | suboptimal | Zostawiłeś obudowę poza umówioną ławką, więc kurier musiał jej szukać, a obcy mógł ją znaleźć pierwszy.
- POZA ŁAWKĄ (TRAWA, ALEJKA) | suboptimal | jak wyżej

Komunikat po zrzucie:
- gdy D5 = ideal: `ŁADUNEK ZOSTAŁ POMYŚLNIE ZRZUCONY NA ŁAWKĘ W PARKU` / `DRON WRACA DO POKOJU HAKERA` (z VR)
- gdy D5 ≠ ideal: `ŁADUNEK ZOSTAŁ ZRZUCONY W PARKU, POZA CZERWONĄ ŁAWKĄ` / `DRON WRACA DO POKOJU HAKERA`
- ZADANIE: `ŁADUNEK ZRZUCONY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`

Mostek końcowy:
- GRACZ (gdy D5 = ideal): „ZOSTAWIŁEM OBUDOWĘ W UMÓWIONYM MIEJSCU” (z VR)
- GRACZ (gdy D5 ≠ ideal): „ZOSTAWIŁEM OBUDOWĘ W PARKU, ALE NIE NA SAMEJ ŁAWCE. KURIER BĘDZIE MUSIAŁ JEJ POSZUKAĆ”
- BM (gdy D5 ≠ ideal): „KURIER JĄ ZNALAZŁ, ALE SZUKAŁ DŁUŻSZĄ CHWILĘ. KTOŚ INNY MÓGŁ GO UBIEC” (skutek odroczony D5)
- GRACZ: „TO CHYBA TYLE NA TEN MOMENT. MASZ WGLĄD W SWOJĄ OKOLICĘ, A DANE O FREEVOLT POWINNY BYĆ BEZPIECZNE” (z VR; mówca wg klatek nagrania)
- BM (wariant 1 — 100%, bez odrzuceń): „DZIĘKI ZA POMOC. SPRAWDŹ KONTO, PRZELAŁEM CI KILKA BITCOINÓW W RAMACH PODZIĘKOWANIA” (z VR)
- BM (wariant 2 — słabiej, wynik ≥ 70%): „DZIĘKI ZA POMOC. NIE WSZYSTKO POSZŁO GŁADKO, ALE DANE SĄ BEZPIECZNE. SPRAWDŹ KONTO, PRZELAŁEM CI KILKA BITCOINÓW”
- BM (wariant 3 — wynik < 70%): „DANE SĄ BEZPIECZNE, ALE BYŁO ZA DUŻO POTKNIĘĆ. PRZEJRZYJ RAPORT. BITCOINY I TAK PRZELAŁEM, UMOWA TO UMOWA”
- odblokuj: //RAPORT POOPERACYJNY

Test ścieżek (krok 4 skilla), wyniki:
- D1 = Tarnogaj: wszystkie teksty po dokupieniu listy Śródmieście są prawdziwe (mapa, „KAMERY W TWOJEJ OKOLICY”, „MASZ WGLĄD W SWOJĄ OKOLICĘ”). Jedyny wariant: etap 2.
- D3 = 418 350: odrzucenie B2, gracz wysyła poprawny kod; dalsze teksty bez wariantów.
- D5 ≠ ideal: komunikat po zrzucie, pierwsza kwestia gracza i kwestia BM w wariantach (wyżej); „DANE … POWINNY BYĆ BEZPIECZNE” zostaje (kurier znalazł obudowę).
- D2 = MALWARE i D4 ≠ Park Południowy kończą misję (critical), więc dalsze teksty ich nie dotyczą.
- Raport „LEPIEJ” przy każdej decyzji = opcja idealna; przy D5 „CZERWONA ŁAWKA - UMÓWIONE MIEJSCE”.

---

## Debrief

Lekcje przy decyzjach (format: `mission-standard.md`, „Raport końcowy”; wzorzec M5 D1–D3). Lekcje VR („URZĄDZENIA W IOT”, „POTRZEBA BACKUPU”, „ZASADA SKUTECZNEGO BACKUPU 3-2-1”, „PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ”) trafiają do książki Moodle w kroku 5.

D1 — FABRYCZNE HASŁA KAMER:
- Atak: Kupujesz listę kamer z okolicy celu, a hasła fabryczne producentów są publiczne, więc większość kamer otwierasz bez łamania haseł.
- Obrona: Zmień domyślne hasło w kamerze, routerze czy drukarce zaraz po podłączeniu. W pracy nie podłączaj takich urządzeń do sieci sam, tylko zgłoś je do IT.

D2 — SKRYPT BEZ SYGNATURY:
- Atak: Piszesz własny skrypt zamiast brać gotowego wirusa, więc antywirus nie zna jego sygnatury i łatwo może go przepuścić.
- Obrona: Antywirus nie wyłapie wszystkiego. Nie uruchamiaj plików ani skryptów z nieznanego źródła, nawet gdy skaner nic nie znalazł, a dziwne zachowanie komputera zgłoś do IT.

D3 — ZASZYFROWANY NOŚNIK:
- Zagrożenie (nagłówek „Zagrożenie — przed czym chronisz dane:”): Kto znajdzie albo ukradnie niezaszyfrowany dysk, odczyta z niego wszystkie firmowe dane.
- Obrona: Kopię firmowych danych trzymaj tylko na zaszyfrowanym dysku lub pendrivie od IT. Hasła do niego nie wysyłaj razem z nim ani czatem, który ktoś może podglądać — podaj je osobno, np. telefonicznie. Zgubienie nośnika zgłoś od razu.

D4 — KOPIA W INNYM MIEJSCU:
- Zagrożenie (nagłówek „Zagrożenie — przed czym chronisz dane:”): Ransomware albo skrypt z dostępem do sieci kasuje każdą kopię, do której sięga — tak jak Twój skrypt w chmurze.
- Obrona: Zasada 3-2-1: trzy kopie, dwa rodzaje nośników, jedna poza firmą i odłączona od sieci — tej nie zaszyfruje ransomware. Ważne pliki trzymaj na dysku sieciowym, nie tylko na laptopie.

D5 — NOŚNIK W PEWNE RĘCE:
- Zagrożenie (nagłówek „Zagrożenie — przed czym chronisz dane:”): Nośnik zostawiony bez opieki może zabrać każdy, a zgubione dyski to częsta droga wycieku danych.
- Obrona: Nośnika z firmowymi danymi nie zostawiaj bez opieki — w aucie, sali czy na biurku. Przekazuj go osobiście, a zgubienie zgłoś od razu do IT.

---

## Odchylenia od VR
- `[ZMIANA WZGLĘDEM VR]` **Mówcy w czacie** (weryfikacja klatek 04.12.2026): pięć kwestii, które plik z Gemini przypisał BM, mówi gracz („ŻEBY NAMIERZYĆ KAMERY…”, „-”, „WSZYSTKO POKRYWA SIĘ…”, „MAM SPECJALNĄ… OBUDOWĘ…”, „TO CHYBA TYLE…”). Ustalone po stronie ikony przy dymku. Kwestia „MAM SPECJALNĄ…” `[NIEPEWNE]`, ale zgodna z tym, że obudowa leży na biurku gracza.
- `[ZMIANA WZGLĘDEM VR]` **Pusty dymek „-”** po żarcie gracza o anonimowości usunięty (pozostałość w VR).
- `[ZMIANA WZGLĘDEM VR]` **Numeracja decyzji**: D3 = kod autodestrukcji, D4 = park, D5 = miejsce zrzutu (z ekranu `TWOJE WYBORY`); `DEZAKTYWUJ` przy dronie pominięty, tylko `PRZYGOTUJ DO WYLOTU` (jak M3 i M6).
- `[ZMIANA WZGLĘDEM VR]` **D1–D5**: w VR tylko ścieżka idealna; poziomy, odrzucenie D3, skutki D1 i D5 oraz ekrany porażki D2 i D4 według decyzji właściciela 04.12.2026 (`docs/status.md`).
- `[ZMIANA WZGLĘDEM VR]` **Etap 2**: obrysowanie laserem → prostokąt myszą; hasła przeciągane w obrębie jednego ekranu; podglądy wysyłane przyciskiem `WYŚLIJ NA CZAT` zamiast przeciągania na czat. Komunikaty `NIEPRAWIDŁOWE HASŁO` i `BYTE_MASTER PROSIŁ O INNE KAMERY` dopisane. W VR //MAPY otwiera się przed //TOR (bez danych); w grze dopiero po zakupie listy.
- `[ZMIANA WZGLĘDEM VR]` **Etap 4**: obudowa przeciągana na SUN-03 w osobnej aplikacji `//ZAKŁÓCACZ: SUN-03` zamiast fizycznego położenia na biurku w pokoju VR.
- `[ZMIANA WZGLĘDEM VR]` **Etap 5**: ładunek przeciągany na drona zamiast podawania w pokoju; lot nad parkiem strzałkami/WASD zamiast drążka; przycisk `ZRZUĆ ŁADUNEK` nie podświetla się nad ławką (w VR zielony nad celem).
- `[ZMIANA WZGLĘDEM VR]` **Spójniki i odpowiedzi mentora**: `[SPÓJNIK]` po rozmowie startowej, po etapie 1 i w wariancie Tarnogaju; `[ODCHYLENIE]` odpowiedzi BM po „TO KEVIN…” i przed „NO TO LECIMY”.
- `[ZMIANA WZGLĘDEM VR]` **Mostek końcowy**: warianty po D5 i 3 warianty BM (100% / ≥ 70% / < 70%).
- `[ZMIANA WZGLĘDEM VR]` **Kanon**: data `28.05.2026` jak w M8 (nagranie M9: `19.05.2026`); bez licznika `8/10 → 9/10` (precedens M5–M7). Kevin 1:1 z VR, po implementacji wpis do `kanon-fabuly.md`.
- `[ZMIANA WZGLĘDEM VR]` **Pulpit**: tylko aplikacje używane w misji; bez `//DYSK E: PENDRIVE` i `//MAIL`; bez paska `//EDYTOR STRON WWW` w oknach //MAPY i //BAZA_WIRUSÓW (pozostałość szablonu VR).
- `[ZMIANA WZGLĘDEM VR]` **Zakończenie**: ekran VR `PRZEJĄŁEŚ SŁABO ZABEZPIECZONE KAMERY I STWORZYŁEŚ BACKUP 3-2-1` z `TWOJE WYBORY` i `CO POWINIENEŚ ZAPAMIĘTAĆ?` pominięty — zastępuje go raport pooperacyjny silnika (`//RAPORT POOPERACYJNY`, lekcje D1–D5); treści `CO POWINIENEŚ ZAPAMIĘTAĆ?` idą do książki Moodle. Zachęta do „PANELU BAZA WIEDZY W DARKNECIE” pominięta (baza wiedzy jest w Moodle).
- `[ZMIANA WZGLĘDEM VR]` **Kolejność opcji**: idealna pierwsza tylko w scenariuszu; w grze karty tasowane.
- `[ZMIANA WZGLĘDEM VR]` **Nagłówek raportu**: „DANE ZABEZPIECZONE PRZED YOURFUEL” zamiast „ZHAKOWANO YOURFUEL” — gracz nie atakuje YourFuel, tylko chroni przed nimi dane BM (decyzja właściciela 04.12.2026).
- `[ZMIANA WZGLĘDEM VR]` **Hasło skryptu**: gracz nie podaje hasła `HJ3105081#@!*S` na czacie („…PODAM CI JE INNĄ DROGĄ, NIE PRZEZ CZAT”), bo wysyłanie hasła komunikatorem to zły wzorzec w kursie (decyzja właściciela 04.12.2026).
- `[ZMIANA WZGLĘDEM VR]` **Lekcje D3–D5 (QA, decyzja właściciela 07.12.2026)**: D3–D5 to kroki ochrony danych, więc pole ataku opisuje zagrożenie pod nagłówkiem „Zagrożenie — przed czym chronisz dane:” (`attackLabel` w raporcie silnika). ZADANIE przy locie drona złagodzone do „ZRZUĆ OBUDOWĘ DYSKU W UMÓWIONYM MIEJSCU.”
- [ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026] Obrona D3 (M9-Ś2, `docs/audyt-merytoryczny-m8-m9.md`): hasła do zaszyfrowanego nośnika nie wysyła się razem z nim ani podglądanym czatem — gra nagradza kod autodestrukcji wysłany czatem, raport to prostuje. Zatwierdzone przez właściciela.
