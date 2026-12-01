// Czysta logika układanki regulaminu (etap 3, krok 1, D2) — bez Reacta, testowana w tests/m6-web-editor.test.tsx.
// Element pasuje tylko do pola `slot`; zapis zamienia ułożenie (ikona + tytuł) na opcję D2.

import type { TermsElement, TermsLayoutOption, TermsSlotId } from './types';

/** Ułożenie na makiecie: pole → id elementu. Brak klucza = pole puste. */
export type TermsPlacement = Partial<Record<TermsSlotId, string>>;

/** Czy element pasuje do pola (pole IKONA przyjmuje obie ikony, TYTUŁ oba tytuły). */
export const fitsSlot = (element: Pick<TermsElement, 'slot'> | undefined, slotId: TermsSlotId): boolean =>
  !!element && element.slot === slotId;

export type PlaceResult =
  | { ok: true; placement: TermsPlacement; /** Element wyparty z pola (wraca do puli). */ displaced?: string }
  | { ok: false };

/**
 * Wstawia element w pole. Zła kategoria = `{ ok: false }` (element się odbija, ułożenie bez zmian).
 * Zajęte pole: stary element wraca do puli (`displaced`). Element stojący w innym polu jest z niego zdejmowany.
 */
export function placeElement(
  placement: TermsPlacement,
  elements: readonly TermsElement[],
  elementId: string,
  slotId: TermsSlotId
): PlaceResult {
  const element = elements.find((e) => e.id === elementId);
  if (!fitsSlot(element, slotId)) return { ok: false };
  const next: TermsPlacement = {};
  (Object.keys(placement) as TermsSlotId[]).forEach((slot) => {
    const id = placement[slot];
    if (id && id !== elementId) next[slot] = id;
  });
  const previous = placement[slotId];
  next[slotId] = elementId;
  return previous && previous !== elementId ? { ok: true, placement: next, displaced: previous } : { ok: true, placement: next };
}

/** Zdejmuje element z pola (wraca do puli). */
export function clearSlot(placement: TermsPlacement, slotId: TermsSlotId): TermsPlacement {
  const next = { ...placement };
  delete next[slotId];
  return next;
}

/** Id elementów stojących na makiecie. */
export const placedIds = (placement: TermsPlacement): string[] =>
  Object.values(placement).filter((id): id is string => !!id);

/** Czy wszystkie pola makiety są zajęte (warunek aktywnego ZAPISZ). */
export const isPlacementComplete = (placement: TermsPlacement, slots: readonly { id: TermsSlotId }[]): boolean =>
  slots.every((s) => !!placement[s.id]);

/** Opcja D2 odpowiadająca ułożeniu: ta, której `layout.icon` i `layout.title` stoją w polach ikony i tytułu. */
export function matchLayoutOption<O extends TermsLayoutOption>(
  options: readonly O[],
  placement: TermsPlacement
): O | undefined {
  return options.find((o) => o.layout.icon === placement.icon && o.layout.title === placement.title);
}
