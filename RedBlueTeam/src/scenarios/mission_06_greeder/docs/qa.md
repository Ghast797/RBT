# Misja 06: Greeder — QA (krok 4)

Plik stanu QA (skill `rbt-qa-misji`). Status procesu: [`status.md`](status.md).

## Runda 1 (01.12.2026)

Recenzenci (subagenci, nie pisali kodu misji): złe wybory, zgodność ze scenariuszem, treść dydaktyczna (Sonnet); spójność z kanonem, standard i regresja (Haiku). Wszyscy z kodu i komend, bez przeglądarki. Regresja: `vitest` 704/704 (po poprawkach 705/705), `tsc` 0, `package-scorm --mission=6` OK (156,9 KB).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R1-01 | S | standard | `stages.ts` `jammerConfig.alert`, `JammerApp.tsx` `AlertSection` | Po rozmowie o wykryciu zakłócacz dalej pokazuje „DRON ZOSTAŁ WYKRYTY. ODPOWIEDZ BYTE_MASTEROWI W CZACIE.”, choć gracz ma już otworzyć drona | kod | zrobione | (ten commit) | Gdy mostek odblokuje `drone_escape`: „OTWÓRZ APLIKACJĘ DRONA I WYPROWADŹ GO Z WENTYLACJI.” Test w `m6-jammer`. Nowy tekst interfejsu dopisany do odchyleń w `scenario.md`. Zamyka pozycję z `status.md`. |
| R1-02 | S | standard | `stages.ts` `webEditorConfig.menu.waitingTask` | Po zapisie regulaminu ZADANIE „PROJEKT REGULAMINU ZAPISANY.” nie mówi, co dalej (czeka mostek w czacie) | kod | zrobione | (ten commit) | „PROJEKT REGULAMINU ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.” — jak inne ekrany czekania. |
| R1-03 | S | dydaktyka | `data/mission6.json` D4 (attack, defense) | Lekcja D4 „ZAGŁUSZONY ZASIĘG” nie mówi, że zagłuszanie sieci jest przestępstwem; przy kwestii mentora „NASZA AKCJA BĘDZIE WIĘC PRAKTYCZNIE LEGALNA” kursant może uznać zakłócacz za dopuszczalny. Atak nie łączy się z wyborem (pytanie o cel drona) | treść | czeka na właściciela | | Kwestia BM zostaje (decyzja 01.12.2026). Propozycja tylko w lekcji D4, zob. pytania. |
| R1-04 | S | dydaktyka | `data/mission6.json` D1 defense | „…w publicznym Wi-Fi nie loguj się do ważnych kont bez VPN.” — żargon dla pracownika spoza IT, VPN nie chroni przed fałszywą stroną w sieci | treść | czeka na właściciela | | |
| R1-05 | S | złe wybory | `stages.ts` `D2_SUN_FEEDBACK` | D2 tytuł „SIEĆ MOBILNA SUN-03” → wykrycie: „…ochrona szybko ją namierzyła.” — w etapie 3 sieć jeszcze nie nadaje (zakłócacz nie jest w hotelu) | treść | czeka na właściciela | | |
| R1-06 | S | złe wybory | `stages.ts` `hotelOption.failText` | D4 zły hotel → „Dron zagłuszył sieć w Best Hotel…” — porażka zapada przy wyborze pinu; zakłócacz programuje się dopiero w etapie 7 | treść | czeka na właściciela | | Tekst zatwierdzony 01.12.2026; pytanie o logikę czasu. |
| R1-07 | N | dydaktyka | `data/mission6.json` D2 defense | „Zgoda na przejęcie „wszelkich danych”…” — regulamin w grze mówi „korzystanie ze wszelkich danych” | treść | czeka na właściciela | | Drobna zmiana słowa. |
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

Nie sprawdzone w przeglądarce w rundzie 1: R1-01 i R1-02 (pokryte testem jednostkowym i `tsc`).
