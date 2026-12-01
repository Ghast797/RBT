// @vitest-environment jsdom
// //DRON M6 (Greeder): czysta logika labiryntu wentylacji i przebieg aplikacji na klocku silnika DroneFlight —
// etap drone_flight (D4 GRAND HOTEL, kamera nad dachem, kratka szybu, labirynt do sali, onComplete) oraz
// drone_escape (labirynt w drugą stronę na czas: koniec czasu = triggerDetection, dotarcie = zamknięcie i onComplete).

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { GreederDroneApp } from '../src/scenarios/mission_06_greeder/minigames/GreederDroneApp';
import { droneConfig, VENT_MAZE, STAGE } from '../src/scenarios/mission_06_greeder/stages';
import {
  canMove,
  isAdjacent,
  keyToDir,
  mazeEndpoints,
  mazeRoute,
  openNeighbors,
  shortestPath,
  stepCell,
  type MazeDir
} from '../src/scenarios/mission_06_greeder/minigames/mazeLogic';
import { FLIGHT_MS } from '../src/engine/blocks/drone';
import { LOADER_MS } from '../src/engine/components/ModuleLoader';
import { ActiveAppProvider } from '../src/engine/components/SideMonitor';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { mission2Definition } from '../src/scenarios/mission_02_carbon_flow';
import type { StageStatus } from '../src/engine/types/mission';

const { vent, escape } = droneConfig;

describe('M6 labirynt wentylacji: czysta logika', () => {
  it('wlot S po lewej, cel E po prawej', () => {
    const { entry, target } = mazeEndpoints(VENT_MAZE);
    expect(entry).toEqual({ row: 3, col: 0 });
    expect(target).toEqual({ row: 5, col: 14 });
  });

  it('ściany i krawędź blokują ruch, korytarz go przepuszcza', () => {
    const { entry } = mazeEndpoints(VENT_MAZE);
    expect(stepCell(VENT_MAZE, entry, 'up')).toEqual(entry); // ściana
    expect(stepCell(VENT_MAZE, entry, 'left')).toEqual(entry); // krawędź siatki
    expect(stepCell(VENT_MAZE, entry, 'right')).toEqual({ row: 3, col: 1 });
    expect(canMove(VENT_MAZE, entry, { row: 3, col: 1 })).toBe(true);
    expect(canMove(VENT_MAZE, entry, { row: 2, col: 0 })).toBe(false); // ściana
    expect(canMove(VENT_MAZE, { row: 1, col: 1 }, { row: 1, col: 3 })).toBe(false); // nie sąsiad
    expect(canMove(VENT_MAZE, { row: 1, col: 1 }, { row: 2, col: 2 })).toBe(false); // skos
  });

  it('sąsiedztwo dla kliku: tylko pola korytarza stykające się bokiem', () => {
    expect(isAdjacent({ row: 1, col: 1 }, { row: 1, col: 2 })).toBe(true);
    expect(isAdjacent({ row: 1, col: 1 }, { row: 2, col: 2 })).toBe(false);
    expect(openNeighbors(VENT_MAZE, { row: 3, col: 1 })).toEqual(
      expect.arrayContaining([
        { row: 2, col: 1 },
        { row: 4, col: 1 },
        { row: 3, col: 0 }
      ])
    );
    expect(openNeighbors(VENT_MAZE, { row: 3, col: 1 })).toHaveLength(3);
  });

  it('klawisze: strzałki i WASD (także wielkie litery), inne nic', () => {
    expect(keyToDir('ArrowUp')).toBe('up');
    expect(keyToDir('s')).toBe('down');
    expect(keyToDir('A')).toBe('left');
    expect(keyToDir('d')).toBe('right');
    expect(keyToDir('Enter')).toBeNull();
  });

  it('odwrócenie trasy dla ucieczki i najkrótsza droga (24 ruchy w obie strony)', () => {
    const forward = mazeRoute(VENT_MAZE);
    const back = mazeRoute(VENT_MAZE, true);
    expect(back.from).toEqual(forward.to);
    expect(back.to).toEqual(forward.from);
    expect(shortestPath(VENT_MAZE, forward.from, forward.to)).toHaveLength(24);
    expect(shortestPath(VENT_MAZE, back.from, back.to)).toHaveLength(24);
  });
});

const ARROWS: Record<MazeDir, string> = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };
const WASD: Record<MazeDir, string> = { up: 'w', down: 's', left: 'a', right: 'd' };

