// Czysta logika tablicy pól („pola szablonu”): elementy z puli stawia się w nazwanych polach.
// Bez Reacta — testowana w tests/slotPlacement.test.ts. Stan i obsługa w hooku `useSlotBoard`.
// Używają: M6 (układanka regulaminu Wi-Fi), M7 (logotypy banków w polach BANK).
// Zob. docs/scenario-engine.md, sekcja 6 („Wspólne pomocniki minigier”).

/** Ułożenie: pole → id elementu. Brak klucza = pole puste. */
export type SlotPlacement<S extends string = string> = Partial<Record<S, string>>;

/** Czy element pasuje do pola. Brak funkcji = każdy element pasuje do każdego pola. */
export type SlotFits<S extends string = string> = (itemId: string, slotId: S) => boolean;

export type SlotPlaceResult<S extends string = string> =
  | { ok: true; placement: SlotPlacement<S>; /** Element wyparty z pola (wraca do puli). */ displaced?: string }
  | { ok: false };

/**
 * Wstawia element w pole. Element, który nie pasuje (`fits` → false), daje `{ ok: false }`
 * (odbicie, ułożenie bez zmian). Zajęte pole: poprzedni element wraca do puli (`displaced`).
 * Gdy `reusable` jest `false` (domyślnie), element stojący w innym polu jest z niego zdejmowany;
 * przy `reusable: true` ten sam element z puli może stać w wielu polach naraz.
 */
export function placeInSlot<S extends string>(
  placement: SlotPlacement<S>,
  itemId: string,
  slotId: S,
  fits?: SlotFits<S>,
  reusable = false
): SlotPlaceResult<S> {
  if (fits && !fits(itemId, slotId)) return { ok: false };
  const next: SlotPlacement<S> = {};
  (Object.keys(placement) as S[]).forEach((slot) => {
    const id = placement[slot];
    if (id && (reusable || id !== itemId)) next[slot] = id;
  });
  const previous = placement[slotId];
  next[slotId] = itemId;
  return previous && previous !== itemId ? { ok: true, placement: next, displaced: previous } : { ok: true, placement: next };
}

/** Zdejmuje element z pola (wraca do puli). */
export function clearSlot<S extends string>(placement: SlotPlacement<S>, slotId: S): SlotPlacement<S> {
  const next = { ...placement };
  delete next[slotId];
  return next;
}

/** Id elementów stojących w polach. */
export const placedIds = <S extends string>(placement: SlotPlacement<S>): string[] =>
  Object.values(placement).filter((id): id is string => typeof id === 'string' && id.length > 0);

/** Pole, w którym stoi element, albo `undefined`. */
export function slotOfItem<S extends string>(placement: SlotPlacement<S>, itemId: string): S | undefined {
  return (Object.keys(placement) as S[]).find((slot) => placement[slot] === itemId);
}

/** Czy wszystkie podane pola są zajęte (warunek aktywnego „zapisz”). */
export const isPlacementComplete = <S extends string>(placement: SlotPlacement<S>, slotIds: readonly S[]): boolean =>
  slotIds.every((id) => !!placement[id]);
