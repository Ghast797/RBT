// Labirynt wentylacji M6 — czysta logika (bez UI): siatka, geometria ścian, płynny lot drona z kolizjami,
// odwrócenie trasy dla ucieczki i najkrótsza droga (kalibracja czasu, testy).
// Siatka jak w VR (cienkie ściany, szerokie korytarze): wiersze i kolumny o parzystym indeksie to linie ścian
// (grubość `MAZE_WALL`), o nieparzystym — komory korytarza (`MAZE_CELL`). `#` ściana, `.` przejście,
// `S` komora wlotu (lewa strona), `E` komora nad salą (prawa strona). Rysuje to `mazeBoard.tsx`;
// testy: tests/m6-drone.test.tsx.

import type { MazeGrid } from './types';

export interface MazeCell {
  row: number;
  col: number;
}

export type MazeDir = 'up' | 'down' | 'left' | 'right';

/** Trasa przez labirynt: skąd startuje dron i dokąd ma dolecieć. */
export interface MazeRoute {
  from: MazeCell;
  to: MazeCell;
}

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Szerokość komory korytarza (jednostki planszy). */
export const MAZE_CELL = 10;
/** Grubość ściany. */
export const MAZE_WALL = 2.5;
/** Połowa boku drona (pudełko kolizji); korytarz zostawia luz na zakręty. */
export const DRONE_HALF = 3;
/** Prędkość lotu (jednostki planszy na sekundę). */
export const DRONE_SPEED = 34;
/** Jak daleko w bok lot „wsuwa” drona w boczny korytarz, gdy gracz skręca odrobinę za wcześnie lub za późno. */
const CORNER_ASSIST = 4;
/** Najdłuższy krok kolizji (żeby dron nie przeskoczył cienkiej ściany przy dużym `dt`). */
const SUBSTEP = 1;
const EPS = 1e-6;

const DELTA: Record<MazeDir, MazeCell> = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 }
};

export const DIR_VECTOR: Record<MazeDir, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

export const mazeSize = (grid: MazeGrid): { rows: number; cols: number } => ({
  rows: grid.length,
  cols: grid.reduce((max, row) => Math.max(max, row.length), 0)
});

/** Pierwsze pole z danym znakiem (wiersz po wierszu). Brak = błąd danych. */
function findCell(grid: MazeGrid, mark: string): MazeCell {
  for (let row = 0; row < grid.length; row++) {
    const col = grid[row].indexOf(mark);
    if (col >= 0) return { row, col };
  }
  throw new Error(`Labirynt bez pola „${mark}” (niespójne dane)`);
}

/** Wlot (`S`) i punkt nad salą (`E`). */
export const mazeEndpoints = (grid: MazeGrid): { entry: MazeCell; target: MazeCell } => ({
  entry: findCell(grid, 'S'),
  target: findCell(grid, 'E')
});

/** Trasa: etap 6 od wlotu do sali, ucieczka (`reversed`) od sali do wlotu. */
export function mazeRoute(grid: MazeGrid, reversed = false): MazeRoute {
  const { entry, target } = mazeEndpoints(grid);
  return reversed ? { from: target, to: entry } : { from: entry, to: target };
}

export const sameCell = (a: MazeCell, b: MazeCell): boolean => a.row === b.row && a.col === b.col;

/** Pole przejścia (w siatce i nie ściana). */
export function isOpen(grid: MazeGrid, cell: MazeCell): boolean {
  const line = grid[cell.row];
  if (line === undefined || cell.col < 0 || cell.col >= line.length) return false;
  return line[cell.col] !== '#';
}

/** Pole po kroku w kierunku `dir` po siatce; ściana albo krawędź = zostaje na miejscu (BFS, testy). */
export function stepCell(grid: MazeGrid, from: MazeCell, dir: MazeDir): MazeCell {
  const next = { row: from.row + DELTA[dir].row, col: from.col + DELTA[dir].col };
  return isOpen(grid, next) ? next : from;
}

