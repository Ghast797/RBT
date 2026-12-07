// Czysta logika //SCAM (bez UI): poziom D3 z liczby udanych przelewów, dostępność banku z D1, formatowanie kwot.
//
// D3 liczy tylko ofiary, które mogły się zalogować (decyzja właściciela, QA R1-ZW-01, 03.12.2026):
// ofiara, której banku nie było na stronie z //EDYTORA, wypada z mianownika — słabszy D1 jest karany raz (w D1).
// Poziom: 0 przelewów = critical; wszystkie osiągalne = ideal; pomiędzy = suboptimal.
// „Osiągalne” = ofiary na stronie, które przyjmują którąś kwotę (np. bez `CHERRY_WOLF16`, która zawsze odmawia).
import type { ScamDecision, ScamOutcome, ScamVictim } from './types';

/** Ile ofiar mogło się zalogować (`reachable`) i ile przelewów dało się z nich zatwierdzić (`achievable`). */
export interface ScamReach {
  reachable: number;
  achievable: number;
}

/**
 * Czy bank ofiary był umieszczony na fałszywej stronie w //EDYTORZE (skutek odroczony D1).
 * Gdy `savedBanks` jest puste / nieustawione (np. skok przez `?dev=1`), wszystkie banki są dostępne.
 */
export function isBankOnFakeSite(savedBanks: unknown, bankId: string): boolean {
  if (!Array.isArray(savedBanks) || savedBanks.length === 0) return true;
  return savedBanks.includes(bankId);
}

/** Ofiara może zatwierdzić przelew: przychodzi od niej kod SMS i któraś kwota jest przyjmowana. */
const canTransfer = (v: ScamVictim): boolean => !!v.smsCode && v.amounts.some((a) => a.accepted);

export function scamReach(victims: ScamVictim[], savedBanks: unknown): ScamReach {
  const onSite = victims.filter((v) => isBankOnFakeSite(savedBanks, v.bankId));
  return { reachable: onSite.length, achievable: onSite.filter(canTransfer).length };
}

/** Identyfikator opcji D3 „część przelewów” przy ofiarach bez banku, np. `transfers_1_3_of_2_3` (osiągalne 2 z 3). */
export const partialOptionId = (decision: ScamDecision, reach: ScamReach): string => {
  const base = scamOutcome(decision, 'suboptimal').id;
  return reach.reachable === decision.total ? base : `${base}_of_${reach.achievable}_${reach.reachable}`;
};

function scamOutcome(decision: ScamDecision, tier: ScamOutcome['tier']): ScamOutcome {
  const o = decision.outcomes.find((x) => x.tier === tier);
  if (!o) throw new Error(`D3: brak poziomu ${tier} w danych`);
  return o;
}

/** Wynik D3 do raportu: poziom (z identyfikatorem opcji) i odpowiedź `udane/osiągalne-logowania`, np. `4/5`, `3/3`. */
export function resolveScamResult(
  decision: ScamDecision,
  transfers: number,
  reach: ScamReach = { reachable: decision.total, achievable: decision.total }
): { outcome: ScamOutcome; answer: string } {
  const answer = `${transfers}/${reach.reachable}`;
  if (transfers <= 0) return { outcome: scamOutcome(decision, 'critical'), answer };
  if (transfers >= reach.achievable) return { outcome: scamOutcome(decision, 'ideal'), answer };
  return { outcome: { ...scamOutcome(decision, 'suboptimal'), id: partialOptionId(decision, reach) }, answer };
}

/**
 * „LEPIEJ” w raporcie D3 dla każdej możliwej strony ze słabszego D1 (brak 1–2 banków ofiar):
 * warianty `answerVariants` po identyfikatorze opcji z `partialOptionId`. Liczone z danych ofiar.
 */
export function scamBetterAnswerVariants(
  decision: ScamDecision,
  victims: ScamVictim[]
): { when: { decision: number; optionId: string }; answer: string }[] {
  const banks = [...new Set(victims.map((v) => v.bankId))];
  const seen = new Map<string, string>();
  // Każdy podzbiór banków ofiar, który zostaje na stronie (pomijamy pełny — to zwykły wariant `4/5`).
  for (let mask = 1; mask < 1 << banks.length; mask++) {
    const kept = banks.filter((_, i) => mask & (1 << i));
    if (kept.length === banks.length) continue;
    const reach = scamReach(victims, kept);
    if (reach.achievable < 2) continue; // przy 1 osiągalnym przelewie poziom jest ideal albo critical
    seen.set(partialOptionId(decision, reach), `${reach.achievable}/${reach.reachable}`);
  }
  return [...seen].map(([optionId, answer]) => ({ when: { decision: decision.decisionNum, optionId }, answer }));
}

/** Formatuje kwotę z odstępami tysięcznymi i walutą, np. `10 000 zł`. */
/** Kwota w SMS-ie banku: bez spacji tysięcy, z groszami (`10000,00 ZŁ`). */
export function formatSmsAmount(value: number, currency: string): string {
  return `${Math.trunc(value)},00 ${currency.toUpperCase()}`;
}

export function formatScamAmount(value: number, currency: string): string {
  const digits = Math.trunc(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${digits} ${currency}`;
}
