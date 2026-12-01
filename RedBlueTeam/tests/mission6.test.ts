import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { getMission } from '../src/engine/registry/missionRegistry';
import { appComponentRegistry } from '../src/engine/registry/appRegistry';
import { resolveDecisionCount } from '../src/engine/core/scoring';
import { isStageReady } from '../src/engine/core/appStage';
import { scorm2004, MockSCORM2004 } from '../src/engine/scorm/scorm2004';
import type { ChoiceOutcome, MissionDefinition } from '../src/engine/types/mission';
import { STAGE, OPTION, VENT_MAZE, jammerConfig, webEditorConfig } from '../src/scenarios/mission_06_greeder/stages';

// ---------------------------------------------------------------------------
// TESTY MISJI 6 (GREEDER), wzorzec B (etapy + minigry, kilka etapów w jednej aplikacji)
// Źródło prawdy: RedBlueTeam/src/scenarios/mission_06_greeder/scenario.md
// ---------------------------------------------------------------------------

const MISSION_ID = 'mission-6-greeder';
const def = (): MissionDefinition => getMission(MISSION_ID) as MissionDefinition;
const stages = () => def().stages ?? [];
const blocks = (): Record<string, any> => (def().blocks ?? {}) as Record<string, any>;

const EXPECTED_STAGES: Array<[string, string, number[]]> = [
  ['jammer_pair', 'jammer', []],
  ['jammer_wifi', 'jammer', [1]],
  ['web_terms', 'web_editor', [2, 3]],
  ['web_donate', 'web_editor', []],
  ['drone_flight', 'drone', [4]],
  ['jammer_freq', 'jammer', []],
  ['jammer_alert', 'jammer', []],
  ['drone_escape', 'drone', []]
];

const EXPECTED_TIERS: Record<number, Record<ChoiceOutcome, string[]>> = {
  1: { ideal: ['grand_hotel_wifi'], suboptimal: ['green_motel_wifi', 'wifi_gard_hotel'], critical: [] },
  2: {
    ideal: ['terms_wifi_icon'],
    suboptimal: ['terms_chat_icon'],
    critical: ['terms_sun_title_wifi_icon', 'terms_sun_title_chat_icon']
  },
  3: { ideal: ['next_page'], suboptimal: ['close_browser', 'do_nothing'], critical: [] },
  4: { ideal: ['hotel_3_grand'], suboptimal: [], critical: ['hotel_1_best', 'hotel_2_green', 'hotel_4_gard'] }
};

const EXPECTED_REJECTS: Record<number, string[]> = { 1: ['green_motel_wifi'], 3: ['close_browser'] };

function collectDecisions(): Record<number, { question: string; options: any[] }> {
  const result: Record<number, { question: string; options: any[] }> = {};
  const visit = (node: any) => {
    if (!node || typeof node !== 'object') return;
    if (typeof node.decisionNum === 'number' && Array.isArray(node.options)) {
      result[node.decisionNum] = { question: node.question, options: node.options };
    }
    Object.values(node).forEach(visit);
  };
  Object.values(blocks()).forEach(visit);
  return result;
}

function collectAssets(): string[] {
  const found = new Set<string>();
  const visit = (node: any) => {
    if (!node || typeof node !== 'object') return;
    const keys = Object.keys(node);
    if (keys.length === 2 && keys.includes('group') && keys.includes('name')) found.add(`${node.group}/${node.name}`);
    Object.values(node).forEach(visit);
  };
  Object.values(blocks()).forEach(visit);
  return [...found].sort();
}

function driveBridge() {
  for (let i = 0; i < 60; i++) {
    vi.runAllTimers();
    const st = useMissionStore.getState();
    if (st.timeJump) {
      st.endTimeJump();
      continue;
    }
    if (!st.pendingBridge) {
      vi.runAllTimers();
      return;
    }
    const beat = st.chatAvailableChoices.find((c) => c.bridgeBeat);
    if (beat) useMissionStore.getState().chooseChatOption(beat.id);
    else return;
  }
}

const report = (num: number, tier: ChoiceOutcome, optionId?: string) =>
  useMissionStore.getState().reportDecision({
    num,
    question: `D${num}`,
    answer: 'X',
    tier,
    feedback: '',
    ...(optionId ? { optionId } : {})
  });

const ready = (stageId: string) => {
  const s = useMissionStore.getState();
  return isStageReady(s.activeMission.stages, stageId, s.completedStages, s.unlockedIcons);
};

