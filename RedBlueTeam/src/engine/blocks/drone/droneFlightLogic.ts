// Klocek drona — czysta logika (bez UI): lot na planie miasta, statusy, zegar transmisji.
// Rysuje to DroneMap/DroneFlight (testy: tests/droneBlock.test.ts).

import type { DroneMapLocation, DroneStatuses } from './types';

export interface Point {
  x: number;
  y: number;
}

/** Punkt startu drona na planie (pokój hakera), w procentach planu. */
export const DRONE_ORIGIN: Point = { x: 7, y: 90 };

/** Czas lotu do celu (ms). */
export const FLIGHT_MS = 2500;

/** Pozycja pinu na planie (procenty). */
export const locationPoint = (loc: Pick<DroneMapLocation, 'x' | 'y'>): Point => ({ x: loc.x, y: loc.y });

/** Pozycja drona w locie: interpolacja od pokoju hakera do celu; `pct` 0..100 (wartości spoza przycinane). */
export function flightPosition(from: Point, to: Point, pct: number): Point {
  const t = Math.min(1, Math.max(0, pct / 100));
  return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
}

/** Postęp lotu 0..100 po `elapsedMs` od startu. */
export const flightProgress = (elapsedMs: number, totalMs: number = FLIGHT_MS): number =>
  Math.min(100, Math.max(0, Math.round((elapsedMs / totalMs) * 100)));

/** Zegar transmisji `MM:SS` z sekund. */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/** Ekrany części wspólnej (kolejność przebiegu); `arrived` = część misji po przylocie. */
export type DroneFlightPhase = 'activate' | 'activating' | 'payload' | 'attaching' | 'map' | 'flying' | 'arrived';

/**
 * Napis statusu drona dla ekranu. Cztery statusy z dokumentu; po przylocie dokument nie podaje statusu,
 * więc zwracamy `null` (nagłówek pokazuje wtedy łącze z odbiornikiem).
 */
export function droneStatusFor(phase: DroneFlightPhase, prepared: boolean, statuses: DroneStatuses): string | null {
  switch (phase) {
    case 'activate':
    case 'activating':
      return statuses.idle;
    case 'payload':
      return prepared ? statuses.awaitingPayload : statuses.idle;
    case 'attaching':
      return statuses.awaitingPayload;
    case 'map':
      return statuses.awaitingCoordinates;
    case 'flying':
      return statuses.flying;
    default:
      return null;
  }
}
