# Misja 09: YourFuel (Kamery IoT i backup 3-2-1) — scenariusz z nagrania VR
- firma-cel: YourFuel (spółka paliwowa) — zlecenie defensywne od BYTE_MASTER (ochrona danych dotyczących FreeVolt) [NIEPEWNE: brak osobnego tytułu misji na karcie; na karcie widnieje zleceniodawca BYTE_MASTER, logo YourFuel oraz opis „PRZEJMIJ KAMERY I STWÓRZ SKUTECZNY BACKUP PLIKÓW”]
- nagroda: 2,38 BTC
- data i godziny na ekranie: 19.05.2026 (godzina nie jest wyświetlana na pasku systemu; licznik czasu połączenia z BM od 00:00 do 00:54; licznik czasu kamery drona od 00:00:01 do 00:00:28)
- licznik postępu / certyfikatu: 8/10 (przed misją) → 9/10 (po misji)
- ocenianych decyzji: 5
- nagranie pokazuje: tylko ścieżkę idealną
- źródło: https://youtu.be/7rAoNLgWnBI

## Intro (rozmowa z BYTE_MASTER)
Karta zlecenia w `//DARKNET` (00:08–00:18):
- Nagłówek: `ZADANIE 9`
- Zleceniodawca: `BYTE_MASTER`
- Cel: `YourFuel`
- Opis: `PRZEJMIJ KAMERY I STWÓRZ SKUTECZNY BACKUP PLIKÓW`
- Nagroda: `NAGRODA: 2,38 BTC`

Rozmowa przychodząca `BYTE_MASTER` (00:21–01:19):
- BM: "HEJ, PRZEPRASZAM ZA OSTATNIĄ ROZMOWĘ. MAM DUŻE PROBLEMY"
- GRACZ: "MYŚLAŁEM, ŻE MNIE WYSTAWIŁEŚ" (jedyna opcja)
- BM: "NIE ZOSTAWIŁBYM NA LODZIE TAK DOBREGO HAKERA"
- GRACZ: "TO O CO CHODZI?" (jedyna opcja)
- BM: "YOURFUEL - KOJARZYSZ? NAJWIĘKSZA SPÓŁKA PALIWOWA NA TEJ CZĘŚCI GLOBU. WYGLĄDA NA TO, ŻE NIE SPODOBAŁY SIĘ IM MOJE PLANY UŻYCIA FREEVOLT. ŚLEDZĄ MNIE I MONITORUJĄ MÓJ KOMPUTER"
- GRACZ: "MUSIMY ZABEZPIECZYĆ DANE I OBSERWOWAĆ TWOJĄ OKOLICĘ" (jedyna opcja)
- BM: "MAM TU NIEZŁY MONITORING W POBLIŻU"
- GRACZ: "ZAŁOŻĘ SIĘ, ŻE KAMERY NIE SĄ DOBRZE ZABEZPIECZONE I MAJĄ USTAWIONE FABRYCZNE HASŁA. WYKUPIĘ LISTĘ KAMER Z TWOJEJ OKOLICY W DARKNECIE" (jedyna opcja)
- BM: "DZIĘKI"

Uruchomienie systemu `//HACKERS.OS` (01:20–01:32):
- Ekran BIOS: `HACKERSBIOS 2.0 Release 6.1`, `COPYRIGHT 1988-2022 HACKERS COLLECTIVE TECHNOLOGIES ALL RIGHTS RESERVED`, `BIOS VERSION 2.0 R 6.1`, `GATEWAY RES64`, `SYSTEM ID = 08520156`, `BUILD TIME: 03/09/2022 10:26:54`, `CPU = UNKNOWN`, `1061 MB SYSTEM RAM PASSED`, `310M EXTENDED RAM PASSED`, `512K CACHE SRAM PASSED`, `SYSTEM BIOS SHADOWED`, `VIDEO BIOS SHADOWED`, `SEGMENT ADDRESS: E447`, `WELCOME... HACKER`.
- Pulpit: `//BAZA_WIRUSÓW`, `//CHAT: BYTE_MASTER`, `//ZAKŁÓCACZ SUN-03`, `//DYSK E: PENDRIVE`, `//DRON: CONDOR MIT63`, `//MAPY`, `//MAIL`, `//TOR: PRZEGLĄDARKA`.

