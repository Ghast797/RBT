# Misja 06: Greeder — QA (krok 4)

Plik stanu QA (skill `rbt-qa-misji`). Status procesu: [`status.md`](status.md).

## Runda 1 (01.12.2026)

Recenzenci (subagenci, nie pisali kodu misji): złe wybory, zgodność ze scenariuszem, treść dydaktyczna (Sonnet); spójność z kanonem, standard i regresja (Haiku). Wszyscy z kodu i komend, bez przeglądarki. Regresja: `vitest` 704/704 (po poprawkach 705/705), `tsc` 0, `package-scorm --mission=6` OK (156,9 KB).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R1-01 | S | standard | `stages.ts` `jammerConfig.alert`, `JammerApp.tsx` `AlertSection` | Po rozmowie o wykryciu zakłócacz dalej pokazuje „DRON ZOSTAŁ WYKRYTY. ODPOWIEDZ BYTE_MASTEROWI W CZACIE.”, choć gracz ma już otworzyć drona | kod | zrobione | ad32922 | Gdy mostek odblokuje `drone_escape`: „OTWÓRZ APLIKACJĘ DRONA I WYPROWADŹ GO Z WENTYLACJI.” Test w `m6-jammer`. Nowy tekst interfejsu dopisany do odchyleń w `scenario.md`. Zamyka pozycję z `status.md`. |
| R1-02 | S | standard | `stages.ts` `webEditorConfig.menu.waitingTask` | Po zapisie regulaminu ZADANIE „PROJEKT REGULAMINU ZAPISANY.” nie mówi, co dalej (czeka mostek w czacie) | kod | zrobione | ad32922 | „PROJEKT REGULAMINU ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” — jak inne ekrany czekania. |
| R1-03 | S | dydaktyka | `data/mission6.json` D4 (attack, defense) | Lekcja D4 „ZAGŁUSZONY ZASIĘG” nie mówi, że zagłuszanie sieci jest przestępstwem; przy kwestii mentora „NASZA AKCJA BĘDZIE WIĘC PRAKTYCZNIE LEGALNA” kursant może uznać zakłócacz za dopuszczalny. Atak nie łączy się z wyborem (pytanie o cel drona) | treść | zrobione | ed0accf | Kwestia BM zostaje (decyzja 01.12.2026). Właściciel 01.12.2026 przyjął: atak „Dron zostawia zakłócacz w Grand Hotelu…”, obrona kończy się „Zagłuszanie sieci jest przestępstwem.” |
| R1-04 | S | dydaktyka | `data/mission6.json` D1 defense | „…w publicznym Wi-Fi nie loguj się do ważnych kont bez VPN.” — żargon dla pracownika spoza IT, VPN nie chroni przed fałszywą stroną w sieci | treść | zrobione | ed0accf | |
| R1-05 | S | złe wybory | `stages.ts` `D2_SUN_FEEDBACK` | D2 tytuł „SIEĆ MOBILNA SUN-03” → wykrycie: „…ochrona szybko ją namierzyła.” — w etapie 3 sieć jeszcze nie nadaje (zakłócacz nie jest w hotelu) | treść | zrobione | ed0accf | |
| R1-06 | S | złe wybory | `stages.ts` `hotelOption.failText` | D4 zły hotel → „Dron zagłuszył sieć w Best Hotel…” — porażka zapada przy wyborze pinu; zakłócacz programuje się dopiero w etapie 7 | treść | zrobione | ed0accf | Właściciel 01.12.2026: „Dron poleciał do … Hotel, a degustacja odbywa się gdzie indziej. Zakłócacz i nasza sieć nie dotrą do gości zbiórki…”; feedback: „…w miejscu degustacji nie będzie Twojej sieci.” |
| R1-07 | N | dydaktyka | `data/mission6.json` D2 defense | „Zgoda na przejęcie „wszelkich danych”…” — regulamin w grze mówi „korzystanie ze wszelkich danych” | treść | zrobione | ed0accf | Drobna zmiana słowa. |
| R1-08 | S | złe wybory | raport D1, D3 | Na ścieżce WIFI_GARD_HOTEL / NIC NIE RÓB panel „Atak” opisuje wersję idealną | treść | odrzucone | | Silnik podpisuje go na słabszej ścieżce „Atak — jak działa lepszy wybór:” (`DebriefApp.tsx`); tak samo M1–M5. |
| R1-09 | S | złe wybory | D2 ikona czatu | Suboptimal bez skutku w fabule | treść | odrzucone | | Decyzja właściciela 30.11.2026: „tylko raport, bez skutku w fabule”. |
| R1-10 | S | dydaktyka | D3 opcje | „ZAMKNIJ PRZEGLĄDARKĘ”, „NIC NIE RÓB” zbyt oczywiste | treść | odrzucone | | Opcje zaprojektowane i zatwierdzone przez właściciela (30.11, 01.12.2026). |
| R1-11 | S | spójność | `mission6.json` node_4 | „NASZA OLA” sugeruje znajomość grupy z Walewską | treść | odrzucone | | 1:1 z VR. |
| R1-12 | S | spójność | `mission6.json` node_4 | Intro podaje Grand Hotel, więc D4 jest łatwe | treść | odrzucone | | Celowo: D4 sprawdza, czy gracz słuchał; `failText` odsyła do rozmowy. |
| R1-13 | N | złe wybory | mostek po alarmie | „SZKODA, MOGLIBYŚMY ZEBRAĆ O WIELE WIĘCEJ” przy pełnych licznikach | treść | odrzucone | | 1:1 z VR (`scenariusz-vr.md:206`). |
| R1-14 | S | standard | `droneRoof.tsx` kratka szybu | Kratka tylko myszą | kod | odrzucone | | Cała gra wymaga myszy (przeciąganie w każdej aplikacji); jak M3. |
| R1-15 | W | standard | `ui.tsx` zastępnik grafiki | Podpis zastępnika 9–10 px | kod | odrzucone | | Zastępnik pokazuje brakującą grafikę właściciela (`status.md`, „Do dostarczenia”); zniknie po wgraniu plików. |
| R1-16 | W | standard | korzenie aplikacji `overflow-hidden` | Ryzyko ucięcia przy 1366×768 | kod | odrzucone | | Sprawdzone w przeglądarce w kroku 3 przy 1366×768 (cała ścieżka idealna). |
| R1-17 | N | standard | D4 `failTitle` | „OPERACJA NIEUDANA” zamiast „ZOSTAŁEŚ WYKRYTY!” | treść | odrzucone | | Decyzja właściciela 30.11.2026 (jak zły adres w M3). |
| R1-18 | N | zgodność | `stages.ts` etykiety D2 | „IKONA WI-FI” zamiast „IKONA WIFI”; D2 critical jako dwie opcje | kod | odrzucone | | Kosmetyka; druga opisana w odchyleniach z implementacji. |
| R1-19 | N | spójność | kanon | „afera z piramidą finansową” — nowy fakt | treść | odrzucone | | Już w `kanon-fabuly.md` (sekcja postaci). |
| R1-20 | N | dydaktyka | `mission6.json` `details` = `attack` | Duplikat tekstu w danych | kod | odrzucone | | Kosmetyka danych (w M5 pola się różnią); przy poprawkach lekcji (R1-03, R1-04, R1-07) zmieniać oba pola razem. |

