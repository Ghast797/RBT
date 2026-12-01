import { useMissionStore } from '../store/useMissionStore';
import { isStageReady } from '../core/appStage';

/**
 * Stan dowolnego etapu misji dla minigry: `ready` (dostępny do gry) i `completed` (zaliczony).
 * Reaguje na zaliczenie etapów i na odblokowania mostka (`completion.unlockIcons` z `id` etapu).
 * Zob. docs/scenario-engine.md, sekcja 5 („Kilka etapów w jednej aplikacji”).
 */
export function useStageStatus(stageId: string): { ready: boolean; completed: boolean } {
  const completed = useMissionStore((s) => s.completedStages.includes(stageId));
  const ready = useMissionStore((s) =>
    isStageReady(s.activeMission.stages, stageId, s.completedStages, s.unlockedIcons)
  );
  return { ready, completed };
}