## Etap 1: `//TOR: PRZEGLĄDARKA` (01:34–02:25)
Klocek: `ChoiceCards` (wniosek)
Cel dydaktyczny: Powiązanie pozyskanej informacji kontekstowej (lokalizacja celu: dzielnica Śródmieście) z wyborem właściwego zasobu danych o podatnych urządzeniach IoT. (wniosek)
Ekrany: czat z BM → `//MAPY` (brak danych) → `//TOR: PRZEGLĄDARKA` (`POODLE.COM` — wyszukiwarka → wybór listy kamer → potwierdzenie zakupu)

Dialog przed aplikacją (01:34–01:57):
- GRACZ: "ŻEBY NAMIERZYĆ KAMERY, POTRZEBUJĘ TWOJEJ LOKALIZACJI" [mówca poprawiony 04.12.2026 wg ikony przy dymku czatu: BM z lewej, gracz z prawej]
- BM: "W DARKSUN WSZYSCY JESTEŚMY ANONIMOWI"
- GRACZ: "JAK CIĘ ZNAJDĄ TO I TAK CAŁĄ TĘ SWOJĄ ANONIMOWOŚĆ MOŻESZ SOBIE... SAM WIESZ NAJLEPIEJ, CO MOŻESZ SOBIE Z NIĄ ZROBIĆ" (jedyna opcja)
- GRACZ: "-" [NIEPEWNE: pusty dymek po stronie gracza, prawdopodobnie pozostałość; mówca wg ikony przy dymku]
- BM: "DOBRA, PODSYŁAM CI WSPÓŁRZĘDNE. DZIELNICA ŚRÓDMIEŚCIE"

Materiały na ekranie:
- Wyszukiwarka `POODLE.COM`:
  - Nagłówek: `POSZUKAM LIST DOSTĘPNYCH KAMER IOT W WYSZUKIWARCE`
  - Wpisana fraza wyszukiwania: `LISTY KAMER`
- Wyniki wyszukiwania (`POODLE.COM`):
  - Karta 1: `LISTA KAMER TARNOGAJ` — `TUTAJ ZNAJDZIESZ KAMERY Z FABRYCZNYMI ZABEZPIECZENIAMI` (`KUP ZA B`)
  - Karta 2: `LISTA KAMER ŚRÓDMIEŚCIE` — `NAJPOPULARNIEJSZE PUBLICZNE I PRYWATNE KAMERY` (`KUP ZA B`)
- Ekran po zakupie: `ZAKUPIONO LISTĘ KAMER` / `WRÓĆ DO APLIKACJI MAPY`

Decyzja D1: "KTÓRA LISTA KAMER ZOSTAŁA ZAKUPIONA?" (tytuł z ekranu podsumowania wyborów; na ekranie wyszukiwarki przyciski `KUP ZA B`)
- LISTA KAMER TARNOGAJ — TUTAJ ZNAJDZIESZ KAMERY Z FABRYCZNYMI ZABEZPIECZENIAMI | [DO ZAPROJEKTOWANIA]
- LISTA KAMER ŚRÓDMIEŚCIE — NAJPOPULARNIEJSZE PUBLICZNE I PRYWATNE KAMERY | ideal | ZAKUPIONO LISTĘ KAMER. WRÓĆ DO APLIKACJI MAPY

Mostek (rozmowa po etapie, cała):
- brak (gracz bezpośrednio przechodzi do aplikacji `//MAPY`)
- odblokowuje: `//MAPY`

## Etap 2: `//MAPY` — przejęcie kamer IoT (02:26–05:24)
Klocek: `NOWA MINIGRA` (wniosek)
Cel dydaktyczny: Zrozumienie ryzyka pozostawiania domyślnych haseł fabrycznych w kamerach IP/IoT oraz dopasowania haseł do producentów sprzętu. (wniosek)
Ekrany: `//MAPY` (wczytanie lokalizacji → zaznaczenie obszaru z kamerami → siatka 9 kamer z formularzami haseł + panel boczny z domyślnymi hasłami producentów → przesłanie podglądu 3 kamer na czat BM)

Materiały na ekranie:
- Panel boczny `DOMYŚLNE HASŁA PRODUCENTÓW KAMER`:
  - `OPTIMAX`: `SYSTEM`
  - `NOVA`: `SECURITY`
  - `DARAGSON`: `PASSWORD`
  - `HOVIS`: `ADMIN`
  - `EYEONE`: `CLIENT`
  - `DAHIL`: `MANAGER`
  - `BESTVISION`: `CAMERA`
  - `BIRD`: `BIRD`