Nie sprawdzone w przeglądarce w rundzie 1: R1-01 i R1-02 (pokryte testem jednostkowym i `tsc`) — sprawdzone w rundzie 2.

Właściciel 01.12.2026 przyjął wszystkie propozycje tekstów R1-03–R1-07 („Wszystko jest git”) i poprosił o sprawdzenie w przeglądarce.

## Runda 2 (01.12.2026) — zmienione miejsca + regresja, w przeglądarce

Koordynator, `?mission=6&dev=1` przy 1366×768 (raport też 1920×1080); stan etapów i decyzji ustawiany przez store silnika (`submitDecision` z danymi misji, jak klocki). Regresja: `vitest` 705/705, `tsc` 0. Konsola bez błędów.

Sprawdzone na ekranie:
- R1-01: alarm → „DRON ZOSTAŁ WYKRYTY. ODPOWIEDZ BYTE_MASTEROWI W CZACIE.”; po dwóch odpowiedziach w czacie → „OTWÓRZ APLIKACJĘ DRONA I WYPROWADŹ GO Z WENTYLACJI.”
- R1-02: edytor po zapisie regulaminu → „PROJEKT REGULAMINU ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.”
- R1-05: układanka z tytułem „SIEĆ MOBILNA SUN-03” → „ZOSTAŁEŚ WYKRYTY!” z nowym tekstem.
- R1-06: dron → 4 GARD HOTEL → „OPERACJA NIEUDANA” z nowym tekstem.
- R1-03, R1-04, R1-07: lekcje D1, D2, D4 w raporcie, mieszczą się bez przewijania.
- Ścieżki niesprawdzone w kroku 3: WIFI_GARD_HOTEL + NIC NIE RÓB (panel `WIFI_GARD_HOTEL`, liczniki 94 → 103 / $ 18 900 → $ 19 600, kwestia BM „PRZEKRĘCONA NAZWA SIECI I BRAK PRZEKIEROWANIA…”); ucieczka klawiaturą po tej ścieżce (24 ruchy, ok. 6 s), mostek końcowy; raport na ścieżce GREEN_MOTEL (odrzucony) → WIFI_GARD_HOTEL, ikona czatu, NIC NIE RÓB, Grand Hotel: plakietki „DOBRY, ALE NIEIDEALNY”, linia odrzucenia, „CO BYŁO ŹLE”, „LEPIEJ”, podsumowanie 50% przy 1920×1080.

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R2-01 | N | standard | `stages.ts` D2 odpowiedzi, `scenario.md` | Raport: „TWÓJ WYBÓR: IKONA CZATU + …”, a element układanki nazywa się „IKONA DYMKA CZATU” | kod | zrobione | ed0accf | Ujednolicone na „IKONA DYMKA CZATU + …” (kod i `scenario.md`). |

