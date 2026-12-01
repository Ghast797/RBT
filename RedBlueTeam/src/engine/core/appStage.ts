// Kilka etapów w jednej aplikacji pulpitu (docs/scenario-engine.md, sekcja 5).
// Czysta logika: który etap aplikacji jest bieżący i czy etap jest gotowy do gry.

import type { StageDefinition } from '../types/mission';

/** Etapy rozgrywane w aplikacji `appId`, w kolejności `stages[]`. */
export function stagesOfApp(stages: readonly StageDefinition[] | undefined, appId: string): StageDefinition[] {
  return (stages || []).filter((s) => s.appId === appId);
}

/**
 * Bieżący etap aplikacji: pierwszy niezaliczony etap z `appId` (w kolejności `stages[]`),
 * a gdy wszystkie są zaliczone — ostatni z nich. `undefined`, gdy aplikacja nie ma etapu
 * (np. czat, raport).
 */
export function currentAppStage(
  stages: readonly StageDefinition[] | undefined,
  appId: string,
  completedStages: readonly string[]
): StageDefinition | undefined {
  const own = stagesOfApp(stages, appId);
  return own.find((s) => !completedStages.includes(s.id)) ?? own[own.length - 1];
}

/**
 * Czy etap jest gotowy do gry. Pierwszy etap aplikacji jest gotowy zawsze (kafelek odblokowany
 * = etap dostępny); każdy kolejny — gdy jego `id` jest w `unlockedIcons` (wpisuje go
 * `completion.unlockIcons` mostka poprzedniego etapu). Etap zaliczony jest gotowy.
 * Nieznany etap nie jest gotowy.
 */
export function isStageReady(
  stages: readonly StageDefinition[] | undefined,
  stageId: string,
  completedStages: readonly string[],
  unlockedIcons: readonly string[]
): boolean {
  const stage = (stages || []).find((s) => s.id === stageId);
  if (!stage) return false;
  if (completedStages.includes(stageId)) return true;
  if (stagesOfApp(stages, stage.appId)[0]?.id === stageId) return true;
  return unlockedIcons.includes(stageId);
}

/**
 * Etap, który zamyka `onComplete()` wołane w aplikacji `appId`: bieżący, jeśli jest gotowy.
 * Gdy bieżący jeszcze nie jest gotowy (aplikacja czeka na mostek), `onComplete()` dotyczy
 * ostatniego zaliczonego etapu tej aplikacji — działa jak ponowne `onComplete()` zaliczonego
 * etapu (tylko zamknięcie okna), więc nie przeskakuje etapu, na który gracz jeszcze czeka.
 */
export function stageToComplete(
  stages: readonly StageDefinition[] | undefined,
  appId: string,
  completedStages: readonly string[],
  unlockedIcons: readonly string[]
): StageDefinition | undefined {
  const current = currentAppStage(stages, appId, completedStages);
  if (!current || isStageReady(stages, current.id, completedStages, unlockedIcons)) return current;
  const own = stagesOfApp(stages, appId);
  const done = own.filter((s) => completedStages.includes(s.id));
  return done[done.length - 1] ?? current;
}
