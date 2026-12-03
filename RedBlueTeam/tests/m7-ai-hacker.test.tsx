// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { OPTION, STAGE, aiHackerConfig as cfg } from '../src/scenarios/mission_07_smith_co/stages';
import { AiHackerApp, AI_TYPING_MS } from '../src/scenarios/mission_07_smith_co/minigames/AiHackerApp';
import type { StageStatus } from '../src/engine/types/mission';

const stage: StageStatus = { id: STAGE.aiSms, ready: true, completed: false };

describe('M7 //CHAT AI HAKERA — AiHackerApp', () => {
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
  const renderApp = (st: StageStatus = stage) => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const utils = render(<AiHackerApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={st} />);
    return { onDecision, onComplete, ...utils };
  };

  const passVpn = () => {
    expect(screen.getByText(cfg.vpnWarning.text)).toBeTruthy();
    fireEvent.click(screen.getByText(cfg.vpnWarning.buttonLabel));
    tick(2100);
    fireEvent.click(screen.getByText('ASYSTENT AI'));
    tick(1000);
    fireEvent.click(screen.getByText('POŁĄCZ Z TUNELEM VPN'));
    tick(1400);
    expect(screen.getByText(cfg.ai.greeting)).toBeTruthy();
    expect(screen.getByText(cfg.ai.task)).toBeTruthy();
  };

  const confirm = () => screen.getByRole('button', { name: new RegExp(`^${cfg.ai.confirmLabel}`) }) as HTMLButtonElement;
  const ideal = cfg.decision.options.find((o) => o.id === OPTION.promptReport)!;
  const refund = cfg.decision.options.find((o) => o.id === OPTION.promptRefund)!;

  it('ścieżka idealna: VPN, prompt (D2), SMS, skopiowanie, onComplete', () => {
    const { onDecision, onComplete } = renderApp();
    passVpn();
    expect(onDecision).not.toHaveBeenCalled(); // bramka VPN bez decyzji
    expect(confirm().disabled).toBe(true);

    fireEvent.click(screen.getByText(ideal.label));
    fireEvent.click(confirm());
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 2, optionId: OPTION.promptReport, tier: 'ideal' });
    expect(screen.getByTestId('ai-player-prompt').textContent).toBe(ideal.label);
    expect(screen.getByTestId('ai-typing')).toBeTruthy();

    tick(AI_TYPING_MS + 50);
    expect(screen.getByTestId('ai-sms').textContent).toContain(cfg.sms.paragraphs[2]);
    expect(screen.getByText(cfg.sms.task)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText(cfg.sms.copyLabel));
    expect(screen.getByTestId('ai-copied')).toBeTruthy();
    // Komunikat wisi, dopóki gracz nie kliknie DALEJ
    tick(10000);
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.sms.nextLabel}$`) }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    tick(5000);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('odrzucenie zwrotu przez mentora: karta zablokowana, kwestia widoczna, potem idealna przechodzi', () => {
    const { onDecision, onComplete } = renderApp();
    passVpn();

    fireEvent.click(screen.getByText(refund.label));
    fireEvent.click(confirm());
    expect(onDecision).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
    expect(useMissionStore.getState().rejectedAttempts[2]?.[0]).toMatchObject({ optionId: OPTION.promptRefund });
    expect(screen.getByText(refund.reject!.mentorLine)).toBeTruthy();
    expect((screen.getByText(refund.label).closest('button') as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText(cfg.ai.task)).toBeTruthy();
    expect(confirm().disabled).toBe(true);

    fireEvent.click(screen.getByText(ideal.label));
    fireEvent.click(confirm());
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 2, optionId: OPTION.promptReport, tier: 'ideal' });
    tick(AI_TYPING_MS + 50);
    fireEvent.click(screen.getByText(cfg.sms.copyLabel));
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.sms.nextLabel}$`) }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('zaliczony etap pokazuje ostatni ekran (SMS skopiowany) bez ponownego onComplete', () => {
    const { onComplete } = renderApp({ ...stage, completed: true });
    expect(screen.getByTestId('ai-sms')).toBeTruthy();
    expect(screen.getByTestId('ai-copied')).toBeTruthy();
    tick(5000);
    expect(onComplete).not.toHaveBeenCalled();
  });
});
