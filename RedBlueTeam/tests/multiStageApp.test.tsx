// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, cleanup, act, fireEvent } from '@testing-library/react';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { AppHost, registerScenarioApps } from '../src/engine/registry/appRegistry';
import { currentAppStage, isStageReady, stageToComplete, stagesOfApp } from '../src/engine/core/appStage';
import { enableDevMode } from '../src/engine/core/devMode';
import { useStageStatus } from '../src/engine/hooks/useStageStatus';
import { mission1Definition } from '../src/scenarios/mission_01_petrolog';
import type { BlockProps, MissionDefinition, StageDefinition } from '../src/engine/types/mission';

/**
 * Kilka etapów w jednej aplikacji (M6: `jammer_pair` → … → `jammer_wifi` → … → `jammer_freq` → `jammer_alert`).
 * Silnik: bieżący etap aplikacji, gotowość przez `unlockIcons` z id etapu, prop `stage`, `onComplete`.
 */

const MID = 'test_multi_stage';

const STAGES: StageDefinition[] = [
  {
    id: 'jammer_pair',
    appId: 'jammer',
    completion: {
      conversation: [{ from: 'byte_master', text: 'SPAROWANE.' }],
      unlockIcons: ['drone'],
      highlightTile: 'drone'
    }
  },
  {
    id: 'drone_flight',
    appId: 'drone',
    completion: {
      conversation: [{ from: 'byte_master', text: 'WRÓĆ DO ZAGŁUSZARKI.' }],
      unlockIcons: ['jammer_wifi'],
      badges: { jammer: 1 },
      highlightTile: 'jammer'
    }
  },
  {
    id: 'jammer_wifi',
    appId: 'jammer',
    openingConversation: [{ from: 'byte_master', text: 'NAJPIERW SKANUJ SIEĆ.' }],
    completion: { unlockIcons: ['jammer_freq'] }
  },
  {
    id: 'jammer_freq',
    appId: 'jammer',
    completion: {
      closeActiveApp: false,
      conversation: [{ from: 'time_jump', clock: '23:40' }],
      unlockIcons: ['jammer_alert']
    }
  },
  {
    id: 'jammer_alert',
    appId: 'jammer',
    completion: { unlockIcons: ['drone_escape'] }
  },
  { id: 'drone_escape', appId: 'drone', completion: {} }
];

const testMission: MissionDefinition = {
  ...mission1Definition,
  mission: { ...mission1Definition.mission, id: MID, idleHints: false },
  desktopApps: [
    { id: 'chat', label: 'CZAT', color: '#0f0', icon: 'MessageSquareCode', componentId: 'chat' },
    { id: 'jammer', label: 'JAMMER', color: '#0f0', icon: 'Radio', componentId: 'probe' },
    { id: 'drone', label: 'DRONE', color: '#0f0', icon: 'Crosshair', componentId: 'probe', unlockedOnly: true }
  ],
  stages: STAGES,
  blocks: {}
};

/** Minigra-sonda: pokazuje prop `stage`, wynik hooka i woła `onComplete`. */
const Probe: React.FC<BlockProps<unknown>> = ({ onComplete, stage }) => {
  const alert = useStageStatus('jammer_alert');
  return (
    <div>
      <span data-testid="stage">{stage ? `${stage.id}|${stage.ready}|${stage.completed}` : 'none'}</span>
      <span data-testid="hook">{`${alert.ready}|${alert.completed}`}</span>
      <button onClick={onComplete}>DONE</button>
    </div>
  );
};

registerScenarioApps(MID, { probe: Probe });

const st = () => useMissionStore.getState();
/** Dokończ mostek (opóźnienia = 0 w testach; time_jump wymaga endTimeJump jak w UI). */
const flush = () => {
  act(() => {
    vi.runAllTimers();
    if (st().timeJump) st().endTimeJump();
    vi.runAllTimers();
  });
};

