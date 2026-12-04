// Stan i obsługa tablicy pól („pola szablonu”): pula elementów + nazwane pola.
// Przeciąganie (`usePointerDrag`) albo klik elementu → klik pola; klik zajętego pola bez zaznaczenia
// zdejmuje element; element, który nie pasuje, odbija się z ostrzeżeniem; po zapisie (`locked`) nic się nie rusza.
// Hook nie rysuje niczego — wygląd pul i pól zostaje w misji (M6: elementy regulaminu, M7: logotypy banków).
// Czysta logika: `core/slotPlacement.ts`. Zob. docs/scenario-engine.md, sekcja 6.

import { useCallback, useEffect, useRef, useState } from 'react';
import { sounds } from '../audio/soundEffects';
import { usePointerDrag, type PointerDragApi } from '../components/usePointerDrag';
import {
  clearSlot,
  isPlacementComplete,
  placeInSlot,
  placedIds,
  type SlotFits,
  type SlotPlacement
} from '../core/slotPlacement';

/** Ile trwa odbicie pola (czerwona ramka + ostrzeżenie), domyślnie. */
export const SLOT_BOUNCE_MS = 1100;

export interface UseSlotBoardOptions<S extends string = string> {
  /** Pola tablicy (warunek kompletu: wszystkie zajęte). */
  slotIds: readonly S[];
  /** Czy element pasuje do pola. Brak = każdy pasuje do każdego. */
  fits?: SlotFits<S>;
  /** Tablica zablokowana (np. po zapisie): bez przeciągania, zaznaczania i zmian. */
  locked?: boolean;
  /** Czas odbicia w ms (domyślnie `SLOT_BOUNCE_MS`). */
  bounceMs?: number;
  /** Ten sam element z puli może być użyty w wielu polach naraz; zajęte pola nie zdejmują się klikiem. */
  reusable?: boolean;
}

export interface SlotBoardApi<S extends string = string> {
  /** Bieżące ułożenie: pole → id elementu. */
  placement: SlotPlacement<S>;
  /** Zaznaczony (klikiem) element puli albo `null`. */
  selectedId: string | null;
  /** Pole, które właśnie odbiło element (czerwona ramka), albo `null`. */
  bounceSlot: S | null;
  /** Pokazać ostrzeżenie o złym polu (tekst daje misja). */
  warning: boolean;
  /** Wszystkie pola zajęte. */
  complete: boolean;
  /** Id elementów stojących w polach. */
  onBoard: string[];
  /** Czy element stoi w którymś polu. */
  isOnBoard: (itemId: string) => boolean;
  /** Przeciąganie: `getDragProps(itemId)` na elementach puli, `zoneRef(slotId)` na polach, `DragGhost` z `drag.dragging`. */
  drag: PointerDragApi<string>;
  /** Wstawia element w pole (z dźwiękiem i odbiciem). Zwraca, czy się udało. */
  tryPlace: (itemId: string, slotId: S) => boolean;
  /** Klik pola: z zaznaczeniem = wstaw, bez zaznaczenia na zajętym polu = zdejmij element do puli. */
  handleSlotClick: (slotId: S) => void;
  /** Klik / Enter na elemencie puli: zaznacz albo odznacz. */
  toggleSelect: (itemId: string) => void;
  /** Wyczyść tablicę (np. nowa runda). */
  reset: () => void;
}

/**
 * Tablica pól z pulą elementów. Stan to zwykły stan Reacta w komponencie (pamięć stanu aplikacji).
 *
 * ```tsx
 * const board = useSlotBoard({ slotIds: ['icon', 'title'], fits: (id, slot) => byId(id)?.slot === slot, locked });
 * <div {...board.drag.getDragProps(el.id)} onKeyDown={…board.toggleSelect(el.id)…} />
 * <div ref={board.drag.zoneRef(slot)} onClick={() => board.handleSlotClick(slot)} />
 * ```
 */
export function useSlotBoard<S extends string = string>(options: UseSlotBoardOptions<S>): SlotBoardApi<S> {
  const { slotIds, fits, locked = false, bounceMs = SLOT_BOUNCE_MS, reusable = false } = options;
  const [placement, setPlacement] = useState<SlotPlacement<S>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [bounceSlot, setBounceSlot] = useState<S | null>(null);
  const [warning, setWarning] = useState(false);
  const bounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (bounceTimer.current) clearTimeout(bounceTimer.current);
    },
    []
  );

  const onBoard = placedIds(placement);
  const complete = isPlacementComplete(placement, slotIds);
  const isOnBoard = (itemId: string) => onBoard.includes(itemId);

  const bounce = (slotId: S) => {
    sounds.playError();
    setBounceSlot(slotId);
    setWarning(true);
    if (bounceTimer.current) clearTimeout(bounceTimer.current);
    bounceTimer.current = setTimeout(() => {
      setBounceSlot(null);
      setWarning(false);
    }, bounceMs);
  };

  const tryPlace = (itemId: string, slotId: S): boolean => {
    if (locked) return false;
    if (reusable && placement[slotId]) return false;
    const result = placeInSlot(placement, itemId, slotId, fits, reusable);
    if (!result.ok) {
      bounce(slotId);
      return false;
    }
    if (isPlacementComplete(result.placement, slotIds)) sounds.playSuccess();
    else sounds.playClick();
    setPlacement(result.placement);
    setSelectedId(null);
    setWarning(false);
    setBounceSlot(null);
    return true;
  };

  const toggleSelect = (itemId: string) => {
    if (locked || (!reusable && isOnBoard(itemId))) return;
    sounds.playClick();
    setWarning(false);
    setSelectedId((prev) => (prev === itemId ? null : itemId));
  };

  const drag = usePointerDrag<string>({
    onDrop: ({ itemId, zoneId }) => {
      tryPlace(itemId, zoneId as S);
    },
    onTap: toggleSelect,
    canDrag: (itemId) => !locked && (reusable || !isOnBoard(itemId))
  });

  const handleSlotClick = (slotId: S) => {
    if (locked) return;
    if (selectedId) {
      tryPlace(selectedId, slotId);
      return;
    }
    // Klik w zajęte pole bez zaznaczenia: element wraca do puli (gdy nie jest `reusable`).
    if (!reusable && placement[slotId]) {
      sounds.playClick();
      setPlacement((prev) => clearSlot(prev, slotId));
    }
  };

  const reset = useCallback(() => {
    if (bounceTimer.current) clearTimeout(bounceTimer.current);
    bounceTimer.current = null;
    setPlacement({});
    setSelectedId(null);
    setBounceSlot(null);
    setWarning(false);
  }, []);

  return {
    placement,
    selectedId,
    bounceSlot,
    warning,
    complete,
    onBoard,
    isOnBoard,
    drag,
    tryPlace,
    handleSlotClick,
    toggleSelect,
    reset
  };
}
