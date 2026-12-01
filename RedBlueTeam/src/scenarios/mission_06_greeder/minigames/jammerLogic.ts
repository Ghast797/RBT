// Czysta logika //ZAKŁÓCACZ: SUN-03 (bez UI): kwoty i liczniki panelu sieci, nazwa sieci z D1,
// wariant liczników po przeskoku czasu i ekran aplikacji wg etapu. Testy: tests/m6-jammer.test.tsx.

import { matchesChoices, type BeatContext } from '../../../engine/core/beatCondition';
import type { StageStatus } from '../../../engine/types/mission';
import type { JammerConfig, NetworkCounters } from './types';

/** Liczba ze spacją co 3 cyfry: 191200 → „191 200”. */
export const groupThousands = (n: number): string => {
  const sign = n < 0 ? '-' : '';
  const digits = String(Math.round(Math.abs(n)));
  return sign + digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

/** Kwota w panelu sieci: „$ 191 200”. */
export const formatAmount = (n: number, currency: string): string => `${currency} ${groupThousands(n)}`;

/** Nazwa sieci w panelu: etykieta opcji D1 wybranej przez gracza, a bez wyboru (dev) — `networkNameFallback`. */
export const networkNameFor = (config: JammerConfig, optionId: string | undefined): string =>
  config.wifi.decision.options.find((o) => o.id === optionId)?.label ?? config.panel.networkNameFallback;

/** Wariant liczników: pierwszy, którego `when` pasuje do wyborów; wariant bez `when` pasuje zawsze. */
export const pickCounters = (counters: NetworkCounters[], ctx: BeatContext): NetworkCounters => {
  const found = counters.find((c) => c.when === undefined || matchesChoices(c.when, ctx));
  return found ?? counters[counters.length - 1] ?? { users: { from: 0, to: 0 }, sum: { from: 0, to: 0 } };
};

/** Wartość licznika w chwili `progress` (0…1) wzrostu od `from` do `to`, zaokrąglona do całości. */
export const countAt = (range: { from: number; to: number }, progress: number): number => {
  const p = Math.min(1, Math.max(0, progress));
  return Math.round(range.from + (range.to - range.from) * p);
};

/** Kostka częstotliwości pasuje tylko do pola z tą samą wartością. */
export const cubeFitsSlot = (cube: string, slot: string): boolean => cube === slot;

/**
 * Część aplikacji do pokazania dla bieżącego etapu:
 * - `pair` / `wifi` / `freq` / `alert` — aktywny etap (gotowy albo zaliczony),
 * - `pair_wait` — parowanie zakończone, konfiguracja Wi-Fi jeszcze nieodblokowana (ekran `jamDone`),
 * - `wifi_wait` — Wi-Fi skonfigurowane, częstotliwości jeszcze nieodblokowane (ekran `wifi.done`),
 * - `freq_wait` — panel sieci po aktywacji, trwa przeskok czasu (alarm jeszcze nieodblokowany).
 */
export type JammerSection = 'pair' | 'pair_wait' | 'wifi' | 'wifi_wait' | 'freq' | 'freq_wait' | 'alert';

export const jammerSection = (ids: JammerConfig['stageIds'], stage: StageStatus): JammerSection => {
  const open = stage.ready || stage.completed;
  switch (stage.id) {
    case ids.wifi:
      return open ? 'wifi' : 'pair_wait';
    case ids.freq:
      return open ? 'freq' : 'wifi_wait';
    case ids.alert:
      return open ? 'alert' : 'freq_wait';
    default:
      return 'pair';
  }
};
