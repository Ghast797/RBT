// Labirynt wentylacji M6 — czysta logika (bez UI): punkty końcowe z siatki, ściany, ruch o pole,
// sąsiedztwo dla kliku, odwrócenie dla ucieczki i najkrótsza droga (kalibracja czasu, testy).
// Siatka: `#` ściana, `.` korytarz, `S` wlot (lewa krawędź), `E` punkt nad salą (prawa krawędź).
// Rysuje to `mazeBoard.tsx`; testy: tests/m6-drone.test.tsx.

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

const DELTA: Record<MazeDir, MazeCell> = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 }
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

/** Pole, po którym dron może latać (w siatce i nie ściana). */
export function isOpen(grid: MazeGrid, cell: MazeCell): boolean {
  const line = grid[cell.row];
  if (line === undefined || cell.col < 0 || cell.col >= line.length) return false;
  return line[cell.col] !== '#';
}

/** Pola stykają się bokiem (bez skosów). */
export const isAdjacent = (a: MazeCell, b: MazeCell): boolean =>
  Math.abs(a.row - b.row) + Math.abs(a.col - b.col) === 1;

/** Ruch o jedno pole z `from` na `to`: sąsiednie pole korytarza. */
export const canMove = (grid: MazeGrid, from: MazeCell, to: MazeCell): boolean =>
  isAdjacent(from, to) && isOpen(grid, to);

/** Pole po ruchu w kierunku `dir`; ściana albo krawędź = zostaje na miejscu. */
export function stepCell(grid: MazeGrid, from: MazeCell, dir: MazeDir): MazeCell {
  const next = { row: from.row + DELTA[dir].row, col: from.col + DELTA[dir].col };
  return isOpen(grid, next) ? next : from;
}

/** Sąsiednie pola korytarza (cele kliknięcia myszą). */
export function openNeighbors(grid: MazeGrid, from: MazeCell): MazeCell[] {
  return (Object.keys(DELTA) as MazeDir[])
    .map((dir) => ({ row: from.row + DELTA[dir].row, col: from.col + DELTA[dir].col }))
    .filter((cell) => isOpen(grid, cell));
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

/** Najkrótsza droga (BFS) jako lista kierunków; brak drogi = `null`. */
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