describe('core/appStage: czysta logika', () => {
  it('stagesOfApp zachowuje kolejność stages[]', () => {
    expect(stagesOfApp(STAGES, 'jammer').map((s) => s.id)).toEqual(['jammer_pair', 'jammer_wifi', 'jammer_freq', 'jammer_alert']);
    expect(stagesOfApp(STAGES, 'chat')).toEqual([]);
  });

  it('bieżący etap: pierwszy niezaliczony, a po zaliczeniu wszystkich — ostatni', () => {
    expect(currentAppStage(STAGES, 'jammer', [])?.id).toBe('jammer_pair');
    expect(currentAppStage(STAGES, 'jammer', ['jammer_pair'])?.id).toBe('jammer_wifi');
    expect(currentAppStage(STAGES, 'jammer', ['jammer_pair', 'jammer_wifi', 'jammer_freq'])?.id).toBe('jammer_alert');
    expect(currentAppStage(STAGES, 'jammer', ['jammer_pair', 'jammer_wifi', 'jammer_freq', 'jammer_alert'])?.id).toBe('jammer_alert');
    expect(currentAppStage(STAGES, 'chat', [])).toBeUndefined();
  });

  it('gotowość: pierwszy etap zawsze, kolejny po unlockIcons z jego id, zaliczony zawsze', () => {
    expect(isStageReady(STAGES, 'jammer_pair', [], [])).toBe(true);
    expect(isStageReady(STAGES, 'drone_flight', [], [])).toBe(true);
    expect(isStageReady(STAGES, 'jammer_wifi', ['jammer_pair'], [])).toBe(false);
    expect(isStageReady(STAGES, 'jammer_wifi', ['jammer_pair'], ['jammer_wifi'])).toBe(true);
    expect(isStageReady(STAGES, 'jammer_wifi', ['jammer_wifi'], [])).toBe(true);
    expect(isStageReady(STAGES, 'nie_ma', [], ['nie_ma'])).toBe(false);
  });

  it('stageToComplete: bieżący, gdy gotowy; inaczej ostatni zaliczony etap aplikacji', () => {
    expect(stageToComplete(STAGES, 'jammer', [], [])?.id).toBe('jammer_pair');
    expect(stageToComplete(STAGES, 'jammer', ['jammer_pair'], [])?.id).toBe('jammer_pair');
    expect(stageToComplete(STAGES, 'jammer', ['jammer_pair'], ['jammer_wifi'])?.id).toBe('jammer_wifi');
    expect(stageToComplete(STAGES, 'chat', [], [])).toBeUndefined();
  });

  it('jeden etap na aplikację (M1) — bieżący etap to ten jedyny, zawsze gotowy', () => {
    for (const stage of mission1Definition.stages || []) {
      expect(currentAppStage(mission1Definition.stages, stage.appId, [])?.id).toBe(stage.id);
      expect(isStageReady(mission1Definition.stages, stage.id, [], [])).toBe(true);
    }
  });
});

