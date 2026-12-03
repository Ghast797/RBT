// Logika układanki regulaminu (etap 3, krok 1, D2) — nakładka M6 na `engine/core/slotPlacement.ts`,
// testowana w tests/m6-web-editor.test.tsx. Element pasuje tylko do pola `slot`; zapis zamienia
// ułożenie (ikona + tytuł) na opcję D2.

import {
  clearSlot as clearEngineSlot,
  isPlacementComplete as isEnginePlacementComplete,
  placeInSlot,
  placedIds as enginePlacedIds,
  type SlotPlaceResult,
  type SlotPlacement
} from '../../../engine/core/slotPlacement';
import type { TermsElement, TermsLayoutOption, TermsSlotId } from './types';

/** Ułożenie na makiecie: pole → id elementu. Brak klucza = pole puste. */
export type TermsPlacement = SlotPlacement<TermsSlotId>;

/** Czy element pasuje do pola (pole IKONA przyjmuje obie ikony, TYTUŁ oba tytuły). */
export const fitsSlot = (element: Pick<TermsElement, 'slot'> | undefined, slotId: TermsSlotId): boolean =>
  !!element && element.slot === slotId;

/** `fits` dla `placeInSlot` / `useSlotBoard`: element (po id) pasuje do pola swojej kategorii. */
export const termsFits =
  (elements: readonly TermsElement[]) =>
  (elementId: string, slotId: TermsSlotId): boolean =>
    fitsSlot(
      elements.find((e) => e.id === elementId),
      slotId
    );

export type PlaceResult = SlotPlaceResult<TermsSlotId>;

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
  return placeInSlot(placement, elementId, slotId, termsFits(elements));
}

/** Zdejmuje element z pola (wraca do puli). */
export const clearSlot = (placement: TermsPlacement, slotId: TermsSlotId): TermsPlacement =>
  clearEngineSlot(placement, slotId);

/** Id elementów stojących na makiecie. */
export const placedIds = (placement: TermsPlacement): string[] => enginePlacedIds(placement);

/** Czy wszystkie pola makiety są zajęte (warunek aktywnego ZAPISZ). */
export const isPlacementComplete = (placement: TermsPlacement, slots: readonly { id: TermsSlotId }[]): boolean =>
  isEnginePlacementComplete(
    placement,
    slots.map((s) => s.id)
  );

/** Opcja D2 odpowiadająca ułożeniu: ta, której `layout.icon` i `layout.title` stoją w polach ikony i tytułu. */
export function matchLayoutOption<O extends TermsLayoutOption>(
  options: readonly O[],
  placement: TermsPlacement
): O | undefined {
  return options.find((o) => o.layout.icon === placement.icon && o.layout.title === placement.title);
}
