// Typy configów minigier Misji 6 (Greeder). Dane (teksty, poziomy, liczby) są w ../stages.ts,
// komponenty tylko je wyświetlają. Źródło prawdy: ../scenario.md.

import type { BeatCondition, ChoiceOutcome } from '../../../engine/types/mission';
import type { ReportableDecision, ReportableOption } from '../../../engine/core/report';
import type { DroneFlightConfig } from '../../../engine/blocks/drone';

/** Grafika z `assets/<group>/<name>.*` (ładuje ją `siteAssets.ts`, brak pliku = zastępnik). */
export interface AssetRef {
  group: string;
  name: string;
}

/** Oceniana decyzja z listą opcji (numer i pytanie identyczne z raportem `step6`). */
export interface GradedDecision<O extends ReportableOption = ReportableOption> extends ReportableDecision {
  options: O[];
}

// ---------------------------------------------------------------------------
// //ZAKŁÓCACZ: SUN-03 — etapy 1 (parowanie), 2 (D1 nazwa sieci), 7 (częstotliwości), 8a (alarm)
// ---------------------------------------------------------------------------

/** Licznik panelu sieci po przeskoku czasu: wartości na starcie i na końcu rozmowy z mentorem. */
export interface NetworkCounters {
  /** Warunek na wybory gracza (D1, D3); pierwszy pasujący wariant wygrywa. Bez `when` = wariant domyślny. */
  when?: BeatCondition;
  users: { from: number; to: number };
  /** Suma wpłat w dolarach. */
  sum: { from: number; to: number };
}

export interface JammerConfig {
  title: string;
  subtitle: string;
  /** Id etapów tej aplikacji (kolejność przebiegu). */
  stageIds: { pair: string; wifi: string; freq: string; alert: string };
  /** ZADANIE na ekranie czekania, gdy etap jest zaliczony, a kolejny jeszcze nieodblokowany (gra mostek w czacie). */
  waitTask: string;

  /** Urządzenie SUN-03 na prawym monitorze („rekwizyt na biurku”). */
  device: {
    name: string;
    /** Ile ms trzeba przytrzymać ekran urządzenia, żeby je włączyć. */
    holdMs: number;
    /** Podpis na wyłączonym urządzeniu. */
    offHint: string;
    /** Przycisk parowania na ekranie urządzenia (krok 2). */
    pairLabel: string;
    /** Napis na urządzeniu po sparowaniu. */
    pairedLabel: string;
    /** Opis grafiki (alt / zastępnik). */
    imageLabel: string;
    image: AssetRef;
  };

  /** Etap 1: parowanie i ustawianie zakłóceń (bez oceny). */
  pair: {
    startLabel: string;
    /** ZADANIE na ekranie startowym (jeden przycisk `startLabel`). */
    startTask: string;
    heading: string;
    step1Text: string;
    step1Task: string;
    step2Text: string;
    /** Przycisk, którym gracz sam uruchamia wyszukiwanie (QA R3-01). */
    searchLabel: string;
    searchTask: string;
    /** Napis ładowania przy wyszukiwaniu urządzeń. */
    searchingLabel: string;
    foundText: string;
    /** Przycisk przy znalezionym urządzeniu na liście. */
    connectLabel: string;
    selectTask: string;
    confirmHint: string;
    /** ZADANIE, gdy zostało potwierdzić parowanie przyciskiem na urządzeniu. */
    step2Task: string;
    pairedText: string;
    jamHeading: string;
    jamText: string;
    jamTask: string;
    /** Etykieta kostki zakłóceń. */
    cubeLabel: string;
    /** Podpis pustego pola na kostkę. */
    slotLabel: string;
    jamDone: string;
  };

  /** Etap 2: konfiguracja sieci Wi-Fi (D1). */
  wifi: {
    heading: string;
    introText: string;
    introButton: string;
    task: string;
    confirmLabel: string;
    decision: GradedDecision;
    done: string;
  };

