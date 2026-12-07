# Audyt merytoryczny HACKERS.OS: misje M8 i M9

Data: 07.12.2026 · Zakres: M8 Vinci PR, M9 YourFuel (stan `main`, commit `f623232`) · Ciąg dalszy: `audyt-merytoryczny-cyberbezpieczenstwo.md` (M1–M7), ta sama skala ważności.

## Jak powstał ten raport

- Dwóch niezależnych recenzentów przeczytało `scenario.md`, `data/missionN.json` (lekcje raportu), `stages.ts` i teksty minigier. Każdy cytat sprawdziłem potem w kodzie.
- Nie powtarzam ustaleń zamkniętych w audycie M1–M7. VPN „dopasuj IP” zostaje jako uproszczenie, a odporne na phishing MFA opisuje S3.
- Oceniam treść, nie interfejs. W przeglądarce niczego nie klikałem.

## Ocena ogólna

W żadnej z misji nie ma błędu o wysokiej wadze. Mentor nie wygłasza fałszywych tez technicznych, a adresy IP są z zakresów dokumentacyjnych (RFC 5737/2544).

- **M8** wiernie pokazuje atak BEC: słabe hasło bez 2FA, ukryty filtr przekierowania, czekanie na fakturę, domenę-sobowtóra i podmieniony rachunek. Bardzo dobry jest szczegół, że po zmianie hasła filtr dalej działa. Słabość: wszystkie trzy ataki opisuje jedna lekcja D1, więc część z nich nie trafia do raportu.
- **M9** uczy prawdziwych rzeczy o kamerach IoT z fabrycznymi hasłami (mechanika „3 z 9 kamer się nie otwiera, bo właściciel zmienił hasło” sama uczy obrony) i o kopiach zapasowych. Słabość: w D3 i D5 nagradzana akcja gracza przeczy lekcji z raportu.

| # | Misja | Waga | W skrócie |
|---|---|---|---|
| M8-Ś1 | M8 | ŚREDNIA | „usuwaj obce przekierowania” nie łapie sobowtóra `vinci-pr.cloud` |
| M8-Ś2 | M8 | ŚREDNIA | obrona nie mówi, po czym księgowa pozna fałszywą fakturę |
| M8-Ś3 | M8 | ŚREDNIA | „po włamaniu sama zmiana hasła nie wystarczy” nie trafia do raportu |
| M9-Ś1 | M9 | ŚREDNIA | D5: ideał to dysk zostawiony na ławce, lekcja: „nie zostawiaj bez opieki” |
| M9-Ś2 | M9 | ŚREDNIA | D3: kod do obudowy wysłany czatem, który według fabuły jest podglądany |

## Misja 8: Vinci PR (przejęta skrzynka, ukryty filtr, podmieniona faktura)

Lekcja D1 (`data/mission8.json:161–162`) opisuje trzy ataki: złamanie hasła, filtr przekierowania na sobowtóra domeny i podmianę rachunku. Obrona ma ok. 330 znaków, a standard to 100–220. Ś1–Ś3 dotyczą tej jednej lekcji. Najprościej rozdzielić ją na dwie albo trzy lekcje (osobne decyzje w raporcie) albo skrócić i część przenieść do książki.

**M8-Ś1 (ŚREDNIA): przekierowanie poczty na adres podobny do firmowego.** Obrona: „Regularnie przeglądaj filtry i przekierowania w poczcie i usuwaj obce” (`mission8.json:162`). Słabsza ścieżka kończy się tak: „Dział IT Vinci PR zauważył regułę przekierowującą firmową pocztę na nieznaną domenę VPR.CLOUD…” (`stages.ts:420`). Razem uczy to, że wykrywa się przekierowanie na obcą domenę, a pracownik, który zobaczy `vinci-pr.cloud`, uzna adres za firmowy. Sygnałem jest każde przekierowanie poza firmę.
Propozycja: „Każde przekierowanie poczty poza firmę jest podejrzane, także na adres łudząco podobny do firmowego. Jeśli go nie ustawiałeś, usuń go i zgłoś do IT.”

**M8-Ś2 (ŚREDNIA): po czym odbiorca pozna fałszywą fakturę.** Obrona: „Każdą zmianę numeru konta na fakturze potwierdź telefonicznie…” W grze nikt jednak nie zgłasza „zmiany numeru”. Faktura po cichu ma inny rachunek, a mail prosi tylko o „JAK NAJSZYBSZE OPŁACENIE”. Atak opisuje myślnik w domenie, ale obrona nie każe sprawdzać domeny nadawcy.
Propozycja: „Faktura od stałego dostawcy z innej domeny albo z innym numerem konta niż poprzednio to sygnał oszustwa. Przed przelewem zadzwoń pod numer z umowy.”

