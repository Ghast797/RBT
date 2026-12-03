// @vitest-environment jsdom
// Silnik: przenoszenie danych między dwiema stronami — czysta logika (core/fieldTransfer.ts),
// pisanie znak po znaku (useTypewriterFields) i komponenty TransferSource / TransferTarget.
import React from 'react';
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import {
  TYPEWRITER_TIMINGS,
  allFilled,
  canTransfer,
  fillField,
  nextTypewriterStep,
  transferOutcome,
  type FieldTransferContext
} from '../src/engine/core/fieldTransfer';
import { useTypewriterFields } from '../src/engine/hooks/useTypewriterFields';
import {
  TRANSFER_MISMATCH_WARNING,
  TRANSFER_SELECT_FIRST_WARNING,
  TransferSource,
  TransferTarget,
  useFieldTransfer
} from '../src/engine/components/TransferField';
import { sounds } from '../src/engine/audio/soundEffects';

type Field = 'login' | 'password' | 'sms';

describe('core/fieldTransfer — przeniesienie', () => {
  const ctx = (over: Partial<FieldTransferContext<Field>> = {}): FieldTransferContext<Field> => ({
    active: ['login', 'password'],
    filled: {},
    ...over
  });

  it('canTransfer: tylko pole w grze, gotowe i jeszcze nie przeniesione', () => {
    expect(canTransfer<Field>('login', ctx())).toBe(true);
    expect(canTransfer<Field>('sms', ctx())).toBe(false);
    expect(canTransfer<Field>('login', ctx({ active: [] }))).toBe(false);
    expect(canTransfer<Field>('login', ctx({ ready: () => false }))).toBe(false);
    expect(canTransfer<Field>('login', ctx({ filled: { login: true } }))).toBe(false);
  });

  it('transferOutcome: placed / mismatch / ignored', () => {
    expect(transferOutcome<Field>('login', 'login', ctx())).toBe('placed');
    expect(transferOutcome<Field>('login', 'password', ctx())).toBe('mismatch');
    expect(transferOutcome<Field>('sms', 'sms', ctx())).toBe('ignored');
    expect(transferOutcome<Field>('login', 'login', ctx({ ready: () => false }))).toBe('ignored');
    // Własne dopasowanie (np. LOGIN → pole o innym id)
    expect(transferOutcome<Field>('login', 'password', ctx({ matches: () => true }))).toBe('placed');
  });

  it('fillField i allFilled', () => {
    const f = fillField<Field>({}, 'login');
    expect(f).toEqual({ login: true });
    expect(allFilled<Field>(f, ['login', 'password'])).toBe(false);
    expect(allFilled<Field>(fillField(f, 'password'), ['login', 'password'])).toBe(true);
  });
});

describe('core/fieldTransfer — pisanie znak po znaku', () => {
  const values = { login: 'AB', password: 'C', sms: '12' };

  it('pauza przed pierwszym polem, odstęp między znakami, dłuższa pauza przed kolejnym polem, koniec = null', () => {
    const seq: Field[] = ['login', 'password'];
    expect(nextTypewriterStep(values, {}, seq)).toEqual({ field: 'login', delayMs: TYPEWRITER_TIMINGS.firstFieldPauseMs });
    expect(nextTypewriterStep(values, { login: 1 }, seq)).toEqual({ field: 'login', delayMs: TYPEWRITER_TIMINGS.charMs });
    expect(nextTypewriterStep(values, { login: 2 }, seq)).toEqual({ field: 'password', delayMs: TYPEWRITER_TIMINGS.nextFieldPauseMs });
    expect(nextTypewriterStep(values, { login: 2, password: 1 }, seq)).toBeNull();
    expect(nextTypewriterStep(values, {}, [])).toBeNull();
    // Nowa sekwencja (kod SMS) zaczyna od krótszej pauzy pierwszego pola
    expect(nextTypewriterStep(values, { login: 2, password: 1 }, ['sms'])).toEqual({
      field: 'sms',
      delayMs: TYPEWRITER_TIMINGS.firstFieldPauseMs
    });
    expect(TYPEWRITER_TIMINGS).toEqual({ charMs: 150, firstFieldPauseMs: 1000, nextFieldPauseMs: 1400 });
  });
});

describe('hooks/useTypewriterFields', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  const step = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });

  it('pisze kolejne pola, pauzuje przy pustej sekwencji, nie startuje od nowa i daje się zresetować', () => {
    vi.useFakeTimers();
    const values = { login: 'AB', password: 'C', sms: '12' };
    const { result, rerender } = renderHook(({ seq }: { seq: Field[] }) => useTypewriterFields<Field>(values, seq), {
      initialProps: { seq: ['login', 'password'] as Field[] }
    });
    expect(result.current.shown('login')).toBe('');
    step(1000);
    expect(result.current.shown('login')).toBe('A');
    step(150);
    expect(result.current.isTyped('login')).toBe(true);
    expect(result.current.isTyped('password')).toBe(false);

    // Przerwanie (pusta sekwencja) zatrzymuje pisanie bez utraty postępu
    rerender({ seq: [] });
    step(5000);
    expect(result.current.shown('password')).toBe('');
    rerender({ seq: ['login', 'password'] });
    step(1400);
    expect(result.current.sequenceTyped).toBe(true);
    expect(result.current.shown('password')).toBe('C');

    // Skończona sekwencja nie rusza od nowa
    step(5000);
    expect(result.current.typedLen).toEqual({ login: 2, password: 1 });

    act(() => result.current.reset());
    expect(result.current.shown('login')).toBe('');
  });
});

