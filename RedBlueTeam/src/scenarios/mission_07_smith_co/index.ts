import mission7Data from './data/mission7.json';
import type { MissionDefinition } from '../../engine/types/mission';
import { registerApp, registerScenarioApps } from '../../engine/registry/appRegistry';
import { mission7Stages, mission7Blocks, scamConfig, SCAM_VICTIMS } from './stages';
import { scamBetterAnswerVariants } from './minigames/scamLogic';
import { AiHackerApp, ScamApp, SmsApp, TorBrowserApp, WebEditorApp } from './minigames';

const base = mission7Data as unknown as MissionDefinition;

// Definicja misji wzbogacona o etapy i dane klocków (wzorzec B).
// Pięć aplikacji; `sms` ma dwa etapy (wklejenie, kolejka).
// D3 „LEPIEJ”: przy ofiarach bez banku (słabsze D1) osiągalny wynik zależy od strony — warianty liczone z danych.
const d3Num = scamConfig.decision.decisionNum;
const step6 = base.step6 && {
  ...base.step6,
  choices: base.step6.choices?.map((c) =>
    c.num === d3Num ? { ...c, answerVariants: scamBetterAnswerVariants(scamConfig.decision, SCAM_VICTIMS) } : c
  )
};

export const mission7Definition: MissionDefinition = {
  ...base,
  step6,
  stages: mission7Stages,
  blocks: mission7Blocks
};

// Minigry misji rejestrowane w silniku pod swoimi componentId (prefiks `sc_`).
export const mission7Apps: Record<string, React.ComponentType<any>> = {
  sc_tor_browser: TorBrowserApp,
  sc_web_editor: WebEditorApp,
  sc_ai_hacker: AiHackerApp,
  sc_sms: SmsApp,
  sc_scam: ScamApp
};

registerScenarioApps('mission-7-smith-co', mission7Apps);
registerScenarioApps('7', mission7Apps);
Object.entries(mission7Apps).forEach(([componentId, component]) => registerApp(componentId, component));

export { AiHackerApp, ScamApp, SmsApp, TorBrowserApp, WebEditorApp };

export const scenarioDefinition = mission7Definition;
export const scenarioApps = mission7Apps;