describe('Silnik: kilka etapów w jednej aplikacji', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    __setBridgeDelayForTests(0);
    st().loadMission(testMission);
    st().finishBiosBoot();
    vi.runAllTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    __setBridgeDelayForTests(2000);
  });

  it('A → mostek z unlockIcons: [B] → B gotowy; onComplete zalicza właściwy etap', () => {
    render(<AppHost />);
    act(() => st().openApp('jammer'));
    expect(screen.getByTestId('stage').textContent).toBe('jammer_pair|true|false');

    // onComplete w aplikacji z kilkoma etapami zalicza bieżący (jammer_pair).
    fireEvent.click(screen.getByText('DONE'));
    flush();
    expect(st().completedStages).toEqual(['jammer_pair']);
    expect(st().activeApp).toBeNull();

    // Gracz wraca do zagłuszarki przed czasem: kolejny etap nie jest gotowy.
    act(() => st().openApp('jammer'));
    expect(screen.getByTestId('stage').textContent).toBe('jammer_wifi|false|false');
    // onComplete przed gotowością działa jak ponowne onComplete zaliczonego etapu: tylko zamyka okno.
    fireEvent.click(screen.getByText('DONE'));
    expect(st().completedStages).toEqual(['jammer_pair']);
    expect(st().activeApp).toBeNull();
    // Rozmowa przy otwarciu niegotowego etapu jeszcze nie zagrała.
    expect(st().playedOpenings).not.toContain('jammer_wifi');

    // Etap drona → mostek odblokowuje jammer_wifi.
    act(() => st().openApp('drone'));
    fireEvent.click(screen.getAllByText('DONE')[1]);
    flush();
    expect(st().completedStages).toEqual(['jammer_pair', 'drone_flight']);
    expect(st().unlockedIcons).toContain('jammer_wifi');
    expect(st().notificationBadges.jammer).toBe(1);
    expect(st().highlightedTileId).toBe('jammer');

    // Zapamiętana aplikacja przerenderowała się: jammer_wifi gotowy; rozmowa przy otwarciu gra teraz.
    act(() => st().openApp('jammer'));
    expect(screen.getAllByTestId('stage')[0].textContent).toBe('jammer_wifi|true|false');
    flush();
    expect(st().playedOpenings).toContain('jammer_wifi');
    expect(st().chatMessages.some((m) => m.text === 'NAJPIERW SKANUJ SIEĆ.')).toBe(true);

    fireEvent.click(screen.getAllByText('DONE')[0]);
    flush();
    expect(st().completedStages).toEqual(['jammer_pair', 'drone_flight', 'jammer_wifi']);
  });

  it('closeActiveApp: false — aplikacja zostaje otwarta, po mostku z przeskokiem czasu gotowy jest kolejny etap', () => {
    act(() => {
      st().completeStage('jammer_pair');
      st().completeStage('drone_flight');
      st().completeStage('jammer_wifi');
    });
    flush();
    render(<AppHost />);
    act(() => st().openApp('jammer'));
    expect(screen.getByTestId('stage').textContent).toBe('jammer_freq|true|false');
    expect(screen.getByTestId('hook').textContent).toBe('false|false');

    fireEvent.click(screen.getByText('DONE'));
    // Aplikacja zostaje otwarta; trwa przeskok czasu; kolejny etap czeka.
    expect(st().activeApp).toBe('jammer');
    expect(st().timeJump).not.toBeNull();
    expect(screen.getByTestId('stage').textContent).toBe('jammer_alert|false|false');

    flush();
    expect(st().systemTime).toBe('23:40');
    expect(st().activeApp).toBe('jammer');
    // Reaktywnie: prop i hook widzą odblokowanie w otwartej aplikacji.
    expect(screen.getByTestId('stage').textContent).toBe('jammer_alert|true|false');
    expect(screen.getByTestId('hook').textContent).toBe('true|false');

    fireEvent.click(screen.getByText('DONE'));
    flush();
    expect(st().completedStages).toContain('jammer_alert');
    expect(st().activeApp).toBeNull();
    expect(st().unlockedIcons).toContain('drone_escape');

    // Wszystkie etapy zaliczone: bieżący = ostatni, ponowne onComplete tylko zamyka okno.
    act(() => st().openApp('jammer'));
    expect(screen.getByTestId('stage').textContent).toBe('jammer_alert|true|true');
    const before = st().completedStages;
    fireEvent.click(screen.getByText('DONE'));
    expect(st().completedStages).toBe(before);
    expect(st().activeApp).toBeNull();
  });

  it('completeStage(id) wołane wprost zalicza wskazany etap, nawet niegotowy (bez zmian)', () => {
    act(() => st().completeStage('jammer_freq'));
    expect(st().completedStages).toEqual(['jammer_freq']);
  });

  it('tryb dev: odblokowane kafelki i id wszystkich etapów; zaliczenie dalej gra mostek', () => {
    act(() => enableDevMode());
    for (const s of STAGES) expect(st().unlockedIcons).toContain(s.id);
    expect(st().unlockedIcons).toContain('drone');
    expect(isStageReady(STAGES, 'jammer_alert', [], st().unlockedIcons)).toBe(true);

    render(<AppHost />);
    act(() => st().openApp('jammer'));
    fireEvent.click(screen.getByText('DONE'));
    // Mostek jak w grze: kwestia mentora w czacie, podświetlenie następnego kafelka.
    expect(st().pendingBridge).not.toBeNull();
    flush();
    expect(st().completedStages).toEqual(['jammer_pair']);
    expect(st().chatMessages.some((m) => m.text === 'SPAROWANE.')).toBe(true);
    expect(st().highlightedTileId).toBe('drone');

    // Kolejny etap aplikacji od razu gotowy.
    act(() => st().openApp('jammer'));
    expect(screen.getByTestId('stage').textContent).toBe('jammer_wifi|true|false');
  });

  it('powtórka misji czyści postęp etapów aplikacji', () => {
    act(() => st().completeStage('jammer_pair'));
    flush();
    act(() => st().retryFromChoices());
    expect(currentAppStage(STAGES, 'jammer', st().completedStages)?.id).toBe('jammer_pair');
  });
});

