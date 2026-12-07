# Misja 6: Greeder
- id: mission-6-greeder
- firma: Greeder
- nagroda: 2.38 BTC
- kolor: #00ff66
- data fabularna: 19.05.2026
- ocenianych decyzji: 4

Źródło prawdy: `docs/scenariusz-vr.md` (nagranie VR https://youtu.be/fiTD0hDZSQo, ścieżka idealna) oraz decyzje z sesji dopracowania (`docs/status.md`). Wynik zaliczający: 70% (`passingScore`). Podsumowanie: „ZHAKOWANO GREEDER”, „UKOŃCZONO ZADANIE 6”.

Aplikacje na pulpicie (poza czatem i raportem): `//ZAKŁÓCACZ: SUN-03` (etapy 1, 2, 7), `//EDYTOR STRON WWW` (etapy 3, 4), `//DRON: CONDOR MIT63` (etapy 5, 6, 8). Kilka etapów w jednej aplikacji — jak `rat_session` w M3.

---

## Intro (dialog z BYTE_MASTER)
- BM: PUK? PUK?
- GRACZ: WIDZĘ, ŻE TYM RAZEM TO TOBIE HUMOR DOPISUJE
- BM: ZGADZA SIĘ, A WSZYSTKO DZIĘKI DOKUMENTOM, KTÓRE OD CIEBIE DOSTAŁEM OSTATNIM RAZEM
- GRACZ: MOŻE W TAKIM RAZIE POWIESZ MI, KIEDY OFICJALNIE DO WAS DOŁĄCZĘ? SZCZERZE, MAM JUŻ DOŚĆ KOLEJNYCH TESTÓW
- BM: JESTEŚ JUŻ PRAWIE U CELU. A TERAZ SŁUCHAJ
- BM: Z INFORMACJI, KTÓRE DOSTARCZYŁY RAPORTY BANKU BCORP WYNIKA, ŻE GŁÓWNĄ POMYSŁODAWCZYNIĄ I KOORDYNATORKĄ CAŁEGO PROJEKTU JEST ALEKSANDRA WALEWSKA I JEJ FIRMA GREEDER
- GRACZ: ONA NIE BYŁA PRZYPADKIEM ZAMIESZANA W AFERĘ Z PIRAMIDĄ FINANSOWĄ?
- BM: DOKŁADNIE TAK, ALE TO NIE KONIEC. DOWIEDZIAŁEM SIĘ, ŻE DZISIAJ W GRAND HOTEL ODBĘDZIE SIĘ DEGUSTACJA WINA ZE ZBIÓRKĄ FUNDUSZY DLA INWESTORÓW NOWEJ RAFINERII. ORGANIZUJE JĄ NIKT INNY JAK WŁAŚNIE NASZA OLA
- GRACZ: W GRĘ WCHODZI PEWNIE GRUBA KASA
- BM: OGROMNA. MUSIMY JĄ PRZECHWYCIĆ
- GRACZ: TAKA AKCJA NA PEWNO ZNIECHĘCI INWESTORÓW DO WSPIERANIA NOWEJ RAFINERII I BIZNESÓW WALEWSKIEJ. WIESZ COŚ WIĘCEJ?
- BM: GDY ROZPOCZNIE SIĘ OFICJALNIE ZBIERANIE DATKÓW, MUSIMY ZAKŁÓCIĆ SIEĆ KOMÓRKOWĄ, URUCHOMIĆ SWOJE WIFI I ...
- GRACZ: ... I POPROSIĆ O ZAAKCEPTOWANIE PODSTAWIONEGO REGULAMINU
- BM: ZACZYNASZ BYĆ ZA DOBRY W TE KLOCKI, ALE - TAK. LUDZIE Z REGUŁY NIE CZYTAJĄ, NA CO WYRAŻAJĄ ZGODĘ, NASZA AKCJA BĘDZIE WIĘC PRAKTYCZNIE LEGALNA
- GRACZ: CZYLI PO ZAAKCEPTOWANIU REGULAMINU MA SIĘ POJAWIĆ STRONA DO WPŁACANIA DATKÓW Z PRZEKIEROWANIEM NA TWOJE KONTO?
- BM: ZGADZA SIĘ, WCIĄŻ MASZ TEGO DRONA, PRAWDA?
- GRACZ: TAK. MAM TEŻ ZAKŁÓCACZ SIECI KOMÓRKOWEJ. POCZEKAJ CHWILĘ, ZARAZ GO SKONFIGURUJĘ
- odblokuj: //ZAKŁÓCACZ: SUN-03

---

## Etap 1: //ZAKŁÓCACZ: SUN-03 (parowanie i ustawianie zakłóceń)
Klocek: NOWA MINIGRA (parowanie urządzenia; urządzenie na prawym monitorze)
Cel dydaktyczny: atak z podstawionym Wi-Fi wymaga wcześniejszego przygotowania sprzętu, który ktoś fizycznie przynosi albo podrzuca w pobliże ofiar.
Ekrany: start (`PAROWANIE URZĄDZENIA`) → krok 1: włączenie SUN-03 na prawym monitorze → krok 2: wyszukanie i potwierdzenie parowania → ustawianie zakłóceń (kostka `SUN-03` w pole)
Oceniane: brak | Flavor (nieoceniane): cały etap

Materiały na ekranie:
- Nagłówek: `//ZAKŁÓCACZ: SUN-03`
- Krok 1: `PAROWANIE URZĄDZENIA` — `KROK 1: URUCHOM SUN-03 PRZYTRZYMUJĄC EKRAN URZĄDZENIA (SPÓJRZ NA PRAWY MONITOR)`. ZADANIE: `WŁĄCZ ZAKŁÓCACZ SUN-03: PRZYTRZYMAJ JEGO EKRAN NA PRAWYM MONITORZE.`
- Prawy monitor: urządzenie SUN-03 „na biurku”; przytrzymanie ekranu urządzenia (~1 s) je włącza.
- Krok 2: `PAROWANIE URZĄDZENIA` — `KROK 2: WYSZUKAJ DOSTĘPNE URZĄDZENIA:` → `ZNALEZIONO 1 URZĄDZENIE` / `POTWIERDŹ PAROWANIE PRZYCISKIEM NA URZĄDZENIU`; na ekranie urządzenia (prawy monitor) przycisk `PARUJ URZĄDZENIE` → `POMYŚLNIE SPAROWANO URZĄDZENIE`. ZADANIE: `SPARUJ ZAKŁÓCACZ: POTWIERDŹ PAROWANIE PRZYCISKIEM NA URZĄDZENIU.`
- Ustawianie zakłóceń: `USTAWIANIE ZAKŁÓCEŃ` — `WRZUĆ KOSTKĘ ZAKŁÓCEŃ W PONIŻSZE POLE:` (kostka `SUN-03`, przeciągnięcie albo klik–klik) → `POMYŚLNIE USTAWIONO ZAKŁÓCENIA`. ZADANIE: `PRZECIĄGNIJ KOSTKĘ ZAKŁÓCEŃ SUN-03 W POLE.`

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „SUN-03 SPAROWANY. TERAZ PUNKT DOSTĘPU WIFI” [SPÓJNIK]
- BM: „PAMIĘTAJ TYLKO, ŻEBY WYBRAĆ DOBRĄ NAZWĘ SIECI WIFI. TO ZBYT DOBRA OKAZJA, ŻEBY JĄ STRACIĆ PRZEZ GŁUPIE BŁĘDY” (z VR; przeniesione przed D1)
- odblokuj: ekran `KONFIGURACJA SIECI WIFI` w //ZAKŁÓCACZ: SUN-03

---

## Etap 2: //ZAKŁÓCACZ: SUN-03 (konfiguracja sieci Wi-Fi)
Klocek: ChoiceCards
Cel dydaktyczny: przestępcy nadają fałszywej sieci nazwę miejsca, w którym są ofiary, żeby goście połączyli się z nią bez zastanowienia (atak „evil twin”).
Ekrany: zapowiedź (`KONFIGURACJA SIECI WIFI` — `NASTĘPNE KROKI POZWOLĄ CI SKONFIGUROWAĆ USTAWIENIA SIECI WIFI`) → wybór nazwy (D1) → `POMYŚLNIE SKONFIGUROWANO ZAKŁÓCACZ Z PUNKTEM DOSTĘPU WIFI`
Oceniane: D1
ZADANIE (wybór): `NADAJ NAZWĘ SIECI WIFI.` Karty pokazują samą nazwę, bez opisów.

Decyzja D1: "PROSZĘ PODAĆ NAZWĘ DLA SIECI WIFI:"
- GRAND_HOTEL_WIFI | ideal | —
- GREEN_MOTEL_WIFI | suboptimal, odrzucany przez mentora (B2): "GREEN MOTEL? DEGUSTACJA JEST W GRAND HOTELU, NIKT TAM NIE PODEPNIE SIĘ POD SIEĆ MOTELU. WYBIERZ INACZEJ." | Sieć z nazwą obcego motelu nie pasuje do miejsca degustacji — goście by się z nią nie połączyli.
- WIFI_GARD_HOTEL | suboptimal | Przekręcona nazwa hotelu zwraca uwagę — część gości ominęła Twoją sieć.

Skutek odroczony (gdy D1 = WIFI_GARD_HOTEL): w etapie 7 panel sieci pokazuje nazwę `WIFI_GARD_HOTEL`; w etapie 8 ok. połowa podłączonych gości i wpłat (tabela liczników w etapie 8) i komentarz mentora po wykryciu drona.

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „TERAZ TYLKO ODPOWIEDNI REGULAMIN ...”
- BM: „IM NUDNIEJ WYGLĄDA, TYM LEPIEJ. NIKT NIE CZYTA NUDNYCH REGULAMINÓW” [ODCHYLENIE: odpowiedź mentora]
- odblokuj: //EDYTOR STRON WWW

---

## Etap 3: //EDYTOR STRON WWW — projekt 1: regulamin sieci Wi-Fi
Klocek: NOWA MINIGRA (układanka strony z oceną przy zapisie) + ChoiceCards
Cel dydaktyczny: klauzulę o przejęciu „wszelkich danych” chowa się w zwykle wyglądającym regulaminie sieci Wi-Fi, który ludzie akceptują bez czytania.
Ekrany: menu (`NOWY PROJEKT`) → krok 1: układanka regulaminu (D2) → krok 2: co po akceptacji (D3) → menu (`DODAJ KOLEJNY PROJEKT`)
Oceniane: D2, D3

Materiały na ekranie (krok 1):
- `EDYTOR STRON WWW` — `KROK 1: PRZECIĄGNIJ INFORMACJE I KOMPONENTY NA GŁÓWNYM EKRANIE`. ZADANIE: `UŁÓŻ STRONĘ REGULAMINU SIECI WIFI: PRZECIĄGNIJ ELEMENTY NA MAKIETĘ I ZAPISZ.`
- Pola makiety (od góry): `IKONA`, `TYTUŁ REGULAMINU`, `TREŚĆ REGULAMINU`, `PRZYCISK`.
- Elementy (6, kolejność tasowana): przycisk `ZAAKCEPTUJ`; ikona Wi-Fi; ikona dymka czatu; tytuł `REGULAMIN SIECI WIFI`; tytuł `SIEĆ MOBILNA SUN-03`; treść:
  `1. REGULAMIN OKREŚLA ZASADY KORZYSTANIA Z SIECI WIFI.`
  `2. KAŻDY KTO KORZYSTA Z SIECI WIFI, JEST ZOBOWIĄZANY DO WYKORZYSTYWANIA JEJ ZGODNIE Z PRAWEM.`
  `3. WŁAŚCICIEL ZASTRZEGA SOBIE PRAWO DO KORZYSTANIA ZE WSZELKICH DANYCH UZYSKANYCH PODCZAS UŻYWANIA SIECI WIFI.`
- Mechanika: przeciąganie albo klik–klik. Pole `IKONA` przyjmuje obie ikony, pole `TYTUŁ REGULAMINU` oba tytuły; treść i przycisk pasują tylko do swoich pól. Przycisk `ZAPISZ` aktywny, gdy wszystkie 4 pola są zajęte; zapis = decyzja D2.

Decyzja D2: "UŁÓŻ STRONĘ REGULAMINU SIECI WIFI:" (odpowiedź w raporcie = ułożenie)
- IKONA WIFI + „REGULAMIN SIECI WIFI” | ideal | —
- IKONA DYMKA CZATU + „REGULAMIN SIECI WIFI” | suboptimal | Ikona czatu nie pasuje do strony sieci Wi-Fi — strona wygląda mniej wiarygodnie.
- DOWOLNA IKONA + „SIEĆ MOBILNA SUN-03” | critical (wykrycie) | Tytuł z nazwą zakłócacza zdradziłby każdemu gościowi, że sieć nie należy do hotelu — akcja byłaby spalona od pierwszego połączenia.

Decyzja D3 (krok 2): "CO POWINNO SIĘ STAĆ PO ZAAKCEPTOWANIU REGULAMINU?"
ZADANIE: `ZDECYDUJ, CO ZOBACZY GOŚĆ PO AKCEPTACJI REGULAMINU.`
- PRZEJDŹ DO KOLEJNEJ STRONY WWW | ideal | —
- ZAMKNIJ PRZEGLĄDARKĘ | suboptimal, odrzucany przez mentora (B2): "ZAMKNIESZ IM PRZEGLĄDARKĘ, TO GDZIE ZOBACZĄ STRONĘ Z DATKAMI? WYBIERZ INACZEJ." | Zamknięta przeglądarka nie pokaże gościom strony zbiórki — cały plan traci sens.
- NIC NIE RÓB | suboptimal | Bez przekierowania goście zostają na regulaminie — stronę zbiórki znalazło niewielu.

Skutek odroczony (gdy D3 = NIC NIE RÓB): inny tekst ekranu zapisu w etapie 4; w etapie 8 ok. 1/5 wpłat przy tej samej liczbie gości (tabela liczników) i komentarz mentora po wykryciu drona.

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „... I STRONA...”
- BM: „NIECH WYGLĄDA JAK OFICJALNA STRONA DEGUSTACJI. NA SZCZYTNY CEL LUDZIE DAJĄ CHĘTNIEJ” [ODCHYLENIE: odpowiedź mentora]
- odblokuj: projekt 2 w //EDYTOR STRON WWW (`DODAJ KOLEJNY PROJEKT`)

---

## Etap 4: //EDYTOR STRON WWW — projekt 2: strona do wpłacania datków
Klocek: NOWA MINIGRA (3 kroki z podglądem strony)
Cel dydaktyczny: fałszywa strona zbiórki zyskuje wiarygodność dzięki nazwie i oprawie wydarzenia, a pieniądze trafiają na konto atakującego.
Ekrany: krok 1 `ZAPROJEKTUJ` → krok 2 `WKLEJ GRAFIKI` → krok 3 `PODŁĄCZ KONTO BANKOWE` → `ZAPISZ PROJEKT` → `PROJEKTY ZAPISANE`
Oceniane: brak | Flavor (nieoceniane): cały etap

Materiały na ekranie (po każdym przycisku podgląd strony wyraźnie się zmienia):
- Krok 1: `KROK 1: ZAPROJEKTUJ UŁOŻENIE ELEMENTÓW NA STRONIE, ABY ZACHĘCIĆ DO WPŁACANIA DATKÓW`. ZADANIE: `ZAPROJEKTUJ UKŁAD STRONY ZBIÓRKI.` Efekt: pojawia się nagłówek `DEGUSTACJA WIN W GRAND HOTEL`, podtytuł `DZIĘKUJEMY ZA PRZYBYCIE!`, treść `ZACHĘCAMY DO WSPIERANIA NASZEJ SPRAWY POPRZEZ WPŁACANIE DATKÓW`, przycisk `WPŁAĆ DATEK`.
- Krok 2: `KROK 2: WKLEJ GRAFIKI, KTÓRE UWIARYGODNIĄ CEL STRONY`. ZADANIE: `WKLEJ GRAFIKI WYDARZENIA.` Efekt: kieliszek czerwonego wina z sercem, czerwona szata, zakładki `DEGUSTACJA`, `O NAS`.
- Krok 3: `KROK 3: PODŁĄCZ SWOJE KONTO BANKOWE, NA KTÓRE BĘDĄ WPŁACANE DATKI`. ZADANIE: `PODŁĄCZ KONTO, NA KTÓRE TRAFIĄ DATKI.` Efekt: pod przyciskiem `WPŁAĆ DATEK` pole odbiorcy z zamaskowanym numerem (`•••• •••• •••• 7314`), bez pełnego numeru.
- Zapis: `PROJEKTY ZAPISANE` —
  - (gdy D3 = PRZEJDŹ DO KOLEJNEJ STRONY WWW) `REGULAMIN URUCHOMI SIĘ PO OTWORZENIU PRZEGLĄDARKI. PO JEGO ZAAKCEPTOWANIU OTWORZY SIĘ STRONA ZBIERAJĄCA DATKI` (z VR)
  - (gdy D3 = NIC NIE RÓB) `REGULAMIN URUCHOMI SIĘ PO OTWORZENIU PRZEGLĄDARKI. STRONA ZBIERAJĄCA DATKI CZEKA POD WŁASNYM ADRESEM`

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „... I GOTOWE. TERAZ TYLKO ZAŁADUJĘ ZAKŁÓCACZ DO DRONA I MOŻEMY LECIEĆ”
- BM: „DAJ ZNAĆ, JAK ZBIERZESZ JUŻ KASĘ”
- odblokuj: //DRON: CONDOR MIT63

---

## Etap 5: //DRON: CONDOR MIT63 (aktywacja, ładunek, cel lotu)
Klocek: dron z M3 przeniesiony do silnika (reguła dwóch; zmiana silnika do zatwierdzenia w kroku 3)
Cel dydaktyczny: fałszywy punkt dostępu i zakłócacz działają tylko blisko ofiar, więc atakujący musi dostarczyć sprzęt na miejsce wydarzenia.
Ekrany: start (`AKTYWUJ`) → panel drona (`PRZYGOTUJ DO WYLOTU`) → ładunek: przeciągnięcie SUN-03 na drona (`ZATWIERDŹ`) → plan miasta (D4) → lot
Oceniane: D4

Materiały na ekranie:
- Parametry: `STAŁE PRZEKAZYWANIE WIDEO`, `MAKSYMALNA PRĘDKOŚĆ 25 KM/H`, `POŁĄCZONY Z ODBIORNIKIEM HAKERA` (jak M3)
- Statusy: `STOI W POKOJU HAKERA` → `CZEKA NA ŁADUNEK` → `CZEKA NA WSPÓŁRZĘDNE` → `LECI Z WYSOKĄ PRĘDKOŚCIĄ` (w VR „ZLOKALIZOWANO DRONA” i „(ROZEJRZYJ SIĘ PO POKOJU)” — pominięte jak w M3)
- ZADANIA: `AKTYWUJ DRONA.` → `PRZYGOTUJ DRONA DO WYLOTU I PODWIEŚ ŁADUNEK: PRZECIĄGNIJ ZAKŁÓCACZ SUN-03 NA DRONA.` → `WSKAŻ NA PLANIE MIASTA HOTEL, DO KTÓREGO LECI DRON.`
- Plan miasta: 4 piny z hotelami; bez podpisu, który z nich jest celem.

Decyzja D4: "DO JAKIEGO MIEJSCA MA POLECIEĆ DRON?"
- 3 GRAND HOTEL | ideal | —
- 1 BEST HOTEL | critical, failTitle: "OPERACJA NIEUDANA" | Dron poleciał do złego hotelu — w miejscu degustacji nie będzie Twojej sieci.
  failText: "Dron poleciał do Best Hotel, a degustacja odbywa się gdzie indziej. Zakłócacz i nasza sieć nie dotrą do gości zbiórki, a operacji nie da się już uratować. Miejsce degustacji podał Ci BYTE_MASTER w rozmowie."
- 2 GREEN HOTEL | critical, failTitle: "OPERACJA NIEUDANA" | jak wyżej
  failText: jak wyżej z „Green Hotel”
- 4 GARD HOTEL | critical, failTitle: "OPERACJA NIEUDANA" | jak wyżej
  failText: jak wyżej z „Gard Hotel”

Mostek: brak — po locie ta sama aplikacja przechodzi do kamery (etap 6).

---

## Etap 6: //DRON: CONDOR MIT63 (kamera i labirynt wentylacji)
Klocek: NOWA MINIGRA (kamera drona nad dachem + labirynt; labirynt wspólny z etapem 8)
Cel dydaktyczny: nieautoryzowany punkt dostępu można ukryć w infrastrukturze budynku tak, by obejmował salę wydarzenia, a nikt go nie widział.
Ekrany: kamera (`URUCHOM KAMERĘ`) → `ZLOKALIZUJ SZYB WENTYLACYJNY` (klik w kratkę na obrazie z kamery) → `WLEĆ DO SZYBU` → `DRON JEST W SYSTEMIE WENTYLACJI HOTELU` (`PRZEJDŹ NA STEROWANIE RĘCZNE`) → labirynt → `DRON USTAWIONY W OPTYMALNEJ POZYCJI`
Oceniane: brak | Flavor (nieoceniane): cały etap

Materiały na ekranie:
- HUD: `KAMERA AKTYWNA`, bateria `94%`, licznik czasu od `00:00:01`
- ZADANIA: `URUCHOM KAMERĘ DRONA.` → `ZNAJDŹ NA OBRAZIE Z KAMERY SZYB WENTYLACYJNY I WLEĆ DO NIEGO.` → `DOPROWADŹ DRONA KANAŁAMI WENTYLACJI DO PUNKTU NAD SALĄ.`
- Podpowiedź sterowania: `STERUJ DRONEM STRZAŁKAMI LUB WASD ALBO KLIKAJ SĄSIEDNIE POLA KORYTARZA` (w VR: `PRZESUŃ THUMBSTICK NA BOKI, ABY STEROWAĆ DRONEM`)
- Labirynt jak w VR (QA R3-05): cienkie ściany, ślepe zaułki i pętle, w których można się zgubić; wlot po lewej, cel po prawej. Dron leci płynnie, ściany go zatrzymują.

Mostek (rozmowa do kolejnego etapu):
- GRACZ: „DRON W OPTYMALNEJ POZYCJI. ODPALAM ZAKŁÓCACZ” [SPÓJNIK]
- BM: „W SAMĄ PORĘ. WŁAŚNIE RUSZYŁA ZBIÓRKA” [ODCHYLENIE: odpowiedź mentora]
- odblokuj: panel częstotliwości w //ZAKŁÓCACZ: SUN-03 (w VR przycisk `URUCHOM ZAKŁÓCACZ SUN-03`)

---

## Etap 7: //ZAKŁÓCACZ: SUN-03 (częstotliwości i uruchomienie Wi-Fi)
Klocek: NOWA MINIGRA (dopasowanie kostek; mechanika jak w etapie 1)
Cel dydaktyczny: zagłuszenie sieci komórkowej zostawia gościom jako jedyne działające połączenie podstawione Wi-Fi.
Ekrany: siatka 6 pól → `TRANSMISJA DANYCH ZAKŁÓCONA POMYŚLNIE` (`AKTYWUJ WIFI`) → panel sieci ze statystykami
Oceniane: brak | Flavor (nieoceniane): cały etap

Materiały na ekranie:
- `WRZUĆ KOSTKI ZAKŁÓCEŃ DO ODPOWIEDNICH PÓL:`. ZADANIE: `PRZECIĄGNIJ KAŻDĄ KOSTKĘ CZĘSTOTLIWOŚCI DO JEJ POLA.`
- Pola (2×3): górny rząd `900MHZ`, `1720MHZ`, `1770MHZ`; dolny `1710MHZ`, `880MHZ`, `1755MHZ`. Kostki: te same wartości, kolejność tasowana. Przeciąganie albo klik–klik; kostka pasuje tylko do swojego pola, złe upuszczenie ją odbija.
- `SIEĆ WIFI` — `TRANSMISJA DANYCH ZAKŁÓCONA POMYŚLNIE`, przycisk `AKTYWUJ WIFI`. ZADANIE: `AKTYWUJ SIEĆ WIFI.`
- Panel: `SIEĆ WIFI: AKTYWNA` z nazwą wybraną w D1 (`GRAND_HOTEL_WIFI` albo `WIFI_GARD_HOTEL`) | `POŁĄCZENI UŻYTKOWNICY: 0` → `1` → `2` | `SUMA WPŁAT: $ 0`

Mostek (rozmowa do kolejnego etapu):
- PRZESKOK CZASU: 20:00 → 22:36
- odblokuj: etap 8 (panel sieci po przeskoku, potem alarm)

---

## Etap 8: //ZAKŁÓCACZ: SUN-03 → //DRON: CONDOR MIT63 (wykrycie i ucieczka)
Klocek: NOWA MINIGRA (labirynt z etapu 6 w drugą stronę, na czas)
Cel dydaktyczny: zakłócanie i fałszywy sygnał zostawiają ślad, po którym ochrona obiektu może namierzyć źródło ataku.
Ekrany: panel sieci po przeskoku (liczniki) → alert `DRON ZOSTAŁ WYKRYTY` / `ZALECANE PODJĘCIE AKCJI` → rozmowa z BYTE_MASTEREM → labirynt ucieczki (licznik od `00:49` w dół) → `POMYŚLNIE OPUSZCZONO SYSTEM WENTYLACJI HOTELU` / `DRON WRACA DO POKOJU HAKERA` (`WYŁĄCZ APLIKACJĘ DRONA`)
Oceniane: brak | Flavor (nieoceniane): cały etap

Liczniki po przeskoku (start → koniec rozmowy z mentorem):

| Wybory | Połączeni | Suma wpłat |
|---|---|---|
| D1 = GRAND_HOTEL_WIFI, D3 = PRZEJDŹ… (VR) | 191 → 209 | $ 191 200 → $ 194 100 |
| D1 = WIFI_GARD_HOTEL | 94 → 103 | $ 94 300 → $ 95 800 |
| D3 = NIC NIE RÓB | 191 → 209 | $ 38 400 → $ 39 900 |
| oba słabsze | 94 → 103 | $ 18 900 → $ 19 600 |

Rozmowa po alarmie (czat, zegar 22:36):
- GRACZ: „JESTEŚMY SPALENI!”
- BM: „CO SIĘ DZIEJE?”
- GRACZ: „WYKRYLI NAS, MUSZĘ SIĘ STĄD ZBIERAĆ”
- BM (gdy D1 i D3 idealne): „SZKODA, MOGLIBYŚMY ZEBRAĆ O WIELE WIĘCEJ. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC” (z VR)
- BM (gdy D1 = WIFI_GARD_HOTEL, D3 idealne): „SZKODA. PRZEZ TĘ PRZEKRĘCONĄ NAZWĘ SIECI POŁOWA GOŚCI CIĘ OMINĘŁA. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC”
- BM (gdy D3 = NIC NIE RÓB, D1 idealne): „SZKODA. BEZ PRZEKIEROWANIA DO ZBIÓRKI TRAFIŁO NIEWIELU. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC”
- BM (gdy oba słabsze): „SZKODA. PRZEKRĘCONA NAZWA SIECI I BRAK PRZEKIEROWANIA KOSZTOWAŁY NAS WIĘKSZOŚĆ WPŁAT. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC”
- odblokuj: ucieczkę w //DRON: CONDOR MIT63

Ucieczka:
- ZADANIE: `WYPROWADŹ DRONA Z WENTYLACJI, ZANIM SKOŃCZY SIĘ CZAS.`
- Labirynt jak w etapie 6, od prawej do lewej, sterowanie jak w etapie 6.
- Koniec czasu: ekran `ZOSTAŁEŚ WYKRYTY!` i powtórka misji (ochrona hotelu przechwyciła drona). Nie jest decyzją — w raporcie brak wiersza. Czas 49 s skalibrować w kroku 3 tak, by przy klawiaturze był wykonalny z zapasem.

Mostek końcowy (po wyjściu z wentylacji):
- GRACZ: „MIŁO, ŻE MOGĘ NA CIEBIE LICZYĆ. CZEKAM NA KASĘ ZE ZLECENIA”
- BM (wariant 1 — 100%, bez odrzuceń): „BITCOINY SĄ JUŻ NA TWOIM KONCIE. TYM RAZEM MIAŁEŚ SPORO SZCZĘŚCIA” (z VR)
- BM (wariant 2 — słabiej, wynik ≥ 70%): „BITCOINY SĄ JUŻ NA TWOIM KONCIE, CHOĆ MNIEJ, NIŻ LICZYŁEM. TYM RAZEM MIAŁEŚ SPORO SZCZĘŚCIA. NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW”
- BM (wariant 3 — wynik < 70%): „PRZELAŁEM TYLE, ILE BYŁA WARTA TA ROBOTA. ZA DUŻO BŁĘDÓW JAK NA KOGOŚ, KTO CHCE DO NAS DOŁĄCZYĆ. PRZEJRZYJ RAPORT”
- odblokuj: //RAPORT POOPERACYJNY

---

## Debrief

Lekcje przy decyzjach (format: `mission-standard.md`, „Raport końcowy”; wzorzec M5 D1–D3). Odpowiedź idealna jako „LEPIEJ” i feedback słabszych opcji jako „CO BYŁO ŹLE” — z decyzji wyżej.

D1 — FAŁSZYWA SIEĆ HOTELU:
- Atak: Nazywasz swoją sieć tak jak hotel (GRAND_HOTEL_WIFI), więc goście łączą się z nią bez wahania.
- Obrona: Nazwa sieci niczego nie dowodzi, bo każdy może nadać taką samą. Zapytaj obsługę o prawdziwą sieć. W obcej sieci Wi-Fi nie loguj się do poczty firmowej ani banku, a jeśli musisz, użyj firmowego VPN.

D2 — REGULAMIN BEZ CZYTANIA:
- Atak: Chowasz zgodę na „korzystanie ze wszelkich danych” w zwykłym regulaminie, bo nikt go nie czyta przed kliknięciem ZAAKCEPTUJ.
- Obrona: Zanim zaakceptujesz, przeczytaj zdania o danych. Zgoda na korzystanie ze „wszelkich danych” w zamian za darmowe Wi-Fi to sygnał, żeby z tej sieci zrezygnować. Kliknięty regulamin nie czyni kradzieży legalną: jeśli coś cię spotkało, zgłoś to na policję i do banku.

D3 — PRZEKIEROWANIE NA ZBIÓRKĘ:
- Atak: Po akceptacji regulaminu przeglądarka sama otwiera stronę zbiórki, a goście biorą ją za część wydarzenia.
- Obrona: Nie wpłacaj przez stronę, która sama wyskoczyła po podłączeniu do Wi-Fi. Sposób wpłaty i numer konta sprawdź u organizatora albo na jego oficjalnej stronie.

D4 — ZAGŁUSZONY ZASIĘG:
- Atak: Dron zostawia zakłócacz w Grand Hotelu: goście tracą zasięg komórkowy i zostaje im tylko Twoje Wi-Fi.
- Obrona: Nagły brak zasięgu i jednocześnie dostępne Wi-Fi to sygnał ataku. Nie łącz się z tą siecią, wyjdź przed budynek po zasięg i zgłoś to ochronie. Zagłuszanie sieci jest przestępstwem.

Lekcje VR („CO POWINIENEŚ ZAPAMIĘTAĆ?”: regulaminy, publiczne Wi-Fi, przelewy i konta bankowe) trafiają do książki Moodle w kroku 5.

---

## Odchylenia od VR
- `[ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026]` **Obrona D2**: dopisane zdanie „Kliknięty regulamin nie czyni kradzieży legalną: jeśli coś cię spotkało, zgłoś to na policję i do banku.”, które prostuje kwestię BM z intro („NASZA AKCJA BĘDZIE WIĘC PRAKTYCZNIE LEGALNA”). Kwestia BM bez zmian (kłamstwo przestępcy). Decyzja właściciela 07.12.2026.
- `[ZMIANA PO AUDYCIE MERYTORYCZNYM, 07.12.2026]` Obrona D1: zamiast „do ważnych kont loguj się przez internet z telefonu” (w tej misji telefon nie ma zasięgu) — „W obcej sieci Wi-Fi nie loguj się do poczty firmowej ani banku, a jeśli musisz, użyj firmowego VPN” (Ś8). Decyzja właściciela 07.12.2026.
- `[ZMIANA WZGLĘDEM VR]` **4 oceniane decyzje zamiast 5** (decyzja właściciela 30.11.2026): na nagraniu widać 4 wybory; piątego nie przewinięto i go nie odtwarzamy.
- `[ZMIANA WZGLĘDEM VR]` **Numeracja decyzji** jak na ekranie VR „TWOJE WYBORY”: D1 nazwa sieci, D2 układanka regulaminu, D3 co po akceptacji, D4 cel drona (plik z Gemini numerował D1/D2/D3 bez układanki).
- `[ZMIANA WZGLĘDEM VR]` **Etap 1**: urządzenie SUN-03 na prawym monitorze zamiast rekwizytu w pokoju; przytrzymanie ekranu myszą (~1 s), przycisk `PARUJ URZĄDZENIE` na urządzeniu, kostka przeciągana albo klik–klik. Tekst `(ROZEJRZYJ SIĘ PO POKOJU)` → `(SPÓJRZ NA PRAWY MONITOR)`.
- `[ZMIANA WZGLĘDEM VR]` **Kwestia BM „PAMIĘTAJ TYLKO, ŻEBY WYBRAĆ DOBRĄ NAZWĘ…”** pada przed D1 (mostek etapu 1), nie po wyborze nazwy jak w pliku z Gemini.
- `[ZMIANA WZGLĘDEM VR]` **D2**: w VR układanka bez wyboru, a raport pyta „CZY UTWORZONO NAJLEPSZĄ TREŚĆ REGULAMINU WIFI?” → „TAK”. W grze pola ikony i tytułu przyjmują też dystraktory, ocena zapada przy `ZAPISZ`, pytanie w raporcie to `UŁÓŻ STRONĘ REGULAMINU SIECI WIFI:`, a odpowiedź opisuje ułożenie.
- `[ZMIANA WZGLĘDEM VR]` **Etap 4**: 3 przyciski jak w VR, ale po każdym widać zmianę na podglądzie strony; konto odbiorcy pokazane jako zamaskowany numer.
- `[ZMIANA WZGLĘDEM VR]` **Etap 5**: dron z M3 (przeniesiony do silnika), ładunek przeciągany na drona; statusy bez „ZLOKALIZOWANO DRONA” i „(ROZEJRZYJ SIĘ PO POKOJU)”.
- `[ZMIANA WZGLĘDEM VR]` **Etapy 6 i 8**: labirynt 2D z góry (12×8 komór, cienkie ściany jak w VR, dużo rozwidleń), płynny lot zamiast gałki: przytrzymane strzałki/WASD albo przytrzymany przycisk myszy na planszy (dron leci w stronę kursora); na zakrętach lot lekko wsuwa drona w boczny korytarz. Podpowiedź `LEĆ STRZAŁKAMI LUB WASD ALBO PRZYTRZYMAJ PRZYCISK MYSZY NA PLANSZY: DRON LECI W STRONĘ KURSORA` zamiast thumbsticka. Szyb wentylacyjny gracz wskazuje kliknięciem na obrazie z kamery.
- `[ZMIANA WZGLĘDEM VR]` **Etap 8**: koniec czasu ucieczki = `ZOSTAŁEŚ WYKRYTY!` i powtórka misji (decyzja właściciela 30.11.2026; VR nie pokazuje tej ścieżki).
- `[ZMIANA WZGLĘDEM VR]` **Etap 7**: kostki przeciągane albo klik–klik; panel sieci pokazuje nazwę z D1.
- `[ZMIANA WZGLĘDEM VR]` **Przeskok czasu** `20:00 → 22:36`: 22:36 z VR, 20:00 dopisane jako start zbiórki.
- `[ZMIANA WZGLĘDEM VR]` **Liczniki etapu 8** zależne od D1 i D3 (tabela w etapie 8); w VR tylko wariant idealny.
- `[ZMIANA WZGLĘDEM VR]` **Spójniki i odpowiedzi mentora**: kwestie gracza `[SPÓJNIK]` po etapach 1 i 6; odpowiedzi BM `[ODCHYLENIE]` po „TERAZ TYLKO ODPOWIEDNI REGULAMIN …”, „… I STRONA…” i spójniku etapu 6 (standard misji 2+: mentor towarzyszy całej misji).
- `[ZMIANA WZGLĘDEM VR]` **Kwestia BM po wykryciu drona** w 4 wariantach zależnych od D1 i D3; **mostek końcowy** w 3 wariantach (100% / ≥ 70% / < 70%).
- `[ZMIANA WZGLĘDEM VR]` **Kanon** (decyzja właściciela 30.11.2026): nagroda `2.38 BTC`, data `19.05.2026`, kolor `#00ff66`; bez licznika `6/10` i bez salda `16,45` (silnik ich nie ma; saldo VR nie zgadza się z sumą nagród).
- `[ZMIANA WZGLĘDEM VR]` **Literówka** w intro: „PEWNIĘ” → „PEWNIE”.
- `[ZMIANA WZGLĘDEM VR]` **Kolejność opcji**: idealna jest pierwsza tylko w scenariuszu; w grze karty i elementy są tasowane.
- `[ZMIANA WZGLĘDEM VR]` **Zakończenie**: ekrany VR „TWOJE WYBORY” i „CO POWINIENEŚ ZAPAMIĘTAĆ?” zastępuje raport pooperacyjny silnika; napis z animacji końcowej `ZAKŁÓCIŁEŚ SIEĆ GSM I PODŁOŻYŁEŚ WŁASNĄ SIEĆ WIFI` tylko, jeśli raport ma na to miejsce. Zachęta do „PANELU BAZA WIEDZY W DARKNECIE” pominięta (baza wiedzy jest w Moodle).
- `[NIEPEWNE]` Plik z Gemini nie był sprawdzony z nagraniem (krok Antigravity pominięty).

### Odchylenia z implementacji (krok 3, 01.12.2026) — do przejrzenia w QA

- `[ZMIANA WZGLĘDEM VR]` **Kilka etapów w jednej aplikacji** (zmiana silnika: „Kilka etapów w jednej aplikacji”, `docs/scenario-engine.md` sekcja 5). Etapy 5 i 6 to w kodzie jeden etap `drone_flight` (VR nie ma między nimi mostka). Etap 8 to dwa etapy: `jammer_alert` (panel po przeskoku, alarm, rozmowa) i `drone_escape` (ucieczka, mostek końcowy). Aplikacja zakłócacza zostaje otwarta przy przeskoku czasu i w trakcie rozmowy po alarmie (`closeActiveApp: false`), żeby liczniki było widać.
- `[ZMIANA WZGLĘDEM VR]` **Etap 3, układanka**: pula 6 elementów stoi na prawym monitorze, makieta na głównym ekranie (inaczej długa treść regulaminu nie mieści się przy 1366×768). Na czas kroku 1 czat jest schowany.
- `[ZMIANA WZGLĘDEM VR]` **D2 critical** (tytuł „SIEĆ MOBILNA SUN-03”): dwie opcje w danych (z ikoną Wi-Fi i z ikoną czatu), ten sam feedback; ekran porażki domyślny „ZOSTAŁEŚ WYKRYTY!” z feedbackiem w szczegółach.
- `[ZMIANA WZGLĘDEM VR]` **Etap 6, kamera**: bez grafiki `hotel_roof` dach jest rysunkiem SVG (lądowisko, klimatyzatory, świetlik, okrągły wywietrznik, kominki). Tylko kratka szybu ma lamele (QA R3-04: druga podobna kratka myliła). Właściwa kratka: `ventHotspot` w % kadru 16:9.
- `[ZMIANA WZGLĘDEM VR]` **Etap 8, ucieczka**: przed labiryntem ekran alarmu `DRON ZOSTAŁ WYKRYTY` / `ZALECANE PODJĘCIE AKCJI` z przyciskiem `PRZEJDŹ NA STEROWANIE RĘCZNE`; licznik 00:49 rusza po nim i biegnie także po zamknięciu okna. Najkrótsza droga to 36 komór z 21 rozwidleniami; bezbłędny przelot klawiaturą trwa ok. 13 s (przeglądarka, 01.12.2026), reszta limitu to czas na błądzenie.
- `[ODCHYLENIE: tekst interfejsu]` Teksty dopisane w implementacji (nie z VR, do akceptacji w QA): ZADANIA `ROZPOCZNIJ PAROWANIE ZAKŁÓCACZA SUN-03.`, `WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.` (ekrany czekania), `SIEĆ DZIAŁA. OBSERWUJ PANEL SIECI.`, `DRON ZOSTAŁ WYKRYTY. ODPOWIEDZ BYTE_MASTEROWI W CZACIE.`, `OTWÓRZ APLIKACJĘ DRONA I WYPROWADŹ GO Z WENTYLACJI.` (zakłócacz po rozmowie o wykryciu, QA R1), `UTWÓRZ NOWY PROJEKT STRONY.`, `PROJEKT REGULAMINU ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`, `DODAJ KOLEJNY PROJEKT: STRONĘ ZBIÓRKI DATKÓW.`, `ZAPISZ PROJEKT STRONY ZBIÓRKI.`, `PROJEKTY ZAPISANE. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`, `PRZEJDŹ NA STEROWANIE RĘCZNE DRONEM.`, `DRON NAD SALĄ. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.`, `WYŁĄCZ APLIKACJĘ DRONA.`; podpisy i komunikaty `PRZYTRZYMAJ EKRAN, ABY WŁĄCZYĆ`, `POLE ZAKŁÓCEŃ`, `TA KOSTKA NIE PASUJE DO TEGO POLA`, `TEN ELEMENT NIE PASUJE DO TEGO POLA`, `TO NIE JEST SZYB WENTYLACYJNY`, `MAKIETA STRONY`, `INFORMACJE I KOMPONENTY`, `PODGLĄD STRONY ZBIÓRKI`, `ODBIORCA DATKÓW:`, `POZOSTAŁY CZAS`, przycisk `DALEJ` na ekranie konfiguracji Wi-Fi; ekrany ładowania (`WYSZUKIWANIE URZĄDZEŃ…`, `TWORZENIE NOWEGO PROJEKTU…`, `ZAPISYWANIE PROJEKTU REGULAMINU…`, `PROJEKTOWANIE UKŁADU STRONY…`, `WKLEJANIE GRAFIK…`, `PODŁĄCZANIE KONTA BANKOWEGO…`, `ZAPISYWANIE PROJEKTÓW…`, `WLATYWANIE DO SZYBU WENTYLACYJNEGO…`, `PRZEŁĄCZANIE NA STEROWANIE RĘCZNE…`); podpis ładunku `ZAKŁÓCACZ SUN-03` i `PRZECIĄGNIJ ZAKŁÓCACZ NA DRONA`; podtytuły aplikacji.
- `[ZMIANA WZGLĘDEM VR]` **Etap 1, krok 2 parowania** (QA R3-01, uwaga właściciela 01.12.2026): gracz sam klika `WYSZUKAJ`, na liście `ZNALEZIONO 1 URZĄDZENIE` wybiera `SUN-03` przyciskiem `PARUJ`, potem potwierdza parowanie przyciskiem na urządzeniu (jak przy Bluetooth). ZADANIA: `WYSZUKAJ DOSTĘPNE URZĄDZENIA.`, `WYBIERZ SUN-03 Z LISTY: KLIKNIJ PARUJ.`
- `[ZMIANA WZGLĘDEM VR]` **Etap 3, układanka**: ikony w puli bez podpisów, sama grafika (QA R3-02).
- `[ZMIANA WZGLĘDEM VR]` **Etap 4, krok 2 strony zbiórki** (QA R3-03): zamiast przycisku `WKLEJ GRAFIKI` gracz przeciąga `GRAFIKA WYDARZENIA` na podgląd strony (`UPUŚĆ GRAFIKĘ NA STRONĘ`); ZADANIE `PRZECIĄGNIJ GRAFIKĘ WYDARZENIA NA PODGLĄD STRONY.`
- `[ODCHYLENIE: tekst interfejsu]` **Etap 8, alarm** (QA R3-06): 5 s po alarmie w ramce pojawia się podpowiedź: przed rozmową `ODPOWIEDZ BYTE_MASTEROWI W CZACIE PO PRAWEJ STRONIE EKRANU.`, po niej `ZAMKNIJ ZAKŁÓCACZ KRZYŻYKIEM X W PRAWYM GÓRNYM ROGU I OTWÓRZ APLIKACJĘ DRONA.`
- `[ODCHYLENIE: tekst do akceptacji]` **Ekran wykrycia po końcu czasu ucieczki**: „Nie zdążyłeś wyprowadzić drona z wentylacji. Ochrona hotelu przechwyciła go razem z zakłócaczem i namierzyła źródło fałszywej sieci.”
