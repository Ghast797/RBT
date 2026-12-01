// @vitest-environment jsdom
// //DRON M6 (Greeder): czysta logika labiryntu wentylacji i przebieg aplikacji na klocku silnika DroneFlight —
// etap drone_flight (D4 GRAND HOTEL, kamera nad dachem, kratka szybu, labirynt do sali, onComplete) oraz
// drone_escape (labirynt w drugą stronę na czas: koniec czasu = triggerDetection, dotarcie = zamknięcie i onComplete).

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { GreederDroneApp } from '../src/scenarios/mission_06_greeder/minigames/GreederDroneApp';
import { droneConfig, VENT_MAZE, STAGE } from '../src/scenarios/mission_06_greeder/stages';
import {
  DRONE_HALF,
  DRONE_SPEED,
  MAZE_WALL,
  cellCenter,
  cellRect,
  dirsToVector,
  flyStep,
  insideCell,
  isFree,
  keyToDir,
  mazeEndpoints,
  mazeLayout,
  mazeRoute,
  shortestPath,
  stepCell,
  vectorTo,
  type MazeCell,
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
  const layout = mazeLayout(VENT_MAZE);

  it('wlot S po lewej, cel E po prawej; plansza z cienkich ścian i szerokich komór', () => {
    const { entry, target } = mazeEndpoints(VENT_MAZE);
    expect(entry).toEqual({ row: 15, col: 1 });
    expect(target).toEqual({ row: 1, col: 23 });
    expect(layout.width).toBeCloseTo(152.5);
    expect(layout.height).toBeCloseTo(102.5);
    expect(cellRect({ row: 0, col: 0 })).toEqual({ x: 0, y: 0, w: MAZE_WALL, h: MAZE_WALL });
    expect(cellCenter(entry)).toEqual({ x: 7.5, y: 95 });
  });

  it('siatka: ściany i krawędź blokują krok, przejście go przepuszcza', () => {
    const { entry } = mazeEndpoints(VENT_MAZE);
    expect(stepCell(VENT_MAZE, entry, 'left')).toEqual(entry); // ściana zewnętrzna
    expect(stepCell(VENT_MAZE, entry, 'up')).toEqual(entry); // ściana
    expect(stepCell(VENT_MAZE, entry, 'right')).toEqual({ row: 15, col: 2 });
  });

  it('lot: ściana zatrzymuje drona przy krawędzi, korytarz go przepuszcza', () => {
    const start = cellCenter(mazeEndpoints(VENT_MAZE).entry);
    expect(isFree(layout, start)).toBe(true);
    const left = flyStep(layout, start, { x: -1, y: 0 }, 20);
    expect(left.x).toBeCloseTo(MAZE_WALL + DRONE_HALF);
    expect(left.y).toBe(start.y);
    const up = flyStep(layout, start, { x: 0, y: -1 }, 20);
    expect(up.y).toBeCloseTo(cellRect({ row: 14, col: 1 }).y + MAZE_WALL + DRONE_HALF);
    const right = flyStep(layout, start, { x: 1, y: 0 }, 25);
    expect(right.x).toBeCloseTo(cellRect({ row: 15, col: 4 }).x - DRONE_HALF);
    const shortHop = flyStep(layout, start, { x: 1, y: 0 }, 5);
    expect(shortHop.x).toBeCloseTo(start.x + 5);
  });

  it('lot: na zakręcie dron sam wsuwa się w boczny korytarz (luz kilku jednostek)', () => {
    // Pionowy korytarz (13,3)–(15,3) skręca w lewo (do wlotu) w komorze (15,3). Dron jest jeszcze 4 jednostki
    // za wysoko (w przejściu (14,3)), więc lot w lewo uderza w ścianę (14,2) — pomoc zsuwa go w dół i dron leci dalej.
    const c = cellCenter({ row: 15, col: 3 });
    const early = { x: c.x, y: c.y - 4 };
    expect(isFree(layout, early)).toBe(true);
    expect(flyStep(layout, early, { x: -1, y: 0 }, 0)).toEqual(early);
    let p = early;
    for (let i = 0; i < 20; i++) p = flyStep(layout, p, { x: -1, y: 0 }, 1);
    expect(p.x).toBeLessThan(c.x - 10);
    expect(p.y).toBeGreaterThan(c.y - 2.5);
  });

  it('kierunki: klawisze, skos znormalizowany, lot za kursorem ze strefą martwą', () => {
    expect(keyToDir('ArrowUp')).toBe('up');
    expect(keyToDir('s')).toBe('down');
    expect(keyToDir('A')).toBe('left');
    expect(keyToDir('d')).toBe('right');
    expect(keyToDir('Enter')).toBeNull();
    const diag = dirsToVector(['up', 'right']);
    expect(Math.hypot(diag.x, diag.y)).toBeCloseTo(1);
    expect(dirsToVector(['left', 'right'])).toEqual({ x: 0, y: 0 });
    expect(vectorTo({ x: 0, y: 0 }, { x: 0, y: 5 })).toEqual({ x: 0, y: 1 });
    expect(vectorTo({ x: 0, y: 0 }, { x: 0.5, y: 0 })).toEqual({ x: 0, y: 0 });
    expect(insideCell(cellCenter({ row: 1, col: 23 }), { row: 1, col: 23 })).toBe(true);
  });

  it('odwrócenie trasy dla ucieczki; najkrótsza droga 36 komór w obie strony (kalibracja czasu)', () => {
    const forward = mazeRoute(VENT_MAZE);
    const back = mazeRoute(VENT_MAZE, true);
    expect(back.from).toEqual(forward.to);
    expect(back.to).toEqual(forward.from);
    expect(shortestPath(VENT_MAZE, forward.from, forward.to)).toHaveLength(72);
    expect(shortestPath(VENT_MAZE, back.from, back.to)).toHaveLength(72);
    // Sam lot najkrótszą drogą: 36 komór po 12,5 jednostki ≈ 13 s przy DRONE_SPEED — reszta limitu 00:49
    // to czas na szukanie drogi i ślepe zaułki.
    expect((36 * 12.5) / DRONE_SPEED).toBeLessThan(escape.timeLimitSec / 3);
  });
});