describe('Silnik: wykrycie bez decyzji (triggerDetection)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    __setBridgeDelayForTests(0);
    st().loadMission(testMission);
    st().finishBiosBoot();
    vi.runAllTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    __setBridgeDelayForTests(2000);
    useMissionStore.setState({ isScormTerminated: false });
  });

  it('otwiera modal bez choiceNum i nie rusza wyniku, decyzji ani raportu', () => {
    const before = st();
    st().triggerDetection('ZOSTAŁEŚ WYKRYTY!', 'Dron nie zdążył uciec.');
    const after = st();
    expect(after.isDetectedModalOpen).toBe(true);
    expect(after.detectionReason).toEqual({ title: 'ZOSTAŁEŚ WYKRYTY!', details: 'Dron nie zdążył uciec.', choiceNum: undefined });
    expect(after.score).toBe(before.score);
    expect(after.btcReward).toBe(before.btcReward);
    expect(after.decisionTiers).toEqual({});
    expect(after.decisionChoices).toEqual({});
    expect(after.reportedDecisions).toEqual([]);
    expect(after.playerChoices).toBe(before.playerChoices);
  });

  it('powtórka „bez intro” i „od początku” zamykają modal i czyszczą stan', () => {
    act(() => st().completeStage('jammer_pair'));
    flush();
    st().triggerDetection('ZOSTAŁEŚ WYKRYTY!', 'Koniec czasu.');
    st().retryFromChoices();
    expect(st().isDetectedModalOpen).toBe(false);
    expect(st().detectionReason).toBeNull();
    expect(st().completedStages).toEqual([]);
    expect(st().criticalErrorsCount).toBe(0);
    expect(st().bootStage).toBe('desktop');

    st().triggerDetection('ZOSTAŁEŚ WYKRYTY!', 'Koniec czasu.');
    st().retryFromScratch();
    expect(st().isDetectedModalOpen).toBe(false);
    expect(st().bootStage).toBe('incoming_call');
  });

  it('po isScormTerminated powtórka jest zablokowana', () => {
    useMissionStore.setState({ isScormTerminated: true });
    st().triggerDetection('ZOSTAŁEŚ WYKRYTY!', 'Koniec czasu.');
    st().retryFromChoices();
    st().retryFromScratch();
    // Powtórka nic nie robi (Desktop nie pokazuje wtedy modala: `isDetectedModalOpen && !isScormTerminated`).
    expect(st().bootStage).toBe('desktop');
    expect(st().isDetectedModalOpen).toBe(true);
  });
});
