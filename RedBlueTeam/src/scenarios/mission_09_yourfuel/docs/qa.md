# Misja 09: YourFuel — QA (krok 4)

Plik stanu QA (skill `rbt-qa-misji`). Status procesu: [`status.md`](status.md).

## Runda 1 (04.12.2026)

Recenzenci (subagenci, nie pisali kodu misji):
- złe wybory i treść dydaktyczna: Opus;
- spójność z kanonem i zgodność ze scenariuszem: Sonnet.

Te cztery wymiary sprawdzano z kodu. Recenzent złych wyborów dopisał jednorazowy test kombinacji D1 + D3 + D5: wynik 70%, 1.67 ₿, zaliczone.

Standard i interfejs sprawdzał koordynator w przeglądarce (`?mission=9&dev=1`, 1366×768, własny serwer na porcie 5174):
- cała ścieżka od //TOR do raportu, z odrzuceniem D3 `418 350` i komunikatem `BYTE_MASTER PROSIŁ O INNE KAMERY`;
- raport przy 1920×1080;
- konsola bez błędów, kontener aplikacji bez przewijania (przewija się tylko log czatu i dekoracyjny kod `DESTROYER`).

Ustalenia W z kodu (R1-DY-01) koordynator potwierdził w raporcie w przeglądarce.

