# Misja 08: Vinci PR — QA (krok 4)

Plik stanu QA (skill `rbt-qa-misji`). Status procesu: [`status.md`](status.md).

## Runda 1 (04.12.2026)

Recenzenci (subagenci, nie pisali kodu misji):
- złe wybory: Opus;
- zgodność ze scenariuszem, spójność z kanonem, treść dydaktyczna, standard i interfejs: Sonnet.

Złe wybory, zgodność, kanon i dydaktyka sprawdzano z kodu. Standard i interfejs sprawdzano w przeglądarce:
- pełna ścieżka z intro (`?mission=8`) przy 1366×768, z odrzuceniami HACKER123 i 56299;
- 1920×1080 (`?mission=8&dev=1`): pulpit, łamacz i critical D1 z powtórką.

Koordynator potwierdził w przeglądarce (1366×768, `?dev=1`, stan etapów ustawiony w sklepie):
- listę maili po wysłaniu faktury;
- zatwierdzenie w //EDYTOR PDF;
- tablet 2FA.

W kodzie potwierdził:
- brak komunikatu poczty przy błędnym kodzie (`MailApp.tsx` `handleConfirmD2`);
- `slice(0, 21)`;
- kolejność skrzynki i „(wygasł)” — oba są w VR albo w `scenario.md`;
- pytania w raporcie: `DebriefApp.tsx:263` nie pokazuje pytania, gdy lekcja ma tytuł.

