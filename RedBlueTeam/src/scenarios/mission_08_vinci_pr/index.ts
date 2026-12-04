import mission8Data from './data/mission8.json';
import type { MissionDefinition } from '../../engine/types/mission';
import { registerApp, registerScenarioApps } from '../../engine/registry/appRegistry';
import { mission8Stages, mission8Blocks } from './stages';
import { MailApp, PasswordCrackerApp, PasswordManagerApp, PdfEditorApp } from './minigames';

const base = mission8Data as unknown as MissionDefinition;

export const mission8Definition: MissionDefinition = {
  ...base,
  stages: mission8Stages,
  blocks: mission8Blocks
};

// Minigry misji rejestrowane w silniku pod swoimi componentId (prefiks `vp_`).
export const mission8Apps: Record<string, React.ComponentType<any>> = {
  vp_cracker: PasswordCrackerApp,
  vp_mail: MailApp,
  vp_passmgr: PasswordManagerApp,
  vp_pdf_editor: PdfEditorApp
};

registerScenarioApps('mission-8-vinci-pr', mission8Apps);
registerScenarioApps('8', mission8Apps);
Object.entries(mission8Apps).forEach(([componentId, component]) => registerApp(componentId, component));

export { MailApp, PasswordCrackerApp, PasswordManagerApp, PdfEditorApp };

export const scenarioDefinition = mission8Definition;
export const scenarioApps = mission8Apps;
