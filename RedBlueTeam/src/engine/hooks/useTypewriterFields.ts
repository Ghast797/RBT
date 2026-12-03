// Postać „wpisuje” dane (login, hasło, kod SMS) znak po znaku, z pauzą przed każdym polem
// (mission-standard.md: „Rozmówca ma ludzkie tempo”). Czysta logika i czasy: `core/fieldTransfer.ts`.
// Zob. docs/scenario-engine.md, sekcja 6.

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  TYPEWRITER_TIMINGS,
  isFieldTyped,
  nextTypewriterStep,
  type TypedLengths,
  type TypewriterTimings
} from '../core/fieldTransfer';

export interface TypewriterFieldsApi<F extends string = string> {
  /** Ile znaków każdego pola już widać (zostaje po zamknięciu aplikacji — zwykły stan Reacta). */
  typedLen: TypedLengths<F>;
  /** Widoczna część wartości pola. */
  shown: (id: F) => string;
  /** Pole dopisane do końca (wartość gotowa do przeniesienia). */
  isTyped: (id: F) => boolean;
  /** Wszystkie pola bieżącej sekwencji dopisane. */
  sequenceTyped: boolean;
  /** Od zera (np. kolejna ofiara z nowymi danymi). */
  reset: () => void;
}

/**
 * Pisze kolejne pola `sequence` znak po znaku. `sequence` to pola aktywne w tym kroku (pusta lista
 * = pauza). Każdy znak planuje następny z bieżącego stanu, a porzucony timer jest czyszczony:
 * przerwanie niczego nie psuje, a dopisane pole nie rusza od nowa. Zmiana `values` nie zeruje
 * postępu — dla nowych danych wołaj `reset()` albo zmień `key` komponentu.
 *
 * ```tsx
 * const typer = useTypewriterFields({ login: 'FWOJCIK67', password: '••••' }, step === 'creds' ? ['login', 'password'] : []);
 * <TransferSource value={typer.shown('login')} typing={!typer.isTyped('login')} … />
 * ```
 */
export function useTypewriterFields<F extends string>(
  values: Readonly<Record<F, string>>,
  sequence: readonly F[],
  timings: Partial<TypewriterTimings> = {}
): TypewriterFieldsApi<F> {
  const [typedLen, setTypedLen] = useState<TypedLengths<F>>({});
  const valuesRef = useRef(values);
  valuesRef.current = values;
  const timingsRef = useRef<TypewriterTimings>({ ...TYPEWRITER_TIMINGS, ...timings });
  timingsRef.current = { ...TYPEWRITER_TIMINGS, ...timings };

  const sequenceKey = sequence.join('\u0000');

  useEffect(() => {
    const seq = (sequenceKey ? sequenceKey.split('\u0000') : []) as F[];
    const step = nextTypewriterStep(valuesRef.current, typedLen, seq, timingsRef.current);
    if (!step) return;
    const t = setTimeout(
      () => setTypedLen((prev) => ({ ...prev, [step.field]: (prev[step.field] ?? 0) + 1 })),
      step.delayMs
    );
    return () => clearTimeout(t);
  }, [sequenceKey, typedLen]);

  const shown = (id: F) => (values[id] ?? '').slice(0, typedLen[id] ?? 0);
  const isTyped = (id: F) => isFieldTyped(values, typedLen, id);
  const reset = useCallback(() => setTypedLen({}), []);

  return {
    typedLen,
    shown,
    isTyped,
    sequenceTyped: sequence.every((id) => isTyped(id)),
    reset
  };
}
