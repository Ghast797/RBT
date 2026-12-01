// @vitest-environment jsdom
// //DRON M3 na klocku silnika DroneFlight: pełny przebieg od aktywacji do zrzutu (D5 + D6 + onComplete),
// koperta z m3_usb jako ładunek i nagłówek drona w części po przylocie (kamera nad parkingiem).

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { DroneApp } from '../src/scenarios/mission_03_ol_company/minigames/DroneApp';
import { droneConfig } from '../src/scenarios/mission_03_ol_company/stages';
import { FLIGHT_MS } from '../src/engine/blocks/drone';
import { LOADER_MS } from '../src/engine/components/ModuleLoader';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { mission2Definition } from '../src/scenarios/mission_02_carbon_flow';

describe('M3 //DRON: przebieg na klocku silnika', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useMissionStore.getState().loadMission(mission2Definition);
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
  const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
  const button = (text: string) => screen.getByText(text).closest('button') as HTMLButtonElement;

  it('aktywacja -> koperta -> D5 Ołtaszyńska -> lot -> kamera -> D6 auto ofiary -> zrzut -> onComplete', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    render(<DroneApp config={droneConfig} onDecision={onDecision} onComplete={onComplete} />);

    expect(screen.getByText('AKTYWUJ DRONA.')).toBeTruthy();
    fireEvent.click(screen.getByText('AKTYWUJ'));
    wait(LOADER_MS + 400);
    fireEvent.click(screen.getByText('PRZYGOTUJ DO WYLOTU'));
    // Koperta z wartościami zapasowymi (brak m3_usb w store).
    const payload = screen.getByTestId('drone-payload');
    expect(payload.textContent).toContain("KOPERTA Z PENDRIVE'M");
    expect(payload.textContent).toContain(droneConfig.usbFallback.signature);
    expect(screen.getByText('PRZECIĄGNIJ KOPERTĘ NA DRONA')).toBeTruthy();
    fireEvent.pointerDown(payload, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
    wait(LOADER_MS + 400);

    expect(screen.getByText(/WSKAŻ DRONOWI ADRES DOMU OFIARY/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: '4: OŁTASZYŃSKA 92C, PARTYNICE' }));
    fireEvent.click(button('ZATWIERDŹ'));
    expect(onDecision).toHaveBeenLastCalledWith(expect.objectContaining({ num: 5, optionId: 'loc_4', tier: 'ideal' }));
    wait(FLIGHT_MS + 200);

    expect(screen.getByText('URUCHOM KAMERĘ DRONA.')).toBeTruthy();
    expect(screen.getByText('//DRON: CONDOR MIT63')).toBeTruthy();
    fireEvent.click(screen.getByText('URUCHOM KAMERĘ'));
    wait(LOADER_MS + 400);

    expect(screen.getByText('NAPROWADŹ CELOWNIK NA WŁAŚCIWY SAMOCHÓD I ZRZUĆ ŁADUNEK.')).toBeTruthy();
    expect(button('ZRZUĆ ŁADUNEK').disabled).toBe(true);
    fireEvent.keyDown(screen.getByRole('button', { name: 'BIAŁY SAMOCHÓD Z CZERWONYM DACHEM' }), { key: 'Enter' });
    fireEvent.click(button('ZRZUĆ ŁADUNEK'));
    expect(onDecision).toHaveBeenLastCalledWith(
      expect.objectContaining({ num: 6, optionId: 'car_target', tier: 'ideal', answer: 'BIAŁY SAMOCHÓD Z CZERWONYM DACHEM – SAMOCHÓD OFIARY' })
    );
    wait(LOADER_MS + 400);
    expect(screen.getByText(droneConfig.successDrop)).toBeTruthy();
    expect(screen.getByText('ŁADUNEK DOSTARCZONY.')).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    wait(3000);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('złe auto: D6 critical z failTitle, bez zrzutu i bez onComplete', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    render(<DroneApp config={droneConfig} onDecision={onDecision} onComplete={onComplete} />);
    fireEvent.click(screen.getByText('AKTYWUJ'));
    wait(LOADER_MS + 400);
    fireEvent.click(screen.getByText('PRZYGOTUJ DO WYLOTU'));
    fireEvent.pointerDown(screen.getByTestId('drone-payload'), { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
    wait(LOADER_MS + 400);
    fireEvent.click(screen.getByRole('button', { name: '4: OŁTASZYŃSKA 92C, PARTYNICE' }));
    fireEvent.click(button('ZATWIERDŹ'));
    wait(FLIGHT_MS + 200);
    fireEvent.click(screen.getByText('URUCHOM KAMERĘ'));
    wait(LOADER_MS + 400);
    fireEvent.keyDown(screen.getByRole('button', { name: 'CIEMNY SUV' }), { key: 'Enter' });
    fireEvent.click(button('ZRZUĆ ŁADUNEK'));
    expect(onDecision).toHaveBeenLastCalledWith(
      expect.objectContaining({ num: 6, optionId: 'car_suv', tier: 'critical', failTitle: 'KOPERTA U PRZYPADKOWEGO SĄSIADA' })
    );
    expect(button('ZRZUĆ ŁADUNEK').disabled).toBe(true);
    wait(6000);
    expect(onComplete).not.toHaveBeenCalled();
  });
});