**M8-Ś3 (ŚREDNIA): sama zmiana hasła nie kończy włamania.** Cel ze `scenario.md:36`: „ukryty filtr przekierowania wynosi korespondencję na zewnątrz także po zmianie hasła”. Gra to pokazuje („ADMINISTRATOR ZMIENIŁ HASŁO DO SKRZYNKI”, `stages.ts:406`, a poczta dalej płynie), ale raport tego nie mówi. Dla firmy to najważniejsza rada po przejęciu skrzynki.
Propozycja: „Po włamaniu na pocztę sama zmiana hasła nie wystarczy. Usuń obce filtry i ostrzeż kontrahentów przed fałszywą fakturą.”

**M8-N1 (NISKA): prawdziwe domeny w tle.** `HACKER123@CLOUD.COM` (`stages.ts:430`), `POWIADOMIENIA@BANK.COM` (`:321`), `ADS@WEBSITE.COM` (`:162`). Domeny `cloud.com`, `bank.com` i `website.com` są zarejestrowane. Ten sam problem opisuje uwaga przekrojowa nr 3 (X2), którą właściciel odrzucił dla M1–M7. Zgłaszam tylko dla porządku.

**M8-N2 (NISKA): „HACKER123 od razu wygląda jak oszustwo”.** Feedback: „…nikt nie potraktuje go jak firmowej poczty” (`stages.ts:432`). Wiele ataków BEC przychodzi z darmowych skrzynek z dobrze ustawioną nazwą wyświetlaną, a na telefonie widać tylko nazwę. Propozycja: „Adres HACKER123 zdradzi się każdemu, kto go przeczyta. Sobowtór domeny oszuka także uważnych.”

**M8-N3 (NISKA): numery rachunków mają 22 cyfry.** `OLD_IBAN` i `HACKER_IBAN` (`stages.ts:61–62`), a polski NRB ma 26 cyfr. Księgowa w praktyce sprawdza właśnie rachunek. Kwota „$ 400 000” (`stages.ts:578`) przy polskim rachunku też jest nietypowa. Propozycja: 26-cyfrowe, wyraźnie fikcyjne numery.

**M8-N4 (NISKA): „brute force” to w logach próbowanie popularnych haseł.** Logi (`stages.ts:103–106`) pokazują próbowanie popularnych haseł na kilku kontach (password spraying). Wniosek dla pracownika jest ten sam, więc nie trzeba zmieniać gry. Do książki: limit nieudanych logowań i alert to zadanie IT.

**M8-S1 (SUGESTIA): biała lista podatników VAT.** W Polsce najprostsza kontrola przeciw podmianie rachunku to sprawdzenie konta na „białej liście” Ministerstwa Finansów. Przy płatności powyżej 15 000 zł brak takiej kontroli ma też skutki podatkowe. Do książki albo obrony: „Przed opłaceniem faktury sprawdź numer konta na białej liście VAT.”

**M8-S2 (SUGESTIA): co robić po przelewie na złe konto.** Maile końcowe pokazują zgłoszenie na policję (`stages.ts:314`), ale nie telefon do banku. Szybka prośba do banku o wstrzymanie przelewu to jedyna realna szansa na odzyskanie pieniędzy. Według `scenario.md:153` ma to trafić do książki, warto o tym pamiętać w kroku 5 (razem z CERT Polska, jak X3).

## Misja 9: YourFuel (kamery IoT, skrypt kasujący kopie, przekazanie dysku)

**M9-Ś1 (ŚREDNIA): D5, lekcja przeczy idealnej akcji.** Ideał: „CZERWONA ŁAWKA - UMÓWIONE MIEJSCE” (`stages.ts:497`). Feedback słabszej opcji: „…obcy mógł ją znaleźć pierwszy” (`:506`), czyli na umówionej ławce dysk jest bezpieczny. Lekcja: „Nośnika z firmowymi danymi nie zostawiaj bez opieki… Przekazuj go osobiście” (`mission9.json:229`). Kursant dostaje sprzeczny przekaz.
Propozycja „Zagrożenia”: „Nawet na umówionej ławce dysk leżał bez opieki, dopóki kurier go nie zabrał. Każdy przechodzień mógł go wziąć.” Obrona bez zmian.

**M9-Ś2 (ŚREDNIA): D3, kod wysłany podglądanym czatem.** Kevin w intro: „ŚLEDZĄ MNIE I MONITORUJĄ MÓJ KOMPUTER” (`mission9.json:37`). W etapie 3 gracz słusznie mówi: „PODAM CI JE INNĄ DROGĄ, NIE PRZEZ CZAT” (`stages.ts:639`). W etapie 4 nagradzana jest jednak odpowiedź „KOD DO AUTODESTRUKCJI OBUDOWY TO 473 849” (`:671`) w tym samym czacie. Obrona D3 mówi o zaszyfrowanym nośniku, ale nie o tym, że hasło idzie osobno.
Propozycja, dopisek do obrony D3: „Hasła do zaszyfrowanego nośnika nie wysyłaj razem z nim ani czatem, który ktoś może podglądać. Podaj je osobno, np. telefonicznie.”

