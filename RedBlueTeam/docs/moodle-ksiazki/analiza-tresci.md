# Książki „Co powinieneś zapamiętać?” — analiza treści i propozycje

Stan na 08.12.2026. Porównanie książek w `misja_N/*.html` z lekcjami raportu w grze (`data/missionN.json`, `step6.choices[]`), slajdami podsumowania z VR i uwagami z audytu merytorycznego zapisanymi w `status.md` misji.

## 1. Co jest dziś

| Misja | Rozdziały | Napisana | Ocena |
|---|---|---|---|
| M1 Petro Log | 4, bez „Podsumowując” i bez zakończenia | przed przebudową lekcji | treść ogólna, rozjazd z grą |
| M2 CarbonFlow | 3 + podsumowanie + zakończenie | ze slajdów VR | rady zbyt ogólne, jedna sprzeczna z M9 |
| M3 O&L | 3 + podsumowanie + zakończenie | ze slajdów VR | brakuje głównych lekcji gry |
| M4 Energy Rock | 3 + podsumowanie + zakończenie | ze slajdów VR | backup niezgodny z 3-2-1 z gry |
| M5 Bank Bcorp | 4 + podsumowanie + zakończenie | po QA i audycie | dobra, wzorzec dla reszty |
| M6–M9 | brak | — | do napisania; slajdy VR są w `scenariusz-vr.md` |

## 2. Problemy wspólne

1. **Książki M1–M4 nie nadążają za grą.** Lekcje w raporcie przepisano w QA i w audycie, książki zostały w wersji z VR. Kursant czyta w raporcie jedno, w książce coś innego albo nic.
2. **Sprzeczności między misjami.**
   - M2 „Antywirus jest pierwszą linią obrony” (książka i quiz M2-1) a M9 w grze: „Antywirus nie wyłapie wszystkiego”.
   - M4 „dwie kopie lokalne i jedna zdalna” a gra (M4 D1, M9 D4): zasada 3-2-1 z kopią odłączoną od sieci.
3. **Rady, których nie da się wykonać.** M2: „Każdy mail posiadający odnośnik należy sprawdzić pod kątem złośliwego oprogramowania”. M3: „Uważaj na nieznane osoby, które coś o tobie wiedzą” (bez działania).
4. **Ostatni slajd prowadzi donikąd.** „Dalsze wskazówki znajdziesz w materiałach tego kursu” — w VR wskazywał panel Baza wiedzy, w Moodle nie ma takiej sekcji ani odsyłacza.
5. **Brak informacji, gdzie zgłosić.** Gra w każdej misji mówi „zgłoś do IT”, audyt (X3, M8-S2) każe dodać CERT Polska: incydent.cert.pl, SMS na 8080. Żadna książka tego nie ma.
6. **Nierówna struktura.** M1 nie ma podsumowania ani zakończenia; rozdziały M2–M4 mają po 1–2 zdania, M5 po 3–4.

## 3. Proponowany standard rozdziału

- Tytuł = zasada albo sygnał ataku, nie nazwa techniki (np. „Numer na ekranie można podrobić”, nie „Spoofing”).
- 2–4 zdania: **sygnał** (po czym poznać), **działanie** (co zrobić), opcjonalnie jedno zdanie **dlaczego**.
- Każda lekcja „Obrona” z raportu ma swoje miejsce w książce (rozdział albo zdanie); książka może dodać więcej, ale nie przeczy grze.
- Stałe zakończenie każdej książki (zamiast dzisiejszego „Chcesz uniknąć hakowania?”): **„Coś cię zaniepokoiło? Zgłoś to”** — w pracy dział IT; podejrzany SMS na 8080; incydent poza firmą przez incydent.cert.pl; utrata pieniędzy: bank od razu, potem policja. Ten sam tekst we wszystkich misjach. *(do decyzji)*

## 4. M1–M4: co poprawić

**M1 Petro Log** — brakuje: rozszerzenia plików (.pdf.exe, krok „Pobrane”), kłódka ≠ bezpieczna strona, czytanie adresu nadawcy znak po znaku (PETR0LOG z zerem). Dodać „Podsumowując” i zakończenie. Rozdział 4 (menedżer haseł, 2FA, aktualizacje) nie wynika z misji — przenieść do podsumowania jednym zdaniem albo usunąć.

**M2 CarbonFlow** — zamienić „Antywirus” na **aktualizacje** (lekcja gry o robaku i niezałatanych lukach + zdanie o 0-day z audytu); antywirus jako jedno zdanie „pomaga, ale nie zastąpi ostrożności”. „Odnośniki w mailach” → wykonalne: ankieta/formularz od nieznanego serwisu → zapytaj dział, czy ją rozesłano. Dodać **presję** („obowiązkowa”, „pilne” → zatrzymaj się). „Wycieki danych” → **adres litera po literze** (cardonflow). Poprawić quiz M2-1.