/** Najkrótsza droga w labiryncie (BFS), liczba ruchów od S do E albo -1. */
function shortestPath(grid: string[]): number {
  const find = (ch: string) => {
    for (let r = 0; r < grid.length; r++) {
      const c = grid[r].indexOf(ch);
      if (c >= 0) return [r, c];
    }
    return [-1, -1];
  };
  const [sr, sc] = find('S');
  const [er, ec] = find('E');
  const dist = new Map<string, number>([[`${sr},${sc}`, 0]]);
  const queue: Array<[number, number]> = [[sr, sc]];
  while (queue.length) {
    const [r, c] = queue.shift()!;
    if (r === er && c === ec) return dist.get(`${r},${c}`)!;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nr = r + dr;
      const nc = c + dc;
      const ch = grid[nr]?.[nc];
      if (!ch || ch === '#' || dist.has(`${nr},${nc}`)) continue;
      dist.set(`${nr},${nc}`, dist.get(`${r},${c}`)! + 1);
      queue.push([nr, nc]);
    }
  }
  return -1;
}

describe('Misja 6 — metadane, intro i raport (scenario.md)', () => {
  it('ładuje definicję Greeder (4 decyzje, próg 70%, 2.38 BTC, #00ff66, 19.05.2026)', () => {
    const m = def().mission;
    expect(m.id).toBe(MISSION_ID);
    expect(m.title).toBe('MISJA 6 – GREEDER');
    expect(m.targetCompany).toBe('Greeder');
    expect(m.rewardBtc).toBe(2.38);
    expect(m.hideLiveScore).toBe(true);
    expect(m.decisionCount).toBe(4);
    expect(m.passingScore).toBe(70);
    expect(m.accentColor).toBe('#00ff66');
    expect(m.date).toBe('19.05.2026');
    expect(resolveDecisionCount(def())).toBe(4);
  });

  it('intro: 8 kwestii BM 1:1, ostatnia odpowiedź gracza, odblokowanie zakłócacza', () => {
    const intro = def().intro as any;
    expect(intro.dialogue).toHaveLength(8);
    expect(intro.dialogue[0].text).toBe('PUK? PUK?');
    expect(intro.dialogue[7].text).toBe('ZGADZA SIĘ, WCIĄŻ MASZ TEGO DRONA, PRAWDA?');
    expect(intro.dialogue[7].playerResponse).toBe(
      'TAK. MAM TEŻ ZAKŁÓCACZ SIECI KOMÓRKOWEJ. POCZEKAJ CHWILĘ, ZARAZ GO SKONFIGURUJĘ'
    );
    expect(intro.dialogue[3].playerResponse).toBe('W GRĘ WCHODZI PEWNIE GRUBA KASA');
    expect(intro.firstUnlock).toEqual({ unlockIcons: ['jammer_unlocked'], badges: { jammer: 1 }, highlightTile: 'jammer' });
  });

  it('raport: 4 pozycje z tytułem, lekcją atak (1 zdanie) i obroną', () => {
    expect(def().step6.summary).toMatchObject({ title: 'ZHAKOWANO GREEDER', subtitle: 'UKOŃCZONO ZADANIE 6', btcReward: 2.38 });
    expect(def().step6.choices.map((c) => c.title)).toEqual([
      'FAŁSZYWA SIEĆ HOTELU',
      'REGULAMIN BEZ CZYTANIA',
      'PRZEKIEROWANIE NA ZBIÓRKĘ',
      'ZAGŁUSZONY ZASIĘG'
    ]);
    def().step6.choices.forEach((c) => {
      expect((c.attack ?? '').length, `attack D${c.num}`).toBeGreaterThan(60);
      expect((c.defense ?? '').length, `defense D${c.num}`).toBeGreaterThan(60);
    });
  });
});

