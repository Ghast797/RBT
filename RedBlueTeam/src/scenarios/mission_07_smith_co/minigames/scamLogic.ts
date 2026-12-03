// Czysta logika //SCAM (bez UI): poziom D3 z liczby udanych przelewów. Progi są danymi w ../stages.ts.
import type { ScamDecision, ScamOutcome } from './types';

/** Poziom wyniku dla liczby udanych przelewów (0..total); `undefined`, gdy żaden próg nie pasuje. */
export function resolveScamOutcome(decision: ScamDecision, transfers: number): ScamOutcome | undefined {
  return decision.outcomes.find((o) => transfers >= o.minTransfers && transfers <= o.maxTransfers);
}

/** Odpowiedź w raporcie D3, np. `4/5`. */
export const scamAnswer = (decision: ScamDecision, transfers: number): string => `${transfers}/${decision.total}`;