- Siatka 9 kamer w `//MAPY` (wierszami od lewej do prawej) oraz ich stan po wpisaniu domyślnego hasła:
  1. `DAHIL DH-P 500` → hasło `MANAGER` → przejęta (podgląd ulicy/budynków)
  2. `DARAGSON SMART V-200` → hasło `PASSWORD` → przejęta (podgląd wnętrza pokoju z łóżkiem)
  3. `BESTVISION DS-CD1020` → hasło `CAMERA` → odrzucona: `UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO`
  4. `HOVIS ELITE 2.0` → hasło `ADMIN` → przejęta (podgląd wnętrza sklepu/lokalu)
  5. `NOVA GO B-8070` → hasło `SECURITY` → przejęta (podgląd ulicy z samochodami)
  6. `DAHIL DH-L 360` → hasło `MANAGER` → przejęta (podgląd drogi/wiaduktu z góry)
  7. `DARAGSON V-720` → hasło `PASSWORD` → odrzucona: `UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO`
  8. `HOVIS 1.2` → hasło `ADMIN` → przejęta (podgląd ulicy między kamienicami)
  9. `DARAGSON PRO V-800 HD` → hasło `PASSWORD` → odrzucona: `UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO`
- [NIEPEWNE: w dolnym lewym rogu ekranu `//MAPY` widoczny jest napis `//EDYTOR STRON WWW`, prawdopodobnie pozostałość szablonu interfejsu z innej misji VR]

Minigra:
1. W aplikacji `//MAPY` gracz klika `WCZYTAJ LOKALIZACJE KAMER` — na mapie pojawia się 12 zielonych punktów wokół ikony hakera.
2. Gracz zakreśla prostokątem obszar obejmujący 9 najbliższych kamer wokół znacznika.
3. Pojawia się siatka 9 zablokowanych kamer oraz obok lista `DOMYŚLNE HASŁA PRODUCENTÓW KAMER`. Gracz przeciąga odpowiednie hasło producenta na każdą z 9 kamer (6 kamer otwiera podgląd na żywo, 3 wyświetlają komunikat `UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO`).
4. Po odblokowaniu kamer BYTE_MASTER prosi o przesłanie podglądu z 3 konkretnych kamer (`DAHIL DH-P 500`, `NOVA GO B-8070`, `HOVIS 1.2`). Gracz przeciąga te 3 kafelki wideo z ekranu `//MAPY` do okna czatu `BYTE_MASTER`.
- [DO DECYZJI] W VR gracz obrysowuje kamery na mapie laserem, a następnie przeciąga kafelki haseł oraz podglądy wideo między dwoma osobnymi ekranami 3D. W 2D wymaga uproszczenia (np. kliknięcie obszaru na mapie, dopasowanie par producent–hasło lub kliknięcie hasła dla wybranej kamery, a następnie wybór 3 właściwych kamer do wysłania). Cel dydaktyczny: identyfikacja producenta kamery i weryfikacja, które urządzenia nadal korzystają z fabrycznych poświadczeń.

Dialog w aplikacji / na czacie w trakcie etapu (02:53–04:47):
- GRACZ [mówca poprawiony 04.12.2026 wg ikony przy dymku czatu: BM z lewej, gracz z prawej]: "WSZYSTKO POKRYWA SIĘ Z MOIMI PODEJRZENIAMI. NIEKTÓRE KAMERY W TWOJEJ OKOLICY MAJĄ WCIĄŻ USTAWIENIA FABRYCZNE. TO ZABAWNE, ŻE LUDZIE CHCĄ MIEĆ NAJLEPSZE TECHNOLOGIE, SMART DOMY I INNE SZMERY BAJERY, A ZAPOMINAJĄ O TAK PROSTYCH RZECZACH JAK ZMIANA DOMYŚLNEGO HASŁA"
- GRACZ: "OK. KTÓRY OBRAZ PRZECHWYCIĆ?" (jedyna opcja)
- BM: "CHCĘ DOSTĘP DO DAHILA DH-P 500, NOVA GO B-8070 ORAZ HOVIS 1.2. WYŚLIJ MI JE NA CZACIE"
- (Gracz przeciąga kolejno podglądy kamer `DAHIL DH-P 500`, `NOVA GO B-8070` oraz `HOVIS 1.2` do okna czatu.)