**M3 O&L** — dodać **objawy przejętego komputera** (pulpit „sam się rusza”, nieznane programy) → odłącz od sieci, zgłoś. Pendrive: dodać rozszerzenia .exe/.lnk/.scr udające zdjęcie i „napis na kopercie niczego nie dowodzi”. „Informacje w socjotechnikach” → konkret: nie publikuj adresu domu, auta, stażu i obowiązków pracowników; przesyłka pod domem/na aucie = podejrzana. Dodać **nowy pracownik** (szkolenie pierwszego dnia, wie, komu zgłaszać).

**M4 Energy Rock** — backup przepisać na 3-2-1 z kopią offline (jak w grze). Dodać **co robić przy ataku**: zdjęcie ekranu, odłącz od sieci, zgłoś, nie płać okupu, nie negocjuj sam, nomoreransom.org. Dodać **zainfekowane CV**: archiwum z hasłem podanym w mailu, „włącz edycję/makra”, CV przez system rekrutacyjny. Dodać „okup może zasłaniać kradzież danych”. Hasła: dopisać z audytu „spacje w hasłach są OK” (fraza z kilku słów).

## 5. M6–M9: proponowany plan rozdziałów

Źródło: slajdy VR (1:1 wg skilla) poprawione o lekcje z gry i uwagi z audytu.

**M6 Greeder** (darmowe Wi-Fi w hotelu)
1. Uważnie czytaj regulaminy — VR + D2 („wszelkie dane” w zamian za Wi-Fi → zrezygnuj).
2. Publiczne Wi-Fi — VR + D1: nazwa sieci niczego nie dowodzi, zapytaj obsługę; bez poczty firmowej i banku, a jeśli musisz — firmowy VPN.
3. Przelewy i konta bankowe — VR + D3: nie wpłacaj przez stronę, która sama wyskoczyła; konto sprawdź u organizatora.
4. Nagły brak zasięgu — D4 (nie ma w VR): brak zasięgu + dostępne Wi-Fi = sygnał ataku.
5. Podsumowując (4 punkty). 6. Zgłoś to.

**M7 Smith Co** (smishing, podmiana kwoty)
1. Podejrzane SMS-y — VR + D2: SMS bez nazwy banku, „weryfikacja wpłatą 1 zł”, obcy adres → nie klikaj, przekaż na 8080.
2. Strona banku — VR + D1: adres wpisuj sam albo aplikacja; strona z logotypami wielu banków to nie bank.
3. Kod SMS i kwota — VR (karta 2FA) + D3: czytaj cały SMS, kwota i odbiorca muszą się zgadzać; podałeś kod → dzwoń do banku.
4. Podsumowując. 5. Zgłoś to.

**M8 Vinci PR** (BEC, podmiana faktury; decyzja właściciela: tematy spoza raportu idą tu)
1. Siła haseł — VR (długość, min. 14 znaków, brute-force) + bez nazwy firmy i roku.
2. Drugi składnik i menedżer haseł — VR; „klucz U2F” → „klucz sprzętowy”, jak w M5.
3. Filtry i przekierowania w poczcie — VR + zmiana hasła nie usuwa obcych filtrów; alert o zmianie hasła, której nie robiłeś → IT od razu.
4. Faktura z nowym numerem konta — telefon pod numer z umowy, biała lista podatników VAT, wstrzymaj płatność do potwierdzenia.
5. Przelew poszedł na złe konto — od razu bank (wstrzymanie), IT, potem policja i CERT.
6. Podsumowując. 7. Zgłoś to. *(albo scalić 4 i 5)*

**M9 YourFuel** (kamery IoT, backup 3-2-1; lekcje D3–D5 to ochrona, nie atak gracza)
1. Urządzenia IoT — VR + D1: zmień domyślne hasło, aktualizuj, nie wystawiaj kamer wprost do internetu, w pracy podłącza IT; wejście do cudzej kamery to przestępstwo (art. 267 kk).
2. Potrzeba backupu — VR + kopie firmowe tylko w chmurze zatwierdzonej przez IT.
3. Zasada 3-2-1 — VR + D4: kopia offline, której nie zaszyfruje ransomware.
4. Nośniki z danymi — D3 + D5: szyfrowany dysk od IT, hasło osobnym kanałem, nie zostawiaj bez opieki, zgubienie zgłoś od razu.
5. Antywirus nie wyłapie wszystkiego — D2 (może być zdaniem w podsumowaniu).
6. Podsumowując. 7. Zgłoś to.

## 6. Do decyzji właściciela

1. Stałe zakończenie „Zgłoś to” zamiast „Chcesz uniknąć hakowania?” — tak/nie, i treść.
2. Kolejność: najpierw poprawki M1–M4 (są już w Moodle) czy nowe M6–M9.
3. Dopuszczalna liczba rozdziałów: skill mówi 4–5, M5 ma 6, M8 i M9 wychodzą na 6–7.
4. Czy pierwszy rozdział ma krótko przypominać przebieg ataku z misji („Co się stało”), żeby książka łączyła się z grą.