Regresja przed poprawkami:
- `tsc` 0;
- 804/806 testów: 2 testy drona M6 padły pod obciążeniem pełnego przebiegu, osobno przechodzą 28/28;
- `package-scorm --all` OK (M9 156,6 KB).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R1-UI-01 | S | standard | //MAPY po wysłaniu 3 podglądów (`MapsApp.tsx`, `SEND_DONE_DELAY_MS`) | Po trzecim „WYŚLIJ NA CZAT” aplikacja sama zamyka się po 1,2 s. Nie ma komunikatu wyniku ani DALEJ. ZADANIE: „PODGLĄDY WYSŁANE. WRÓĆ DO ROZMOWY…” | kod | zrobione | 4af3d76 | Zasada „wyniki czekają na DALEJ”. Dodana nakładka „PODGLĄDY PRZECHWYCONE” z DALEJ i dopiero DALEJ zalicza `maps_send`. Sprawdzone w przeglądarce, test w `m9-minigames`. |
| R1-SP-03 | S | spójność | ZADANIA po wyniku z DALEJ: //TOR, //BAZA_WIRUSÓW, //MAPY | „LISTA KUPIONA. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.”, „SKRYPT GOTOWY. WRÓĆ DO ROZMOWY…”, a na ekranie czeka DALEJ | kod | zrobione | 4af3d76 | Jak w M7 i M8: „… KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.”. Zmienione też w `scenario.md`. |
| R1-ZW-01 | S | złe wybory | //TOR po dokupieniu Śródmieścia (wariant Tarnogaju) | „LISTA KUPIONA. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.”, a czat kończy się na „JUŻ DOKUPUJĘ” bez opcji. Następny krok to //MAPY. | kod | zrobione | 4af3d76 | Silnik `PoodleBrowser`: opcjonalne `rebuy.purchasedTask`. W M9: „LISTA KUPIONA. KLIKNIJ DALEJ I WRÓĆ DO //MAPY.” |
| R1-ZG-01 | S | zgodność | `scenario.md`, Odchylenia, „Zakończenie” | Opis mówi, że ekran VR „zastępuje raport pooperacyjny silnika”. W grze jest odwrotnie: zostaje raport silnika. | treść (opis) | zrobione | 4af3d76 | Poprawiony opis: ekran VR pominięty, raport silnika z lekcjami D1–D5, „CO POWINIENEŚ ZAPAMIĘTAĆ?” w książce Moodle. Tekst gry bez zmian. |
| R1-UI-02 | N | standard | //MAPY, komunikaty `NIEPRAWIDŁOWE HASŁO` i `BYTE_MASTER PROSIŁ O INNE KAMERY` | Komunikat wsuwa się nad siatkę i przesuwa karty w dół, więc klik w „WYŚLIJ NA CZAT” trafia obok. | kod | zrobione | 4af3d76 | Komunikaty nakładają się na górę siatki i nie przesuwają kart. Sprawdzone w przeglądarce. |
| R1-UI-03 | N | standard | //ZAKŁÓCACZ: SUN-03 po D3 | Po wysłaniu poprawnego kodu ZADANIE nadal brzmi „WYŚLIJ BYTE_MASTEROWI KOD AUTODESTRUKCJI Z WYŚWIETLACZA.” | kod | zrobione | 4af3d76 | Po rozstrzygnięciu D3: „SZYFR USTAWIONY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” Test w `m9-minigames`. |
| R1-DY-12 | N | dydaktyka | //MAPY, zastępcza grafika 3 kamer (`stages.ts`) | „Kamera z zmienionym hasłem” | kod | zrobione | 4af3d76 | „Kamera ze zmienionym hasłem”. |
| R1-ZW-03 | N | złe wybory | `docs/status.md`, weryfikacja kroku 3 | Wpis, że wariant 3 mostka (`< 70%`) sprawdzono testami. Żaden test tego nie sprawdza, a wariant jest nieosiągalny (R1-ZW-02). | treść (dok.) | zrobione | 4af3d76 | Wpis poprawiony. |
| R1-SP-05 | N | spójność | `kanon-fabuly.md` sekcja 1, czat/raport, S4 | „we wszystkich 8 misjach”, „M1-M8”, brak M9 w S4 | treść (dok.) | zrobione | 4af3d76 | Uzupełnione o M9. |
| R1-SP-06 | N | spójność | `kanon-fabuly.md` odsyłacze do M9 | Kevin „`M9/stages:510-519`” i inne nieaktualne numery linii | treść (dok.) | zrobione | 4af3d76 | Odsyłacze poprawione. |
| R1-SP-04 | N | spójność | BIOS M9 (`mission9.json`) | „GATEWAY RES64”, „SYSTEM ID = 08520156”… inaczej niż M5–M8 | treść | odrzucone | | Przepisane z nagrania VR M9. Dopisane do kanonu S8 jako trzeci wariant. Gracz tego nie zauważy. |
| R1-ZG-02 | N | zgodność | BIOS M9, copyright | „1985-2022”, a VR „1988-2022” | treść | odrzucone | | Wspólny tekst BIOS wszystkich misji (kanon sekcja 1). |
| R1-ZG-03..08 | N | zgodność | mikroteksty UI (`stages.ts`, minigry) | Np. „URUCHOM KAMERĘ DRONA NAD PARKIEM POŁUDNIOWYM.”, „Sterowanie: strzałki / WASD albo przyciski”, feedback opcji idealnych | treść | odrzucone | | Etykiety i podpowiedzi interfejsu. `scenario-format.md` nie wymaga ich w scenariuszu. |
| R1-ZG-09 | N | zgodność | hasło skryptu w configu | `HJ3105081#@!*S` zamaskowane w polu | kod | odrzucone | | Tylko informacja. Hasło nie trafia na czat (decyzja właściciela). |
| R1-DY-01 | W | dydaktyka | raport D3–D5, pole „ATAK — JAK TO ZADZIAŁAŁO:” (`mission9.json`) | D3: „Dane na dysku zewnętrznym są zaszyfrowane, a obudowa z szyfrem autodestrukcji niszczy dysk…”. D4: „Wysyłasz kopię w umówione miejsce poza domem…”. Pod nagłówkiem „Atak” stoi działanie obronne. | treść | zrobione | 988f46c | Właściciel 07.12.2026: pole ataku D3–D5 opisuje zagrożenie, nagłówek „Zagrożenie — przed czym chronisz dane:” (nowe opcjonalne `attackLabel` lekcji w silniku). D3: „Kto znajdzie albo ukradnie niezaszyfrowany dysk, odczyta z niego wszystkie firmowe dane.” D4: „Ransomware albo skrypt z dostępem do sieci kasuje każdą kopię, do której sięga — tak jak Twój skrypt w chmurze.” D5: „Nośnik zostawiony bez opieki może zabrać każdy, a zgubione dyski to częsta droga wycieku danych.” Sprawdzone w przeglądarce. |
| R1-DY-03 | W | dydaktyka | raport D5, obrona | „Nośnika z danymi nie zostawiaj bez opieki. Przekazuj go tylko umówionej osobie. Jedna kopia ma być offline…” — trzy rzeczy w jednym tekście | treść | zrobione | 988f46c | Właściciel 07.12.2026: D5 „Nośnika z firmowymi danymi nie zostawiaj bez opieki — w aucie, sali czy na biurku. Przekazuj go osobiście, a zgubienie zgłoś od razu do IT.” |
| R1-DY-06 | S | dydaktyka | raport D4, obrona | „Zasada 3-2-1: trzy kopie danych, na dwóch różnych nośnikach, jedna poza biurem…” — teoria, bez kopii offline | treść | zrobione | 988f46c | Właściciel 07.12.2026: D4 „Zasada 3-2-1: trzy kopie, dwa rodzaje nośników, jedna poza firmą i odłączona od sieci — tej nie zaszyfruje ransomware. Ważne pliki trzymaj na dysku sieciowym, nie tylko na laptopie.” |
| R1-DY-07 | S | dydaktyka | raport, brak lekcji | Gracz składa skrypt, który „ZNISZCZY KOPIE ZAPASOWE” w chmurze, a raport o tym nie mówi | treść | zrobione | 988f46c | Zamknięte zagrożeniem D4 (R1-DY-01), które wprost łączy skrypt gracza z ransomware kasującym kopie. |
| R1-DY-08 | S | dydaktyka | raport D2, atak | „…więc antywirus nie zna jego sygnatury i go nie zatrzyma.” — za mocne, antywirusy wykrywają też zachowanie | treść | zrobione | 988f46c | Właściciel 07.12.2026: „…więc antywirus nie zna jego sygnatury i łatwo może go przepuścić.” |
| R1-DY-09 | S | dydaktyka | D4 critical, `failText` | „…Kopia offline trafiła w obce ręce.” — kłóci się z lekcją D3: dysk jest zaszyfrowany i się niszczy | treść | zrobione | 988f46c | Właściciel 07.12.2026: „…Kurier jej nie odebrał, więc kopia offline przepadła i z trzech kopii zostały dwie. Miejsce odbioru ustaliłeś z BYTE_MASTEREM na czacie.” |
| R1-SP-01 | S | spójność | D5: ZADANIE, pytanie, czat | „ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU.” — ZADANIE i czat mówią wprost, gdzie zrzucić | treść | zrobione | 988f46c | Właściciel 07.12.2026: ZADANIE przy locie „ZRZUĆ OBUDOWĘ DYSKU W UMÓWIONYM MIEJSCU.”; czat i pytanie D5 zostają z VR. Odchylenie w `scenario.md`. |
| R1-SP-02 | S | spójność | D4: czat tuż przed planem miasta | Gracz pisze „…PRZYGOTUJ SWOJEGO KURIERA PO ODBIÓR PRZESYŁKI W PARKU POŁUDNIOWYM”, a zaraz potem wybiera park | treść | odrzucone | | Zostaje 1:1 z VR (mówcy zatwierdzeni 04.12.2026); D4 sprawdza uwagę przy czytaniu rozmowy. |
| R1-ZW-02 | N | złe wybory | mostek końcowy, wariant `< 70%` | „DANE SĄ BEZPIECZNE, ALE BYŁO ZA DUŻO POTKNIĘĆ…” — nigdy się nie pojawia | treść | odrzucone | | Właściciel 07.12.2026: wariant zostaje jako zabezpieczenie na zmianę punktacji. Znane ograniczenie. |
| R1-SP-07 | N | spójność | ciągłość M8 → M9 | Wątek „JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?” z końca M8 nie wraca w M9 (kanon S14) | treść | odrzucone | | Właściciel 07.12.2026: M9 1:1 z VR, członkostwo w DARKSUN do M10. Dopisane do kanonu S14. |
| R1-DY-10 | N | dydaktyka | raport D1, obrona | „Zmień domyślne hasło w kamerze, routerze czy drukarce zaraz po podłączeniu…” | treść | odrzucone | | Właściciel 07.12.2026: bez zmian. |