Nie sprawdzone w przeglądarce: mostek końcowy wariant 1 i 3 przy prawdziwej punktacji (pokryte testami `mission6.test.ts`), ucieczka myszą na czas.

**Warunek końca spełniony:** brak otwartych W i S, wszystkie pozycje właściciela rozstrzygnięte.

## Runda 3 (01.12.2026) — ręczne przejście właściciela

Właściciel przeszedł misję w przeglądarce. Poprawki koordynatora sprawdzone w przeglądarce (`?mission=6&dev=1`, 1366×768: parowanie, układanka, strona zbiórki, kamera nad dachem, alarm), konsola bez błędów; testy M6 i `tsc` zielone.

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R3-01 | S | standard | `JammerApp.tsx` `PairSection`, `stages.ts` `pair` | „KROK 2: WYSZUKAJ DOSTĘPNE URZĄDZENIA:” — wyszukiwanie startuje samo, gracz tylko klika parowanie na urządzeniu; tekst nie zgadza się z tym, co robi | kod | zrobione | 5b55aaf | Gracz klika `WYSZUKAJ` → lista „ZNALEZIONO 1 URZĄDZENIE” z `SUN-03` i przyciskiem `PARUJ` → potwierdzenie przyciskiem na urządzeniu. |
| R3-02 | S | standard | `termsBuilder.tsx` pula | Ikony w puli układanki mają podpisy „IKONA WI-FI”, „IKONA DYMKA CZATU” | kod | zrobione | 5b55aaf | Same ikony; nazwa tylko dla czytnika ekranu. Raport nadal nazywa wybór („IKONA DYMKA CZATU + …”). |
| R3-03 | S | standard | `donateBuilder.tsx`, `stages.ts` `donate.steps[1]` | Strona zbiórki to same kliknięcia przycisków; brak przeniesienia elementu na stronę | kod | zrobione | 5b55aaf | Krok 2: przeciągnięcie `GRAFIKA WYDARZENIA` na podgląd strony (albo klik grafiki, potem klik podglądu). |
| R3-04 | S | standard | `droneRoof.tsx` rysunek dachu | Na obrazie z kamery dwie kratki z lamelami wyglądają jak szyb | kod | zrobione | 5b55aaf | Atrapa zamieniona na okrągły wywietrznik z łopatkami; lamele ma tylko szyb. |
| R3-05 | W | standard | `mazeBoard.tsx`, `mazeLogic.ts`, `stages.ts` `VENT_MAZE` (lot i ucieczka) | Droga drona to prosta trasa po polach, ruch turowy; nie da się zgubić | kod | zrobione | 75167ba | Właściciel przysłał zrzut z VR. Labirynt z cienkimi ścianami jak w VR; płynny lot (przytrzymane strzałki/WASD albo przytrzymana mysz — dron leci w stronę kursora), kolizje ze ścianami, pomoc na zakrętach. Pierwsza wersja (8×6, droga 20 komór) właściciel ocenił jako za prostą — od wlotu od razu wchodziło się w dobrą drogę; powiększona do 12×8 komór, droga 36 komór z 21 rozwidleniami, odnogi na 10+ komór tuż przy wlocie i przy celu. Bezbłędnie ok. 13 s; limit 00:49 bez zmian (jak w VR). Sprawdzone w przeglądarce: ucieczka klawiaturą do sukcesu, lot myszą i zatrzymanie po puszczeniu. |
| R3-06 | S | standard | `JammerApp.tsx` `AlertSection` | Po alarmie „DRON ZOSTAŁ WYKRYTY” gracz nie wiedział, co zrobić | kod | zrobione | 5b55aaf | 5 s po alarmie w ramce: przed rozmową „ODPOWIEDZ BYTE_MASTEROWI W CZACIE PO PRAWEJ STRONIE EKRANU.”, po niej „ZAMKNIJ ZAKŁÓCACZ KRZYŻYKIEM X W PRAWYM GÓRNYM ROGU I OTWÓRZ APLIKACJĘ DRONA.” |

**Warunek końca spełniony:** brak otwartych W i S. Nie sprawdzone: ręczne przejście labiryntu przez właściciela (odczucie lotu, czy 00:49 nie jest za dużo).
