// Labirynt wentylacji M6 (etap 6 i ucieczka w etapie 8): plansza jak w VR (cienkie ściany, ślepe zaułki)
// i płynny lot drona. `useMazeFlight` trzyma pozycję drona (zwykły useState — komponent żyje w AppHost):
// przytrzymane strzałki/WASD (tylko gdy aplikacja jest widoczna) albo przytrzymany przycisk myszy na planszy
// (dron leci w stronę kursora); ściany zatrzymują, na zakrętach lot lekko pomaga. Logika: mazeLogic.ts.

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useIsActiveApp } from '../../../engine/components/SideMonitor';
import type { MazeGrid } from './types';
import {
  DRONE_SPEED,
  cellCenter,
  cellRect,
  dirsToVector,
  flyStep,
  insideCell,
  keyToDir,
  mazeLayout,
  vectorTo,
  type MazeDir,
  type MazeLayout,
  type MazeRoute,
  type Point
} from './mazeLogic';

/** Takt lotu (ms). */
const TICK_MS = 16;
/** Najdłuższy krok czasu w jednym takcie (zacięcie karty nie przerzuca drona). */
const MAX_DT_MS = 50;
/** Kolor celu (punkt docelowy trasy). */
const GOAL = '#00ff66';
/** Ściany kanałów: turkus jak w VR. */
const WALL_TOP = '#14b8a6';
const WALL_SIDE = '#0d5f58';
/** Margines planszy (strzałka wlotu po lewej). */
const PAD = 4;

export interface MazeFlight {
  pos: Point;
  /** Lot za kursorem: punkt planszy albo `null` (puszczony przycisk). */
  steer: (target: Point | null) => void;
}

/**
 * Pozycja drona na trasie `route`. `enabled` = dron leci (klawiatura dodatkowo tylko w widocznej aplikacji).
 * `onReach` raz, gdy środek drona wleci do komory `route.to`.
 */
export function useMazeFlight(grid: MazeGrid, route: MazeRoute, enabled: boolean, onReach: () => void): MazeFlight {
  const layout = useMemo(() => mazeLayout(grid), [grid]);
  const [pos, setPos] = useState<Point>(() => cellCenter(route.from));
  const posRef = useRef(pos);
  const reachedRef = useRef(insideCell(pos, route.to));
  const keysRef = useRef<Set<MazeDir>>(new Set());
  const steerRef = useRef<Point | null>(null);
  const onReachRef = useRef(onReach);
  onReachRef.current = onReach;
  const goal = route.to;

  // Klawiatura: tylko w aktywnej (widocznej) aplikacji; strzałki nie przewijają strony.
  const isActive = useIsActiveApp();
  useEffect(() => {
    const keys = keysRef.current;
    if (!enabled || !isActive) {
      keys.clear();
      return;
    }
    const onDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
      const dir = keyToDir(e.key);
      if (!dir) return;
      e.preventDefault();
      keys.add(dir);
    };
    const onUp = (e: KeyboardEvent) => {
      const dir = keyToDir(e.key);
      if (dir) keys.delete(dir);
    };
    const clear = () => keys.clear();
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
      keys.clear();
    };
  }, [enabled, isActive]);

  // Pętla lotu: co takt przesuwa drona o prędkość × czas w kierunku klawiszy albo kursora.
  useEffect(() => {
    if (!enabled) {
      steerRef.current = null;
      return;
    }
    let last = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(now - last, MAX_DT_MS) / 1000;
      last = now;
      if (reachedRef.current) return;
      const from = posRef.current;
      const dir =
        keysRef.current.size > 0
          ? dirsToVector(keysRef.current)
          : steerRef.current
            ? vectorTo(from, steerRef.current)
            : null;
      if (!dir) return;
      const next = flyStep(layout, from, dir, DRONE_SPEED * dt);
      if (next.x === from.x && next.y === from.y) return;
      posRef.current = next;
      setPos(next);
      if (insideCell(next, goal)) {
        reachedRef.current = true;
        keysRef.current.clear();
        steerRef.current = null;
        onReachRef.current();
      }
    }, TICK_MS);
    return () => clearInterval(id);
  }, [enabled, layout, goal]);

  const steer = useCallback((target: Point | null) => {
    steerRef.current = target;
  }, []);

  return { pos, steer };
}