**M9-N1 (NISKA): definicja 3-2-1.** „…jedna poza firmą i odłączona od sieci — tej nie zaszyfruje ransomware” (`mission9.json:218`). Klasyczne 3-2-1 to „jedna kopia poza siedzibą”, a kopia offline to rozszerzenie (3-2-1-1-0). Kopia poza firmą bywa w chmurze, czyli online. Tak jest zresztą w tej misji.
Propozycja: „Zasada 3-2-1: trzy kopie, dwa rodzaje nośników, jedna poza firmą. Jedną trzymaj odłączoną od sieci, bo tej ransomware nie zaszyfruje.”

**M9-N2 (NISKA): kod skryptu niszczy kopię „HARDWARE” i „omija firewall”.** `BACKUP[I].DESTROY()` dla `HARDWARE` (`stages.ts:342`) przeczy lekcji D4, że kopii odłączonej skrypt nie dosięgnie. `OMIN_FIREWALLA();` (`:334`) to mit filmowy. Kod jest „1:1 z VR”, więc decyzja należy do właściciela: zostawić jako dekorację albo usunąć gałąź HARDWARE.

**M9-N3 (NISKA): „własny skrypt, antywirus nie zna sygnatury”.** Teza (`mission9.json:195`) jest prawdziwa i ostrożna („łatwo może go przepuścić”), a obrona D2 jest dobra. Można dodać, że nowoczesna ochrona patrzy też na zachowanie (np. masowe kasowanie plików), żeby nie budować fatalizmu „antywirus i tak nic nie da”.

**M9-N4 (NISKA): „szyfr autodestrukcji” ustawiany zakłócaczem.** „USTAWIĘ TYLKO SZYFR AUTODESTRUKCJI” (`stages.ts:649`) miesza kod zabezpieczający z szyfrowaniem danych. Realny odpowiednik do książki: dyski szyfrowane sprzętowo z PIN-em kasują klucz po kilku błędnych próbach.

**M9-N5 (NISKA): nazwy kamer bliskie prawdziwym markom.** „DAHIL DH-P 500”, „BESTVISION DS-CD1020”, „HOVIS ELITE 2.0” (`stages.ts:164, 184, 194`). Prefiksy `DH-` i `DS-` oraz nazwa „HOVIS” kojarzą się z prawdziwymi producentami kamer, a misja łączy je ze słabymi hasłami. Propozycja: neutralne oznaczenia (np. „DAHIL P-500”, „BESTVISION CD1020”).

**M9-S1 (SUGESTIA): pełniejsza obrona IoT.** Do książki: „Aktualizuj oprogramowanie kamery i nie wystawiaj jej wprost do internetu. Kupuj urządzenia, które przy pierwszym uruchomieniu wymuszają własne hasło.” Od 08.2025 unijne wymagania dla urządzeń radiowych (akt delegowany RED) zakazują jednego hasła dla wszystkich egzemplarzy.

**M9-S2 (SUGESTIA): wejście przez fabryczne hasło to też przestępstwo.** Atak D1: „…większość kamer otwierasz bez łamania haseł” (`mission9.json:185`). Art. 267 § 2 kk karze samo nieuprawnione uzyskanie dostępu do systemu. Do książki: „Wejście do cudzej kamery, nawet przez fabryczne hasło, to przestępstwo, a nie «otwarte drzwi».”

**M9-S3 (SUGESTIA): kopia u znajomego w chmurze.** Kopia danych trafia do Kevina, o którym gracz mówi „RACZEJ OSOBA GODNA ZAUFANIA” (`stages.ts:589`). Do książki: „Kopie firmowych danych trzymaj tylko w chmurze zatwierdzonej przez IT, nie na prywatnym koncie ani u znajomego.”

## Podsumowanie poprawek według priorytetu

| Priorytet | Uwagi | Co zmienić |
|---|---|---|
| Najpierw | M8-Ś1–Ś3, M9-Ś1, M9-Ś2 | lekcja D1 M8 (rozdzielić albo skrócić), „Zagrożenie” D5 i obrona D3 M9 |
| Przy okazji | M8-N2, M8-N3, M9-N1, M9-N5 | feedback HACKER123, 26-cyfrowe rachunki, definicja 3-2-1, nazwy kamer |
| Decyzja właściciela | M8-N1, M9-N2 | prawdziwe domeny w tle (jak X2), kod skryptu „1:1 z VR” |
| Do książek (krok 5) | M8-N4, M8-S1, M8-S2, M9-N3, M9-N4, M9-S1–S3 | limit logowań, biała lista VAT, telefon do banku, IoT, art. 267 kk, shadow IT |

## Decyzje właściciela (07.12.2026)

- Wdrożone: M8-Ś1–Ś3 (jedna obrona D1, trzy zdania — M8 ma w raporcie jedną decyzję), M9-Ś2 (zdanie w obronie D3).
- Odrzucone: M9-Ś1 — to fikcja, odbiorcy to dorośli pracownicy firm.
- Niskie (N) pomijamy; numery kont zostają 22-cyfrowe.
- Sugestie (S) idą do książek w kroku 5 — zapisane w `docs/status.md` M8 i M9.