## Runda 2 (07.12.2026): regresja i zmienione miejsca

Zakres: miejsca zmienione po rundzie 1 oraz regresja (wymiar 4).

Przeglądarka (`?mission=9&dev=1`, 1366×768):
- //MAPY: nakładka „PODGLĄDY PRZECHWYCONE” z DALEJ; komunikat „BYTE_MASTER PROSIŁ O INNE KAMERY” nie przesuwa kart;
- raport D3–D5: nagłówek „Zagrożenie — przed czym chronisz dane:”, nowe teksty zagrożeń i obron;
- konsola czysta po świeżym załadowaniu.

Regresja: `tsc` 0, 806/806 testów (69 plików), `package-scorm --all` OK (M9 156,8 KB, bez tekstów innych misji).

Nowe ustalenia: brak.

**Warunek końca spełniony:** brak otwartych W i S, każda pozycja `czeka na właściciela` ma decyzję (07.12.2026).

Znane ograniczenia przekazane dalej:
- R1-ZW-02: wariant mostka `< 70%` jest nieosiągalny i zostaje w danych;
- test ucieczki drona M6 (`m6-drone.test.tsx`) bywa niestabilny pod obciążeniem pełnego przebiegu: przekracza limit czasu, osobno przechodzi. Problem istniał przed M9.