Mostek (rozmowa po etapie, cała — 04:47–05:24):
- BM: "TERAZ JESZCZE MUSIMY ZABEZPIECZYĆ ZEBRANE PRZEZ NAS DANE. POTRZEBUJEMY 3 KOPII ZAPASOWYCH, W TYM JEDNEJ NA DYSKU ZEWNĘTRZNYM, A DRUGIEJ W CHMURZE"
- GRACZ: "CO DO BACKUPU W CHMURZE, MAM ZNAJOMEGO, KTÓRY SIĘ TYM ZAJMUJE" (jedyna opcja)
- BM: "MYŚLISZ, ŻE MOŻEMY MU ZAUFAĆ?"
- GRACZ: "TO KEVIN. SKONTAKTOWAŁ NAS ZE SOBĄ. MYŚLĘ, ŻE TO RACZEJ OSOBA GODNA ZAUFANIA :)" (jedyna opcja)
- GRACZ: "DLA BEZPIECZEŃSTWA STWORZĘ SKRYPT NISZCZĄCY, GDYBY JEDNAK LUDZIE Z YOURFUEL ZNALEŹLI SPOSÓB, JAK DOSTAĆ SIĘ DO TYCH DANYCH" (jedyna opcja)
- odblokowuje: `//BAZA_WIRUSÓW`

## Etap 3: `//BAZA_WIRUSÓW` — skrypt niszczący i kod autoodestrukcji obudowy (05:25–07:11)
Klocek: `ChoiceCards` + `ScratchMatrix` (wniosek)
Cel dydaktyczny: Dobór dedykowanego skryptu zamiast gotowego malware oraz weryfikacja kodu zabezpieczającego nośnik fizyczny przed przekazaniem danych. (wniosek)
Ekrany: `//BAZA_WIRUSÓW` (wybór rodzaju pliku → złożenie skryptu z 5 fragmentów → zabezpieczenie hasłem → potwierdzenie) → czat BM → rozejrzenie się po pokoju za zagłuszaczem `SUN-03` i obudową dysku → wybór kodu autoodestrukcji na czacie

Materiały na ekranie:
- Wybór rodzaju pliku (`BAZA WIRUSÓW — WYBIERZ RODZAJ PLIKU DO STWORZENIA:`):
  - Karta 1: `MALWARE` — `WYBIERZ DOWOLNY RODZAJ WIRUSA`
  - Karta 2: `NIESTANDARDOWY` — `UTWÓRZ NIESTANDARDOWY SKRYPT`
- Fragmenty skryptu przeciągane na ekran (`PRZECIĄGNIJ CZĘŚCI SKRYPTU NA EKRAN:`):
  1. `ZALOGUJ_DO_CHMURY();`
  2. `ZNISZCZ_KOPIE();`
  3. `USUN_DANE();`
  4. `OMIN_FIREWALLA();`
  5. `WYLOGUJ();`
- Gotowy kod wyświetlony po przeciągnięciu wszystkich 5 części:
```csharp
PUBLIC CLASS DESTROYER : SCRIPT
{
    VOID START()
    {
        FOR (INT I=0; I<BACKUP.COUNT; I++)
        {
            IF (BACKUP[I].TYPE == CLOUD)
            {
                BACKUP[I].CONNECTTOCLOUD();
                BACKUP[I].LOGINTOCLOUD();
                IF (BACKUP[I].INVALID())
                    BACKUP[I].DESTROY();
            }
            ELSE IF (BACKUP[I].TYPE == HARDWARE)
                BACKUP[I].DESTROY();
        }
    }
}
```
- Ekran po zabezpieczeniu hasłem: `POMYŚLNIE UTWORZONO SKRYPT, KTÓRY ZNISZCZY KOPIE ZAPASOWE`
- Hasło skryptu podane przez gracza w rozmowie: `HJ3105081#@!*S`
- Urządzenie na biurku po prawej stronie gracza: niebiesko-czerwona obudowa dysku zewnętrznego (gracz przekłada ją obok zagłuszacza `SUN-03` leżącego po lewej stronie biurka obok pudełka z pizzą; na wyświetlaczu zagłuszacza `SUN-03` pojawia się kod: `473 849`).
- [NIEPEWNE: w dolnym lewym rogu ekranu `//BAZA_WIRUSÓW` widoczny jest napis `//EDYTOR STRON WWW`, prawdopodobnie pozostałość szablonu interfejsu z innej misji VR]