describe('components/TransferField', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  const Board: React.FC<{ active: Field[]; ready?: (id: Field) => boolean; mismatchWarning?: string }> = ({
    active,
    ready,
    mismatchWarning
  }) => {
    const transfer = useFieldTransfer<Field>({ active, ready, mismatchWarning });
    return (
      <div>
        <TransferSource transfer={transfer} id="login" testId="src-login" label="LOGIN" value="JAN" />
        <TransferSource transfer={transfer} id="password" testId="src-password" label="HASŁO" value="••••" />
        <TransferTarget transfer={transfer} id="login" testId="tgt-login" label="LOGIN" value="JAN" placeholder="WSTAW LOGIN" />
        <TransferTarget transfer={transfer} id="password" testId="tgt-password" label="HASŁO" value="••••" placeholder="WSTAW HASŁO" />
        {transfer.warning && <div role="alert">{transfer.warning}</div>}
        <button type="button" onClick={transfer.reset}>
          RESET
        </button>
      </div>
    );
  };

  const tap = (testId: string) => {
    const el = screen.getByTestId(testId);
    fireEvent.pointerDown(el, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
  };

  it('klik pustego pola bez zaznaczenia = podpowiedź; złe pole = odbicie; właściwe = wypełnione', () => {
    vi.useFakeTimers();
    vi.spyOn(sounds, 'playClick').mockImplementation(() => {});
    vi.spyOn(sounds, 'playSuccess').mockImplementation(() => {});
    const error = vi.spyOn(sounds, 'playError').mockImplementation(() => {});
    render(<Board active={['login', 'password']} />);

    expect(screen.getByRole('button', { name: 'Przenieś: LOGIN' })).toBe(screen.getByTestId('src-login'));
    fireEvent.click(screen.getByTestId('tgt-login'));
    expect(screen.getByRole('alert').textContent).toBe(TRANSFER_SELECT_FIRST_WARNING);

    tap('src-login');
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.click(screen.getByTestId('tgt-password'));
    expect(error).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('alert').textContent).toBe(TRANSFER_MISMATCH_WARNING);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole('alert')).toBeNull();

    fireEvent.click(screen.getByTestId('tgt-login'));
    expect(screen.getByTestId('tgt-login').textContent).toContain('JAN');
    // Przeniesiona wartość nie jest już przyciskiem
    expect(screen.queryByRole('button', { name: 'Przenieś: LOGIN' })).toBeNull();
    expect(screen.getByTestId('tgt-password').textContent).toContain('WSTAW HASŁO');

    // Reset (kolejna ofiara): wszystko od nowa
    fireEvent.click(screen.getByRole('button', { name: 'RESET' }));
    expect(screen.getByTestId('tgt-login').textContent).toContain('WSTAW LOGIN');
    expect(screen.getByRole('button', { name: 'Przenieś: LOGIN' })).toBeTruthy();
  });

  it('przeciąganie na pole; niegotowa wartość i pole poza grą nie reagują; własny tekst ostrzeżenia', () => {
    vi.spyOn(sounds, 'playClick').mockImplementation(() => {});
    vi.spyOn(sounds, 'playSuccess').mockImplementation(() => {});
    vi.spyOn(sounds, 'playError').mockImplementation(() => {});
    const { rerender } = render(<Board active={['login', 'password']} ready={(id) => id !== 'password'} mismatchWarning="ZŁE POLE" />);
    expect(screen.queryByRole('button', { name: 'Przenieś: HASŁO' })).toBeNull();

    const tgt = screen.getByTestId('tgt-password');
    tgt.getBoundingClientRect = () =>
      ({ left: 400, top: 100, right: 600, bottom: 150, width: 200, height: 50, x: 400, y: 100, toJSON: () => ({}) }) as DOMRect;
    const src = screen.getByTestId('src-login');
    fireEvent.pointerDown(src, { pointerId: 2, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerMove(window, { pointerId: 2, clientX: 450, clientY: 120 });
    fireEvent.pointerUp(window, { pointerId: 2, clientX: 450, clientY: 120 });
    expect(screen.getByRole('alert').textContent).toBe('ZŁE POLE');

    const tgtLogin = screen.getByTestId('tgt-login');
    tgtLogin.getBoundingClientRect = () =>
      ({ left: 400, top: 200, right: 600, bottom: 250, width: 200, height: 50, x: 400, y: 200, toJSON: () => ({}) }) as DOMRect;
    fireEvent.pointerDown(src, { pointerId: 3, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerMove(window, { pointerId: 3, clientX: 450, clientY: 220 });
    fireEvent.pointerUp(window, { pointerId: 3, clientX: 450, clientY: 220 });
    expect(screen.getByTestId('tgt-login').textContent).toContain('JAN');

    // Krok bez pól w grze: pole nie jest przyciskiem i klik nic nie robi
    rerender(<Board active={[]} />);
    expect(screen.getByTestId('tgt-password').getAttribute('role')).toBeNull();
    fireEvent.click(screen.getByTestId('tgt-password'));
    expect(screen.getByTestId('tgt-password').textContent).toContain('WSTAW HASŁO');
  });
});
