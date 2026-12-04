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
| R1-UI-01 | S | standard | //MAIL, skrzynki (`MailApp.tsx` `EmailPane`) | Przy 1366×768 lista maili przewija się. W etapie 3 mail „FAKTURA ZOSTANIE WYSŁANA W CIĄGU…” jest ucięty na dole, a w etapie 5 mail banku „OTRZYMANO PRZELEW” leży poniżej widocznej części. | kod | zrobione | | Jeden wiersz na mail (nadawca, temat z podglądem, data). 7 maili po wysyłce: lista 391/391 px, bez przewijania. Razem z R1-UI-02. |
| R1-UI-02 | S | standard | //MAIL, skrzynka po wysłaniu faktury | Mail banku wymaga przewinięcia, a DALEJ czeka na jego odczytanie. | kod | zrobione | | Duplikat R1-UI-01. Skrzynka ma 7 maili, nie 9. |
| R1-UI-03 | S | standard | //EDYTOR PDF, `PdfEditorApp.tsx` `handleConfirm` | Po „ZATWIERDŹ DOKUMENT” aplikacja od razu się zamyka. Nie ma wyniku, a ZADANIE „…KLIKNIJ DALEJ…” nie ma przycisku DALEJ. | kod | zrobione | | Pasek „FAKTURA ZATWIERDZONA” + DALEJ, a dopiero DALEJ kończy etap (reguła „wyniki czekają na DALEJ”). Sprawdzone w przeglądarce. Test w `m8-minigames`. |
| R1-ZW-02 | S | złe wybory | //MAIL, ekran 2FA (`MailApp.tsx` `handleConfirmD2`) | Po błędnym kodzie 56299 albo 43658 panel logowania poczty milczy. Odrzuca tylko mentor: „BYTE_MASTER: ODRZUCONE — TEN KOD JUŻ WYGASŁ…”. Decyzja 04.12: „Błędny kod: logowanie odrzucone”. | kod | czeka na właściciela | | Potrzebny komunikat systemu poczty nad kartami. Nowy tekst: pytanie do właściciela. |
| R1-ZW-01 | S | złe wybory | D1, `stages.ts:404-426` | `K.A.MOSS@VPR.CLOUD` daje critical: „…NIKT NIE ZNA TAKIEJ OSOBY ANI DOMENY…”. Bardziej podejrzany `HACKER123@CLOUD.COM` daje tylko odrzucenie: „Z TAKIEGO ADRESU NIKT W GREEDER FAKTURY NIE OPŁACI”. Uzasadnienie critical pasuje do obu opcji. | treść | czeka na właściciela | | Poziomy z decyzji 04.12, `failText` do doprecyzowania. |
| R1-ZW-03 | S | złe wybory / wynik | D2, `core/scoring.ts` | Dwa błędne kody w samej D2 dają 50% i „NIEZALICZONO”, choć raport pokazuje przy D2 „[IDEALNY PO POPRAWCE]”. Kara 25 pkt za próbę to najwięcej w grze (M7 16,7, M6 12,5). | treść | czeka na właściciela | | Czy D2 może sama dać niezaliczenie. |
| R1-ZW-04 | N | złe wybory | `scenario.md`, uwaga do wariantów | Opis wyniku pomija 25% (3 odrzucenia) i to, że oba odrzucenia mogą paść w D2. | treść | zrobione | | Uzupełniony opis faktów. |
| R1-ZW-05 | N | złe wybory / standard | `stages.ts:422` | Feedback HACKER123 jest w 3. osobie: „Adres HACKER123@CLOUD.COM od razu wygląda jak oszustwo — nikt nie potraktuje go jak firmowej poczty.” Pozostałe są w 2. osobie („Wybrałeś…”, „Wpisałeś…”). | treść | czeka na właściciela | | |
| R1-ZW-06 | N | złe wybory | czat, silnik (`rejectDecision`) | Gdy gracz nie kliknie w czacie „OK. NIE MA ŻADNYCH DODATKOWYCH ZABEZPIECZEŃ…” i od razu wybierze HACKER123, odrzucenie BM stoi w czacie przed tą kwestią gracza. | kod | odrzucone | | Mechanizm silnika we wszystkich misjach z B2, poza zakresem M8. Kandydat do zadania silnika. |
| R1-DY-01 | W | dydaktyka | raport D2, atak (`mission8.json`, `scenario.md` Debrief) | „Na własnym koncie potrzebujesz świeżego kodu z osobnego urządzenia, podczas gdy słabe hasło agencji bez 2FA złamałeś w sekundę.” Zdanie łączy dwie rzeczy. Wybór kodu na tablecie to fabuła hakera, nie atak. | treść | czeka na właściciela | | Razem z R1-DY-02 i R1-DY-03 (nowa lekcja D2). |
| R1-DY-06 | W | dydaktyka | raport, etapy 4–5 | Sedno ataku (podmiana numeru konta na fakturze, Greeder płaci 400 000 USD) nie ma własnej lekcji. Jest tylko końcówka obrony D1: „…potwierdź zmianę telefonicznie”. | treść | czeka na właściciela | | Razem z R1-DY-07 i R1-DY-08: gdzie uczyć obrony przed podmianą konta i reakcji po wpłacie. |
| R1-DY-02 | S | dydaktyka | raport D2, obrona | ok. 230 znaków, dwie rzeczy (2FA i hasło), ostatnie zdanie to teoria: „Samo hasło, zwłaszcza krótkie, nie chroni skrzynki przed włamaniem.” | treść | czeka na właściciela | | |
| R1-DY-03 | S | dydaktyka | //ŁAMACZ HASEŁ | Złamane hasło `VINCIPR123` (nazwa firmy + cyfry). Raport nie mówi, że takie hasła pada pierwsze. | treść | czeka na właściciela | | W obronie D2. |
| R1-DY-04 | S | dydaktyka | etap 2, „SESJA WYGASŁA” | Admin zmienia hasło, a filtr przekierowania działa dalej („DOBRZE, ŻE ZROBIŁEM FILTRY…”). Lekcja nie mówi, że sama zmiana hasła nie kończy włamania. | treść | czeka na właściciela | | W obronie D1. |
| R1-DY-05 | S | dydaktyka | raport D1, obrona | Dwie rzeczy (filtry i faktura). „Potwierdź telefonicznie” bez „pod znanym numerem, nie z maila”. | treść | czeka na właściciela | | |
| R1-DY-09 | S | dydaktyka | raport D1, atak | „…na adres różniący się myślnikiem…” bez pokazania obu adresów i bez słowa o ukrytym filtrze. | treść | czeka na właściciela | | |
| R1-DY-07 | S | dydaktyka | etap 5, maile sporu | Brak reakcji po wpłacie na złe konto (natychmiast bank i IT). | treść | czeka na właściciela | | Z R1-DY-06. |
| R1-DY-08 | S | dydaktyka | etap 5, „HASŁO POMYŚLNIE ZMIENIONE” | Alert o zmianie hasła zignorowany. Lekcja tego nie nazywa. | treść | czeka na właściciela | | Z R1-DY-06. |
| R1-SP-01 | S | spójność | etap 5, mail `OSTATNIE OSTRZEŻENIE` (`stages.ts`) | „MINĄŁ TERMIN ZAPŁACENIA FAKTURY…”, a faktura i wszystkie maile mają datę `28.05`. Wcześniej: „FAKTURA ZOSTANIE WYSŁANA W CIĄGU NASTĘPNYCH DWÓCH DNI”. | treść | czeka na właściciela | | Daty i treść 1:1 z VR. |
| R1-ZS-07 | S | zgodność | //MAIL, „SESJA WYGASŁA” (`stages.ts:396`) | „ADMINISTRATOR ZMIENIŁ HASŁO DO SKRZYNKI. POBRANA FAKTURA ZAPISANA NA PULPICIE.”: nowa fabuła na ekranie, której nie ma w `scenario.md` (w VR tylko opis). | treść | czeka na właściciela | | |
| R1-ZS-01 | N | zgodność | raport D1 (`stages.ts:401`, `scenario.md` D1) | `scenario.md`: w raporcie „JAKI MAIL WYBRANO DO PRZEPROWADZENIA ATAKU?”; kod: pytanie z gry. | treść | odrzucone | | `DebriefApp.tsx:263` nie pokazuje pytania, gdy lekcja ma tytuł (jak M7). Pytanie widać tylko w podpowiedzi po najechaniu. Waga obniżona z S. Do poprawy przy zmianie raportu. |
| R1-ZS-02 | N | zgodność | raport D2 | Jak R1-ZS-01: „CZY WYBRANO ODPOWIEDNI KOD SMS DO ZALOGOWANIA SIĘ?” | treść | odrzucone | | Jak R1-ZS-01. |
| R1-ZS-03 | N | zgodność | mail „HASŁO POMYŚLNIE ZMIENIONE” | Podgląd „…MARKETING@VINCIPR.CLO...” (VR: „…CLOU...”). | kod | zrobione | | `slice(0, 22)`. |
| R1-ZS-04 | N | zgodność | //ŁAMACZ HASEŁ, logi | Wymyślone loginy i hasła `ADMIN123`, `VINCI2026`, `QWERTY` (VR: `LOGIN "KSIEGOWOSC" PASS "..."`). | treść | czeka na właściciela | | Lista nowych tekstów w `status.md`. |
| R1-ZS-05 | N | zgodność / dydaktyka | //ŁAMACZ HASEŁ, ZADANIA | „URUCHOM ŁAMANIE HASŁA METODĄ BRUTE-FORCE.” i zaraz „TRWA ŁAMANIE HASŁA SŁOWNIKOWEGO…”: dwie różne metody w jednym oknie. | treść | czeka na właściciela | | Połączone z R1-DY-12. |
| R1-ZS-06 | N | zgodność | //MAIL, //MENEDŻER, //EDYTOR PDF, VPN, opis misji | Teksty interfejsu spoza `scenario.md` (R1-ZS-06, 08, 09, 10), np. „KLIENT POCZTY ELEKTRONICZNEJ”, „TABLET HAKERA”, „ZATWIERDŹ DOKUMENT”, „ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.”, opis misji „…podmiana faktury (BEC)”. | treść | czeka na właściciela | | Lista nowych tekstów w `status.md`, z nowymi z QA (`FAKTURA ZATWIERDZONA`, `DALEJ`). |
| R1-SP-02 | S | spójność / podpowiedzi | tablet 2FA | Kod `56299` ma dopisek „18 min temu (wygasł)”, a ZADANIE mówi „WYBIERZ AKTUALNY KOD…”. Podpowiedź jest podwójna. | treść | odrzucone | | „18 min temu (wygasł)” jest w zatwierdzonym `scenario.md` (mechanika D2). |
| R1-SP-03 | N | spójność | ZADANIE D1 | „…I Z KTÓREGO WYŚLESZ FAKTURĘ.” zdradza kryterium. | treść | odrzucone | | Paski zatwierdzone 04.12. Także R1-DY-10, R1-DY-11. |
| R1-SP-04 | N | spójność | intro | „…ODKRĘCAŁY CAŁĄ SYTUACJĘ Z WYCIEKIEM I KRADZIEŻĄ DANYCH” (w M7 kradzież pieniędzy). | treść | odrzucone | | 1:1 z VR, kanon to opisuje. |
| R1-SP-05 | N | spójność | zakończenie | „DOBRA ROBOTA!” bez stałych zwrotów BM. | treść | odrzucone | | 1:1 z VR. |
| R1-SP-06 | N | spójność | //EDYTOR PDF | Numer `FV/24/04/26` przy dacie 25.04, `FV/23/05/26` przy 28.05. | treść | odrzucone | | 1:1 z VR. |
| R1-SP-07 | N | spójność | skrzynka agencji | Kolejność 27.05, 21.05, 20.04, 25.04, 19.04: niechronologiczna. | treść | odrzucone | | 1:1 z VR (`scenariusz-vr.md:57-71`). |
| R1-SP-08 | N | spójność | faktura | `$ 400 000` (M7 w zł). | treść | odrzucone | | Zgodne z VR i z M4/M6. |
| R1-SP-09 | N | spójność | //VPN | Cel `77.141.195.139` to też adres z białej listy M2. | treść | odrzucone | | 1:1 z VR, bez skutku. |
| R1-SP-10 | N | spójność | `kanon-fabuly.md`, M8 | Nieaktualne numery linii `M8/stages` i `M8/json`. | kod | zrobione | | Odnośniki poprawione. |
| R1-SP-11 | N | spójność | `kanon-fabuly.md` (tabela 2) | „(100% / 75% / 50%)”: kod ma progi 100% / ≥ 70% / < 70%. | kod | zrobione | | |
| R1-SP-12 | N | spójność | `kanon-fabuly.md` | „we wszystkich 5 misjach”, `//CHAT`, `//RAPORT` i nagłówek raportu „M1-M6”. | kod | zrobione | | 8 misji, M1-M8. Twierdzenie recenzenta, że M7 używa `VpnRouter`, nie potwierdziło się (M7 ma bramkę VPN w //CHAT AI HAKERA). |
| R1-SP-13 | N | spójność | `kanon-fabuly.md`, sekcja 7 | „OSTATNI TEST” w M8 a planowane M9–M10. | kod | zrobione | | Wpis S14. |
| R1-DY-12 | N | dydaktyka | //ŁAMACZ HASEŁ | Jak R1-ZS-05. | treść | czeka na właściciela | | Duplikat R1-ZS-05. |
| R1-DY-13 | N | dydaktyka | „co było źle” D2 | Teksty uczą tylko obsługi fikcyjnego tabletu. | treść | odrzucone | | Recenzent: poprawne, bez zmian. |
| R1-DY-14 | N | dydaktyka | „co było źle” D1 | — | treść | odrzucone | | Recenzent: poprawne, bez zmian. |
| R1-UI-04 | N | standard | //EDYTOR PDF, czat | Odpowiedź BM z numerem konta jest w czacie dopiero po upuszczeniu karty. | kod | odrzucone | | Wzorzec `TransferField` (M7). Karta niesie tę samą informację. |
| R1-UI-05 | N | standard | TransferField | Karta na prawym monitorze wyżej niż pole docelowe. | kod | odrzucone | | Wzorzec silnika. Drag i klik–klik działają. |
| R1-UI-06 | N | standard | tablet 2FA | Ucięte „POCZTA (T.ANDERSON@VINCI-PR.CLO…”. | kod | zrobione | | Nazwa usługi się zawija. Sprawdzone przy 1366×768. |
| R1-UI-07 | N | standard | D1, „PRZEKIEROWYWANIE WIADOMOŚCI NA:” | Adres łamie się w środku: „…VINCI-” / „PR.CLOUD”. | kod | zrobione | | Adres w jednej linii na ekranie potwierdzenia. Karty wyboru dzieli `softBreaks` silnika. Zostają. |
| R1-UI-08 | N | standard | czat po odrzuceniu | Ostatnia kwestia BM przed spójnikiem gracza to odrzucenie. | treść | odrzucone | | Model B2 silnika, jak M5–M7. |
| R1-UI-09 | N | standard | tablet 2FA | Powiadomienia wyglądają na klikalne. | kod | odrzucone | | Brak efektu hover i kursora (sprawdzone). Kod wybiera się w kartach. |

## Pytania do właściciela (runda 1)

Zadane po kolei w sesji, odpowiedzi w kolumnie „notatka” i w `status.md`.
