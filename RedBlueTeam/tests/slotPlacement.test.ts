// @vitest-environment jsdom
// Silnik: pola szablonu — czysta logika (core/slotPlacement.ts) i hook useSlotBoard.
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';
import {
  clearSlot,
  isPlacementComplete,
  placeInSlot,
  placedIds,
  slotOfItem,
  type SlotPlacement
} from '../src/engine/core/slotPlacement';
import { useSlotBoard, SLOT_BOUNCE_MS } from '../src/engine/hooks/useSlotBoard';
import { sounds } from '../src/engine/audio/soundEffects';

type Bank = 'b1' | 'b2' | 'b3';

describe('core/slotPlacement', () => {
  it('bez `fits` każdy element pasuje do każdego pola', () => {
    const r = placeInSlot<Bank>({}, 'logoA', 'b2');
    expect(r).toEqual({ ok: true, placement: { b2: 'logoA' } });
  });

  it('`fits` → false daje odbicie, ułożenie bez zmian', () => {
    const fits = (id: string, slot: Bank) => id.endsWith(slot);
    expect(placeInSlot<Bank>({}, 'x_b1', 'b2', fits)).toEqual({ ok: false });
    expect(placeInSlot<Bank>({}, 'x_b1', 'b1', fits)).toEqual({ ok: true, placement: { b1: 'x_b1' } });
  });

  it('zajęte pole wypiera poprzedni element do puli (`displaced`)', () => {
    const r = placeInSlot<Bank>({ b1: 'A' }, 'B', 'b1');
    expect(r).toEqual({ ok: true, placement: { b1: 'B' }, displaced: 'A' });
  });

  it('element z innego pola przenosi się (stare pole puste), to samo pole bez `displaced`', () => {
    const r = placeInSlot<Bank>({ b1: 'A', b2: 'B' }, 'A', 'b3');
    expect(r).toEqual({ ok: true, placement: { b2: 'B', b3: 'A' } });
    expect(placeInSlot<Bank>({ b1: 'A' }, 'A', 'b1')).toEqual({ ok: true, placement: { b1: 'A' } });
  });

  it('`reusable: true` pozwala wstawić ten sam element do wielu pól bez zdejmowania go z innych', () => {
    const r1 = placeInSlot<Bank>({ b1: 'DARAGSON' }, 'DARAGSON', 'b2', undefined, true);
    expect(r1).toEqual({ ok: true, placement: { b1: 'DARAGSON', b2: 'DARAGSON' } });
    const r2 = placeInSlot<Bank>({ b1: 'DARAGSON', b2: 'HOVIS' }, 'DARAGSON', 'b3', undefined, true);
    expect(r2).toEqual({ ok: true, placement: { b1: 'DARAGSON', b2: 'HOVIS', b3: 'DARAGSON' } });
  });

  it('clearSlot, placedIds, slotOfItem, isPlacementComplete', () => {
    const p: SlotPlacement<Bank> = { b1: 'A', b3: 'C' };
    expect(clearSlot(p, 'b1')).toEqual({ b3: 'C' });
    expect(p).toEqual({ b1: 'A', b3: 'C' }); // bez mutacji
    expect(placedIds(p).sort()).toEqual(['A', 'C']);
    expect(slotOfItem(p, 'C')).toBe('b3');
    expect(slotOfItem(p, 'Z')).toBeUndefined();
    expect(isPlacementComplete(p, ['b1', 'b2', 'b3'])).toBe(false);
    expect(isPlacementComplete({ ...p, b2: 'B' }, ['b1', 'b2', 'b3'])).toBe(true);
  });
});

