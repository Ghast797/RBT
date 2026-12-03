// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { OPTION, STAGE, scamConfig as cfg } from '../src/scenarios/mission_07_smith_co/stages';
import {
  ScamApp,
  SCAM_DONE_HOLD_MS,
  SCAM_LOGIN_MS,
  SCAM_RESULT_HOLD_MS,
  SCAM_SERIES_BANNER_MS,
  SCAM_WAIT_CODE_MS
} from '../src/scenarios/mission_07_smith_co/minigames/ScamApp';
import { formatScamAmount, isBankOnFakeSite } from '../src/scenarios/mission_07_smith_co/minigames/scamLogic';

describe('M7 //SCAM', () => {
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

  const finishSmsTyping = () => {
    for (let i = 0; i < 8; i++) tick(400);
  };

  const tap = (testId: string) => {
    const el = screen.getByTestId(testId);
    fireEvent.pointerDown(el, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
  };

  const transferField = (field: 'login' | 'password' | 'sms') => {
    tap(`source-${field}`);
    fireEvent.click(screen.getByTestId(`target-${field}`));
  };

  const loginVictim = (bankId: string) => {
    fireEvent.click(screen.getByTestId(`bank-tab-${bankId}`));
    transferField('login');
    transferField('password');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.loginButton}$`) }));
    tick(SCAM_LOGIN_MS + 200);
  };

  const renderApp = () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    render(
      <ScamApp
        config={cfg}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.scam, ready: true, completed: false }}
      />
    );
    return { onDecision, onComplete };
  };

  it('pomocnicze funkcje: formatowanie kwot i sprawdzanie banku z D1', () => {
    expect(formatScamAmount(10000, 'zł')).toBe('10 000 zł');
    expect(formatScamAmount(101227, 'zł')).toBe('101 227 zł');
    expect(isBankOnFakeSite(undefined, 'leprechaun')).toBe(true);
    expect(isBankOnFakeSite([], 'leprechaun')).toBe(true);
    expect(isBankOnFakeSite(['leprechaun', 'green'], 'leprechaun')).toBe(true);
    expect(isBankOnFakeSite(['leprechaun', 'green'], 'jeffrey')).toBe(false);
  });

  it('ścieżka idealna (4/5): zły bank daje błąd bez kary, CHERRY_WOLF16 odmawia, 4 przelewy → D3 ideal i onComplete', () => {
    const { onDecision, onComplete } = renderApp();

    // Ekran startowy
    expect(screen.getByText(cfg.tasks.start)).toBeTruthy();
    expect(screen.getByText(cfg.systemMessages[0].messages[0])).toBeTruthy();
    fireEvent.click(screen.getByTestId('scam-show-data'));

    // Ofiara 1: Leprechaun BANK (sprawdzamy też błąd złego banku)
    expect(screen.getByText(cfg.tasks.login)).toBeTruthy();
    fireEvent.click(screen.getByTestId('bank-tab-green'));
    transferField('login');
    transferField('password');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.loginButton}$`) }));
    expect(screen.getByTestId('wrong-bank-error').textContent).toContain(cfg.messages.wrongBank);

    // Poprawny bank -> logowanie -> kwota 10 000 zł (indeks 0, accepted)
    fireEvent.click(screen.getByTestId('bank-tab-leprechaun'));
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.loginButton}$`) }));
    tick(SCAM_LOGIN_MS + 200);
    expect(screen.getByText(cfg.tasks.amount)).toBeTruthy();
    fireEvent.click(screen.getByTestId('amount-btn-0'));
    tick(SCAM_WAIT_CODE_MS + 200);

    // Kod SMS pisze się znak po znaku, potem przeniesienie i ZATWIERDŹ I WYLOGUJ
    expect(screen.getByText(cfg.tasks.smsCode)).toBeTruthy();
    finishSmsTyping();
    transferField('sms');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.confirmButton}$`) }));
    expect(screen.getByTestId('scam-confirmed-banner')).toBeTruthy();
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Ofiara 2: CHERRY_WOLF16 (Jeffrey Bank) — każda kwota kończy się odmową
    loginVictim('jeffrey');
    fireEvent.click(screen.getByTestId('amount-btn-2'));
    tick(SCAM_WAIT_CODE_MS + 200);
    expect(screen.getByTestId('scam-refused-banner').textContent).toContain('OFIARA PRZECZYTAŁA KWOTĘ W SMS-IE I NIE PODAŁA KODU');
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Baner serii 2
    expect(screen.getByTestId('series-banner-2')).toBeTruthy();
    tick(SCAM_SERIES_BANNER_MS + 100);

    // Ofiara 3: JAMES86 (GREEN BANK), kwota 100 000 zł (indeks 2, accepted)
    loginVictim('green');
    fireEvent.click(screen.getByTestId('amount-btn-2'));
    tick(SCAM_WAIT_CODE_MS + 200);
    finishSmsTyping();
    transferField('sms');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.confirmButton}$`) }));
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Ofiara 4: ALICE_IS_NICE (Leprechaun BANK), kwota 10 000 zł (indeks 0, accepted)
    loginVictim('leprechaun');
    fireEvent.click(screen.getByTestId('amount-btn-0'));
    tick(SCAM_WAIT_CODE_MS + 200);
    finishSmsTyping();
    transferField('sms');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.confirmButton}$`) }));
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Baner serii 3
    expect(screen.getByTestId('series-banner-3')).toBeTruthy();
    tick(SCAM_SERIES_BANNER_MS + 100);

    // Ofiara 5: BLUEBERRYKANGAROO (Jeffrey Bank), kwota 10 000 zł (indeks 2, accepted)
    loginVictim('jeffrey');
    fireEvent.click(screen.getByTestId('amount-btn-2'));
    tick(SCAM_WAIT_CODE_MS + 200);
    finishSmsTyping();
    transferField('sms');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.confirmButton}$`) }));
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Wynik końcowy: D3 = 4/5 (ideal), potem onComplete
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({
      num: 3,
      answer: '4/5',
      optionId: OPTION.transfersIdeal,
      tier: 'ideal'
    });
    expect(screen.getByTestId('scam-done-summary')).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    tick(SCAM_DONE_HOLD_MS + 100);
    expect(onComplete).toHaveBeenCalledTimes(1);
  }, 15000);

  it('skutek odroczony D1 (brak Leprechaun BANK na stronie): 2 ofiary odpadają automatycznie i nie liczą się do D3 → 2/3 = ideal (QA R1-ZW-01)', () => {
    // W //EDYTORZE zamiast Leprechaun BANK trafił PRO Bank
    useMissionStore.getState().setCustomState(cfg.banksStateKey, ['pro', 'homely', 'green', 'national', 'jeffrey', 'future']);
    const { onDecision, onComplete } = renderApp();

    fireEvent.click(screen.getByTestId('scam-show-data'));

    // Ofiara 1 (leprechaun) odpada automatycznie
    expect(screen.getByTestId('scam-bank-missing').textContent).toContain(cfg.messages.bankMissing);
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Ofiara 2 (jeffrey, CHERRY_WOLF16) odmawia
    loginVictim('jeffrey');
    fireEvent.click(screen.getByTestId('amount-btn-0'));
    tick(SCAM_WAIT_CODE_MS + 200);
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Seria 2
    tick(SCAM_SERIES_BANNER_MS + 100);

    // Ofiara 3 (green) -> sukces
    loginVictim('green');
    fireEvent.click(screen.getByTestId('amount-btn-2'));
    tick(SCAM_WAIT_CODE_MS + 200);
    finishSmsTyping();
    transferField('sms');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.confirmButton}$`) }));
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Ofiara 4 (leprechaun) odpada automatycznie
    expect(screen.getByTestId('scam-bank-missing')).toBeTruthy();
    tick(SCAM_RESULT_HOLD_MS + 100);

    // Seria 3
    tick(SCAM_SERIES_BANNER_MS + 100);

    // Ofiara 5 (jeffrey) -> sukces
    loginVictim('jeffrey');
    fireEvent.click(screen.getByTestId('amount-btn-2'));
    tick(SCAM_WAIT_CODE_MS + 200);
    finishSmsTyping();
    transferField('sms');
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.labels.confirmButton}$`) }));
    tick(SCAM_RESULT_HOLD_MS + 100);

    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({
      num: 3,
      answer: '2/3',
      optionId: OPTION.transfersIdeal,
      tier: 'ideal'
    });
    expect(screen.getByTestId('scam-done-summary').textContent).toContain('2/3');
    tick(SCAM_DONE_HOLD_MS + 100);
    expect(onComplete).toHaveBeenCalledTimes(1);
  }, 15000);

  it('0/5 przelewów → D3 critical z failTitle/failText i bez wywołania onComplete', () => {
    const { onDecision, onComplete } = renderApp();
    fireEvent.click(screen.getByTestId('scam-show-data'));
    // Kolejka: na starcie tylko seria 1 (seria 2–3 dopiero po swoim komunikacie „WYKRYTO…”, QA R1-UI-01)
    expect(screen.getByTestId('queue-item-victim_1')).toBeTruthy();
    expect(screen.queryByTestId('queue-item-victim_3')).toBeNull();
    expect(screen.queryByTestId('queue-item-victim_5')).toBeNull();

    // Każdej ofierze wybieramy odrzucaną kwotę
    const rejectedIdx = [2, 0, 0, 2, 0];
    cfg.victims.forEach((v, idx) => {
      if (idx > 0 && v.series !== cfg.victims[idx - 1].series) {
        tick(SCAM_SERIES_BANNER_MS + 100);
      }
      loginVictim(v.bankId);
      fireEvent.click(screen.getByTestId(`amount-btn-${rejectedIdx[idx]}`));
      tick(SCAM_WAIT_CODE_MS + 200);
      expect(screen.getByTestId('scam-refused-banner')).toBeTruthy();
      tick(SCAM_RESULT_HOLD_MS + 100);
    });

    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({
      num: 3,
      answer: '0/5',
      optionId: OPTION.transfersNone,
      tier: 'critical',
      failTitle: 'OPERACJA NIEUDANA'
    });
    tick(SCAM_DONE_HOLD_MS + 500);
    expect(onComplete).not.toHaveBeenCalled();
    // Pod modalem porażki nie ma polecenia „wróć do rozmowy” (QA R1-UI-02); kolejka pokazuje już wszystkie serie
    expect(screen.queryByText(cfg.tasks.done)).toBeNull();
    expect(screen.getByTestId('queue-item-victim_5')).toBeTruthy();
  }, 15000);
});
