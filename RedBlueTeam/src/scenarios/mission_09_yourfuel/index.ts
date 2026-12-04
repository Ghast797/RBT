import mission9Data from './data/mission9.json';
import type { MissionDefinition } from '../../engine/types/mission';
import { registerApp, registerScenarioApps } from '../../engine/registry/appRegistry';
import { mission9Stages, mission9Blocks } from './stages';
import { JammerCodeApp, MapsApp, ParkDroneApp, ScriptBuilderApp } from './minigames';

const base = mission9Data as unknown as MissionDefinition;

export const mission9Definition: MissionDefinition = {
  ...base,
  stages: mission9Stages,
  blocks: mission9Blocks
};

// Minigry misji rejestrowane w silniku pod swoimi componentId (prefiks `yf_`).
// `tor_browser` używa wspólnego klocka silnika `poodle_browser`.
export const mission9Apps: Record<string, React.ComponentType<any>> = {
  yf_maps: MapsApp,
  yf_script_builder: ScriptBuilderApp,
  yf_jammer_code: JammerCodeApp,
  yf_drone: ParkDroneApp
};

registerScenarioApps('mission-9-yourfuel', mission9Apps);
registerScenarioApps('9', mission9Apps);
Object.entries(mission9Apps).forEach(([componentId, component]) => registerApp(componentId, component));

export { JammerCodeApp, MapsApp, ParkDroneApp, ScriptBuilderApp };

export const scenarioDefinition = mission9Definition;
export const scenarioApps = mission9Apps;
