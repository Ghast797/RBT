// Czysta logika lotu i zrzutu drona nad Parkiem Południowym (Misja 9, D5).

import type { ParkBench, ParkDropOption } from './types';

export interface ParkPoint {
  x: number;
  y: number;
}

export interface MoveInput {
  up?: boolean;
  down?: boolean;
  left?: boolean;
  right?: boolean;
}

export const PARK_SCENE = { width: 1000, height: 600 } as const;
export const DRONE_START_POS: ParkPoint = { x: 140, y: 490 };
export const DRONE_SPEED_PX_PER_SEC = 230;
const SCENE_MARGIN = 36;
const BENCH_HIT_PAD = 14;

/** Przesuwa drona o `dtSec` sekund przy wciśniętym kierunku, z ograniczeniem do granic kadru. */
export function stepDronePosition(pos: ParkPoint, input: MoveInput, dtSec: number): ParkPoint {
  let dx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let dy = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  if (dx === 0 && dy === 0) return pos;
  if (dx !== 0 && dy !== 0) {
    const inv = Math.SQRT1_2;
    dx *= inv;
    dy *= inv;
  }
  const nx = Math.max(SCENE_MARGIN, Math.min(PARK_SCENE.width - SCENE_MARGIN, pos.x + dx * DRONE_SPEED_PX_PER_SEC * dtSec));
  const ny = Math.max(SCENE_MARGIN, Math.min(PARK_SCENE.height - SCENE_MARGIN, pos.y + dy * DRONE_SPEED_PX_PER_SEC * dtSec));
  return { x: nx, y: ny };
}

/** Wyznacza wynik D5 wg pozycji zrzutu nad parkiem. */
export function resolveParkDrop(pos: ParkPoint, benches: readonly ParkBench[]): ParkDropOption['kind'] {
  const hit = benches.find(
    (b) =>
      pos.x >= b.x - b.w / 2 - BENCH_HIT_PAD &&
      pos.x <= b.x + b.w / 2 + BENCH_HIT_PAD &&
      pos.y >= b.y - b.h / 2 - BENCH_HIT_PAD &&
      pos.y <= b.y + b.h / 2 + BENCH_HIT_PAD
  );
  if (!hit) return 'ground';
  return hit.isTarget ? 'red_bench' : 'other_bench';
}
