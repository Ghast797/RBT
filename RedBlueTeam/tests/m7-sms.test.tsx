// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { STAGE, smsConfig as cfg } from '../src/scenarios/mission_07_smith_co/stages';
import {
  SMS_ADDED_HOLD_MS,
  SMS_BATCH_MS,
  SMS_LOAD_MS,
  SMS_PASTED_HOLD_MS,
  SMS_PASTE_MS,
  SmsApp
} from '../src/scenarios/mission_07_smith_co/minigames/SmsApp';
import type { StageStatus } from '../src/engine/types/mission';

const paste: StageStatus = { id: STAGE.smsPaste, ready: true, completed: false };
const queueWaiting: StageStatus = { id: STAGE.smsQueue, ready: false, completed: false };
const queueReady: StageStatus = { id: STAGE.smsQueue, ready: true, completed: false };

describe('M7 //SMS — SmsApp', () => {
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

  const doPaste = () => {
    fireEvent.click(screen.getByText(cfg.pasteLabel));
    tick(SMS_PASTE_MS + 200);
  };

  it('wklejenie: treść w polu, komunikat, onComplete etapu paste; pole odbiorców nieaktywne bez gotowego sms_queue', () => {
    const onComplete = vi.fn();
    const { rerender } = render(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={paste} />);
    expect(screen.getByText(cfg.pasteTask)).toBeTruthy();
    expect(screen.getByTestId('sms-content').textContent).toBe('');

    doPaste();
    expect(screen.getByTestId('sms-content').textContent).toContain(cfg.message[2]);
    expect(screen.getByText(cfg.afterPaste.text)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    tick(SMS_PASTED_HOLD_MS + 50);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // czekanie na mostek: etap kolejki jeszcze nie gotowy
    rerender(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={queueWaiting} />);
    expect(screen.getByText(cfg.afterPaste.task)).toBeTruthy();
    expect(screen.getByTestId('sms-recipients').getAttribute('aria-disabled')).toBe('true');
    expect(screen.queryByTestId('sms-file')).toBeNull();
    fireEvent.click(screen.getByTestId('sms-recipients'));
    tick(3000);
    expect(screen.getByTestId('sms-recipients').getAttribute('data-state')).toBe('empty');
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('kolejka: klik pliku, klik pola, licznik, 3 partie po kolei, onComplete', () => {
    const onComplete = vi.fn();
    const { rerender } = render(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={paste} />);
    doPaste();
    tick(SMS_PASTED_HOLD_MS + 50);
    rerender(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={queueReady} />);
    onComplete.mockClear();

    expect(screen.getByText(cfg.recipients.dropTask)).toBeTruthy();
    // klik w pole bez wybranego pliku nic nie robi
    fireEvent.click(screen.getByTestId('sms-recipients'));
    expect(screen.getByTestId('sms-recipients').getAttribute('data-state')).toBe('empty');

    tap('sms-file');
    expect(screen.getByTestId('sms-file').getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByTestId('sms-recipients'));
    expect(screen.getByTestId('sms-recipients').getAttribute('data-state')).toBe('loading');
    tick(SMS_LOAD_MS / 2);
    expect(Number(screen.getByTestId('sms-counter').textContent)).toBeGreaterThan(0);
    tick(SMS_LOAD_MS);
    expect(screen.getByText(cfg.recipients.addedLabel)).toBeTruthy();
    tick(SMS_ADDED_HOLD_MS + 50);

    expect(screen.getByText(cfg.queue.label)).toBeTruthy();
    expect(screen.getByText(cfg.queue.task)).toBeTruthy();
    const batch = (i: number) => screen.getByTestId(`sms-batch-${i}`) as HTMLButtonElement;
    expect(batch(0).disabled).toBe(false);
    expect(batch(1).disabled).toBe(true);
    expect(batch(2).disabled).toBe(true);

    cfg.queue.batches.forEach((b, i) => {
      fireEvent.click(batch(i));
      expect(batch(i).getAttribute('data-state')).toBe('sending');
      tick(SMS_BATCH_MS + 50);
      expect(batch(i).textContent).toContain(b.status);
    });
    expect(onComplete).not.toHaveBeenCalled();
    // Po zakolejkowaniu ekran czeka na DALEJ
    tick(10000);
    expect(onComplete).not.toHaveBeenCalled();
    expect(screen.getByText(cfg.queue.doneTask)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^${cfg.queue.nextLabel}$`) }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('przeciągnięcie pliku na pole odbiorców dodaje numery', () => {
    const onComplete = vi.fn();
    const { rerender } = render(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={paste} />);
    doPaste();
    rerender(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={queueReady} />);
    const zone = screen.getByTestId('sms-recipients');
    zone.getBoundingClientRect = () =>
      ({ left: 100, top: 400, right: 700, bottom: 460, width: 600, height: 60, x: 100, y: 400, toJSON: () => ({}) }) as DOMRect;
    fireEvent.pointerDown(screen.getByTestId('sms-file'), { pointerId: 2, clientX: 900, clientY: 200, button: 0 });
    fireEvent.pointerMove(window, { pointerId: 2, clientX: 300, clientY: 430 });
    fireEvent.pointerUp(window, { pointerId: 2, clientX: 300, clientY: 430 });
    expect(screen.getByTestId('sms-recipients').getAttribute('data-state')).toBe('loading');
  });

  it('zaliczony etap kolejki pokazuje ekran partii ze statusami', () => {
    const onComplete = vi.fn();
    render(<SmsApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={{ ...queueReady, completed: true }} />);
    expect(screen.getByTestId('sms-batch-2').textContent).toContain(cfg.queue.batches[2].status);
    tick(5000);
    expect(onComplete).not.toHaveBeenCalled();
  });
});
