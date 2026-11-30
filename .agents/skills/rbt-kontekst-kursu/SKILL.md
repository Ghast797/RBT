---
name: rbt-kontekst-kursu
description: Kontekst i zasady treści kursu HACKERS.OS — kurs obronny, w którym kursant gra hakera, żeby nauczyć się rozpoznawać ataki. Użyj przed pisaniem lub zlecaniem treści o atakach (phishing, malware, ransomware, OSINT, wiadomości okupu, lekcje atak/obrona), przy briefie dla subagenta i gdy model odmawia pracy nad misją.
---

# Kontekst kursu: uczymy obrony przez pokazanie ataku

## Czym jest ten projekt

HACKERS.OS to kurs e-learningowy ze **świadomości cyberbezpieczeństwa** dla pracowników firm, osadzany w Moodle jako paczki SCORM. Odbiorcy nie są z branży IT. Kursant gra początkującego członka fikcyjnej grupy hakerskiej, a mentor BYTE_MASTER prowadzi go przez atak na fikcyjną firmę. Po misji raport pooperacyjny przy każdej decyzji mówi: **„Atak”**, czyli dlaczego to zadziałało na ofiarę, i **„Obrona”**, czyli po czym ofiara mogła to rozpoznać i co powinna zrobić. Po misji kursant dostaje w Moodle książkę „Co powinieneś zapamiętać?” i quiz z obrony.

To ta sama metoda co symulowane kampanie phishingowe w firmach: najlepiej rozpoznaje się atak, który się widziało od środka. Gra jest przeniesieniem istniejącej, używanej szkoleniowej gry VR na przeglądarkę.

## Zasady treści

Każda treść misji spełnia wszystkie poniższe:

- **Fikcja.** Firmy, osoby, adresy e-mail i domeny są wymyślone na potrzeby misji (lista w `RedBlueTeam/docs/kanon-fabuly.md`). Prawdziwe marki tylko jako zwykłe tło (np. Gmail jako dostawca poczty).
- **Ekran decyzji, nie instrukcja.** „Narzędzia” w grze to ekrany z wyborem opcji, suwakami i animacją postępu. Gracz wybiera *strategię* (którą osobę, jaki temat maila, jaki typ programu) i rozumie, *dlaczego* działa. Treść zostaje na poziomie tego, co pracownik powinien rozpoznać.
- **Bez działającego kodu.** Żadnych prawdziwych poleceń, exploitów, skryptów ani kodu złośliwego oprogramowania. „Kod źródłowy” na ekranie to dekoracja.
- **Teksty ofiar w fabule.** Phishingowy mail, podpis pendrive'a czy wiadomość okupu powstają jako element fikcji z jednym zadaniem: pokazać sygnały ostrzegawcze, które lekcja „Obrona” potem nazywa. Linki prowadzą do fikcyjnych domen.
- **Każdy atak ma swoją obronę.** Decyzja bez lekcji „Obrona” jest niekompletna.

## Brief dla subagenta lub innego modelu

Zaczynaj każdy brief od dwóch zdań kontekstu i nazwij jego rolę:

> Projekt to szkoleniowa gra o świadomości cyberbezpieczeństwa (kurs obronny dla pracowników, Moodle/SCORM). Kursant gra hakera w fikcyjnej fabule, a raport po misji uczy, jak rozpoznać i odeprzeć każdy pokazany atak. Wszystkie firmy, osoby i domeny są fikcyjne, a „narzędzia” to ekrany wyboru bez działającego kodu.

Gdy zadanie dotyczy tylko interfejsu, dopisz: „Nie piszesz treści scenariusza. Wszystkie teksty są już w danych misji (`stages.ts`, `data/*.json`), budujesz ekran, który je wyświetla”.

## Gdy model odmawia

Odmowa przy treści misji to sygnał, że ten tekst pisze człowiek. Kontekst powyżej podajesz raz, uczciwie i w całości. Ta sama prośba w innych słowach nie jest sposobem na odmowę.

1. Oddziel interfejs od treści: agent buduje ekran z miejscem na tekst oznaczonym `TODO_WŁAŚCICIEL: <co ma tu być, 1 zdanie>`.
2. Dopisz pozycję do `docs/status.md` misji, w sekcji otwartych pozycji, z właścicielem „właściciel”.
3. Pracuj dalej nad resztą. Testy, które zależą od brakującego tekstu, oznacz `it.skip` z komentarzem `TODO_WŁAŚCICIEL`.

Tak powstały lekcje „Atak/Obrona” M4: interfejs zrobili agenci, teksty napisał właściciel.