/** Dron z góry w małej skali (środek w 0,0). */
const MazeDrone: React.FC<{ accent: string }> = ({ accent }) => (
  <g>
    {[
      [-2.2, -2.2],
      [2.2, -2.2],
      [-2.2, 2.2],
      [2.2, 2.2]
    ].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <line x1={0} y1={0} x2={x} y2={y} stroke={accent} strokeWidth={0.6} />
        <circle cx={x} cy={y} r={1.3} fill="#07131d" stroke={accent} strokeWidth={0.45} />
      </g>
    ))}
    <rect x={-1.3} y={-1.3} width={2.6} height={2.6} rx={0.7} fill="#07131d" stroke={accent} strokeWidth={0.5} />
    <circle r={0.6} fill={accent} />
  </g>
);

/** Ściany (rysowane raz na planszę): cień, bok i jaśniejszy wierzch — namiastka brył z VR. */
const Walls: React.FC<{ layout: MazeLayout }> = React.memo(({ layout }) => (
  <g aria-hidden="true">
    {layout.walls.map((w, i) => (
      <rect key={`s${i}`} x={w.x + 0.9} y={w.y + 1.1} width={w.w} height={w.h} fill="#000" opacity={0.55} />
    ))}
    {layout.walls.map((w, i) => (
      <rect key={`w${i}`} x={w.x} y={w.y} width={w.w} height={w.h} fill={WALL_SIDE} />
    ))}
    {layout.walls.map((w, i) => (
      <rect
        key={`t${i}`}
        x={w.x + 0.25}
        y={w.y + 0.25}
        width={Math.max(0, w.w - 0.5)}
        height={Math.max(0, w.h - 0.9)}
        fill={WALL_TOP}
        opacity={0.85}
      />
    ))}
  </g>
));
Walls.displayName = 'Walls';

export interface MazeBoardProps {
  grid: MazeGrid;
  route: MazeRoute;
  pos: Point;
  accent: string;
  /** Lot za kursorem (przytrzymany przycisk myszy); brak = plansza zablokowana. */
  onSteer?: (target: Point | null) => void;
  /** Plansza zablokowana po porażce (czerwony nalot). */
  failed?: boolean;
}

