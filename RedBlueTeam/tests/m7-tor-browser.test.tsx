// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { STAGE, torBrowserConfig as cfg } from '../src/scenarios/mission_07_smith_co/stages';
import { TorBrowserApp } from '../src/scenarios/mission_07_smith_co/minigames/TorBrowserApp';

describe('M7 //TOR: PRZEGLĄDARKA', () => {
  beforeEach(() => {
    useMissionStore.getState().resetGame();
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
  const tick = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });

  it('start -> pisanie zapytania -> ładowanie -> 6 banków -> onComplete raz', () => {
    const onComplete = vi.fn();
    render(<TorBrowserApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={{ id: STAGE.torSearch, ready: true, completed: false }} />);
    expect(screen.getByText(cfg.home.task)).toBeTruthy();
    expect(screen.getByText(cfg.home.prompt)).toBeTruthy();
    fireEvent.click(screen.getByText(cfg.home.searchLabel));
    tick(70);
    expect(screen.getByTestId('tor-query').textContent!.length).toBeGreaterThan(0);
    expect(screen.getByTestId('tor-query').textContent).not.toBe(cfg.query);
    // Znak po znaku: efekt ustawia kolejny timer dopiero po renderze, więc krokami.
    for (let i = 0; i < cfg.query.length + 6; i++) tick(70);
    expect(screen.getByTestId('tor-query').textContent).toBe(cfg.query);
    expect(screen.queryByText(cfg.results.heading)).toBeNull();
    expect(onComplete).not.toHaveBeenCalled();
    for (let i = 0; i < 20; i++) tick(100);
    expect(screen.getByText(cfg.results.heading)).toBeTruthy();
    for (const b of cfg.results.banks) expect(screen.getByTestId(`tor-result-${b.bankId}`).textContent).toContain(b.name);
    expect(cfg.results.banks).toHaveLength(6);
    tick(5000);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('po zaliczeniu widać od razu wyniki i nie zalicza ponownie', () => {
    const onComplete = vi.fn();
    render(<TorBrowserApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={{ id: STAGE.torSearch, ready: true, completed: true }} />);
    expect(screen.getByText(cfg.results.heading)).toBeTruthy();
    tick(3000);
    expect(onComplete).not.toHaveBeenCalled();
  });
});