/** Klawisz → kierunek: strzałki i WASD (wielkość liter bez znaczenia); inny klawisz = `null`. */
export function keyToDir(key: string): MazeDir | null {
  switch (key) {
    case 'ArrowUp':
    case 'w':
    case 'W':
      return 'up';
    case 'ArrowDown':
    case 's':
    case 'S':
      return 'down';
    case 'ArrowLeft':
    case 'a':
    case 'A':
      return 'left';
    case 'ArrowRight':
    case 'd':
    case 'D':
      return 'right';
    default:
      return null;
  }
}

/** Najkrótsza droga po siatce (BFS) jako lista kroków; komora to 2 kroki. Brak drogi = `null`. */
export function shortestPath(grid: MazeGrid, from: MazeCell, to: MazeCell): MazeDir[] | null {
  const key = (c: MazeCell) => `${c.row},${c.col}`;
  const prev = new Map<string, { cell: MazeCell; dir: MazeDir } | null>([[key(from), null]]);
  const queue: MazeCell[] = [from];
  while (queue.length > 0) {
    const cell = queue.shift()!;
    if (sameCell(cell, to)) {
      const dirs: MazeDir[] = [];
      let step = prev.get(key(cell));
      while (step) {
        dirs.unshift(step.dir);
        step = prev.get(key(step.cell));
      }
      return dirs;
    }
    for (const dir of Object.keys(DELTA) as MazeDir[]) {
      const next = stepCell(grid, cell, dir);
      if (sameCell(next, cell) || prev.has(key(next))) continue;
      prev.set(key(next), { cell, dir });
      queue.push(next);
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Geometria i lot
// ---------------------------------------------------------------------------

/** Początek linii/komory o indeksie `i` (parzysty = ściana, nieparzysty = komora). */
const offset = (i: number): number => Math.floor(i / 2) * (MAZE_CELL + MAZE_WALL) + (i % 2 ? MAZE_WALL : 0);
const span = (i: number): number => (i % 2 ? MAZE_CELL : MAZE_WALL);

export interface MazeLayout {
  width: number;
  height: number;
  /** Prostokąty ścian (sąsiednie `#` w wierszu złączone). */
  walls: Rect[];
}

export const cellRect = (cell: MazeCell): Rect => ({
  x: offset(cell.col),
  y: offset(cell.row),
  w: span(cell.col),
  h: span(cell.row)
});

export const cellCenter = (cell: MazeCell): Point => {
  const r = cellRect(cell);
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
};

/** Narożnik siatki (parzysty wiersz i kolumna) bez żadnej ściany obok — w VR go nie ma, więc nie ma bryły. */
function isLonePost(grid: MazeGrid, cell: MazeCell): boolean {
  if (cell.row % 2 !== 0 || cell.col % 2 !== 0) return false;
  return (Object.values(DELTA) as MazeCell[]).every((d) => {
    const n = { row: cell.row + d.row, col: cell.col + d.col };
    const line = grid[n.row];
    return line !== undefined && n.col >= 0 && n.col < line.length && isOpen(grid, n);
  });
}

/** Bryła ściany na planszy (ściana z siatki bez samotnych słupków). */
const isSolid = (grid: MazeGrid, cell: MazeCell): boolean => !isOpen(grid, cell) && !isLonePost(grid, cell);

export function mazeLayout(grid: MazeGrid): MazeLayout {
  const { rows, cols } = mazeSize(grid);
  const walls: Rect[] = [];
  for (let row = 0; row < rows; row++) {
    let col = 0;
    while (col < cols) {
      if (!isSolid(grid, { row, col })) {
        col++;
        continue;
      }
      const start = col;
      while (col < cols && isSolid(grid, { row, col })) col++;
      const a = cellRect({ row, col: start });
      const b = cellRect({ row, col: col - 1 });
      walls.push({ x: a.x, y: a.y, w: b.x + b.w - a.x, h: a.h });
    }
  }
  return { width: offset(cols - 1) + span(cols - 1), height: offset(rows - 1) + span(rows - 1), walls };
}

/** Dron (pudełko `DRONE_HALF`) w punkcie `p` nie dotyka ściany ani krawędzi planszy. */
export function isFree(layout: MazeLayout, p: Point): boolean {
  const l = p.x - DRONE_HALF;
  const r = p.x + DRONE_HALF;
  const t = p.y - DRONE_HALF;
  const b = p.y + DRONE_HALF;
  if (l < -EPS || t < -EPS || r > layout.width + EPS || b > layout.height + EPS) return false;
  return layout.walls.every((w) => r <= w.x + EPS || l >= w.x + w.w - EPS || b <= w.y + EPS || t >= w.y + w.h - EPS);
}

/** Ruch o `d` wzdłuż jednej osi; przy ścianie próbuje wsunąć drona w boczny korytarz (luz na zakręt). */
function moveAxis(layout: MazeLayout, p: Point, axis: 'x' | 'y', d: number, assist: boolean): Point {
  if (d === 0) return p;
  const moved = { ...p, [axis]: p[axis] + d };
  if (isFree(layout, moved)) return moved;
  // Dosunięcie do ściany: najdłuższy wolny ułamek kroku.
  let reach = p;
  for (let part = d / 2, k = 0; k < 4; part /= 2, k++) {
    const probe = { ...reach, [axis]: reach[axis] + part };
    if (isFree(layout, probe)) reach = probe;
  }
  if (!assist) return reach;
  const side: 'x' | 'y' = axis === 'x' ? 'y' : 'x';
  const step = Math.abs(d);
  for (let off = 0.5; off <= CORNER_ASSIST; off += 0.5) {
    for (const sign of [-1, 1]) {
      const shifted = { ...p, [side]: p[side] + sign * off };
      if (!isFree(layout, shifted)) continue;
      if (!isFree(layout, { ...shifted, [axis]: shifted[axis] + d })) continue;
      const nudged = { ...p, [side]: p[side] + sign * Math.min(step, off) };
      return isFree(layout, nudged) ? nudged : reach;
    }
  }
  return reach;
}

/**
 * Lot o `dist` w kierunku `dir` (wektor jednostkowy albo zero) z kolizjami: osie osobno, więc dron
 * ślizga się wzdłuż ściany; lot w jednej osi dostaje pomoc na zakrętach.
 */
export function flyStep(layout: MazeLayout, from: Point, dir: Point, dist: number): Point {
  if (dist <= 0 || (dir.x === 0 && dir.y === 0)) return from;
  const steps = Math.max(1, Math.ceil(dist / SUBSTEP));
  const each = dist / steps;
  const straight = dir.x === 0 || dir.y === 0;
  let p = from;
  for (let i = 0; i < steps; i++) {
    p = moveAxis(layout, p, 'x', dir.x * each, straight);
    p = moveAxis(layout, p, 'y', dir.y * each, straight);
  }
  return p;
}

/** Wektor jednostkowy z wciśniętych kierunków (skos znormalizowany); brak = zero. */
export function dirsToVector(dirs: Iterable<MazeDir>): Point {
  let x = 0;
  let y = 0;
  for (const d of dirs) {
    x += DIR_VECTOR[d].x;
    y += DIR_VECTOR[d].y;
  }
  const len = Math.hypot(x, y);
  return len === 0 ? { x: 0, y: 0 } : { x: x / len, y: y / len };
}

/** Kierunek do punktu `to` (lot za kursorem); blisko celu = zero, żeby dron nie drgał. */
export function vectorTo(from: Point, to: Point, deadZone = 1): Point {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  return len <= deadZone ? { x: 0, y: 0 } : { x: dx / len, y: dy / len };
}

/** Środek drona jest w komorze `cell` (dolot do celu). */
export function insideCell(p: Point, cell: MazeCell): boolean {
  const r = cellRect(cell);
  return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}