describe('M6 //DRON: przebieg aplikacji', () => {
  let triggerDetection: ReturnType<typeof vi.fn<(title: string, details: string, choiceNum?: number) => void>>;

  beforeEach(() => {
    vi.useFakeTimers();
    useMissionStore.getState().loadMission(mission2Definition);
    triggerDetection = vi.fn<(title: string, details: string, choiceNum?: number) => void>();
    useMissionStore.setState({ triggerDetection });
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  const wait = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
  const button = (text: string) => screen.getByText(text).closest('button') as HTMLButtonElement;
  const drone = () => screen.getByTestId('maze-drone');
  const dronePos = () => ({ row: Number(drone().dataset.row), col: Number(drone().dataset.col) });
  const press = (key: string) => fireEvent.keyDown(window, { key });

  const renderApp = (props: { stage?: StageStatus; onDecision?: () => void; onComplete?: () => void; active?: boolean }) => {
    const { active = true, ...rest } = props;
    const onDecision = rest.onDecision ?? vi.fn();
    const onComplete = rest.onComplete ?? vi.fn();
    const ui = (stage?: StageStatus) => (
      <ActiveAppProvider value={active}>
        <GreederDroneApp config={droneConfig} onDecision={onDecision} onComplete={onComplete} stage={stage} />
      </ActiveAppProvider>
    );
    const r = render(ui(rest.stage));
    return { ...r, rerenderStage: (stage: StageStatus) => r.rerender(ui(stage)) };
  };

  it('aktywacja -> zakłócacz -> GRAND HOTEL (D4) -> kamera -> kratka szybu -> labirynt klawiaturą -> onComplete', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    renderApp({ onDecision, onComplete });

    expect(screen.getByText('AKTYWUJ DRONA.')).toBeTruthy();
    fireEvent.click(screen.getByText('AKTYWUJ'));
    wait(LOADER_MS + 400);
    fireEvent.click(screen.getByText('PRZYGOTUJ DO WYLOTU'));
    const payload = screen.getByTestId('drone-payload');
    expect(payload.textContent).toContain('ZAKŁÓCACZ SUN-03');
    fireEvent.pointerDown(payload, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
    wait(LOADER_MS + 400);

    expect(screen.getByText('WSKAŻ NA PLANIE MIASTA HOTEL, DO KTÓREGO LECI DRON.')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: '3: GRAND HOTEL' }));
    fireEvent.click(button('ZATWIERDŹ'));
    expect(onDecision).toHaveBeenLastCalledWith(expect.objectContaining({ num: 4, optionId: 'hotel_3_grand', tier: 'ideal' }));
    wait(FLIGHT_MS + 200);

    // Kamera
    expect(screen.getByText(vent.tasks.camera)).toBeTruthy();
    fireEvent.click(screen.getByText(vent.cameraLabel));
    expect(screen.getByText(vent.cameraLoader)).toBeTruthy();
    wait(LOADER_MS + 400);
    expect(screen.getByText(vent.tasks.vent)).toBeTruthy();
    expect(screen.getByText(vent.locateTitle)).toBeTruthy();
    expect(screen.getByText(vent.hud.cameraActive)).toBeTruthy();
    expect(screen.getByText(`${vent.hud.batteryPercent}%`)).toBeTruthy();
    expect(screen.getByTestId('roof-clock').textContent).toBe('00:01');
    wait(2000);
    expect(screen.getByTestId('roof-clock').textContent).toBe('00:03');

    // Klik obok kratki: komunikat, bez postępu
    expect(button(vent.enterLabel).disabled).toBe(true);
    fireEvent.click(screen.getByTestId('roof-camera'));
    expect(screen.getByText(vent.wrongSpotHint)).toBeTruthy();
    expect(button(vent.enterLabel).disabled).toBe(true);
    wait(2000);
    expect(screen.queryByText(vent.wrongSpotHint)).toBeNull();

    // Kratka szybu
    fireEvent.click(screen.getByTestId('roof-vent'));
    expect(button(vent.enterLabel).disabled).toBe(false);
    fireEvent.click(button(vent.enterLabel));
    wait(LOADER_MS + 400);
    expect(screen.getByText(vent.inVentText)).toBeTruthy();
    expect(screen.getByText(vent.tasks.manual)).toBeTruthy();
    fireEvent.click(screen.getByText(vent.manualLabel));
    wait(LOADER_MS + 400);

    // Labirynt
    expect(screen.getByText(vent.tasks.maze)).toBeTruthy();
    expect(screen.getByText(vent.controlsHint)).toBeTruthy();
    const { from, to } = mazeRoute(VENT_MAZE);
    expect(dronePos()).toEqual(from);
    press('ArrowUp'); // ściana
    expect(dronePos()).toEqual(from);
    // Klik w sąsiednie pole korytarza i z powrotem
    fireEvent.click(screen.getByTestId('maze-cell-3-1'));
    expect(dronePos()).toEqual({ row: 3, col: 1 });
    fireEvent.click(screen.getByTestId('maze-cell-1-1')); // nie sąsiad
    expect(dronePos()).toEqual({ row: 3, col: 1 });
    fireEvent.click(screen.getByTestId('maze-cell-3-0'));
    expect(dronePos()).toEqual(from);

    const path = shortestPath(VENT_MAZE, from, to)!;
    const arrow = fireEvent.keyDown(window, { key: ARROWS[path[0]] });
    expect(arrow).toBe(false); // preventDefault: strzałki nie przewijają strony
    path.slice(1).forEach((dir) => press(ARROWS[dir]));
    expect(dronePos()).toEqual(to);
    expect(screen.getByText(vent.doneText)).toBeTruthy();
    expect(screen.getByText(vent.tasks.done)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    wait(1600);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(triggerDetection).not.toHaveBeenCalled();
  });

  it('klawiatura nie działa, gdy aplikacja jest ukryta (okno zamknięte)', () => {
    // Ucieczka od razu na planszy; aplikacja niewidoczna.
    renderApp({ stage: { id: STAGE.droneEscape, ready: true, completed: false }, active: false });
    fireEvent.click(screen.getByText(escape.startLabel));
    wait(LOADER_MS + 400);
    const { from } = mazeRoute(VENT_MAZE, true);
    press('ArrowLeft');
    press('a');
    expect(dronePos()).toEqual(from);
    // Licznik biegnie także przy ukrytym oknie.
    wait(escape.timeLimitSec * 1000 + 300);
    expect(triggerDetection).toHaveBeenCalledTimes(1);
  });

  it('ucieczka: koniec czasu -> triggerDetection, plansza zablokowana, bez onComplete', () => {
    const onComplete = vi.fn();
    renderApp({ stage: { id: STAGE.droneEscape, ready: true, completed: false }, onComplete });

    expect(screen.getByText(escape.alertTitle)).toBeTruthy();
    expect(screen.getByText(escape.alertText)).toBeTruthy();
    fireEvent.click(screen.getByText(escape.startLabel));
    wait(LOADER_MS + 400);

    expect(screen.getByText(escape.task)).toBeTruthy();
    expect(screen.getByTestId('escape-timer').textContent).toContain(`${escape.timerLabel} 00:49`);
    wait(10_000);
    expect(screen.getByTestId('escape-timer').textContent).toContain('00:39');
    wait(38_000);
    expect(triggerDetection).not.toHaveBeenCalled();
    wait(1500);
    expect(triggerDetection).toHaveBeenCalledTimes(1);
    expect(triggerDetection).toHaveBeenCalledWith(escape.detection.title, escape.detection.details);
    expect(screen.getByTestId('escape-timer').textContent).toContain('00:00');

    const before = dronePos();
    press('ArrowLeft');
    expect(dronePos()).toEqual(before);
    wait(5000);
    expect(triggerDetection).toHaveBeenCalledTimes(1);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('ucieczka: czekanie przed odblokowaniem, przejście WASD -> sukces -> WYŁĄCZ APLIKACJĘ DRONA -> onComplete', () => {
    const onComplete = vi.fn();
    const { rerenderStage } = renderApp({ stage: { id: STAGE.droneEscape, ready: false, completed: false }, onComplete });

    // Etap jeszcze nieodblokowany: dron czeka nad salą.
    expect(screen.getByText(vent.doneText)).toBeTruthy();
    expect(screen.getByText(vent.tasks.done)).toBeTruthy();
    expect(screen.queryByText(escape.alertTitle)).toBeNull();

    rerenderStage({ id: STAGE.droneEscape, ready: true, completed: false });
    fireEvent.click(screen.getByText(escape.startLabel));
    wait(LOADER_MS + 400);

    const { from, to } = mazeRoute(VENT_MAZE, true);
    expect(dronePos()).toEqual(from);
    wait(20_000); // połowa czasu na myślenie
    shortestPath(VENT_MAZE, from, to)!.forEach((dir) => press(WASD[dir]));

    expect(screen.getByText(escape.successText)).toBeTruthy();
    expect(screen.getByText(escape.returnText)).toBeTruthy();
    expect(screen.getByText(escape.successTask)).toBeTruthy();
    wait(60_000);
    expect(triggerDetection).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText(escape.closeLabel));
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Etap zaliczony: ten sam ekran sukcesu.
    rerenderStage({ id: STAGE.droneEscape, ready: true, completed: true });
    expect(screen.getByText(escape.successText)).toBeTruthy();
  });

  it('etap ucieczki zaliczony przy świeżym montażu: ekran sukcesu', () => {
    renderApp({ stage: { id: STAGE.droneEscape, ready: true, completed: true } });
    expect(screen.getByText(escape.successText)).toBeTruthy();
    expect(screen.getByText(escape.closeLabel)).toBeTruthy();
  });
});
