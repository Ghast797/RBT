import mission6Data from './data/mission6.json';
import type { MissionDefinition } from '../../engine/types/mission';
import { registerApp, registerScenarioApps } from '../../engine/registry/appRegistry';
import { mission6Stages, mission6Blocks } from './stages';
import { GreederDroneApp, JammerApp, WebEditorApp } from './minigames';

const base = mission6Data as unknown as MissionDefinition;

// Definicja misji wzbogacona o etapy i dane klocków (wzorzec B).
// Trzy aplikacje z kilkoma etapami każda (silnik: „Kilka etapów w jednej aplikacji”).
export const mission6Definition: MissionDefinition = {
  ...base,
  stages: mission6Stages,
  blocks: mission6Blocks
};

// Minigry misji rejestrowane w silniku pod swoimi componentId (prefiks `gr_`).
export const mission6Apps: Record<string, React.ComponentType<any>> = {
  gr_jammer: JammerApp,
  gr_web_editor: WebEditorApp,
  gr_drone: GreederDroneApp
};

registerScenarioApps('mission-6-greeder', mission6Apps);
registerScenarioApps('6', mission6Apps);
Object.entries(mission6Apps).forEach(([componentId, component]) => registerApp(componentId, component));

export { GreederDroneApp, JammerApp, WebEditorApp };

export const scenarioDefinition = mission6Definition;
export const scenarioApps = mission6Apps;