Decyzja D2: "WYBIERZ RODZAJ PLIKU DO STWORZENIA:"
- MALWARE — WYBIERZ DOWOLNY RODZAJ WIRUSA | [DO ZAPROJEKTOWANIA]
- NIESTANDARDOWY — UTWÓRZ NIESTANDARDOWY SKRYPT | ideal | przejście do edytora części skryptu

Minigra (składanie skryptu):
- Gracz przeciąga 5 bloków funkcji (`ZALOGUJ_DO_CHMURY();`, `ZNISZCZ_KOPIE();`, `USUN_DANE();`, `OMIN_FIREWALLA();`, `WYLOGUJ();`) na obszar roboczy w `//BAZA_WIRUSÓW`, co stopniowo odsłania gotowy kod klasy `DESTROYER`, a następnie zatwierdza przyciskami `ZAPISZ SKRYPT` i `ZABEZPIECZ HASŁEM`.
- [DO DECYZJI] W VR gracz przeciąga 5 lewitujących etykiet w przestrzeni 3D. W 2D odpowiada to mechanice `ScratchMatrix` (odsłanianie kodu kursorem) lub kliknięciu/przeciągnięciu 5 bloków do edytora.

Dialog w aplikacji / na czacie po utworzeniu skryptu (06:06–07:11):
- GRACZ: "SKRYPT ZABEZPIECZYŁEM HASŁEM \"HJ3105081#@!*S\"" (jedyna opcja)
- BM: "OK. W TYM CZASIE PRZERZUCĘ I ZASZYFRUJĘ DANE NA DYSK ZEWNĘTRZNY, ALE DO TEGO TEŻ MOGĄ SIĘ DOBRAĆ"
- GRACZ [NIEPEWNE: mówca wg ikony przy dymku — poprzedni dymek BM kończy serię; zgodne z tym, że obudowa leży na biurku gracza]: "MAM SPECJALNĄ SAMONISZCZĄCĄ SIĘ OBUDOWĘ. USTAWIĘ TYLKO SZYFR AUTODESTRUKCJI KŁADĄC JĄ NA TABLECIE. PRZYGOTUJ SWOJEGO KURIERA PO ODBIÓR PRZESYŁKI W PARKU POŁUDNIOWYM"
- (Gracz bierze obudowę dysku z prawej strony biurka i kładzie ją na zagłuszaczu `SUN-03` po lewej stronie; na wyświetlaczu `SUN-03` pojawia się kod `473 849`.)
- [DO DECYZJI] Interakcja fizyczna w pokoju VR (przeniesienie obiektu 3D na tablet `SUN-03` i odczytanie kodu z wyświetlacza). W 2D można ją zastąpić kliknięciem obudowy/tabletu na widoku pokoju lub animacją odczytu kodu `473 849`.

Decyzja D3: "CZY WYSŁANO POPRAWNY KOD AUTODESTRUKCJI OBUDOWY DYSKU?" (tytuł z ekranu podsumowania wyborów, odpowiedź w VR: `TAK`; na czacie wybór wiadomości z kodem dla BYTE_MASTERA, 06:49–06:56)
- KOD DO AUTODESTRUKCJI OBUDOWY TO 473 849 | ideal | wysyłka wiadomości na czat i przejście do kolejnej kwestii gracza
- KOD DO AUTODESTRUKCJI OBUDOWY TO 418 350 | [DO ZAPROJEKTOWANIA]

Mostek (rozmowa po etapie, cała — 07:00–07:11):
- GRACZ: "NO TO LECIMY. ZOSTAWIĘ PRZESYŁKĘ NA CZERWONEJ ŁAWCE" (jedyna opcja)
- odblokowuje: `//DRON: CONDOR MIT63`

## Etap 4: `//DRON: CONDOR MIT63` — dostarczenie dysku offline (07:12–09:12)
Klocek: `NOWA MINIGRA` (wniosek)
Cel dydaktyczny: Realizacja zasady backupu 3-2-1 poprzez fizyczne odseparowanie kopii offline (przekazanie zaszyfrowanego dysku w bezpieczne miejsce poza siecią). (wniosek)
Ekrany: `//DRON: CONDOR MIT63` (aktywacja drona → wybór `PRZYGOTUJ DO WYLOTU` → załadunek obudowy dysku w pokoju → wybór miejsca docelowego na mapie → podgląd kamery z lotu ptaka i zrzut ładunku na czerwoną ławkę) → czat BM

