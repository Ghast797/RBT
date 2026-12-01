// Labirynt wentylacji M6 (etap 6 i ucieczka w etapie 8): plansza z pól i sterowanie.
// `useMazeRunner` trzyma pozycję drona (zwykły useState — komponent żyje w AppHost), przyjmuje ruch
// strzałkami/WASD (tylko gdy aplikacja jest widoczna) i klik w sąsiednie pole; ściany blokują.
// Ruch jest natychmiastowy: stan zmienia się od razu, a dron dojeżdża krótką animacją (bez blokowania wejścia).
// `MazeBoard` rysuje siatkę w SVG skalowanym do dostępnego miejsca. Logika: mazeLogic.ts.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useIsActiveApp } from '../../../engine/components/SideMonitor';
import type { MazeGrid } from './types';
import {
  canMove,
  isAdjacent,
  isOpen,
  keyToDir,
  mazeSize,
  sameCell,
  stepCell,
  type MazeCell,
  type MazeDir,
  type MazeRoute
} from './mazeLogic';

/** Bok pola w jednostkach SVG. */
const CELL = 10;
/** Kolor celu (punkt docelowy trasy). */
const GOAL = '#00ff66';

export interface MazeRunner {
  pos: MazeCell;
  moveDir: (dir: MazeDir) => void;
  moveTo: (cell: MazeCell) => void;
}

/**
 * Pozycja drona na trasie `route`. `enabled` = przyjmuje ruch (klawiatura dodatkowo tylko w widocznej aplikacji).
 * `onReach` raz, gdy dron stanie na `route.to`.
 */
export function useMazeRunner(grid: MazeGrid, route: MazeRoute, enabled: boolean, onReach: () => void): MazeRunner {
  const [pos, setPos] = useState<MazeCell>(route.from);
  const posRef = useRef(pos);
  const reachedRef = useRef(sameCell(route.from, route.to));
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const onReachRef = useRef(onReach);
  onReachRef.current = onReach;
  const goal = route.to;

  const moveTo = useCallback(
    (next: MazeCell) => {
      if (!enabledRef.current || reachedRef.current) return;
      if (!canMove(grid, posRef.current, next)) return;
      posRef.current = next;
      setPos(next);
      if (sameCell(next, goal)) {
        reachedRef.current = true;
        onReachRef.current();
      }
    },
    [grid, goal]
  );

  const moveDir = useCallback((dir: MazeDir) => moveTo(stepCell(grid, posRef.current, dir)), [grid, moveTo]);

  // Klawiatura: tylko w aktywnej (widocznej) aplikacji; strzałki nie przewijają strony. Przytrzymanie
  // klawisza powtarza ruch (autopowtarzanie przeglądarki).
  const isActive = useIsActiveApp();
  useEffect(() => {
    if (!enabled || !isActive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
      const dir = keyToDir(e.key);
      if (!dir) return;
      e.preventDefault();
      moveDir(dir);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled, isActive, moveDir]);

  return { pos, moveDir, moveTo };
}

/** Dron z góry w małej skali (środek w 0,0). */
const MazeDrone: React.FC<{ accent: string }> = ({ accent }) => (
  <g>
    {[
      [-2.6, -2.6],
      [2.6, -2.6],
      [-2.6, 2.6],
      [2.6, 2.6]
    ].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <line x1={0} y1={0} x2={x} y2={y} stroke={accent} strokeWidth={0.7} />
        <circle cx={x} cy={y} r={1.6} fill="#07131d" stroke={accent} strokeWidth={0.5} />
      </g>
    ))}
    <rect x={-1.6} y={-1.6} width={3.2} height={3.2} rx={0.8} fill="#07131d" stroke={accent} strokeWidth={0.6} />
    <circle r={0.7} fill={accent} />
  </g>
);

export interface MazeBoardProps {
  grid: MazeGrid;
  route: MazeRoute;
  pos: MazeCell;
  accent: string;
  /** Klik w pole (ruch o jedno pole); brak = plansza zablokowana. */
  onCellClick?: (cell: MazeCell) => void;
  /** Plansza zablokowana po porażce (czerwony nalot). */
  failed?: boolean;
}