  /** Etap 7: kostki częstotliwości i uruchomienie Wi-Fi (bez oceny). */
  freq: {
    text: string;
    task: string;
    /** Pola 2×3 w kolejności wyświetlania (górny rząd, potem dolny); kostki mają te same wartości. */
    slots: string[];
    wrongDropHint: string;
    jammedTitle: string;
    jammedText: string;
    activateLabel: string;
    activateTask: string;
  };

  /** Panel sieci (etapy 7 i 8a). */
  panel: {
    networkLabel: string;
    activeLabel: string;
    usersLabel: string;
    sumLabel: string;
    currency: string;
    task: string;
    /** Liczba połączonych tuż po aktywacji Wi-Fi (rośnie po kolei, potem etap się kończy). */
    initialUsers: number[];
    /** Nazwa sieci w panelu = etykieta opcji D1 wybranej przez gracza (fallback: pierwsza idealna). */
    networkNameFallback: string;
  };

  /** Etap 8a: panel po przeskoku czasu i alarm. */
  alert: {
    counters: NetworkCounters[];
    /** Po ilu ms od otwarcia panelu po przeskoku pojawia się alarm. */
    alertAfterMs: number;
    /** Ile ms liczniki rosną od `from` do `to` (od alarmu do końca rozmowy z mentorem). */
    countUpMs: number;
    title: string;
    text: string;
    task: string;
    /** Etap ucieczki dronem: gdy mostek po rozmowie go odblokuje, ZADANIE zmienia się na `escapeTask`. */
    escapeStageId: string;
    escapeTask: string;
    /** Po ilu ms od alarmu w ramce alarmu pojawia się podpowiedź, jak wyjść z zakłócacza (QA R3-06). */
    hintAfterMs: number;
    /** Podpowiedź przed rozmową (do czatu) i po niej (do drona). */
    hint: string;
    escapeHint: string;
  };
}

// ---------------------------------------------------------------------------
// //EDYTOR STRON WWW — etapy 3 (D2 układanka regulaminu, D3 co po akceptacji) i 4 (strona datków)
// ---------------------------------------------------------------------------

export type TermsSlotId = 'icon' | 'title' | 'body' | 'button';
export type TermsIcon = 'wifi' | 'chat';

/** Element układanki regulaminu: pasuje tylko do pola `slot`. */
export interface TermsElement {
  id: string;
  slot: TermsSlotId;
  /** Tekst elementu (tytuł, przycisk) albo opis ikony. */
  label: string;
  /** Rysowana ikona (tylko elementy pola `icon`). */
  icon?: TermsIcon;
  /** Wiersze treści regulaminu (tylko element pola `body`). */
  lines?: string[];
}

/** Opcja D2: ułożenie, które gracz zapisał (ikona + tytuł; treść i przycisk są jednoznaczne). */
export interface TermsLayoutOption extends ReportableOption {
  layout: { icon: string; title: string };
}

export interface WebEditorConfig {
  title: string;
  subtitle: string;
  stageIds: { terms: string; donate: string };

  menu: {
    heading: string;
    newProjectLabel: string;
    addProjectLabel: string;
    task: string;
    /** Polecenie, gdy drugi projekt czeka na odblokowanie (po regulaminie). */
    waitingTask: string;
    addTask: string;
    /** Napis ładowania po kliknięciu przycisku projektu. */
    loadingLabel: string;
  };

  /** Etap 3, krok 1: układanka strony regulaminu (D2 przy zapisie). */
  terms: {
    heading: string;
    stepText: string;
    task: string;
    slots: { id: TermsSlotId; label: string }[];
    /** Elementy do przeciągnięcia (gra je tasuje). */
    elements: TermsElement[];
    /** Podpis nad makietą strony. */
    mockupLabel: string;
    /** Podpis nad pulą elementów. */
    poolLabel: string;
    /** Komunikat po upuszczeniu elementu w niepasujące pole (bez kary, bez podpowiedzi). */
    wrongDropHint: string;
    saveLabel: string;
    /** Napis ładowania po zapisie (przed krokiem 2). */
    savingLabel: string;
    decision: GradedDecision<TermsLayoutOption>;
  };

  /** Etap 3, krok 2: co po akceptacji regulaminu (D3). */
  afterAccept: {
    stepText: string;
    task: string;
    confirmLabel: string;
    decision: GradedDecision;
  };