/** Plansza labiryntu wypełniająca rodzica (SVG skalowane z zachowaniem proporcji). */
export const MazeBoard: React.FC<MazeBoardProps> = ({ grid, route, pos, accent, onSteer, failed = false }) => {
  const layout = useMemo(() => mazeLayout(grid), [grid]);
  const svgRef = useRef<SVGSVGElement>(null);
  const pointerRef = useRef<number | null>(null);
  const vbX = -PAD;
  const vbY = -PAD;
  const vbW = layout.width + PAD * 2;
  const vbH = layout.height + PAD * 2;

  /** Punkt okna → punkt planszy (viewBox z `xMidYMid meet`). */
  const toBoard = (clientX: number, clientY: number): Point | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const r = svg.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return null;
    const scale = Math.min(r.width / vbW, r.height / vbH);
    const ox = r.left + (r.width - vbW * scale) / 2;
    const oy = r.top + (r.height - vbH * scale) / 2;
    return { x: (clientX - ox) / scale + vbX, y: (clientY - oy) / scale + vbY };
  };

  const release = () => {
    pointerRef.current = null;
    onSteer?.(null);
  };

  // Plansza zablokowana (porażka, koniec) albo odmontowanie: dron przestaje lecieć za kursorem.
  useEffect(() => {
    if (!onSteer) pointerRef.current = null;
  }, [onSteer]);

  const from = cellRect(route.from);
  const goal = cellRect(route.to);
  const gc = cellCenter(route.to);
  const entry = cellRect(route.from.col < route.to.col ? route.from : route.to);

  return (
    <div className="relative w-full h-full min-h-0 rounded-lg overflow-hidden border border-gray-800 bg-[#05090f]">
      <svg
        ref={svgRef}
        data-testid="maze-board"
        viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid meet"
        className={`absolute inset-0 w-full h-full select-none ${onSteer ? 'cursor-crosshair' : ''}`}
        style={{ touchAction: 'none' }}
        role="group"
        aria-label="Labirynt kanałów wentylacji"
        onPointerDown={(e) => {
          if (!onSteer || e.button !== 0) return;
          const p = toBoard(e.clientX, e.clientY);
          if (!p) return;
          pointerRef.current = e.pointerId;
          onSteer(p);
          try {
            // Kursor poza planszą nadal steruje, dopóki przycisk jest wciśnięty.
            (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
          } catch {
            // Wskaźnik nieznany przeglądarce (np. zdarzenie syntetyczne) — sterowanie działa bez przechwycenia.
          }
        }}
        onPointerMove={(e) => {
          if (!onSteer || pointerRef.current !== e.pointerId) return;
          const p = toBoard(e.clientX, e.clientY);
          if (p) onSteer(p);
        }}
        onPointerUp={(e) => pointerRef.current === e.pointerId && release()}
        onPointerCancel={(e) => pointerRef.current === e.pointerId && release()}
        onLostPointerCapture={(e) => pointerRef.current === e.pointerId && release()}
      >
        {/* dno kanałów */}
        <rect x={0} y={0} width={layout.width} height={layout.height} fill="#0b1a22" />
        {/* wlot z szybu (lewa krawędź) */}
        <path
          d={`M ${-PAD + 0.6} ${entry.y + entry.h / 2} l 2.4 -2 v 4 Z`}
          fill="#94a3b8"
          opacity={0.7}
          aria-hidden="true"
        />
        {/* start trasy: przygaszony znacznik */}
        <rect
          x={from.x + 1}
          y={from.y + 1}
          width={from.w - 2}
          height={from.h - 2}
          rx={1}
          fill="none"
          stroke="#94a3b8"
          strokeOpacity={0.5}
          strokeWidth={0.4}
          strokeDasharray="1 1"
        />
        {/* cel trasy: pulsujący zielony celownik */}
        <g data-testid="maze-goal" data-row={route.to.row} data-col={route.to.col} pointerEvents="none">
          <rect x={goal.x + 0.5} y={goal.y + 0.5} width={goal.w - 1} height={goal.h - 1} rx={1.2} fill={`${GOAL}26`} stroke={GOAL} strokeWidth={0.5} />
          <circle cx={gc.x} cy={gc.y} r={3} fill="none" stroke={GOAL} strokeWidth={0.5} className="animate-pulse" />
          <line x1={gc.x - 4.2} y1={gc.y} x2={gc.x - 2} y2={gc.y} stroke={GOAL} strokeWidth={0.45} />
          <line x1={gc.x + 2} y1={gc.y} x2={gc.x + 4.2} y2={gc.y} stroke={GOAL} strokeWidth={0.45} />
          <line x1={gc.x} y1={gc.y - 4.2} x2={gc.x} y2={gc.y - 2} stroke={GOAL} strokeWidth={0.45} />
          <line x1={gc.x} y1={gc.y + 2} x2={gc.x} y2={gc.y + 4.2} stroke={GOAL} strokeWidth={0.45} />
        </g>
        <Walls layout={layout} />
        {/* dron: pozycja z pętli lotu (takt 16 ms) */}
        <g
          data-testid="maze-drone"
          data-x={pos.x.toFixed(2)}
          data-y={pos.y.toFixed(2)}
          pointerEvents="none"
          transform={`translate(${pos.x} ${pos.y})`}
        >
          <circle r={5} fill={accent} opacity={0.16} />
          <circle r={3.2} fill={accent} opacity={0.12} />
          <MazeDrone accent={accent} />
        </g>
        {failed && <rect x={vbX} y={vbY} width={vbW} height={vbH} fill="#ef4444" opacity={0.18} pointerEvents="none" />}
      </svg>
      <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-20" />
    </div>
  );
};
