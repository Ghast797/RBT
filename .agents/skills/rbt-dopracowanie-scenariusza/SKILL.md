---
name: rbt-dopracowanie-scenariusza
description: Krok 2 wdrażania misji HACKERS.OS — wspólna sesja z właścicielem, która z `scenariusz-vr.md` (ścieżka idealna i złe wybory z nagrania) robi `scenario.md` ze wszystkimi ścieżkami — poziomy opcji, odrzucenia mentora, warianty fabuły, lekcje. Użyj, gdy trzeba zaprojektować złe wybory, ścieżki poza idealną albo dopracować scenariusz przed implementacją.
---

# Dopracowanie scenariusza: ścieżka idealna → wszystkie ścieżki

To **sesja z właścicielem**, nie praca w tle. Ty proponujesz, właściciel decyduje. Wynik: `src/scenarios/mission_XX_nazwa/scenario.md` w formacie `RedBlueTeam/docs/scenario-format.md` (sekcja „Ścieżki poza idealną” opisuje zapis odrzuceń, wariantów i skutków odroczonych).

## Lekcja z M1–M4

Audyt 13.11.2026 znalazł 62 problemy ze złymi wyborami. Główny wniosek: **fabuła była pisana pod ścieżkę idealną**. Gracz wybierał słabszą opcję, a mentor, maile i raport dalej opowiadały o idealnej. Ta sesja istnieje, żeby każdy tekst misji był prawdziwy na **każdej** ścieżce. Szczegóły i precedensy: `RedBlueTeam/docs/audyt-zle-wybory-postep.md` (tabela „Podział critical / B2 / suboptimal”) i `RedBlueTeam/docs/przeglad-spojnosci/README.md`.

## Reguły poziomów (zatwierdzone przez właściciela)

Dla każdej opcji poza idealną zadaj po kolei trzy pytania:

1. **Czy gracz zostaje wykryty albo operacja nieodwracalnie się nie udaje?** → `critical`. Gdy to nie wykrycie, tylko porażka (np. koperta pod złym adresem), dodaj `failTitle` (np. „OPERACJA NIEUDANA”) i wyjaśnienie na ekranie.
2. **Czy wybór przeczy planowi albo fabule dalszych etapów, ale nikt nas nie wykrył?** → **B2: mentor odrzuca**, gracz wybiera ponownie. Zapisz kwestię mentora: krótko, po fabularnemu, bez podania dobrej odpowiedzi. Kara: pół udziału decyzji (liczy silnik).
3. **Czy wybór jest słabszy, ale operacja logicznie idzie dalej?** → `suboptimal`. Wtedy fabuła **musi iść za wyborem**: wariant tekstu w późniejszym etapie (`gdy D<k> = …`) albo **skutek odroczony**, wyłącznie fabularny (opóźnienie, alert, dopisek na panelu). Punkty silnik odejmuje przy decyzji.

`critical` oszczędnie: każdy to powtórka misji od zera.

## Kroki

