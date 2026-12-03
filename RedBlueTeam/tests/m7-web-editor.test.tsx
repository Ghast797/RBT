// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { OPTION, STAGE, webEditorConfig as cfg } from '../src/scenarios/mission_07_smith_co/stages';
import { WebEditorApp } from '../src/scenarios/mission_07_smith_co/minigames/WebEditorApp';

const POPULAR = ['leprechaun', 'homely', 'green', 'national', 'jeffrey', 'future'];

describe('M7 //EDYTOR STRON WWW', () => {
  beforeEach(() => {
    useMissionStore.getState().resetGame();
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });
  const tick = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  const tap = (testId: string) => {
    const el = screen.getByTestId(testId);
    fireEvent.pointerDown(el, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
  };
  const put = (logoId: string, i: number) => {
    tap(`bank-pool-${logoId}`);
    fireEvent.click(screen.getByTestId(`bank-slot-slot_${i}`));
  };
  const saveButton = () => screen.getByRole('button', { name: new RegExp(`^${cfg.template.saveLabel}`) }) as HTMLButtonElement;

  const renderApp = () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    render(<WebEditorApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={{ id: STAGE.webProject, ready: true, completed: false }} />);
    expect(screen.getByText(cfg.menu.task)).toBeTruthy();
    for (const item of cfg.menu.items.filter((i) => !i.enabled)) {
      expect((screen.getByText(item.label).closest('button') as HTMLButtonElement).disabled).toBe(true);
    }
    fireEvent.click(screen.getByText(cfg.menu.items[0].label));
    tick(2000);
    expect(screen.getByText(cfg.template.task)).toBeTruthy();
    expect(screen.getByText(cfg.panel.stepText)).toBeTruthy();
    return { onDecision, onComplete };
  };

  it('ZAPISZ nieaktywny do 6 pól; 6 popularnych -> D1 ideal, customState, ekran zapisu, onComplete', () => {
    const { onDecision, onComplete } = renderApp();
    expect(saveButton().disabled).toBe(true);
    POPULAR.slice(0, 5).forEach((id, i) => put(id, i));
    expect(saveButton().disabled).toBe(true);
    put(POPULAR[5], 5);
    expect(saveButton().disabled).toBe(false);

    fireEvent.click(saveButton());
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 1, optionId: OPTION.banksPopular, tier: 'ideal' });
    expect(useMissionStore.getState().customState[cfg.banksStateKey]).toEqual(POPULAR);
    expect(onComplete).not.toHaveBeenCalled();

    tick(2100);
    expect(screen.getByText(cfg.saved.title)).toBeTruthy();
    expect(screen.getByText(cfg.saved.task)).toBeTruthy();
    // Ekran PROJEKT ZAPISANY wisi, dopóki gracz nie kliknie DALEJ
    tick(10000);
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.saved.nextLabel}$`) }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('z PRO Bank -> suboptimal banks_with_unpopular', () => {
    const { onDecision } = renderApp();
    ['pro', ...POPULAR.slice(0, 5)].forEach((id, i) => put(id, i));
    fireEvent.click(saveButton());
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 1, optionId: OPTION.banksWithUnpopular, tier: 'suboptimal' });
    expect(useMissionStore.getState().customState[cfg.banksStateKey]).toContain('pro');
  });

  it('logo na zajętym polu wypiera poprzednie do puli; klik zajętego pola zdejmuje logo', () => {
    renderApp();
    put('pro', 0);
    expect(screen.getByTestId('bank-pool-pro').getAttribute('data-placed')).toBe('true');
    put('standard', 0);
    expect(screen.getByTestId('bank-slot-slot_0').getAttribute('data-logo-id')).toBe('standard');
    expect(screen.getByTestId('bank-pool-pro').getAttribute('data-placed')).toBeNull();
    fireEvent.click(screen.getByTestId('bank-slot-slot_0'));
    expect(screen.getByTestId('bank-slot-slot_0').getAttribute('data-logo-id')).toBe('');
    expect(screen.getByTestId('bank-pool-standard').getAttribute('data-placed')).toBeNull();
  });
});
