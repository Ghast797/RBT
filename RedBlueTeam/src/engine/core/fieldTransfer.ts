// Czysta logika przenoszenia danych między dwiema stronami: wartość przechwycona po lewej
// (login, hasło, kod SMS) trafia do pola o tym samym id po prawej. Plus tempo „pisania” wartości
// znak po znaku (rozmówca ma ludzkie tempo). Bez Reacta — testowana w tests/fieldTransfer.test.tsx.
// Hooki: `useFieldTransfer` (components/TransferField.tsx), `useTypewriterFields` (hooks/useTypewriterFields.ts).
// Używają: M5 (//ROZMOWA, AiTM), M7 (//SCAM). Zob. docs/scenario-engine.md, sekcja 6.

/** Wypełnione pola docelowe: id → true. */
export type FilledFields<F extends string = string> = Partial<Record<F, boolean>>;

export interface FieldTransferContext<F extends string = string> {
  /** Pola w grze w tym kroku (źródła i cele). Pusta lista = nic nie da się przenieść. */
  active: readonly F[];
  /** Wypełnione pola docelowe (wypełnione źródło nie przenosi się drugi raz). */
  filled: FilledFields<F>;
  /** Czy wartość źródła jest już gotowa (np. dopisana do końca). Domyślnie tak. */
  ready?: (id: F) => boolean;
  /** Czy źródło pasuje do celu. Domyślnie: to samo id. */
  matches?: (sourceId: F, targetId: F) => boolean;
}

/** Wynik próby przeniesienia: wstawiono / złe pole (odbicie) / nic się nie dzieje. */
export type TransferOutcome = 'placed' | 'mismatch' | 'ignored';

/** Czy pole jest w grze w tym kroku. */
export const isFieldActive = <F extends string>(id: F, active: readonly F[]): boolean => active.includes(id);

/** Czy wartość źródła można teraz przenieść: w grze, gotowa i jeszcze nie przeniesiona. */
export function canTransfer<F extends string>(sourceId: F, ctx: FieldTransferContext<F>): boolean {
  if (!isFieldActive(sourceId, ctx.active)) return false;
  if (ctx.ready && !ctx.ready(sourceId)) return false;
  return !ctx.filled[sourceId];
}

/**
 * Próba przeniesienia źródła do celu. Źródła nie da się użyć (albo cel już wypełniony) → `ignored`;
 * źródło nie pasuje do celu → `mismatch` (odbicie z ostrzeżeniem, bez kary); pasuje → `placed`.
 */
export function transferOutcome<F extends string>(sourceId: F, targetId: F, ctx: FieldTransferContext<F>): TransferOutcome {
  if (!canTransfer(sourceId, ctx)) return 'ignored';
  const matches = ctx.matches ?? ((s: F, t: F) => s === t);
  if (!matches(sourceId, targetId)) return 'mismatch';
  if (ctx.filled[targetId]) return 'ignored';
  return 'placed';
}

/** Oznacza pole jako wypełnione. */
export const fillField = <F extends string>(filled: FilledFields<F>, id: F): FilledFields<F> => ({ ...filled, [id]: true });

/** Czy wszystkie podane pola są wypełnione (np. warunek aktywnego ZALOGUJ). */
export const allFilled = <F extends string>(filled: FilledFields<F>, ids: readonly F[]): boolean => ids.every((id) => !!filled[id]);

// --- Pisanie znak po znaku ---

export interface TypewriterTimings {
  /** Odstęp między kolejnymi znakami. */
  charMs: number;
  /** Pauza przed pierwszym znakiem pierwszego pola sekwencji. */
  firstFieldPauseMs: number;
  /** Pauza przed pierwszym znakiem każdego kolejnego pola. */
  nextFieldPauseMs: number;
}

/** Tempo z M5 (Filip wpisuje login, hasło, kod SMS). */
export const TYPEWRITER_TIMINGS: TypewriterTimings = {
  charMs: 150,
  firstFieldPauseMs: 1000,
  nextFieldPauseMs: 1400
};

/** Ile znaków każdego pola już widać. Brak klucza = 0. */
export type TypedLengths<F extends string = string> = Partial<Record<F, number>>;

/** Czy pole jest dopisane do końca. */
export const isFieldTyped = <F extends string>(values: Readonly<Record<F, string>>, typed: TypedLengths<F>, id: F): boolean =>
  (typed[id] ?? 0) >= (values[id] ?? '').length;

/**
 * Następny krok pisania: które pole dostaje kolejny znak i po jakim czasie, albo `null`, gdy cała
 * sekwencja jest dopisana. Pole jeszcze nie zaczęte czeka pauzę (pierwsze pole sekwencji krótszą),
 * zaczęte — odstęp między znakami.
 */
export function nextTypewriterStep<F extends string>(
  values: Readonly<Record<F, string>>,
  typed: TypedLengths<F>,
  sequence: readonly F[],
  timings: TypewriterTimings = TYPEWRITER_TIMINGS
): { field: F; delayMs: number } | null {
  const field = sequence.find((id) => !isFieldTyped(values, typed, id));
  if (field === undefined) return null;
  const startOfField = (typed[field] ?? 0) === 0;
  const delayMs = startOfField
    ? sequence[0] === field
      ? timings.firstFieldPauseMs
      : timings.nextFieldPauseMs
    : timings.charMs;
  return { field, delayMs };
}
