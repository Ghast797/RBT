// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { sounds } from '../src/engine/audio/soundEffects';
import { JammerApp } from '../src/scenarios/mission_06_greeder/minigames/JammerApp';
import {
  countAt,
  formatAmount,
  groupThousands,
  jammerSection,
  networkNameFor,
  pickCounters
} from '../src/scenarios/mission_06_greeder/minigames/jammerLogic';
import { jammerConfig, mission6Stages, OPTION, STAGE } from '../src/scenarios/mission_06_greeder/stages';
import type { StageStatus } from '../src/engine/types/mission';

const cfg = jammerConfig;
const stage = (id: string, ready = true, completed = false): StageStatus => ({ id, ready, completed });

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const tap = (el: HTMLElement, pointerId = 1) => {
  fireEvent.pointerDown(el, { pointerId, clientX: 10, clientY: 10, button: 0 });
  fireEvent.pointerUp(window, { pointerId, clientX: 10, clientY: 10 });
};

const mockRect = (el: HTMLElement, left: number, top: number, w = 100, h = 60) => {
  el.getBoundingClientRect = () =>
    ({ left, top, right: left + w, bottom: top + h, width: w, height: h, x: left, y: top, toJSON: () => ({}) }) as DOMRect;
};

const dragTo = (from: HTMLElement, x: number, y: number, pointerId = 7) => {
  fireEvent.pointerDown(from, { pointerId, clientX: 5, clientY: 5, button: 0 });
  fireEvent.pointerMove(window, { pointerId, clientX: x, clientY: y });
  fireEvent.pointerUp(window, { pointerId, clientX: x, clientY: y });
};

const choose = (d1?: string, d3?: string) => {
  const choices: Record<number, { optionId?: string; answer: string; tier: 'ideal' | 'suboptimal' | 'critical' }> = {};
  if (d1) choices[1] = { optionId: d1, answer: d1, tier: d1 === OPTION.wifiGrand ? 'ideal' : 'suboptimal' };
  if (d3) choices[3] = { optionId: d3, answer: d3, tier: d3 === OPTION.afterNext ? 'ideal' : 'suboptimal' };
  act(() => {
    useMissionStore.setState({ decisionChoices: choices });
  });
};