describe('Misja 6 — etapy, decyzje D1–D4 i mostki', () => {
  it('kolejność etapów i aplikacji (kilka etapów w jednej aplikacji)', () => {
    expect(stages().map((s) => [s.id, s.appId, s.decisions])).toEqual(EXPECTED_STAGES);
  });

  it('pulpit: czat, zakłócacz, edytor, dron, raport; komponenty zarejestrowane, dane klocków per kafelek', () => {
    expect(def().desktopApps.map((t) => t.id)).toEqual(['chat_shortcut', 'jammer', 'web_editor', 'drone', 'debrief_app']);
    def().desktopApps.forEach((t) => expect(appComponentRegistry[t.componentId], t.componentId).toBeDefined());
    ['jammer', 'web_editor', 'drone'].forEach((id) => expect(blocks()[id], id).toBeDefined());
  });

  it('każda decyzja 1..4 jest w jednym etapie, w step6 i w danych z identycznym pytaniem i idealną odpowiedzią', () => {
    const decisions = collectDecisions();
    expect(Object.keys(decisions).map(Number).sort()).toEqual([1, 2, 3, 4]);
    for (let k = 1; k <= 4; k++) {
      expect(stages().filter((s) => (s.decisions ?? []).includes(k))).toHaveLength(1);
      const step = def().step6.choices.find((c) => c.num === k)!;
      expect(decisions[k].question).toBe(step.question);
      const ideal = decisions[k].options.find((o) => o.tier === 'ideal');
      expect(ideal.label).toBe(step.answer);
    }
  });

  it('poziomy opcji, odrzucenia B2 i porażki D4 zgodne ze scenario.md', () => {
    const decisions = collectDecisions();
    for (let k = 1; k <= 4; k++) {
      const opts = decisions[k].options as Array<{ id: string; tier: ChoiceOutcome; reject?: unknown; failTitle?: string; failText?: string; feedback: string }>;
      const exp = EXPECTED_TIERS[k];
      expect(opts.map((o) => o.id).sort()).toEqual([...exp.ideal, ...exp.suboptimal, ...exp.critical].sort());
      (['ideal', 'suboptimal', 'critical'] as ChoiceOutcome[]).forEach((tier) =>
        exp[tier].forEach((id) => expect(opts.find((o) => o.id === id)!.tier, `D${k} ${id}`).toBe(tier))
      );
      expect(opts.filter((o) => o.reject).map((o) => o.id)).toEqual(EXPECTED_REJECTS[k] ?? []);
      opts.filter((o) => o.tier !== 'ideal').forEach((o) => expect(o.feedback.length, `feedback ${o.id}`).toBeGreaterThan(20));
    }
    const d4 = decisions[4].options.filter((o) => o.tier === 'critical');
    d4.forEach((o) => {
      expect(o.failTitle).toBe('OPERACJA NIEUDANA');
      expect(o.failText).toMatch(/^Dron poleciał do (Best|Green|Gard) Hotel, /);
    });
  });

  it('dane etapów: 6 częstotliwości 2×3, 6 elementów regulaminu, 3 kroki strony zbiórki', () => {
    expect(jammerConfig.freq.slots).toEqual(['900MHZ', '1720MHZ', '1770MHZ', '1710MHZ', '880MHZ', '1755MHZ']);
    expect(webEditorConfig.terms.elements).toHaveLength(6);
    expect(webEditorConfig.donate.steps.map((s) => s.button)).toEqual(['ZAPROJEKTUJ', 'WKLEJ GRAFIKI', 'PODŁĄCZ KONTO BANKOWE']);
    expect(webEditorConfig.donate.savedText[OPTION.afterNext]).toContain('PO JEGO ZAAKCEPTOWANIU OTWORZY SIĘ STRONA');
    expect(webEditorConfig.donate.savedText[OPTION.afterNothing]).toContain('CZEKA POD WŁASNYM ADRESEM');
  });

  it('labirynt wentylacji: rozwiązywalny, siatka ścian jak w VR, wlot po lewej, cel po prawej, 16–24 komór', () => {
    const width = VENT_MAZE[0].length;
    VENT_MAZE.forEach((row) => expect(row.length).toBe(width));
    // Nieparzyste wymiary: parzyste wiersze/kolumny to linie ścian, ramka zamknięta.
    expect(width % 2).toBe(1);
    expect(VENT_MAZE.length % 2).toBe(1);
    expect(VENT_MAZE[0]).toMatch(/^#+$/);
    expect(VENT_MAZE[VENT_MAZE.length - 1]).toMatch(/^#+$/);
    VENT_MAZE.forEach((row) => expect(row[0] + row[width - 1]).toBe('##'));
    // Komory wlotu i celu w skrajnych kolumnach komór.
    expect(VENT_MAZE.some((row) => row[1] === 'S')).toBe(true);
    expect(VENT_MAZE.some((row) => row[width - 2] === 'E')).toBe(true);
    const n = shortestPath(VENT_MAZE) / 2;
    expect(n).toBeGreaterThanOrEqual(16);
    expect(n).toBeLessThanOrEqual(24);
  });

  it('mostki: kafelek / kolejny etap odblokowuje się dopiero po kwestii gracza', () => {
    stages()
      .filter((s) => s.id !== STAGE.jammerFreq)
      .forEach((s) => {
        const conv = s.completion.conversation ?? [];
        expect(conv[0], `pierwszy beat ${s.id}`).toMatchObject({ from: 'player' });
        expect(s.completion.badges, `badges ${s.id}`).toHaveProperty('chat', 1);
      });
    const freq = stages().find((s) => s.id === STAGE.jammerFreq)!;
    expect(freq.completion.closeActiveApp).toBe(false);
    expect(freq.completion.conversation).toEqual([{ from: 'time_jump', clockFrom: '20:00', clock: '22:36' }]);
  });

  it('assety: odwołania w danych mają katalogi z .gitkeep', () => {
    const refs = collectAssets();
    expect(refs).toEqual(expect.arrayContaining(['device/sun03', 'drone/hotel_roof', 'site/wine_heart']));
    for (const group of new Set(refs.map((r) => r.split('/')[0]))) {
      const keep = fileURLToPath(new URL(`../src/scenarios/mission_06_greeder/assets/${group}/.gitkeep`, import.meta.url));
      expect(fs.existsSync(keep), `assets/${group}/.gitkeep`).toBe(true);
    }
  });
});

describe('Misja 6 — przepływ przez silnik, warianty fabuły i mostek końcowy', () => {
  beforeEach(() => {
    scorm2004.reset();
    useMissionStore.getState().resetGame();
    vi.useFakeTimers();
    __setBridgeDelayForTests(0);
    useMissionStore.getState().loadMission(MISSION_ID);
    useMissionStore.getState().finishBiosBoot();
    driveBridge();
  });

  afterEach(() => {
    vi.useRealTimers();
    __setBridgeDelayForTests(2000);
  });

  const runTo = (choices: { d1: string; d1Tier: ChoiceOutcome; d3: string; d3Tier: ChoiceOutcome }) => {
    const store = useMissionStore.getState();
    store.completeStage(STAGE.jammerPair);
    driveBridge();
    report(1, choices.d1Tier, choices.d1);
    store.completeStage(STAGE.jammerWifi);
    driveBridge();
    report(2, 'ideal', 'terms_wifi_icon');
    report(3, choices.d3Tier, choices.d3);
    store.completeStage(STAGE.webTerms);
    driveBridge();
    store.completeStage(STAGE.webDonate);
    driveBridge();
    report(4, 'ideal', 'hotel_3_grand');
    store.completeStage(STAGE.droneFlight);
    driveBridge();
    store.completeStage(STAGE.jammerFreq);
    driveBridge();
    store.completeStage(STAGE.jammerAlert);
    driveBridge();
  };

  it('ścieżka idealna: etapy kolejnych aplikacji odblokowują się po mostkach, przeskok 20:00 → 22:36, wariant 1 i 100%', () => {
    expect(ready(STAGE.jammerPair)).toBe(true);
    expect(ready(STAGE.jammerWifi)).toBe(false);
    const store = useMissionStore.getState();
    store.completeStage(STAGE.jammerPair);
    expect(ready(STAGE.jammerWifi)).toBe(false);
    driveBridge();
    expect(ready(STAGE.jammerWifi)).toBe(true);
    expect(useMissionStore.getState().chatMessages.map((m) => m.text)).toContain(
      'PAMIĘTAJ TYLKO, ŻEBY WYBRAĆ DOBRĄ NAZWĘ SIECI WIFI. TO ZBYT DOBRA OKAZJA, ŻEBY JĄ STRACIĆ PRZEZ GŁUPIE BŁĘDY'
    );

    report(1, 'ideal', OPTION.wifiGrand);
    store.completeStage(STAGE.jammerWifi);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('web_editor_unlocked');

    report(2, 'ideal', 'terms_wifi_icon');
    report(3, 'ideal', OPTION.afterNext);
    store.completeStage(STAGE.webTerms);
    driveBridge();
    expect(ready(STAGE.webDonate)).toBe(true);

    store.completeStage(STAGE.webDonate);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('drone_unlocked');

    report(4, 'ideal', 'hotel_3_grand');
    store.completeStage(STAGE.droneFlight);
    driveBridge();
    expect(ready(STAGE.jammerFreq)).toBe(true);

    useMissionStore.setState({ activeApp: 'jammer' });
    store.completeStage(STAGE.jammerFreq);
    expect(useMissionStore.getState().activeApp).toBe('jammer');
    driveBridge();
    expect(useMissionStore.getState().systemTime).toBe('22:36');
    expect(ready(STAGE.jammerAlert)).toBe(true);

    store.completeStage(STAGE.jammerAlert);
    driveBridge();
    expect(useMissionStore.getState().chatMessages.map((m) => m.text)).toContain(
      'SZKODA, MOGLIBYŚMY ZEBRAĆ O WIELE WIĘCEJ. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC'
    );
    expect(ready(STAGE.droneEscape)).toBe(true);

    store.completeStage(STAGE.droneEscape);
    driveBridge();
    const fin = useMissionStore.getState();
    expect(fin.score).toBe(100);
    expect(fin.btcReward).toBe(2.38);
    expect(fin.unlockedIcons).toContain('debrief_app');
    expect(fin.chatMessages.map((m) => m.text)).toContain('BITCOINY SĄ JUŻ NA TWOIM KONCIE. TYM RAZEM MIAŁEŚ SPORO SZCZĘŚCIA');

    expect(store.submitScormAndExit().success).toBe(true);
    expect((scorm2004.getApi() as MockSCORM2004).GetValue('cmi.success_status')).toBe('passed');
  });

  it.each([
    [OPTION.wifiGard, 'suboptimal', OPTION.afterNext, 'ideal', 'PRZEZ TĘ PRZEKRĘCONĄ NAZWĘ SIECI POŁOWA GOŚCI CIĘ OMINĘŁA'],
    [OPTION.wifiGrand, 'ideal', OPTION.afterNothing, 'suboptimal', 'BEZ PRZEKIEROWANIA DO ZBIÓRKI TRAFIŁO NIEWIELU'],
    [OPTION.wifiGard, 'suboptimal', OPTION.afterNothing, 'suboptimal', 'PRZEKRĘCONA NAZWA SIECI I BRAK PRZEKIEROWANIA']
  ] as const)('kwestia BM po wykryciu drona zależy od D1/D3: %s + %s', (d1, d1Tier, d3, d3Tier, fragment) => {
    runTo({ d1, d1Tier, d3, d3Tier });
    const texts = useMissionStore.getState().chatMessages.map((m) => m.text);
    const after = texts.filter((t) => t.startsWith('SZKODA'));
    expect(after).toHaveLength(1);
    expect(after[0]).toContain(fragment);
  });

  it('odrzucenie GREEN_MOTEL w D1 (B2) daje wariant 2 mostka końcowego', () => {
    useMissionStore.getState().rejectDecision({
      num: 1,
      question: 'PROSZĘ PODAĆ NAZWĘ DLA SIECI WIFI:',
      optionId: OPTION.wifiGreen,
      answer: 'GREEN_MOTEL_WIFI',
      tier: 'suboptimal',
      mentorLine: 'GREEN MOTEL?'
    });
    runTo({ d1: OPTION.wifiGrand, d1Tier: 'ideal', d3: OPTION.afterNext, d3Tier: 'ideal' });
    useMissionStore.getState().completeStage(STAGE.droneEscape);
    driveBridge();
    const texts = useMissionStore.getState().chatMessages.map((m) => m.text);
    expect(texts.filter((t) => t.startsWith('SZKODA, MOGLIBYŚMY'))).toHaveLength(1);
    expect(texts.some((t) => t.startsWith('BITCOINY SĄ JUŻ NA TWOIM KONCIE, CHOĆ MNIEJ'))).toBe(true);
    expect(useMissionStore.getState().score).toBeGreaterThanOrEqual(70);
  });

  it('wynik < 70% daje wariant 3 mostka końcowego', () => {
    // Trzy decyzje suboptymalne: 100 − 3 × 12,5 = 62,5% (< 70%).
    report(1, 'suboptimal', OPTION.wifiGard);
    report(2, 'suboptimal', 'terms_chat_icon');
    report(3, 'suboptimal', OPTION.afterNothing);
    report(4, 'ideal', 'hotel_3_grand');
    expect(useMissionStore.getState().score).toBeLessThan(70);
    useMissionStore.getState().completeStage(STAGE.droneEscape);
    driveBridge();
    expect(useMissionStore.getState().chatMessages.map((m) => m.text)).toContain(
      'PRZELAŁEM TYLE, ILE BYŁA WARTA TA ROBOTA. ZA DUŻO BŁĘDÓW JAK NA KOGOŚ, KTO CHCE DO NAS DOŁĄCZYĆ. PRZEJRZYJ RAPORT'
    );
  });

  it.each([
    [2, 'terms_sun_title_wifi_icon'],
    [4, 'hotel_1_best']
  ] as const)('critical w D%i otwiera ekran porażki', (num, optionId) => {
    report(num, 'critical', optionId);
    expect(useMissionStore.getState().isDetectedModalOpen).toBe(true);
  });
});

describe('Misja 6 — czystość danych', () => {
  it('bez znaczników TODO_VR i TODO_WŁAŚCICIEL', () => {
    const json = JSON.stringify({ def: def(), blocks: def().blocks });
    expect(json).not.toContain('TODO_VR');
    expect(json).not.toContain('TODO_WŁAŚCICIEL');
  });
});
