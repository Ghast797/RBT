// @vitest-environment jsdom
// Klocek „dron” (engine/blocks/drone): czysta logika lotu i statusów oraz przebieg klocka z konfiguracją inną niż
// M3 (4 hotele, ładunek-zakłócacz, nazwy bez dzielnicy): aktywacja, ładunek, wybór pinu -> onDecision z optionId,
// porażka critical z failTitle, odrzucenie B2, a po locie część misji (`renderArrived`).

import React, { useState } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import {
  DRONE_ORIGIN,
  FLIGHT_MS,
  DroneFlight,
  droneStatusFor,
  flightPosition,
  flightProgress,
  formatClock,
  type DroneArrivedContext,
  type DroneFlightConfig
} from '../src/engine/blocks/drone';
import { LOADER_MS } from '../src/engine/components/ModuleLoader';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { mission2Definition } from '../src/scenarios/mission_02_carbon_flow';

const STATUSES = {
  idle: 'STOI W POKOJU HAKERA',
  awaitingPayload: 'CZEKA NA ŁADUNEK',
  awaitingCoordinates: 'CZEKA NA WSPÓŁRZĘDNE',
  flying: 'LECI Z WYSOKĄ PRĘDKOŚCIĄ'
};

describe('klocek drona: czysta logika lotu', () => {
  it('flightPosition interpoluje i przycina postęp', () => {
    const to = { x: 60, y: 10 };
    expect(flightPosition(DRONE_ORIGIN, to, 0)).toEqual(DRONE_ORIGIN);
    expect(flightPosition(DRONE_ORIGIN, to, 100)).toEqual(to);
    expect(flightPosition({ x: 0, y: 0 }, { x: 100, y: 50 }, 50)).toEqual({ x: 50, y: 25 });
    expect(flightPosition({ x: 0, y: 0 }, { x: 100, y: 50 }, 250)).toEqual({ x: 100, y: 50 });
    expect(flightPosition({ x: 0, y: 0 }, { x: 100, y: 50 }, -5)).toEqual({ x: 0, y: 0 });
  });

  it('flightProgress rośnie i kończy się na 100', () => {
    expect(flightProgress(0, 2000)).toBe(0);
    expect(flightProgress(1000, 2000)).toBe(50);
    expect(flightProgress(9999, 2000)).toBe(100);
  });

  it('formatClock zwraca MM:SS', () => {
    expect(formatClock(0)).toBe('00:00');
    expect(formatClock(75)).toBe('01:15');
    expect(formatClock(-3)).toBe('00:00');
  });

  it('statusy kolejnych ekranów; po przylocie brak statusu', () => {
    expect(droneStatusFor('activate', false, STATUSES)).toBe(STATUSES.idle);
    expect(droneStatusFor('activating', false, STATUSES)).toBe(STATUSES.idle);
    expect(droneStatusFor('payload', false, STATUSES)).toBe(STATUSES.idle);
    expect(droneStatusFor('payload', true, STATUSES)).toBe(STATUSES.awaitingPayload);
    expect(droneStatusFor('attaching', true, STATUSES)).toBe(STATUSES.awaitingPayload);
    expect(droneStatusFor('map', true, STATUSES)).toBe(STATUSES.awaitingCoordinates);
    expect(droneStatusFor('flying', true, STATUSES)).toBe(STATUSES.flying);
    expect(droneStatusFor('arrived', true, STATUSES)).toBeNull();
  });
});

// Konfiguracja testowa w kształcie M6 (hotele), dane fikcyjne.
const hotel = (id: string, number: number, name: string, x: number, y: number, tier: 'ideal' | 'critical') => ({
  id,
  number,
  address: name,
  x,
  y,
  tier
});
const LOCATIONS = [
  hotel('hotel_best', 1, 'BEST HOTEL', 20, 20, 'critical'),
  hotel('hotel_green', 2, 'GREEN HOTEL', 70, 25, 'critical'),
  hotel('hotel_grand', 3, 'GRAND HOTEL', 30, 60, 'ideal'),
  hotel('hotel_gard', 4, 'GARD HOTEL', 80, 70, 'critical')
];

