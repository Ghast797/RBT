// Czysta logika minigry //MAPY (Misja 9): obrysowanie prostokątem kamer wokół znacznika BM.

import type { MapCameraPoint } from './types';

export interface SelectionRect {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface NormalizedRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export function normalizeRect(rect: SelectionRect): NormalizedRect {
  return {
    left: Math.min(rect.x1, rect.x2),
    top: Math.min(rect.y1, rect.y2),
    right: Math.max(rect.x1, rect.x2),
    bottom: Math.max(rect.y1, rect.y2)
  };
}

export function pointsInRect(points: readonly MapCameraPoint[], rect: SelectionRect, tolerance = 2): MapCameraPoint[] {
  const r = normalizeRect(rect);
  return points.filter(
    (p) =>
      p.x >= r.left - tolerance &&
      p.x <= r.right + tolerance &&
      p.y >= r.top - tolerance &&
      p.y <= r.bottom + tolerance
  );
}

/**
 * Zaznaczenie jest poprawne wtedy i tylko wtedy, gdy obejmuje wszystkie kamery z klastra (`inCluster`)
 * i nie obejmuje żadnej z kamer spoza klastra.
 */
export function evaluateCameraSelection(
  points: readonly MapCameraPoint[],
  rect: SelectionRect,
  tolerance = 2
): { ok: boolean; selectedIds: string[]; clusterTotal: number } {
  const cluster = points.filter((p) => p.inCluster);
  const inside = pointsInRect(points, rect, tolerance);
  const selectedIds = inside.map((p) => p.id);
  const allClusterSelected = cluster.every((c) => selectedIds.includes(c.id));
  const noOutsiderSelected = inside.every((p) => p.inCluster);
  return {
    ok: cluster.length > 0 && allClusterSelected && noOutsiderSelected,
    selectedIds,
    clusterTotal: cluster.length
  };
}
