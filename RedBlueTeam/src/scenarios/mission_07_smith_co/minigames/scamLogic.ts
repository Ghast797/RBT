// Czysta logika //SCAM (bez UI): poziom D3 z liczby udanych przelewów, dostępność banku z D1, formatowanie kwot.
import type { ScamDecision, ScamOutcome } from './types';

/** Poziom wyniku dla liczby udanych przelewów (0..total); `undefined`, gdy żaden próg nie pasuje. */
export function resolveScamOutcome(decision: ScamDecision, transfers: number): ScamOutcome | undefined {
  return decision.outcomes.find((o) => transfers >= o.minTransfers && transfers <= o.maxTransfers);
}

/** Odpowiedź w raporcie D3, np. `4/5`. */
export const scamAnswer = (decision: ScamDecision, transfers: number): string => `${transfers}/${decision.total}`;

/**
 * Czy bank ofiary był umieszczony na fałszywej stronie w //EDYTORZE (skutek odroczony D1).
 * Gdy `savedBanks` jest puste / nieustawione (np. skok przez `?dev=1`), wszystkie banki są dostępne.
 */
export function isBankOnFakeSite(savedBanks: unknown, bankId: string): boolean {
  if (!Array.isArray(savedBanks) || savedBanks.length === 0) return true;
  return savedBanks.includes(bankId);
}

/** Formatuje kwotę z odstępami tysięcznymi i walutą, np. `10 000 zł`. */
export function formatScamAmount(value: number, currency: string): string {
  const digits = Math.trunc(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${digits} ${currency}`;
}