const config: DroneFlightConfig = {
  title: '//DRON: CONDOR MIT63',
  subtitle: 'DOSTARCZENIE ZAKŁÓCACZA NA DACH HOTELU',
  droneStats: {
    model: 'CONDOR MIT63',
    video: 'STAŁE PRZEKAZYWANIE WIDEO',
    speed: 'MAKSYMALNA PRĘDKOŚĆ 25 KM/H',
    connection: 'POŁĄCZENIE Z ODBIORNIKIEM HAKERA'
  },
  statuses: STATUSES,
  texts: {
    activateLabel: 'AKTYWUJ',
    prepareLabel: 'PRZYGOTUJ DO WYLOTU',
    confirmLabel: 'ZATWIERDŹ',
    payloadDragHint: 'PRZECIĄGNIJ ZAKŁÓCACZ NA DRONA',
    payloadAttaching: 'PODWIESZANIE ŁADUNKU…',
    flightCaption: 'LOT DO CELU…',
    loaders: { activate: 'POŁĄCZENIE Z ODBIORNIKIEM HAKERA…' },
    tasks: { activate: 'AKTYWUJ DRONA.', payload: 'PODWIEŚ ZAKŁÓCACZ.', map: 'WSKAŻ HOTEL NA PLANIE MIASTA.' }
  },
  address: {
    decisionNum: 4,
    question: 'WSKAŻ DRONOWI HOTEL',
    options: [
      {
        id: 'hotel_best',
        label: 'BEST HOTEL',
        tier: 'critical',
        feedback: 'Zły hotel.',
        reject: { mentorLine: 'TO NIE TEN HOTEL. SPRAWDŹ JESZCZE RAZ.' }
      },
      { id: 'hotel_green', label: 'GREEN HOTEL', tier: 'critical', feedback: 'Zły hotel.', failTitle: 'ZŁY HOTEL', failText: 'Dron poleciał nad inny hotel.' },
      { id: 'hotel_grand', label: 'GRAND HOTEL', tier: 'ideal', feedback: 'Właściwy hotel.' },
      { id: 'hotel_gard', label: 'GARD HOTEL', tier: 'critical', feedback: 'Zły hotel.', failTitle: 'ZŁY HOTEL', failText: 'Dron poleciał nad inny hotel.' }
    ]
  },
  mapLocations: LOCATIONS
};

/** Część misji po przylocie: własny stan (licznik) i nagłówek drona z własnym ZADANIEM. */
const Arrived: React.FC<{ ctx: DroneArrivedContext; onComplete: () => void }> = ({ ctx, onComplete }) => {
  const [clicks, setClicks] = useState(0);
  return (
    <>
      {ctx.screen(
        'NAPROWADŹ DRONA NAD SZYB WENTYLACYJNY.',
        <div className="flex-1 min-h-0">
          <span data-testid="arrived-location">{ctx.locationId}</span>
          <button type="button" onClick={() => setClicks((c) => c + 1)}>
            {`KLIK ${clicks}`}
          </button>
          <button type="button" onClick={onComplete}>
            KONIEC
          </button>
        </div>
      )}
    </>
  );
};

