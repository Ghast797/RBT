// Typy klocka drona (`DroneFlight`): wspólna część aplikacji //DRON (M3, M6) — aktywacja, ładunek, plan miasta
// z decyzją o celu lotu i sam lot. Część po przylocie (kamera, zrzut, labirynt…) dostarcza misja przez
// `renderArrived`, a jej config rozszerza `DroneFlightConfig` własnymi polami (wzór: M3 `DroneConfig`).

import type { ReactNode } from 'react';
import type { ChoiceOutcome } from '../../types/mission';
import type { ReportableDecision, ReportableOption } from '../../core/report';

/**
 * Pin na planie miasta. Jedno źródło dla pinów i opcji decyzji: `id` = id opcji w `address.options`,
 * `address` to napis na pinie, `district` (opcjonalny) druga linia pod nim, `tier` poziom decyzji.
 */
export interface DroneMapLocation {
  id: string;
  number: number;
  address: string;
  district?: string;
  /** Pozycja pinu na planie miasta w procentach (0..100). */
  x: number;
  y: number;
  tier: ChoiceOutcome;
}

/** Decyzja o celu lotu (wybór pinu): numer, pytanie (etykieta strefy wyboru i raportu) i opcje pinów. */
export interface DroneDestinationDecision extends ReportableDecision {
  options: ReportableOption[];
}

/** Specyfikacja drona na ekranie aktywacji (i podpis łącza w nagłówku po przylocie). */
export interface DroneStats {
  model: string;
  video: string;
  speed: string;
  connection: string;
}

/** Napisy statusu drona w nagłówku na kolejnych ekranach (po przylocie nagłówek pokazuje łącze). */
export interface DroneStatuses {
  idle: string;
  awaitingPayload: string;
  awaitingCoordinates: string;
  flying: string;
}

/** Przyciski, ekrany ładowania i polecenia ZADANIE części wspólnej. */
export interface DroneFlightTexts {
  activateLabel: string;
  prepareLabel: string;
  /** Przycisk zatwierdzenia pinu na planie. */
  confirmLabel: string;
  /** Podpis pod ładunkiem: przeciągnij go na drona (klik w ładunek robi to samo). */
  payloadDragHint: string;
  /** Ekran ładowania po podwieszeniu ładunku. */
  payloadAttaching: string;
  /** ZADANIE w trakcie lotu. */
  flightCaption: string;
  loaders: { activate: string };
  tasks: { activate: string; payload: string; map: string };
}

export interface DroneFlightConfig {
  /** Tytuł aplikacji w nagłówku (np. `//DRON: CONDOR MIT63`). */
  title: string;
  /** Podtytuł nagłówka (kontekst aplikacji, nie polecenie). */
  subtitle: string;
  droneStats: DroneStats;
  statuses: DroneStatuses;
  texts: DroneFlightTexts;
  /** Decyzja o celu lotu; opcje odpowiadają pinom `mapLocations` (po `id`). */
  address: DroneDestinationDecision;
  mapLocations: DroneMapLocation[];
}

/** To, co klocek daje części misji po przylocie (`renderArrived`). */
export interface DroneArrivedContext {
  /** Id pinu, nad którym jest dron (wybrana opcja `address`). */
  locationId: string;
  accent: string;
  /**
   * Pełny ekran aplikacji: nagłówek drona (tytuł, podtytuł, łącze) z ZADANIEM `task` i treść `body`
   * pod nim (kolumna flex z odstępem; `flex-1 min-h-0` na elemencie, który ma wypełnić resztę).
   */
  screen: (task: string | undefined, body: ReactNode) => ReactNode;
  /** Ekran ładowania pod nagłówkiem drona (`ModuleLoader`, `LOADER_MS`); `onDone` po jego końcu. */
  loading: (label: string, onDone: () => void) => ReactNode;
}