beforeEach(() => {
  useMissionStore.getState().resetGame();
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('M6 //ZAKŁÓCACZ: SUN-03 — etap 1 (parowanie i zakłócenia)', () => {
  it('start → przytrzymanie ekranu SUN-03 → parowanie na urządzeniu → kostka w pole → onComplete', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const { rerender } = render(
      <JammerApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={stage(STAGE.jammerPair)} />
    );

    expect(screen.getByText(cfg.title)).toBeTruthy();
    expect(screen.getByText(cfg.pair.startTask)).toBeTruthy();
    fireEvent.click(screen.getByTestId('jammer-start'));
    advance(1500);

    // Krok 1: urządzenie wyłączone, ZADANIE z configu
    expect(screen.getByText(cfg.pair.step1Text)).toBeTruthy();
    expect(screen.getByText(cfg.pair.step1Task)).toBeTruthy();
    expect(screen.getByText(cfg.device.offHint)).toBeTruthy();

    // Puszczenie przed czasem przerywa przytrzymanie
    const deviceScreen = screen.getByTestId('device-screen');
    fireEvent.pointerDown(deviceScreen, { pointerId: 1, button: 0 });
    advance(cfg.device.holdMs / 2);
    expect((screen.getByTestId('device-hold-bar') as HTMLElement).style.width).not.toBe('0%');
    fireEvent.pointerUp(deviceScreen, { pointerId: 1 });
    advance(cfg.device.holdMs);
    expect(screen.getByText(cfg.device.offHint)).toBeTruthy();
    expect((screen.getByTestId('device-hold-bar') as HTMLElement).style.width).toBe('0%');

    // Pełne przytrzymanie włącza urządzenie → krok 2 z wyszukiwaniem
    fireEvent.pointerDown(screen.getByTestId('device-screen'), { pointerId: 2, button: 0 });
    advance(cfg.device.holdMs + 100);
    expect(screen.queryByText(cfg.device.offHint)).toBeNull();
    expect(screen.getByText(cfg.pair.step2Text)).toBeTruthy();
    expect(screen.getByText(cfg.pair.searchTask)).toBeTruthy();
    // Wyszukiwanie uruchamia gracz (QA R3-01), nie startuje samo
    advance(3000);
    expect(screen.queryByText(cfg.pair.searchingLabel)).toBeNull();
    fireEvent.click(screen.getByText(cfg.pair.searchLabel));
    expect(screen.getByText(cfg.pair.searchingLabel)).toBeTruthy();
    expect(screen.queryByTestId('device-pair')).toBeNull();

    advance(1800);
    expect(screen.getByText(cfg.pair.foundText)).toBeTruthy();
    expect(screen.getByText(cfg.pair.selectTask)).toBeTruthy();
    expect(screen.queryByTestId('device-pair')).toBeNull();
    fireEvent.click(screen.getByTestId('pair-connect'));
    expect(screen.getByText(cfg.pair.confirmHint)).toBeTruthy();
    expect(screen.getByText(cfg.pair.step2Task)).toBeTruthy();
    fireEvent.click(screen.getByTestId('device-pair'));
    expect(screen.getAllByText(cfg.device.pairedLabel).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(cfg.pair.pairedText).length).toBeGreaterThanOrEqual(1);

    // Ustawianie zakłóceń: klik kostki, potem klik pola
    advance(1300);
    expect(screen.getByText(cfg.pair.jamHeading)).toBeTruthy();
    expect(screen.getByText(cfg.pair.jamText)).toBeTruthy();
    expect(screen.getByText(cfg.pair.jamTask)).toBeTruthy();
    fireEvent.click(screen.getByTestId('jam-slot')); // bez wybranej kostki nic się nie dzieje
    expect(screen.queryByTestId('jam-done')).toBeNull();
    tap(screen.getByTestId('jam-cube'));
    fireEvent.click(screen.getByTestId('jam-slot'));
    expect(screen.getByText(cfg.pair.jamDone)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();

    advance(1300);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onDecision).not.toHaveBeenCalled();

    // Powrót przed odblokowaniem D1: ekran jamDone bez przycisków
    rerender(
      <JammerApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={stage(STAGE.jammerWifi, false)} />
    );
    expect(screen.getByText(cfg.pair.jamDone)).toBeTruthy();
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    advance(5000);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('kostkę zakłóceń można przeciągnąć w pole', () => {
    const onComplete = vi.fn();
    render(<JammerApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} />);
    fireEvent.click(screen.getByTestId('jammer-start'));
    advance(1500);
    fireEvent.pointerDown(screen.getByTestId('device-screen'), { pointerId: 1, button: 0 });
    advance(cfg.device.holdMs + 100);
    fireEvent.click(screen.getByText(cfg.pair.searchLabel));
    advance(1800);
    fireEvent.click(screen.getByTestId('pair-connect'));
    fireEvent.click(screen.getByTestId('device-pair'));
    advance(1300);

    const slot = screen.getByTestId('jam-slot');
    mockRect(slot, 300, 100, 140, 140);
    dragTo(screen.getByTestId('jam-cube'), 360, 160);
    expect(screen.getByText(cfg.pair.jamDone)).toBeTruthy();
    advance(1300);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

describe('M6 //ZAKŁÓCACZ: SUN-03 — etap 2 (D1 nazwa sieci)', () => {
  it('GREEN_MOTEL odrzucony przez mentora (karta zablokowana), WIFI_GARD_HOTEL zgłoszony jako suboptimal', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    render(<JammerApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={stage(STAGE.jammerWifi)} />);

    expect(screen.getByText(cfg.wifi.heading)).toBeTruthy();
    expect(screen.getByText(cfg.wifi.introText)).toBeTruthy();
    expect(screen.getByText(cfg.wifi.task)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(cfg.wifi.introButton) }));
    advance(1500);

    // Karty: sama nazwa, pytanie na ramce wyboru
    expect(screen.getByText(new RegExp(cfg.wifi.decision.question.replace(':', '')))).toBeTruthy();
    for (const o of cfg.wifi.decision.options) expect(screen.getByText(o.label)).toBeTruthy();

    const confirm = screen.getByRole('button', { name: new RegExp(cfg.wifi.confirmLabel) }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);

    const green = screen.getByText('GREEN_MOTEL_WIFI').closest('button') as HTMLButtonElement;
    fireEvent.click(green);
    expect(confirm.disabled).toBe(false);
    fireEvent.click(confirm);

    expect(onDecision).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
    expect(useMissionStore.getState().rejectedAttempts[1]).toHaveLength(1);
    expect((screen.getByText('GREEN_MOTEL_WIFI').closest('button') as HTMLButtonElement).disabled).toBe(true);
    const mentorLine = cfg.wifi.decision.options.find((o) => o.id === OPTION.wifiGreen)!.reject!.mentorLine;
    expect(screen.getByText(mentorLine)).toBeTruthy();
    expect(screen.queryByText(cfg.wifi.done)).toBeNull();

    fireEvent.click(screen.getByText('WIFI_GARD_HOTEL').closest('button') as HTMLButtonElement);
    fireEvent.click(confirm);
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision).toHaveBeenCalledWith(
      expect.objectContaining({ num: 1, optionId: 'wifi_gard_hotel', tier: 'suboptimal', answer: 'WIFI_GARD_HOTEL' })
    );
    // Brak oceny na ekranie, tylko postęp
    expect(screen.queryByText(/DOBRY WYBÓR/)).toBeNull();
    expect(screen.getByText(cfg.wifi.done)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    advance(1300);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('po D1, przed odblokowaniem częstotliwości zostaje ekran wifi.done', () => {
    render(<JammerApp config={cfg} onDecision={vi.fn()} onComplete={vi.fn()} stage={stage(STAGE.jammerFreq, false)} />);
    expect(screen.getByText(cfg.wifi.done)).toBeTruthy();
    expect(screen.getByText(cfg.waitTask)).toBeTruthy();
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });
});

describe('M6 //ZAKŁÓCACZ: SUN-03 — etap 7 (częstotliwości i aktywacja Wi-Fi)', () => {
  it('zła kostka odbita bez kary, 6 dobrych → AKTYWUJ WIFI → panel z nazwą z D1 → onComplete', () => {
    const errorSpy = vi.spyOn(sounds, 'playError');
    choose(OPTION.wifiGard, OPTION.afterNext);
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    render(<JammerApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={stage(STAGE.jammerFreq)} />);

    expect(screen.getByText(cfg.freq.text)).toBeTruthy();
    expect(screen.getByText(cfg.freq.task)).toBeTruthy();
    // Pola w kolejności z danych
    const slotIds = screen.getAllByTestId(/^freq-slot-/).map((el) => el.getAttribute('data-testid'));
    expect(slotIds).toEqual(cfg.freq.slots.map((s) => `freq-slot-${s}`));

    // Zła kostka: klik–klik
    tap(screen.getByTestId('freq-cube-900MHZ'));
    fireEvent.click(screen.getByTestId('freq-slot-880MHZ'));
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByText(cfg.freq.wrongDropHint)).toBeTruthy();
    expect(screen.getByTestId('freq-cube-900MHZ')).toBeTruthy();

    // Zła kostka: przeciągnięcie
    const slot1720 = screen.getByTestId('freq-slot-1720MHZ');
    mockRect(slot1720, 400, 100);
    dragTo(screen.getByTestId('freq-cube-1755MHZ'), 450, 130);
    expect(errorSpy).toHaveBeenCalledTimes(2);
    expect(screen.getByTestId('freq-cube-1755MHZ')).toBeTruthy();
    expect(onDecision).not.toHaveBeenCalled();
    advance(1200);
    expect(screen.queryByText(cfg.freq.wrongDropHint)).toBeNull();

    // Dobra kostka przeciągnięciem, reszta klik–klik
    dragTo(screen.getByTestId('freq-cube-1720MHZ'), 450, 130, 8);
    expect(screen.queryByTestId('freq-cube-1720MHZ')).toBeNull();
    for (const f of cfg.freq.slots.filter((s) => s !== '1720MHZ')) {
      tap(screen.getByTestId(`freq-cube-${f}`));
      fireEvent.click(screen.getByTestId(`freq-slot-${f}`));
    }
    expect(screen.queryAllByTestId(/^freq-cube-/)).toHaveLength(0);

    advance(1000);
    expect(screen.getByText(cfg.freq.jammedTitle)).toBeTruthy();
    expect(screen.getByText(cfg.freq.jammedText)).toBeTruthy();
    expect(screen.getByText(cfg.freq.activateTask)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(cfg.freq.activateLabel) }));
    advance(1800);

    expect(screen.getByTestId('network-name').textContent).toBe('WIFI_GARD_HOTEL');
    expect(screen.getByText(cfg.panel.activeLabel)).toBeTruthy();
    expect(screen.getByText(cfg.panel.task)).toBeTruthy();
    expect(screen.getByTestId('network-users').textContent).toBe('0');
    expect(screen.getByTestId('network-sum').textContent).toBe('$ 0');
    advance(1000);
    expect(screen.getByTestId('network-users').textContent).toBe('1');
    advance(1000);
    expect(screen.getByTestId('network-users').textContent).toBe('2');
    expect(onComplete).not.toHaveBeenCalled();
    advance(1000);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onDecision).not.toHaveBeenCalled();
  });

  it('w trakcie przeskoku czasu panel stoi, po przeskoku pokazuje start liczników alarmu', () => {
    choose(OPTION.wifiGrand, OPTION.afterNext);
    render(<JammerApp config={cfg} onDecision={vi.fn()} onComplete={vi.fn()} stage={stage(STAGE.jammerAlert, false)} />);
    expect(screen.getByTestId('network-name').textContent).toBe('GRAND_HOTEL_WIFI');
    expect(screen.getByTestId('network-users').textContent).toBe('2');
    act(() => useMissionStore.setState({ timeJump: { clockFrom: '20:00', clock: '22:36' } }));
    expect(screen.getByTestId('network-users').textContent).toBe('2');
    act(() => useMissionStore.setState({ timeJump: null }));
    expect(screen.getByTestId('network-users').textContent).toBe('191');
    expect(screen.getByTestId('network-sum').textContent).toBe('$ 191 200');
    expect(screen.queryByTestId('jammer-alarm')).toBeNull();
  });
});

describe('M6 //ZAKŁÓCACZ: SUN-03 — etap 8a (alarm i liczniki)', () => {
  it('liczniki wg wyborów (tylko GARD): start, alarm po alertAfterMs, onComplete, wzrost do końca', () => {
    const alarmSpy = vi.spyOn(sounds, 'playAlarm');
    choose(OPTION.wifiGard, OPTION.afterNext);
    const onComplete = vi.fn();
    const { rerender } = render(
      <JammerApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={stage(STAGE.jammerAlert)} />
    );
    expect(screen.getByTestId('network-users').textContent).toBe('94');
    expect(screen.getByTestId('network-sum').textContent).toBe('$ 94 300');
    expect(screen.queryByTestId('jammer-alarm')).toBeNull();

    advance(cfg.alert.alertAfterMs);
    expect(screen.getByTestId('jammer-alarm')).toBeTruthy();
    expect(screen.getByText(cfg.alert.title)).toBeTruthy();
    expect(screen.getByText(cfg.alert.text)).toBeTruthy();
    expect(screen.getByText(cfg.alert.task)).toBeTruthy();
    expect(alarmSpy).toHaveBeenCalledTimes(1);
    expect(onComplete).not.toHaveBeenCalled();
    expect(screen.queryByTestId('jammer-alarm-hint')).toBeNull();

    advance(1200);
    expect(onComplete).toHaveBeenCalledTimes(1);
    // Po chwili od alarmu podpowiedź, jak wyjść z zakłócacza (QA R3-06)
    advance(cfg.alert.hintAfterMs);
    expect(screen.getByTestId('jammer-alarm-hint').textContent).toBe(cfg.alert.hint);
    rerender(
      <JammerApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={stage(STAGE.jammerAlert, true, true)} />
    );

    advance(cfg.alert.countUpMs);
    expect(screen.getByTestId('network-users').textContent).toBe('103');
    expect(screen.getByTestId('network-sum').textContent).toBe('$ 95 800');
    expect(screen.getByTestId('jammer-alarm')).toBeTruthy();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['ideał (bez decyzji, dev)', undefined, undefined, '191', '$ 191 200'],
    ['D3 = NIC NIE RÓB', OPTION.wifiGrand, OPTION.afterNothing, '191', '$ 38 400'],
    ['oba słabsze', OPTION.wifiGard, OPTION.afterNothing, '94', '$ 18 900']
  ])('wariant liczników: %s', (_name, d1, d3, users, sum) => {
    choose(d1, d3);
    render(<JammerApp config={cfg} onDecision={vi.fn()} onComplete={vi.fn()} stage={stage(STAGE.jammerAlert)} />);
    expect(screen.getByTestId('network-users').textContent).toBe(users);
    expect(screen.getByTestId('network-sum').textContent).toBe(sum);
  });

  it('zaliczony etap: panel z końcowymi wartościami i alarmem, bez ponownego onComplete', () => {
    choose(OPTION.wifiGrand, OPTION.afterNext);
    const onComplete = vi.fn();
    render(
      <JammerApp config={cfg} onDecision={vi.fn()} onComplete={onComplete} stage={stage(STAGE.jammerAlert, true, true)} />
    );
    expect(screen.getByTestId('jammer-alarm')).toBeTruthy();
    expect(screen.getByTestId('network-users').textContent).toBe('209');
    expect(screen.getByTestId('network-sum').textContent).toBe('$ 194 100');
    advance(20000);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('po rozmowie o wykryciu (ucieczka odblokowana) ZADANIE kieruje do drona', () => {
    act(() => useMissionStore.setState((s) => ({ activeMission: { ...s.activeMission, stages: mission6Stages } })));
    render(<JammerApp config={cfg} onDecision={vi.fn()} onComplete={vi.fn()} stage={stage(STAGE.jammerAlert, true, true)} />);
    expect(screen.getByText(cfg.alert.task)).toBeTruthy();
    act(() => useMissionStore.setState((s) => ({ unlockedIcons: [...s.unlockedIcons, STAGE.droneEscape] })));
    expect(screen.getByText(cfg.alert.escapeTask)).toBeTruthy();
    expect(screen.queryByText(cfg.alert.task)).toBeNull();
    expect(screen.getByTestId('jammer-alarm-hint').textContent).toBe(cfg.alert.escapeHint);
  });
});

describe('M6 jammerLogic', () => {
  it('formatuje kwoty ze spacją co 3 cyfry', () => {
    expect(groupThousands(0)).toBe('0');
    expect(groupThousands(999)).toBe('999');
    expect(groupThousands(191200)).toBe('191 200');
    expect(groupThousands(1234567)).toBe('1 234 567');
    expect(formatAmount(18900, '$')).toBe('$ 18 900');
  });

  it('liczy wartości licznika i nazwę sieci', () => {
    expect(countAt({ from: 94, to: 103 }, 0)).toBe(94);
    expect(countAt({ from: 94, to: 103 }, 1)).toBe(103);
    expect(countAt({ from: 94, to: 103 }, 2)).toBe(103);
    expect(networkNameFor(cfg, OPTION.wifiGard)).toBe('WIFI_GARD_HOTEL');
    expect(networkNameFor(cfg, undefined)).toBe(cfg.panel.networkNameFallback);
    expect(pickCounters(cfg.alert.counters, { choices: {} }).sum.from).toBe(191200);
  });

  it('mapuje etap na część aplikacji', () => {
    const ids = cfg.stageIds;
    expect(jammerSection(ids, stage(ids.pair))).toBe('pair');
    expect(jammerSection(ids, stage(ids.wifi, false))).toBe('pair_wait');
    expect(jammerSection(ids, stage(ids.wifi))).toBe('wifi');
    expect(jammerSection(ids, stage(ids.freq, false))).toBe('wifi_wait');
    expect(jammerSection(ids, stage(ids.freq))).toBe('freq');
    expect(jammerSection(ids, stage(ids.alert, false))).toBe('freq_wait');
    expect(jammerSection(ids, stage(ids.alert))).toBe('alert');
    expect(jammerSection(ids, stage(ids.alert, true, true))).toBe('alert');
  });
});

describe('M6 JammerApp — zgodność statyczna', () => {
  it('brak literałów label="..." w <ImageSlot> i czcionek mniejszych niż 0.75rem', () => {
    const file = path.resolve(process.cwd(), 'src/scenarios/mission_06_greeder/minigames/JammerApp.tsx');
    const src = fs.readFileSync(file, 'utf8');
    expect(src).not.toMatch(/<ImageSlot[^>]*\slabel="/);
    const small = [...src.matchAll(/text-\[(\d*\.?\d+)rem\]/g)].filter((m) => parseFloat(m[1]) < 0.75).map((m) => m[0]);
    expect(small).toEqual([]);
    expect(src).not.toMatch(/text-\[(\d+)px\]/);
  });
});