Materiały na ekranie:
- Specyfikacja drona (`//DRON: CONDOR MIT63`):
  - `STALE PRZEKAZYWANIE WIDEO`
  - `MAKSYMALNA PRĘDKOŚĆ 25 KM/H`
  - `POŁĄCZONY Z ODBIORNIKIEM HAKERA`
- Status drona po aktywacji: `ZLOKALIZOWANO DRONA` / `STOI W POKOJU HAKERA`
- Opcje akcji przy dronie stojącym w pokoju: `DEZAKTYWUJ` oraz `PRZYGOTUJ DO WYLOTU`
- Ekran załadunku: `ZLOKALIZOWANO DRONA` / `CZEKA NA ŁADUNEK (ROZEJRZYJ SIĘ PO POKOJU)` / `ZATWIERDŹ`
- Punkty na mapie (`CZEKA NA WSPÓŁRZĘDNE`):
  - `1 PARK PÓŁNOCNY`
  - `2 PARK SZCZYTNICKI`
  - `3 PARK GRABISZYŃSKI`
  - `4 PARK POŁUDNIOWY`
- Ekran sterowania kamerą drona:
  - Komunikat po lewej: `ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU`
  - Przycisk akcji: `ZRZUĆ ŁADUNEK`
  - Potwierdzenie po zrzucie: `ŁADUNEK ZOSTAŁ POMYŚLNIE ZRZUCONY NA ŁAWKĘ W PARKU` / `DRON WRACA DO POKOJU HAKERA` / `WYŁĄCZ APLIKACJĘ DRONA`

Wybór trybu drona po jego zlokalizowaniu w pokoju (07:18–07:20) — nieoceniany (nie ma go w podsumowaniu `TWOJE WYBORY`; poprawka weryfikacji 04.12.2026):
- DEZAKTYWUJ | nieoceniany, skutek w nagraniu niepokazany
- PRZYGOTUJ DO WYLOTU | dron unosi się w pokoju gracza i czeka na załadunek

Decyzja D4: "WSKAŻ DRONOWI UMÓWIONE MIEJSCE:" (tytuł z ekranu podsumowania wyborów, odpowiedź w VR: `PARK POŁUDNIOWY`; wybór punktu docelowego na mapie drona w 07:39–07:53)
- 1 PARK PÓŁNOCNY | [DO ZAPROJEKTOWANIA]
- 2 PARK SZCZYTNICKI | [DO ZAPROJEKTOWANIA]
- 3 PARK GRABISZYŃSKI | [DO ZAPROJEKTOWANIA]
- 4 PARK POŁUDNIOWY | ideal | `ZLOKALIZOWANO DRONA — LECI Z WYSOKĄ PRĘDKOŚCIĄ` → odblokowanie przycisku `URUCHOM KAMERĘ`

Minigra (załadunek i lot dronem):
1. Po wybraniu `PRZYGOTUJ DO WYLOTU` dron unosi się w pokoju gracza; gracz chwyta obudowę dysku z biurka, podkłada ją pod drona i klika `ZATWIERDŹ`.
2. Po wybraniu punktu `4 PARK POŁUDNIOWY` i kliknięciu `URUCHOM KAMERĘ` otwiera się widok z kamery drona skierowanej w dół.
3. Gracz przelatuje nad alejkami parku, odnajduje czerwoną ławkę na placu i klika `ZRZUĆ ŁADUNEK` (przycisk podświetla się na zielono nad ławką).

Decyzja D5: "ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU" (tytuł z ekranu podsumowania wyborów, odpowiedź w VR: `CZERWONA ŁAWKA - UMÓWIONE MIEJSCE`; miejsce zrzutu w widoku z kamery drona, 08:20–08:50)
- CZERWONA ŁAWKA - UMÓWIONE MIEJSCE | ideal | `ŁADUNEK ZOSTAŁ POMYŚLNIE ZRZUCONY NA ŁAWKĘ W PARKU`
- inne miejsce w parku (w kadrze widać m.in. inne ławki przy alejce) | [DO ZAPROJEKTOWANIA]
- [DO DECYZJI] W VR gracz fizycznie podaje obudowę dysku do drona w pokoju oraz steruje lotem drona drążkiem na kontrolerze w czasie rzeczywistym. W 2D wymaga uproszczenia (np. kliknięcie/przeciągnięcie ładunku na drona oraz wskazanie czerwonej ławki na widoku z kamery lub uproszczone naprowadzenie celownika). Cel dydaktyczny: fizyczne odseparowanie nośnika kopii zapasowej (zasada 3-2-1).