  /** Etap 4: strona do wpłacania datków (bez oceny). */
  donate: {
    /** Kroki po kolei; `loadingLabel` — napis krótkiego ładowania po kliknięciu przycisku kroku. */
    steps: {
      button: string;
      text: string;
      task: string;
      loadingLabel: string;
      /** Krok przez przeciągnięcie grafiki wydarzenia na podgląd strony zamiast przycisku (QA R3-03). */
      drag?: { itemLabel: string; dropLabel: string };
    }[];
    /** Podpis nad podglądem strony. */
    previewLabel: string;
    preview: {
      /** Pasek adresu podglądu (opcjonalny; bez niego podgląd bez adresu). */
      url?: string;
      heading: string;
      subtitle: string;
      body: string;
      donateButton: string;
      tabs: string[];
      image: AssetRef;
      imageLabel: string;
      accountLabel: string;
      accountMasked: string;
    };
    saveLabel: string;
    saveTask: string;
    /** Napis ładowania po kliknięciu `saveLabel`. */
    savingLabel: string;
    savedTitle: string;
    /** ZADANIE na ekranie `savedTitle`. */
    savedTask: string;
    /** Tekst po zapisie zależny od D3 (`optionId` → tekst); `fallback`, gdy brak wyboru (dev). */
    savedText: Record<string, string>;
    savedFallback: string;
  };
}

// ---------------------------------------------------------------------------
// //DRON: CONDOR MIT63 — etapy 5+6 (lot, D4, kamera, labirynt) i 8b (ucieczka)
// ---------------------------------------------------------------------------

/** Hotel na planie miasta (pin + opcja D4). */
export interface HotelLocation {
  id: string;
  number: number;
  name: string;
  /** Pozycja pinu w procentach planu. */
  x: number;
  y: number;
  tier: ChoiceOutcome;
}

/**
 * Labirynt wentylacji z pól. Wiersze znaków: `#` ściana, `.` korytarz, `S` wlot (lewa krawędź),
 * `E` punkt nad salą (prawa krawędź). Ucieczka idzie od `E` do `S`.
 */
export type MazeGrid = string[];

export interface VentConfig {
  cameraLabel: string;
  cameraLoader: string;
  hud: { cameraActive: string; batteryPercent: number; startSeconds: number };
  locateTitle: string;
  roofImage: AssetRef;
  roofImageLabel: string;
  /** Kratka szybu na obrazie dachu, w procentach obrazu (x, y, w, h). */
  ventHotspot: { x: number; y: number; w: number; h: number };
  wrongSpotHint: string;
  enterLabel: string;
  /** Ekran ładowania po `enterLabel` (wlot do szybu). */
  enterLoader: string;
  inVentText: string;
  manualLabel: string;
  /** Ekran ładowania po przejściu na sterowanie ręczne (etap 6 i ucieczka). */
  manualLoader: string;
  controlsHint: string;
  doneText: string;
  /** `manual`: ZADANIE na ekranie `inVentText` (przycisk `manualLabel`). */
  tasks: { camera: string; vent: string; manual: string; maze: string; done: string };
}

export interface EscapeConfig {
  alertTitle: string;
  alertText: string;
  startLabel: string;
  task: string;
  timeLimitSec: number;
  timerLabel: string;
  successText: string;
  returnText: string;
  closeLabel: string;
  /** ZADANIE na ekranie sukcesu (przycisk `closeLabel`). */
  successTask: string;
  /** Koniec czasu: ekran wykrycia (bez decyzji). */
  detection: { title: string; details: string };
}

/** Config aplikacji drona M6: część wspólna z silnika (`DroneFlight`) + kamera, labirynt i ucieczka. */
export interface GreederDroneConfig extends DroneFlightConfig {
  /** Podpis ładunku (zakłócacz) na ekranie podwieszania. */
  payloadCaption: string;
  /** Grafika planu miasta (brak pliku = plan wektorowy klocka). */
  cityMap: AssetRef;
  stageIds: { flight: string; escape: string };
  vent: VentConfig;
  maze: MazeGrid;
  escape: EscapeConfig;
}