describe('klocek drona: przebieg z inną konfiguracją (4 hotele, zakłócacz)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useMissionStore.getState().loadMission(mission2Definition);
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

  const setup = () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const renderArrived = vi.fn((ctx: DroneArrivedContext) => <Arrived ctx={ctx} onComplete={onComplete} />);
    const utils = render(
      <DroneFlight
        config={config}
        onDecision={onDecision}
        accent="#ef4444"
        renderPayload={() => <div>ZAKŁÓCACZ SUN-03</div>}
        renderArrived={renderArrived}
      />
    );
    return { ...utils, onDecision, onComplete, renderArrived };
  };

  /** Od aktywacji do planu miasta (ładunek podwieszony kliknięciem). */
  const toMap = () => {
    fireEvent.click(screen.getByText('AKTYWUJ'));
    wait(LOADER_MS + 400);
    expect(screen.getByText(STATUSES.idle)).toBeTruthy();
    fireEvent.click(screen.getByText('PRZYGOTUJ DO WYLOTU'));
    expect(screen.getByText(STATUSES.awaitingPayload)).toBeTruthy();
    expect(screen.getByText('PRZECIĄGNIJ ZAKŁÓCACZ NA DRONA')).toBeTruthy();
    const payload = screen.getByTestId('drone-payload');
    expect(payload.textContent).toBe('ZAKŁÓCACZ SUN-03');
    fireEvent.pointerDown(payload, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
    wait(LOADER_MS + 400);
    expect(screen.getByText(STATUSES.awaitingCoordinates)).toBeTruthy();
  };

  const pin = (n: number, name: string) => screen.getByRole('button', { name: `${n}: ${name}` });
  const confirm = () => screen.getByText('ZATWIERDŹ').closest('button') as HTMLButtonElement;

  it('ekran aktywacji: nagłówek, specyfikacja i status STOI W POKOJU HAKERA', () => {
    setup();
    expect(screen.getByText('//DRON: CONDOR MIT63')).toBeTruthy();
    expect(screen.getByText('DOSTARCZENIE ZAKŁÓCACZA NA DACH HOTELU')).toBeTruthy();
    expect(screen.getByText('AKTYWUJ DRONA.')).toBeTruthy();
    expect(screen.getByText(STATUSES.idle)).toBeTruthy();
  });

  it('plan: 4 piny hoteli (bez dzielnicy), zły hotel = critical z failTitle/failText, plan zablokowany', () => {
    const { onDecision, renderArrived } = setup();
    toMap();
    expect(screen.getByText('WSKAŻ HOTEL NA PLANIE MIASTA.')).toBeTruthy();
    for (const l of LOCATIONS) expect(pin(l.number, l.address)).toBeTruthy();
    expect(confirm().disabled).toBe(true);

    fireEvent.click(pin(2, 'GREEN HOTEL'));
    fireEvent.click(confirm());
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision).toHaveBeenCalledWith(
      expect.objectContaining({
        num: 4,
        question: 'WSKAŻ DRONOWI HOTEL',
        optionId: 'hotel_green',
        answer: 'GREEN HOTEL',
        tier: 'critical',
        failTitle: 'ZŁY HOTEL',
        failText: 'Dron poleciał nad inny hotel.'
      })
    );
    // Bez lotu: plan i przycisk zablokowane.
    expect(confirm().disabled).toBe(true);
    expect((pin(3, 'GRAND HOTEL') as HTMLButtonElement).disabled).toBe(true);
    wait(FLIGHT_MS + 500);
    expect(renderArrived).not.toHaveBeenCalled();
  });

  it('odrzucenie B2: bez onDecision, pin zablokowany, kwestia mentora przy planie', () => {
    const { onDecision } = setup();
    toMap();
    fireEvent.click(pin(1, 'BEST HOTEL'));
    fireEvent.click(confirm());
    expect(onDecision).not.toHaveBeenCalled();
    expect(useMissionStore.getState().rejectedAttempts[4]?.map((a) => a.optionId)).toEqual(['hotel_best']);
    expect((pin(1, 'BEST HOTEL') as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText('TO NIE TEN HOTEL. SPRAWDŹ JESZCZE RAZ.')).toBeTruthy();
    expect(confirm().disabled).toBe(true);
  });

  it('dobry hotel: onDecision z optionId, lot, potem część misji z nagłówkiem drona i własnym ZADANIEM', () => {
    const { onDecision, onComplete, renderArrived } = setup();
    toMap();
    fireEvent.click(pin(3, 'GRAND HOTEL'));
    fireEvent.click(confirm());
    expect(onDecision).toHaveBeenCalledWith(expect.objectContaining({ num: 4, optionId: 'hotel_grand', tier: 'ideal' }));
    expect(screen.getByText(STATUSES.flying)).toBeTruthy();
    expect(screen.getByText('LOT DO CELU…')).toBeTruthy();
    expect(renderArrived).not.toHaveBeenCalled();

    wait(FLIGHT_MS + 200);
    expect(renderArrived).toHaveBeenCalled();
    expect(renderArrived.mock.calls.at(-1)![0]).toEqual(
      expect.objectContaining({ locationId: 'hotel_grand', accent: '#ef4444' })
    );
    expect(screen.getByTestId('arrived-location').textContent).toBe('hotel_grand');
    // Nagłówek drona zostaje, ZADANIE ustawia misja, status zastępuje podpis łącza.
    expect(screen.getByText('//DRON: CONDOR MIT63')).toBeTruthy();
    expect(screen.getByText('NAPROWADŹ DRONA NAD SZYB WENTYLACYJNY.')).toBeTruthy();
    expect(screen.queryByText(STATUSES.flying)).toBeNull();
    expect(screen.getAllByText('POŁĄCZENIE Z ODBIORNIKIEM HAKERA').length).toBeGreaterThan(0);

    // Stan części misji przeżywa kolejne rendery klocka; onComplete woła misja.
    fireEvent.click(screen.getByText('KLIK 0'));
    wait(1000);
    expect(screen.getByText('KLIK 1')).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('KONIEC'));
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onDecision).toHaveBeenCalledTimes(1);
  });

  it('grafika planu misji zastępuje plan wektorowy; null zostawia plan wektorowy', () => {
    const { unmount } = render(
      <DroneFlight
        config={config}
        onDecision={vi.fn()}
        accent="#ef4444"
        renderPayload={() => <div>ZAKŁÓCACZ SUN-03</div>}
        renderMapImage={() => <img src="plan.png" alt="" data-testid="city-plan" />}
        renderArrived={() => null}
      />
    );
    toMap();
    expect(screen.getByTestId('city-plan')).toBeTruthy();
    unmount();
    setup();
    toMap();
    expect(document.querySelector('[data-drone-map-image]')).toBeNull();
  });
});