Mostek / zakończenie rozmowy (rozmowa po etapie, cała — 08:52–09:12):
- GRACZ: "ZOSTAWIŁEM OBUDOWĘ W UMÓWIONYM MIEJSCU" (jedyna opcja)
- GRACZ [mówca poprawiony 04.12.2026 wg ikony przy dymku czatu: BM z lewej, gracz z prawej]: "TO CHYBA TYLE NA TEN MOMENT. MASZ WGLĄD W SWOJĄ OKOLICĘ, A DANE O FREEVOLT POWINNY BYĆ BEZPIECZNE"
- BM: "DZIĘKI ZA POMOC. SPRAWDŹ KONTO, PRZELAŁEM CI KILKA BITCOINÓW W RAMACH PODZIĘKOWANIA"
- odblokowuje: ekran podsumowania misji

## Zakończenie i podsumowanie z VR
- Ekran animacji końcowej (09:15–09:20):
  - `PRZEJĄŁEŚ SŁABO ZABEZPIECZONE KAMERY I STWORZYŁEŚ BACKUP 3-2-1`
  - Przycisk: `PODSUMOWANIE ZADANIA`
- Ekran wyniku (09:23–09:25):
  - Nagłówek: `ZHAKOWANO YOURFUEL` / `SUKCES — UKOŃCZONO ZADANIE 9`
  - Statystyki:
    - `5 IDEALNE WYBORY`
    - `0 DOBRE, ALE NIEIDEALNE WYBORY`
    - `0 BŁĘDÓW KRYTYCZNYCH`
    - `ODZNAKA ZA 100%`
  - Pasek wyniku: `100% MAKSYMALNEGO WYNIKU`
  - Nagroda: `OTRZYMANE BITCOINY: 2,38 BTC`
- Ekran `TWOJE WYBORY` (09:28–09:30):
  - `WYBÓR 1`: `PYTANIE: KTÓRA LISTA KAMER ZOSTAŁA ZAKUPIONA?` → `TWOJA ODPOWIEDŹ: LISTA KAMER ŚRÓDMIEŚCIE`
  - `WYBÓR 2`: `PYTANIE: WYBIERZ RODZAJ PLIKU DO STWORZENIA:` → `TWOJA ODPOWIEDŹ: NIESTANDARDOWY`
  - `WYBÓR 3`: `PYTANIE: CZY WYSŁANO POPRAWNY KOD AUTODESTRUKCJI OBUDOWY DYSKU?` → `TWOJA ODPOWIEDŹ: TAK`
  - `WYBÓR 4`: `PYTANIE: WSKAŻ DRONOWI UMÓWIONE MIEJSCE:` → `TWOJA ODPOWIEDŹ: PARK POŁUDNIOWY`
  - (wybory 2–4 odczytane klatka po klatce z nagrania 04.12.2026)
  - `WYBÓR 5`: `PYTANIE: ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU` → `TWOJA ODPOWIEDŹ: CZERWONA ŁAWKA - UMÓWIONE MIEJSCE`
- Ekran `CO POWINIENEŚ ZAPAMIĘTAĆ?` (09:32–09:54):
  1. `URZĄDZENIA W IOT` — `INTERNET RZECZY POZWALA NA OBSŁUGĘ WIELU URZĄDZEŃ POPRZEZ SIEĆ. NALEŻY JEDNAK PAMIĘTAĆ, ŻE STAJĄ SIĘ ONE POTENCJALNYM CELEM HAKERÓW I TRZEBA JE DODATKOWO ZABEZPIECZYĆ. ZAWSZE ZMIENIAJ DOMYŚLNE DANE DOSTĘPOWE DO URZĄDZEŃ TAKICH JAK ROUTERY, KAMERY ORAZ WIFI.`
  2. `POTRZEBA BACKUPU` — `WIELU LUDZI IGNORUJE POTRZEBĘ POSIADANIA KOPII BEZPIECZEŃSTWA SWOICH DANYCH. W TAKIM WYPADKU EWENTUALNE STRATY BĘDĄ NIEODWRACALNE. ZASTANÓW SIĘ, KTÓRE DANE SĄ DLA CIEBIE CENNE I STOSUJ SIĘ DO ZASAD SKUTECZNEGO BACKUPU.`
  3. `ZASADA SKUTECZNEGO BACKUPU 3-2-1` — `UTWÓRZ 3 KOPIE DANYCH. PRZETRZYMUJ KOPIE NA MINIMUM 2 URZĄDZENIACH. Z CZEGO 1 KOPIĘ W INNYM MIEJSCU NIŻ RESZTĘ. ZALECA SIĘ TAKŻE KOPIĘ OFFLINE (BEZ DOSTĘPU DO SIECI).`