/** Plansza labiryntu wypełniająca rodzica (SVG skalowane z zachowaniem proporcji). */
export const MazeBoard: React.FC<MazeBoardProps> = ({ grid, route, pos, accent, onCellClick, failed = false }) => {
  const { rows, cols } = mazeSize(grid);
  const width = cols * CELL;
  const height = rows * CELL;
  const interactive = !!onCellClick;

  const cells: React.ReactNode[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cell = { row, col };
      const x = col * CELL;
      const y = row * CELL;
      const key = `${row}-${col}`;
      if (!isOpen(grid, cell)) {
        cells.push(
          <rect key={key} x={x} y={y} width={CELL} height={CELL} fill="#03060a" stroke="#0b141d" strokeWidth={0.4} />
        );
        continue;
      }
      const reachable = interactive && isAdjacent(pos, cell);
      cells.push(
        <g
          key={key}
          data-testid={`maze-cell-${row}-${col}`}
          onClick={interactive ? () => onCellClick!(cell) : undefined}
          className={reachable ? 'cursor-pointer' : undefined}
        >
          <rect x={x} y={y} width={CELL} height={CELL} fill="#33475a" />
          {/* blacha kanału: poprzeczne łączenia */}
          <line x1={x + 0.6} y1={y + 3.3} x2={x + CELL - 0.6} y2={y + 3.3} stroke="#4a6075" strokeWidth={0.4} />
          <line x1={x + 0.6} y1={y + 6.6} x2={x + CELL - 0.6} y2={y + 6.6} stroke="#4a6075" strokeWidth={0.4} />
          {reachable && (
            <rect
              x={x + 0.6}
              y={y + 0.6}
              width={CELL - 1.2}
              height={CELL - 1.2}
              rx={1}
              fill={`${accent}22`}
              stroke={accent}
              strokeOpacity={0.6}
              strokeWidth={0.4}
              strokeDasharray="1.2 0.8"
            />
          )}
        </g>
      );
    }
  }

  const goal = route.to;
  const gx = goal.col * CELL + CELL / 2;
  const gy = goal.row * CELL + CELL / 2;
  const sx = route.from.col * CELL + CELL / 2;
  const sy = route.from.row * CELL + CELL / 2;

  return (
    <div className="relative w-full h-full min-h-0 rounded-lg overflow-hidden border border-gray-800 bg-[#05090f]">
      <svg
        viewBox={`-2 -2 ${width + 4} ${height + 4}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full select-none"
        role="group"
        aria-label="Labirynt kanałów wentylacji"
      >
        {cells}
        {/* start trasy: przygaszony znacznik */}
        <circle cx={sx} cy={sy} r={3.2} fill="none" stroke="#94a3b8" strokeOpacity={0.5} strokeWidth={0.5} strokeDasharray="1 1" />
        {/* cel trasy: pulsujący zielony celownik */}
        <g data-testid="maze-goal" data-row={goal.row} data-col={goal.col} pointerEvents="none">
          <rect x={goal.col * CELL + 0.5} y={goal.row * CELL + 0.5} width={CELL - 1} height={CELL - 1} rx={1.2} fill={`${GOAL}26`} stroke={GOAL} strokeWidth={0.6} />
          <circle cx={gx} cy={gy} r={3.4} fill="none" stroke={GOAL} strokeWidth={0.6} className="animate-pulse" />
          <line x1={gx - 4.4} y1={gy} x2={gx - 2.2} y2={gy} stroke={GOAL} strokeWidth={0.5} />
          <line x1={gx + 2.2} y1={gy} x2={gx + 4.4} y2={gy} stroke={GOAL} strokeWidth={0.5} />
          <line x1={gx} y1={gy - 4.4} x2={gx} y2={gy - 2.2} stroke={GOAL} strokeWidth={0.5} />
          <line x1={gx} y1={gy + 2.2} x2={gx} y2={gy + 4.4} stroke={GOAL} strokeWidth={0.5} />
        </g>
        {/* dron: pozycja zmienia się od razu, przesunięcie animuje CSS (≤ 100 ms) */}
        <g
          data-testid="maze-drone"
          data-row={pos.row}
          data-col={pos.col}
          pointerEvents="none"
          style={{
            transform: `translate(${pos.col * CELL + CELL / 2}px, ${pos.row * CELL + CELL / 2}px)`,
            transition: 'transform 90ms linear'
          }}
        >
          <circle r={4.2} fill={accent} opacity={0.12} />
          <MazeDrone accent={accent} />
        </g>
        {failed && <rect x={-2} y={-2} width={width + 4} height={height + 4} fill="#ef4444" opacity={0.18} pointerEvents="none" />}
      </svg>
      <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-20" />
    </div>
  );
};