describe('hooks/useSlotBoard', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  const slotIds: Bank[] = ['b1', 'b2'];

  it('klik elementu → klik pola wstawia; komplet gra sukces; klik zajętego pola bez zaznaczenia zdejmuje', () => {
    const click = vi.spyOn(sounds, 'playClick').mockImplementation(() => {});
    const success = vi.spyOn(sounds, 'playSuccess').mockImplementation(() => {});
    const { result } = renderHook(() => useSlotBoard<Bank>({ slotIds }));

    act(() => result.current.toggleSelect('A'));
    expect(result.current.selectedId).toBe('A');
    act(() => result.current.handleSlotClick('b1'));
    expect(result.current.placement).toEqual({ b1: 'A' });
    expect(result.current.selectedId).toBeNull();
    expect(result.current.isOnBoard('A')).toBe(true);
    expect(result.current.complete).toBe(false);

    // Element w polu nie daje się zaznaczyć ani przeciągnąć
    act(() => result.current.toggleSelect('A'));
    expect(result.current.selectedId).toBeNull();

    act(() => {
      result.current.tryPlace('B', 'b2');
    });
    expect(result.current.complete).toBe(true);
    expect(success).toHaveBeenCalledTimes(1);

    act(() => result.current.handleSlotClick('b1'));
    expect(result.current.placement).toEqual({ b2: 'B' });
    expect(result.current.onBoard).toEqual(['B']);
    expect(click).toHaveBeenCalled();
  });

  it('niepasujący element odbija się z ostrzeżeniem, które gaśnie po `bounceMs`', () => {
    vi.useFakeTimers();
    const error = vi.spyOn(sounds, 'playError').mockImplementation(() => {});
    const { result } = renderHook(() =>
      useSlotBoard<Bank>({ slotIds, fits: (id, slot) => id === `x_${slot}`, bounceMs: 500 })
    );
    let ok = true;
    act(() => {
      ok = result.current.tryPlace('x_b1', 'b2');
    });
    expect(ok).toBe(false);
    expect(error).toHaveBeenCalledTimes(1);
    expect(result.current.bounceSlot).toBe('b2');
    expect(result.current.warning).toBe(true);
    expect(result.current.placement).toEqual({});
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current.bounceSlot).toBeNull();
    expect(result.current.warning).toBe(false);
    expect(SLOT_BOUNCE_MS).toBe(1100);
  });

  it('`locked` blokuje wstawianie, zaznaczanie i zdejmowanie; `reset` czyści tablicę', () => {
    vi.spyOn(sounds, 'playClick').mockImplementation(() => {});
    const { result, rerender } = renderHook(({ locked }) => useSlotBoard<Bank>({ slotIds, locked }), {
      initialProps: { locked: false }
    });
    act(() => {
      result.current.tryPlace('A', 'b1');
    });
    rerender({ locked: true });
    act(() => result.current.toggleSelect('B'));
    expect(result.current.selectedId).toBeNull();
    act(() => {
      result.current.tryPlace('B', 'b2');
    });
    act(() => result.current.handleSlotClick('b1'));
    expect(result.current.placement).toEqual({ b1: 'A' });

    rerender({ locked: false });
    act(() => result.current.reset());
    expect(result.current.placement).toEqual({});
  });

  it('`reusable: true` w useSlotBoard pozwala użyć elementu wielokrotnie i nie zdejmuje zajętego pola klikiem', () => {
    vi.spyOn(sounds, 'playClick').mockImplementation(() => {});
    vi.spyOn(sounds, 'playSuccess').mockImplementation(() => {});
    const { result } = renderHook(() => useSlotBoard<Bank>({ slotIds, reusable: true }));

    act(() => result.current.toggleSelect('DARAGSON'));
    expect(result.current.selectedId).toBe('DARAGSON');
    act(() => result.current.handleSlotClick('b1'));
    expect(result.current.placement).toEqual({ b1: 'DARAGSON' });

    // Nadal można zaznaczyć i wstawić do b2
    act(() => result.current.toggleSelect('DARAGSON'));
    expect(result.current.selectedId).toBe('DARAGSON');
    act(() => result.current.handleSlotClick('b2'));
    expect(result.current.placement).toEqual({ b1: 'DARAGSON', b2: 'DARAGSON' });
    expect(result.current.complete).toBe(true);

    // Klik w zajęte pole bez zaznaczenia nie zdejmuje przy reusable: true
    act(() => result.current.handleSlotClick('b1'));
    expect(result.current.placement).toEqual({ b1: 'DARAGSON', b2: 'DARAGSON' });
  });
});