const ARROWS: Record<MazeDir, string> = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };
const WASD: Record<MazeDir, string> = { up: 'w', down: 's', left: 'a', right: 'd' };

// Lot płynny = setki taktów fake timers; pod obciążeniem pełnego zestawu domyślne 5 s nie wystarcza.
describe('M6 //DRON: przebieg aplikacji', { timeout: 20_000 }, () => {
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
  const dronePt = () => ({ x: Number(drone().dataset.x), y: Number(drone().dataset.y) });
  const DELTA: Record<MazeDir, MazeCell> = {
    up: { row: -1, col: 0 },
    down: { row: 1, col: 0 },
    left: { row: 0, col: -1 },
    right: { row: 0, col: 1 }
  };
  /** Przytrzymuje klawisz `ms` milisekund (takty lotu po 16 ms). */
  const hold = (key: string, ms: number) => {
    fireEvent.keyDown(window, { key });
    wait(ms);
    fireEvent.keyUp(window, { key });
  };
  /**
   * Lot najkrótszą drogą: każdy prosty odcinek to przytrzymany klawisz, puszczony, gdy środek drona minie
   * środek komory zakrętu (jak gracz). Kończy, gdy `done()` (ekran po dolocie).
   */
  const flyRoute = (from: MazeCell, to: MazeCell, keys: Record<MazeDir, string>, done: () => boolean) => {
    const path = shortestPath(VENT_MAZE, from, to)!;
    let cell = from;
    let i = 0;
    while (i < path.length && !done()) {
      const dir = path[i];
      let n = 0;
      while (path[i + n] === dir) n++;
      i += n;
      cell = { row: cell.row + DELTA[dir].row * n, col: cell.col + DELTA[dir].col * n };
      const target = cellCenter(cell);
      const passed = () => {
        if (done()) return true;
        const p = dronePt();
        return dir === 'right' ? p.x >= target.x - 0.3 : dir === 'left' ? p.x <= target.x + 0.3 : dir === 'down' ? p.y >= target.y - 0.3 : p.y <= target.y + 0.3;
      };
      fireEvent.keyDown(window, { key: keys[dir] });
      for (let guard = 0; guard < 200 && !passed() && !done(); guard++) wait(32);
      fireEvent.keyUp(window, { key: keys[dir] });
    }
  };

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
    const start = cellCenter(from);
    expect(dronePt()).toEqual(start);
    hold('ArrowLeft', 500); // ściana zewnętrzna: dron dolatuje do niej i stoi
    expect(dronePt().x).toBeCloseTo(MAZE_WALL + DRONE_HALF, 1);
    expect(dronePt().y).toBe(start.y);
    hold('ArrowUp', 300); // ściana nad wlotem
    expect(dronePt().y).toBeCloseTo(start.y - 2, 1);
    hold('ArrowDown', 60); // z powrotem ku środkowi komory
    const x0 = dronePt().x;
    const y0 = dronePt().y;
    const arrow = fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(arrow).toBe(false); // preventDefault: strzałki nie przewijają strony
    wait(160);
    fireEvent.keyUp(window, { key: 'ArrowRight' });
    expect(dronePt().x).toBeGreaterThan(x0 + 3); // lot płynny: przesunięcie zależy od czasu, nie od kroku
    expect(dronePt().y).toBe(y0);
    wait(500);
    const stopped = dronePt();
    wait(500);
    expect(dronePt()).toEqual(stopped); // puszczony klawisz = dron stoi
    hold('ArrowLeft', 200); // z powrotem do wlotu (bez znaczenia dla trasy)

    flyRoute(from, to, ARROWS, () => screen.queryByText(vent.doneText) !== null);
    expect(insideCell(dronePt(), to)).toBe(true);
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
    hold('ArrowUp', 400);
    hold('w', 400);
    expect(dronePt()).toEqual(cellCenter(from));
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

    const before = dronePt();
    hold('ArrowLeft', 400);
    expect(dronePt()).toEqual(before);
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
    expect(dronePt()).toEqual(cellCenter(from));
    wait(20_000); // połowa czasu na myślenie
    flyRoute(from, to, WASD, () => screen.queryByText(escape.successText) !== null);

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

  it('mysz: przytrzymany przycisk na planszy prowadzi drona w stronę kursora, puszczenie zatrzymuje', () => {
    renderApp({ stage: { id: STAGE.droneEscape, ready: true, completed: false } });
    fireEvent.click(screen.getByText(escape.startLabel));
    wait(LOADER_MS + 400);
    const { from } = mazeRoute(VENT_MAZE, true);
    const start = cellCenter(from);
    // Plansza 4× większa od viewBox (margines 4 jednostki): punkt planszy (x, y) = ekran (4(x + 4), 4(y + 4)).
    const board = screen.getByTestId('maze-board');
    const L = mazeLayout(VENT_MAZE);
    board.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: (L.width + 8) * 4, height: (L.height + 8) * 4, right: 0, bottom: 0, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    const screenOf = (c: MazeCell) => ({ clientX: (cellCenter(c).x + 4) * 4, clientY: (cellCenter(c).y + 4) * 4 });
    // Komora pod startem (E = (1,23), w dół korytarz do (3,23))
    fireEvent.pointerDown(board, { pointerId: 5, button: 0, ...screenOf({ row: 3, col: 23 }) });
    wait(1200);
    expect(Math.abs(dronePt().y - cellCenter({ row: 3, col: 23 }).y)).toBeLessThanOrEqual(1.1);
    expect(dronePt().x).toBeCloseTo(start.x, 5);
    fireEvent.pointerUp(board, { pointerId: 5, ...screenOf({ row: 3, col: 23 }) });
    const p = dronePt();
    fireEvent.pointerMove(board, { pointerId: 5, ...screenOf({ row: 7, col: 23 }) });
    wait(800);
    expect(dronePt()).toEqual(p);
  });

  it('etap ucieczki zaliczony przy świeżym montażu: ekran sukcesu', () => {
    renderApp({ stage: { id: STAGE.droneEscape, ready: true, completed: true } });
    expect(screen.getByText(escape.successText)).toBeTruthy();
    expect(screen.getByText(escape.closeLabel)).toBeTruthy();
  });
});