- Ekran `PODSUMOWUJĄC — NA CO NALEŻY UWAŻAĆ:` (09:55–09:57):
  - `1 ZABEZPIECZAJ SWOJE URZĄDZENIA I ZMIENIAJ DOMYŚLNE HASŁA`
  - `2 POMYŚL, KTÓRE DANE SĄ DLA CIEBIE CENNE I ZRÓB ICH KOPIE ZAPASOWE`
  - `3 STOSUJ SIĘ DO ZASADY SKUTECZNEGO BACKUPU 3-2-1`
- Ekran końcowy (09:58–10:01):
  - `CHCESZ UNIKNĄĆ HAKOWANIA? WSZYSTKIE WSKAZÓWKI NA TEMAT CYBERBEZPIECZEŃSTWA ZNAJDZIESZ W PANELU BAZA WIEDZY. ZNAJDUJE SIĘ ON W GŁÓWNYM MENU HAKERA - DARKNECIE` → `WRÓĆ DO DARKNETU`

## Znaczniki (zbiorczo)
- Weryfikacja 04.12.2026: Gemini przypisał BM pięć kwestii gracza (lokalizacja, „-”, „WSZYSTKO POKRYWA SIĘ…”, „MAM SPECJALNĄ… OBUDOWĘ”, „TO CHYBA TYLE…”). Poprawione wg strony ikony przy dymku czatu.
- Złe wybory z nagrania: brak (nagranie pokazuje wyłącznie ścieżkę idealną).
- [DO DECYZJI] Etap 2 (`//MAPY`): obrysowanie kamer lassem na mapie, przeciąganie haseł producentów między dwoma panelami 3D oraz przeciąganie kafelków wideo na czat `BYTE_MASTERA` — w 2D wymaga przełożenia na kliknięcia lub prosty drag-and-drop w obrębie jednego widoku.
- [DO DECYZJI] Etap 3 (`//BAZA_WIRUSÓW` + pokój gracza): przeciąganie 5 bloków skryptu w przestrzeni 3D (możliwe użycie `ScratchMatrix`) oraz fizyczne położenie obudowy dysku na zagłuszaczu `SUN-03` na biurku w celu odczytania kodu `473 849`.
- [DO DECYZJI] Etap 4 (`//DRON: CONDOR MIT63` + pokój gracza): fizyczne załadowanie obudowy dysku pod wiszącego w pokoju drona oraz ręczne sterowanie lotem drona w widoku z góry i zrzut ładunku na czerwoną ławkę.
- [DO ZAPROJEKTOWANIA] D1: `LISTA KAMER TARNOGAJ`
- [DO ZAPROJEKTOWANIA] D2: `MALWARE`
- [DO ZAPROJEKTOWANIA] D3: `KOD DO AUTODESTRUKCJI OBUDOWY TO 418 350`
- [DO ZAPROJEKTOWANIA] D4: `1 PARK PÓŁNOCNY`, `2 PARK SZCZYTNICKI`, `3 PARK GRABISZYŃSKI`
- [DO ZAPROJEKTOWANIA] D5: zrzut poza czerwoną ławką
- [DO DECYZJI] `DEZAKTYWUJ` przy dronie: nieoceniany w VR; zostawić jako przycisk czy pominąć
- [NIEPEWNE] Brak osobnego tytułu misji na karcie w `//DARKNET` (widnieje tylko `ZADANIE 9`, logo `YourFuel`, zleceniodawca `BYTE_MASTER` i opis `PRZEJMIJ KAMERY I STWÓRZ SKUTECZNY BACKUP PLIKÓW`).
- [NIEPEWNE] Dolny pasek `//EDYTOR STRON WWW` w oknach `//MAPY` i `//BAZA_WIRUSÓW` wygląda na pozostałość interfejsu z innej misji VR.
- Rozstrzygnięte 04.12.2026 (klatki z nagrania): wszystkie 5 wyborów z `TWOJE WYBORY` odczytane; Gemini błędnie uznał `DEZAKTYWUJ`/`PRZYGOTUJ DO WYLOTU` za D4.