Regresja przed poprawkami: `tsc` 0, 782/782 testów, `package-scorm --all` OK (M8 148,7 KB, bez tekstów innych misji).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R1-UI-01 | S | standard | //MAIL, skrzynki (`MailApp.tsx` `EmailPane`) | Przy 1366×768 lista maili przewija się. W etapie 3 mail „FAKTURA ZOSTANIE WYSŁANA W CIĄGU…” jest ucięty na dole, a w etapie 5 mail banku „OTRZYMANO PRZELEW” leży poniżej widocznej części. | kod | zrobione | c337ebf | Jeden wiersz na mail (nadawca, temat z podglądem, data). 7 maili po wysyłce: lista 391/391 px, bez przewijania. Razem z R1-UI-02. |
| R1-UI-02 | S | standard | //MAIL, skrzynka po wysłaniu faktury | Mail banku wymaga przewinięcia, a DALEJ czeka na jego odczytanie. | kod | zrobione | c337ebf | Duplikat R1-UI-01. Skrzynka ma 7 maili, nie 9. |
| R1-UI-03 | S | standard | //EDYTOR PDF, `PdfEditorApp.tsx` `handleConfirm` | Po „ZATWIERDŹ DOKUMENT” aplikacja od razu się zamyka. Nie ma wyniku, a ZADANIE „…KLIKNIJ DALEJ…” nie ma przycisku DALEJ. | kod | zrobione | c337ebf | Pasek „FAKTURA ZATWIERDZONA” + DALEJ, a dopiero DALEJ kończy etap (reguła „wyniki czekają na DALEJ”). Sprawdzone w przeglądarce. Test w `m8-minigames`. |
| R1-ZW-02 | S | złe wybory | //MAIL, ekran 2FA (`MailApp.tsx` `handleConfirmD2`) | Po błędnym kodzie 56299 albo 43658 panel logowania poczty milczy. Odrzuca tylko mentor: „BYTE_MASTER: ODRZUCONE — TEN KOD JUŻ WYGASŁ…”. Decyzja 04.12: „Błędny kod: logowanie odrzucone”. | kod | zrobione | 3cc49b7 | Właściciel 04.12.2026: komunikat poczty „NIEPRAWIDŁOWY KOD 2FA — LOGOWANIE ODRZUCONE.” nad kartami, znika po wyborze innej karty. Sprawdzone w przeglądarce 1366×768. Test w `m8-minigames`. |
| R1-ZW-01 | S | złe wybory | D1, `stages.ts:404-426` | `K.A.MOSS@VPR.CLOUD` daje critical: „…NIKT NIE ZNA TAKIEJ OSOBY ANI DOMENY…”. Bardziej podejrzany `HACKER123@CLOUD.COM` daje tylko odrzucenie: „Z TAKIEGO ADRESU NIKT W GREEDER FAKTURY NIE OPŁACI”. Uzasadnienie critical pasuje do obu opcji. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: poziomy bez zmian (HACKER123 zatrzymuje mentor przed zapisem, K.A.MOSS przechodzi i wyłapuje go IT). Nowy `failText`: „Dział IT Vinci PR zauważył regułę przekierowującą firmową pocztę na nieznaną domenę VPR.CLOUD i zablokował skrzynkę — próba przejęcia korespondencji została wykryta.” |
| R1-ZW-03 | S | złe wybory / wynik | D2, `core/scoring.ts` | Dwa błędne kody w samej D2 dają 50% i „NIEZALICZONO”, choć raport pokazuje przy D2 „[IDEALNY PO POPRAWCE]”. Kara 25 pkt za próbę to najwięcej w grze (M7 16,7, M6 12,5). | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: w D2 jedna zła opcja. Usunięty kod `43658` (`PORTFEL BTC`) z kart i tabletu. Najgorszy wynik: 50% (po jednym odrzuceniu w D1 i D2). Karty D2 w 2 kolumnach. |
| R1-ZW-04 | N | złe wybory | `scenario.md`, uwaga do wariantów | Opis wyniku pomija 25% (3 odrzucenia) i to, że oba odrzucenia mogą paść w D2. | treść | zrobione | 3cc49b7 | Opis w `scenario.md` zaktualizowany po usunięciu `43658`: 100 / 75 / 50%. |
| R1-ZW-05 | N | złe wybory / standard | `stages.ts:422` | Feedback HACKER123 jest w 3. osobie: „Adres HACKER123@CLOUD.COM od razu wygląda jak oszustwo — nikt nie potraktuje go jak firmowej poczty.” Pozostałe są w 2. osobie („Wybrałeś…”, „Wpisałeś…”). | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: „Wybrałeś adres HACKER123@CLOUD.COM, który od razu wygląda jak oszustwo — nikt nie potraktuje go jak firmowej poczty.” |
| R1-ZW-06 | N | złe wybory | czat, silnik (`rejectDecision`) | Gdy gracz nie kliknie w czacie „OK. NIE MA ŻADNYCH DODATKOWYCH ZABEZPIECZEŃ…” i od razu wybierze HACKER123, odrzucenie BM stoi w czacie przed tą kwestią gracza. | kod | odrzucone |  | Mechanizm silnika we wszystkich misjach z B2, poza zakresem M8. Kandydat do zadania silnika. |
| R1-DY-01 | W | dydaktyka | raport D2, atak (`mission8.json`, `scenario.md` Debrief) | „Na własnym koncie potrzebujesz świeżego kodu z osobnego urządzenia, podczas gdy słabe hasło agencji bez 2FA złamałeś w sekundę.” Zdanie łączy dwie rzeczy. Wybór kodu na tablecie to fabuła hakera, nie atak. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: atak D2 „Skrzynka agencji miała proste hasło VINCIPR123 i nie miała drugiego składnika, więc złamałeś ją w kilka sekund.” |
| R1-DY-06 | W | dydaktyka | raport, etapy 4–5 | Sedno ataku (podmiana numeru konta na fakturze, Greeder płaci 400 000 USD) nie ma własnej lekcji. Jest tylko końcówka obrony D1: „…potwierdź zmianę telefonicznie”. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: obrona przed podmianą konta (telefon pod znanym numerem) w obronie D1. Reszta tematu (wstrzymanie płatności, reakcja po wpłacie) w książce i quizie, krok 5. |
| R1-DY-02 | S | dydaktyka | raport D2, obrona | ok. 230 znaków, dwie rzeczy (2FA i hasło), ostatnie zdanie to teoria: „Samo hasło, zwłaszcza krótkie, nie chroni skrzynki przed włamaniem.” | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: obrona D2 „Włącz na poczcie firmowej weryfikację dwuskładnikową (aplikacja lub klucz sprzętowy). Hasło ustaw długie i unikalne, bez nazwy firmy i roku — najlepiej w menedżerze haseł.” |
| R1-DY-03 | S | dydaktyka | //ŁAMACZ HASEŁ | Złamane hasło `VINCIPR123` (nazwa firmy + cyfry). Raport nie mówi, że takie hasła pada pierwsze. | treść | zrobione | 3cc49b7 | W obronie D2 („bez nazwy firmy i roku”). |
| R1-DY-04 | S | dydaktyka | etap 2, „SESJA WYGASŁA” | Admin zmienia hasło, a filtr przekierowania działa dalej („DOBRZE, ŻE ZROBIŁEM FILTRY…”). Lekcja nie mówi, że sama zmiana hasła nie kończy włamania. | treść | odrzucone |  | Właściciel 04.12.2026: do książki i quizu (krok 5), nie do raportu. Zapisane w `status.md` i `scenario.md`. |
| R1-DY-05 | S | dydaktyka | raport D1, obrona | Dwie rzeczy (filtry i faktura). „Potwierdź telefonicznie” bez „pod znanym numerem, nie z maila”. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: obrona D1 „Każdą zmianę numeru konta na fakturze potwierdź telefonicznie pod numerem, który już znasz, nie z maila. Regularnie przeglądaj filtry i przekierowania w poczcie i usuwaj obce.” |
| R1-DY-09 | S | dydaktyka | raport D1, atak | „…na adres różniący się myślnikiem…” bez pokazania obu adresów i bez słowa o ukrytym filtrze. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: atak D1 „Ustawiasz w skrzynce ukryty filtr, który kopiuje pocztę na adres różniący się od firmowego jednym myślnikiem (VINCI-PR zamiast VINCIPR).” |
| R1-DY-07 | S | dydaktyka | etap 5, maile sporu | Brak reakcji po wpłacie na złe konto (natychmiast bank i IT). | treść | odrzucone |  | Jak R1-DY-04: książka i quiz. |
| R1-DY-08 | S | dydaktyka | etap 5, „HASŁO POMYŚLNIE ZMIENIONE” | Alert o zmianie hasła zignorowany. Lekcja tego nie nazywa. | treść | odrzucone |  | Jak R1-DY-04: książka i quiz. |
| R1-SP-01 | S | spójność | etap 5, mail `OSTATNIE OSTRZEŻENIE` (`stages.ts`) | „MINĄŁ TERMIN ZAPŁACENIA FAKTURY…”, a faktura i wszystkie maile mają datę `28.05`. Wcześniej: „FAKTURA ZOSTANIE WYSŁANA W CIĄGU NASTĘPNYCH DWÓCH DNI”. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: „DZIEŃ DOBRY, NIE OTRZYMALIŚMY JESZCZE PŁATNOŚCI ZA FAKTURĘ FV/23/05/26/02412 NA KWOTĘ 400 000 USD. PROSIMY O PILNE UREGULOWANIE NALEŻNOŚCI NA NASZ RACHUNEK BANKOWY.” Daty i temat bez zmian. |
| R1-ZS-07 | S | zgodność | //MAIL, „SESJA WYGASŁA” (`stages.ts:396`) | „ADMINISTRATOR ZMIENIŁ HASŁO DO SKRZYNKI. POBRANA FAKTURA ZAPISANA NA PULPICIE.”: nowa fabuła na ekranie, której nie ma w `scenario.md` (w VR tylko opis). | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: tekst zatwierdzony bez zmian. |
| R1-ZS-01 | N | zgodność | raport D1 (`stages.ts:401`, `scenario.md` D1) | `scenario.md`: w raporcie „JAKI MAIL WYBRANO DO PRZEPROWADZENIA ATAKU?”; kod: pytanie z gry. | treść | odrzucone |  | `DebriefApp.tsx:263` nie pokazuje pytania, gdy lekcja ma tytuł (jak M7). Pytanie widać tylko w podpowiedzi po najechaniu. Waga obniżona z S. Do poprawy przy zmianie raportu. |
| R1-ZS-02 | N | zgodność | raport D2 | Jak R1-ZS-01: „CZY WYBRANO ODPOWIEDNI KOD SMS DO ZALOGOWANIA SIĘ?” | treść | odrzucone |  | Jak R1-ZS-01. |
| R1-ZS-03 | N | zgodność | mail „HASŁO POMYŚLNIE ZMIENIONE” | Podgląd „…MARKETING@VINCIPR.CLO...” (VR: „…CLOU...”). | kod | zrobione | c337ebf | `slice(0, 22)`. |
| R1-ZS-04 | N | zgodność | //ŁAMACZ HASEŁ, logi | Wymyślone loginy i hasła `ADMIN123`, `VINCI2026`, `QWERTY` (VR: `LOGIN "KSIEGOWOSC" PASS "..."`). | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: zatwierdzone na liście nowych tekstów w `status.md`. |
| R1-ZS-05 | N | zgodność / dydaktyka | //ŁAMACZ HASEŁ, ZADANIA | „URUCHOM ŁAMANIE HASŁA METODĄ BRUTE-FORCE.” i zaraz „TRWA ŁAMANIE HASŁA SŁOWNIKOWEGO…”: dwie różne metody w jednym oknie. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: „TRWA ŁAMANIE HASŁA…” (bez „SŁOWNIKOWEGO”). |
| R1-ZS-06 | N | zgodność | //MAIL, //MENEDŻER, //EDYTOR PDF, VPN, opis misji | Teksty interfejsu spoza `scenario.md` (R1-ZS-06, 08, 09, 10), np. „KLIENT POCZTY ELEKTRONICZNEJ”, „TABLET HAKERA”, „ZATWIERDŹ DOKUMENT”, „ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.”, opis misji „…podmiana faktury (BEC)”. | treść | zrobione | 3cc49b7 | Właściciel 04.12.2026: lista nowych tekstów w `status.md` zatwierdzona. |
| R1-SP-02 | S | spójność / podpowiedzi | tablet 2FA | Kod `56299` ma dopisek „18 min temu (wygasł)”, a ZADANIE mówi „WYBIERZ AKTUALNY KOD…”. Podpowiedź jest podwójna. | treść | odrzucone |  | „18 min temu (wygasł)” jest w zatwierdzonym `scenario.md` (mechanika D2). |
| R1-SP-03 | N | spójność | ZADANIE D1 | „…I Z KTÓREGO WYŚLESZ FAKTURĘ.” zdradza kryterium. | treść | odrzucone |  | Paski zatwierdzone 04.12. Także R1-DY-10, R1-DY-11. |
| R1-SP-04 | N | spójność | intro | „…ODKRĘCAŁY CAŁĄ SYTUACJĘ Z WYCIEKIEM I KRADZIEŻĄ DANYCH” (w M7 kradzież pieniędzy). | treść | odrzucone |  | 1:1 z VR, kanon to opisuje. |
| R1-SP-05 | N | spójność | zakończenie | „DOBRA ROBOTA!” bez stałych zwrotów BM. | treść | odrzucone |  | 1:1 z VR. |
| R1-SP-06 | N | spójność | //EDYTOR PDF | Numer `FV/24/04/26` przy dacie 25.04, `FV/23/05/26` przy 28.05. | treść | odrzucone |  | 1:1 z VR. |
| R1-SP-07 | N | spójność | skrzynka agencji | Kolejność 27.05, 21.05, 20.04, 25.04, 19.04: niechronologiczna. | treść | odrzucone |  | 1:1 z VR (`scenariusz-vr.md:57-71`). |
| R1-SP-08 | N | spójność | faktura | `$ 400 000` (M7 w zł). | treść | odrzucone |  | Zgodne z VR i z M4/M6. |
| R1-SP-09 | N | spójność | //VPN | Cel `77.141.195.139` to też adres z białej listy M2. | treść | odrzucone |  | 1:1 z VR, bez skutku. |
| R1-SP-10 | N | spójność | `kanon-fabuly.md`, M8 | Nieaktualne numery linii `M8/stages` i `M8/json`. | kod | zrobione | c337ebf | Odnośniki poprawione. |
| R1-SP-11 | N | spójność | `kanon-fabuly.md` (tabela 2) | „(100% / 75% / 50%)”: kod ma progi 100% / ≥ 70% / < 70%. | kod | zrobione | c337ebf |  |
| R1-SP-12 | N | spójność | `kanon-fabuly.md` | „we wszystkich 5 misjach”, `//CHAT`, `//RAPORT` i nagłówek raportu „M1-M6”. | kod | zrobione | c337ebf | 8 misji, M1-M8. Twierdzenie recenzenta, że M7 używa `VpnRouter`, nie potwierdziło się (M7 ma bramkę VPN w //CHAT AI HAKERA). |
| R1-SP-13 | N | spójność | `kanon-fabuly.md`, sekcja 7 | „OSTATNI TEST” w M8 a planowane M9–M10. | kod | zrobione | c337ebf | Wpis S14. |
| R1-DY-12 | N | dydaktyka | //ŁAMACZ HASEŁ | Jak R1-ZS-05. | treść | zrobione | 3cc49b7 | Jak R1-ZS-05. |
| R1-DY-13 | N | dydaktyka | „co było źle” D2 | Teksty uczą tylko obsługi fikcyjnego tabletu. | treść | odrzucone |  | Recenzent: poprawne, bez zmian. |
| R1-DY-14 | N | dydaktyka | „co było źle” D1 | — | treść | odrzucone |  | Recenzent: poprawne, bez zmian. |
| R1-UI-04 | N | standard | //EDYTOR PDF, czat | Odpowiedź BM z numerem konta jest w czacie dopiero po upuszczeniu karty. | kod | odrzucone |  | Wzorzec `TransferField` (M7). Karta niesie tę samą informację. |
| R1-UI-05 | N | standard | TransferField | Karta na prawym monitorze wyżej niż pole docelowe. | kod | odrzucone |  | Wzorzec silnika. Drag i klik–klik działają. |
| R1-UI-06 | N | standard | tablet 2FA | Ucięte „POCZTA (T.ANDERSON@VINCI-PR.CLO…”. | kod | zrobione | c337ebf | Nazwa usługi się zawija. Sprawdzone przy 1366×768. |
| R1-UI-07 | N | standard | D1, „PRZEKIEROWYWANIE WIADOMOŚCI NA:” | Adres łamie się w środku: „…VINCI-” / „PR.CLOUD”. | kod | zrobione | c337ebf | Adres w jednej linii na ekranie potwierdzenia. Karty wyboru dzieli `softBreaks` silnika. Zostają. |
| R1-UI-08 | N | standard | czat po odrzuceniu | Ostatnia kwestia BM przed spójnikiem gracza to odrzucenie. | treść | odrzucone |  | Model B2 silnika, jak M5–M7. |
| R1-UI-09 | N | standard | tablet 2FA | Powiadomienia wyglądają na klikalne. | kod | odrzucone |  | Brak efektu hover i kursora (sprawdzone). Kod wybiera się w kartach. |

## Pytania do właściciela (runda 1)

Zadane w sesji 04.12.2026 (dwie tury po 4 pytania, każde z kontekstem i propozycją). Odpowiedzi w kolumnie „notatka” i w `status.md` („Decyzje właściciela”). Poprawki wg odpowiedzi: commit `3cc49b7`.

## Runda 2 (04.12.2026)

Zakres: tylko miejsca zmienione w `c337ebf` i `3cc49b7` plus regresja.

Recenzent (subagent Sonnet, nie pisał poprawek) sprawdzał z kodu:
- teksty 1:1 ze `scenario.md`;
- pozostałości po `43658` i „MINĄŁ TERMIN”;
- logikę `twoFaCodeRejected`, wiersza listy maili i `confirmed` w //EDYTOR PDF;
- długości lekcji, punktację i odnośniki w kanonie.

Koordynator sprawdził w przeglądarce (1366×768, `?mission=8&dev=1`):
- skrzynkę po wysłaniu faktury: 7 maili, lista 391/391 px bez przewijania;
- //EDYTOR PDF: ZATWIERDŹ → „FAKTURA ZATWIERDZONA” → DALEJ → etap zaliczony, mostek;
- ekran 2FA: 2 karty w 2 kolumnach, tablet z 2 powiadomieniami, pełne adresy, komunikat „NIEPRAWIDŁOWY KOD 2FA — LOGOWANIE ODRZUCONE.” po 56299.

Regresja po poprawkach:
- `tsc` 0;
- 782/782 testów;
- `package-scorm --mission=8` OK (148,8 KB);
- konsola bez błędów poza komunikatami Vite z przeładowań HMR w trakcie edycji („from an earlier page load”).

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| R2-01 | N | spójność | `kanon-fabuly.md`, odnośniki `M8/stages` do stałych | Odnośniki do linii 50–410 przesunięte o 1 po usunięciu `d2OtherService`. | kod | zrobione | 0792d7c | Poprawione: `50-51`, `53-55`, `56`, `58-63`, `72-73`, `153`, `163`, `322`, `404-410`. |
| R2-02 | N | spójność | `kanon-fabuly.md` S1, S4 | Odnośnik `M8/docs/status.md:38` wskazuje sąsiedni wiersz. | kod | zrobione | 0792d7c | `:39`. |
| R2-03 | N | spójność | `status.md`, „Czeka na właściciela” | Wiersz o D2 wymienia `43658` bez informacji, że go usunięto. | kod | zrobione | 0792d7c | Dopisek o QA R1. |
| R2-04 | N | standard | //EDYTOR PDF po zaliczeniu, ponowne otwarcie | ZADANIE „FAKTURA ZATWIERDZONA. KLIKNIJ DALEJ I WYŚLIJ JĄ W //MAIL.”, a przycisku DALEJ już nie ma. | kod | odrzucone | | Ten sam wzorzec mają `done` w //ŁAMACZ HASEŁ i //MENEDŻER HASEŁ (zatwierdzone teksty). Gracz wraca tu tylko z ciekawości, a następny krok (//MAIL) jest wskazany. |
| R2-05 | N | dydaktyka | feedback HACKER123 | 123 znaki (standard: ok. 120). | treść | odrzucone | | Tekst zatwierdzony przez właściciela 04.12.2026, mieści się w „ok.”. |

## Wynik

Warunek końca spełniony po 2 rundach:
- brak otwartych W i S;
- każda pozycja „czeka na właściciela” ma odpowiedź (04.12.2026).

Przechodzi do kroku 5 (`rbt-moodle-ksiazka-quiz`) z zadaniem z QA: w książce i quizie omówić to, czego nie ma w raporcie (decyzja R1-DY-04/07/08):
- zmiana hasła nie usuwa obcych filtrów;
- reakcja na alert o zmianie hasła;
- wstrzymanie płatności do potwierdzenia;
- po wpłacie na złe konto od razu bank i IT.

## Po zamknięciu: uwagi właściciela (04.12.2026)

| ID | waga | wymiar | gdzie | co widzi gracz (z cytatem) | typ | status | commit | notatka |
|---|---|---|---|---|---|---|---|---|
| W-01 | S | dydaktyka | etap 3, //MENEDŻER HASEŁ → //MAIL | Menedżer haseł nie jest wyraźnie pokazany: „UZUPEŁNIJ” w osobnej aplikacji, a na stronie logowania pola są już wypełnione. | treść | zrobione | bf38b71 | Ikona klucza w polu LOGIN //MAIL → lista kont → UZUPEŁNIJ → login i hasło wpisują się znak po znaku; //MENEDŻER HASEŁ tylko odblokowuje sejf. |
| W-02 | S | złe wybory | etap 3, ekran kodu 2FA (D2) | Wybór kodu z tabletu był oceniany („PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA”). | treść | zrobione | bf38b71 | Bez oceny: jeden kod `79513`, przenoszony z tabletu w pole `KOD 2FA:`. 1 decyzja w misji, lekcja o haśle i 2FA wcielona do D1, próg 70% bez zmian (odrzucenie w D1 = 50%). |