1. **Wczytanie.** Przeczytaj `docs/scenariusz-vr.md` misji, `RedBlueTeam/docs/kanon-fabuly.md`, `scenario-format.md` i `scenario.md` M2 (wzorzec). Pokaż właścicielowi krótki plan: etapy, decyzje, złe wybory pokazane w nagraniu, liczbę opcji `[DO ZAPROJEKTOWANIA]`, znaczniki `[DO DECYZJI]` i `[NIEPEWNE]`.
2. **Mechaniki `[DO DECYZJI]`.** Dla każdej: 2–3 warianty adaptacji na mysz z plusami i minusami. Sprawdź najpierw klocki w `RedBlueTeam/src/engine/blocks/` i minigry poprzednich misji (reguła dwóch: druga misja z tą samą minigrą = przeniesienie do silnika). Właściciel wybiera.
3. **Decyzje, jedna po drugiej.** Dla każdej pokaż: etap, pytanie z ekranu, cytat każdej opcji. Opis pod opcją, który zdradza jej plusy i minusy, zaproponuj usunąć, gdy podpowiedź i tak stoi nad kartami. Każdej kwestii gracza w rozmowie, także nieocenianej, daj co najmniej jedną opcję do kliknięcia. Dla każdej opcji poza idealną zaproponuj poziom (trzy pytania wyżej; przy złym wyborze z nagrania wyjdź od skutku z VR, a inny poziom zapisz jako `[ZMIANA WZGLĘDEM VR]`), feedback do raportu (to „CO BYŁO ŹLE”: 1 zdanie w drugiej osobie, co zdradziło gracza albo czemu to słabsze; format: `RedBlueTeam/docs/mission-standard.md`, „Raport końcowy”) i, zależnie od poziomu, kwestię odrzucenia, `failTitle` albo skutek odroczony. Czekaj na decyzję właściciela, zanim przejdziesz do następnej.
4. **Test każdej ścieżki.** Dla każdej zaakceptowanej opcji `suboptimal` i każdej idealnej zależnej od wcześniejszego wyboru przeczytaj **wszystkie** późniejsze teksty: mostki, maile, monitory, raport („LEPIEJ”), końcowe kwestie mentora. Zapytaj: „czy to zdanie jest prawdziwe, jeśli gracz wybrał X?”. Każde „nie” to wariant albo zmiana poziomu na B2. Krok jest skończony, gdy każda para (opcja, późniejszy tekst) ma odpowiedź.
5. **Mentor w trakcie i na końcu.** Gdy VR nie ma kwestii BYTE_MASTERA między etapami, zaproponuj krótkie odpowiedzi mentora na kwestie przejściowe gracza (wzorzec M2) jako odchylenie. Końcowe kwestie mentora w trzech wariantach: wszystko idealnie bez odrzuceń, słabiej ale powyżej progu, poniżej progu.
6. **Lekcje do raportu.** Dla każdej decyzji tytuł, „Atak” (1 zdanie) i „Obrona” (1–3 krótkie zdania, konkretne działanie w pracy), w formacie i długościach z `mission-standard.md`, „Raport końcowy”; wzorzec M5 D1–D3. Lekcja opisuje wariant idealny. Zasady treści: skill `rbt-kontekst-kursu`. Tekst, którego nie możesz napisać, zostaw jako `TODO_WŁAŚCICIEL` i zapisz w statusie.
7. **Kanon.** Porównaj datę, godziny, saldo BTC, licznik certyfikatu, postacie i domeny z `kanon-fabuly.md`. Sprzeczność pokaż właścicielowi. Nie poprawiaj kanonu po cichu.
8. **Teksty ekranów.** ZADANIE każdego ekranu w trybie rozkazującym („Podszyj się…”). Nie każ zapamiętywać danych, które gracz potem zobaczy na ekranie.
9. **Zapis.** Złóż `scenario.md` z sekcją „Odchylenia od VR”: każde odejście od nagrania jako `[ZMIANA WZGLĘDEM VR]` z powodem. Zaktualizuj `docs/status.md` (decyzje właściciela, otwarte `TODO_WŁAŚCICIEL`, lista grafik do przygotowania).

**Koniec kroku:** w `scenario.md` nie ma już `[DO ZAPROJEKTOWANIA]` ani `[DO DECYZJI]`, każda decyzja ma dokładnie jedną `ideal`, a właściciel napisał w czacie, że zatwierdza scenariusz. Następny krok: `rbt-implementacja-misji`.

## Jak rozmawiać z właścicielem

- Pytaj z kontekstem: misja, moment w grze, cytat z ekranu. Właściciel nie pamięta numerów decyzji ani ID.
- Jedno pytanie naraz, z Twoją rekomendacją jako pierwszą opcją.
- Decyzje właściciela zapisuj od razu do `docs/status.md`, żeby sesję dało się przerwać i podjąć w innym agencie.
- Tekst z VR zostaje 1:1, chyba że właściciel zdecyduje inaczej. Każda zmiana trafia do „Odchyleń od VR”.
