import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { getMission } from '../src/engine/registry/missionRegistry';
import { appComponentRegistry } from '../src/engine/registry/appRegistry';
import { pointsForTier, resolveDecisionCount } from '../src/engine/core/scoring';
import { isStageReady } from '../src/engine/core/appStage';
import { beatMatches } from '../src/engine/core/beatCondition';
import { scorm2004 } from '../src/engine/scorm/scorm2004';
import type { ChoiceOutcome, MissionDefinition } from '../src/engine/types/mission';
import {
  STAGE,
  OPTION,
  END_CONDITIONS,
  SMS_PARAGRAPHS,
  SEARCH_BANKS,
  BANK_LOGOS,
  SCAM_VICTIMS,
  aiHackerConfig,
  scamConfig,
  smsConfig,
  webEditorConfig
} from '../src/scenarios/mission_07_smith_co/stages';
import {
  resolveScamResult,
  scamBetterAnswerVariants,
  scamReach
} from '../src/scenarios/mission_07_smith_co/minigames/scamLogic';

// ---------------------------------------------------------------------------
// TESTY MISJI 7 (SMITH CO), wzorzec B (etapy + minigry)
// Źródło prawdy: RedBlueTeam/src/scenarios/mission_07_smith_co/scenario.md
// ---------------------------------------------------------------------------

const MISSION_ID = 'mission-7-smith-co';
const def = (): MissionDefinition => getMission(MISSION_ID) as MissionDefinition;
const stages = () => def().stages ?? [];
const blocks = (): Record<string, any> => (def().blocks ?? {}) as Record<string, any>;

const EXPECTED_STAGES: Array<[string, string, number[]]> = [
  ['tor_search', 'tor_browser', []],
  ['web_project', 'web_editor', [1]],
  ['ai_sms', 'ai_chat', [2]],
  ['sms_paste', 'sms', []],
  ['sms_queue', 'sms', []],
  ['scam', 'scam', [3]]
];

function collectDecisions(): Record<number, { question: string; options: any[] }> {
  const result: Record<number, { question: string; options: any[] }> = {};
  const visit = (node: any) => {
    if (!node || typeof node !== 'object') return;
    if (typeof node.decisionNum === 'number' && (Array.isArray(node.options) || Array.isArray(node.outcomes))) {
      result[node.decisionNum] = { question: node.question, options: node.options ?? node.outcomes };
    }
    Object.values(node).forEach(visit);
  };
  Object.values(blocks()).forEach(visit);
  return result;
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

const chatTexts = () => useMissionStore.getState().chatMessages.map((m) => m.text);

describe('Misja 7 — metadane, intro i raport (scenario.md)', () => {
  it('ładuje definicję Smith Co (3 decyzje, próg 70%, 3.07 BTC, #00ff66, 19.05.2026)', () => {
    const m = def().mission;
    expect(m.id).toBe(MISSION_ID);
    expect(m.title).toBe('MISJA 7 – SMITH CO');
    expect(m.targetCompany).toBe('Smith Co.');
    expect(m.rewardBtc).toBe(3.07);
    expect(m.hideLiveScore).toBe(true);
    expect(m.decisionCount).toBe(3);
    expect(m.passingScore).toBe(70);
    expect(m.accentColor).toBe('#00ff66');
    expect(m.date).toBe('19.05.2026');
    expect(resolveDecisionCount(def())).toBe(3);
  });

  it('intro: 8 węzłów BM 1:1, ostatni bez odpowiedzi gracza, odblokowanie //TOR', () => {
    const intro = def().intro as any;
    expect(intro.dialogue).toHaveLength(8);
    expect(intro.playerOpening).toBe('ZNOWU TY?');
    expect(intro.dialogue[0].text).toBe('A I OWSZEM, WYLUZUJ, TO TWOJE PRZEDOSTATNIE ZADANIE');
    expect(intro.dialogue[0].playerResponse).toBe('CO TYM RAZEM? MAM DOŚĆ TYCH TESTÓW');
    expect(intro.dialogue[6].text).toMatch(/\nPO NASZYM ATAKU, KONCERNY PALIWOWE/);
    expect(intro.dialogue[6].playerResponse).toBe('OD CZEGO ZACZĄĆ?');
    expect(intro.dialogue[7].text).toMatch(/^STWÓRZ STRONĘ, KTÓRA UDAJE MULTISYSTEM PŁATNICZY/);
    expect(intro.dialogue[7].playerResponse).toBeUndefined();
    expect(intro.firstUnlock).toEqual({ unlockIcons: ['tor_unlocked'], badges: { tor_browser: 1 }, highlightTile: 'tor_browser' });
  });

  it('raport: 3 pozycje z tytułem, lekcją atak i obroną, odpowiedzi idealne', () => {
    expect(def().step6.summary).toMatchObject({
      title: 'ZHAKOWANO SMITH CO.',
      subtitle: 'UKOŃCZONO ZADANIE 7',
      btcReward: 3.07,
      perfectChoices: 3
    });
    expect(def().step6.choices.map((c) => [c.title, c.answer])).toEqual([
      ['FAŁSZYWA BRAMKA PŁATNOŚCI', '6 NAJPOPULARNIEJSZYCH BANKÓW Z LISTY POODLE.COM'],
      ['SMS PO WYCIEKU DANYCH', 'SMS O RAPORCIE BEZPIECZEŃSTWA PO WYCIEKU'],
      ['PODMIENIONA KWOTA', '4/5']
    ]);
    def().step6.choices.forEach((c) => {
      expect((c.attack ?? '').length, `attack D${c.num}`).toBeGreaterThan(60);
      expect((c.defense ?? '').length, `defense D${c.num}`).toBeGreaterThan(60);
    });
  });
});

describe('Misja 7 — etapy, decyzje D1–D3 i dane minigier', () => {
  it('kolejność etapów i aplikacji', () => {
    expect(stages().map((s) => [s.id, s.appId, s.decisions])).toEqual(EXPECTED_STAGES);
  });

  it('pulpit: czat, 5 aplikacji, raport; komponenty zarejestrowane, dane klocków per kafelek', () => {
    expect(def().desktopApps.map((t) => t.id)).toEqual(['chat_shortcut', 'tor_browser', 'web_editor', 'ai_chat', 'sms', 'scam', 'debrief_app']);
    def().desktopApps.forEach((t) => expect(appComponentRegistry[t.componentId], t.componentId).toBeDefined());
    ['tor_browser', 'web_editor', 'ai_chat', 'sms', 'scam'].forEach((id) => expect(blocks()[id], id).toBeDefined());
    // każdy etap ma kafelek na pulpicie
    stages().forEach((s) => expect(def().desktopApps.some((t) => t.id === s.appId), s.id).toBe(true));
  });

  it('każda decyzja 1..3 jest w jednym etapie, w step6 i w danych z identycznym pytaniem i idealną odpowiedzią', () => {
    const decisions = collectDecisions();
    expect(Object.keys(decisions).map(Number).sort()).toEqual([1, 2, 3]);
    for (let k = 1; k <= 3; k++) {
      expect(stages().filter((s) => (s.decisions ?? []).includes(k))).toHaveLength(1);
      const step = def().step6.choices.find((c) => c.num === k)!;
      expect(decisions[k].question).toBe(step.question);
    }
    const ideal = (k: number) => decisions[k].options.find((o) => o.tier === 'ideal');
    // Odpowiedzi w raporcie opisowe (QA R1-ZW-03): raport ukrywa pytanie, gdy decyzja ma tytuł
    expect(ideal(1).reportAnswer ?? ideal(1).label).toBe(def().step6.choices[0].answer);
    expect(ideal(2).reportAnswer ?? ideal(2).label).toBe(def().step6.choices[1].answer);
    const best = resolveScamResult(scamConfig.decision, 4, scamReach(SCAM_VICTIMS, undefined));
    expect(best.outcome.tier).toBe('ideal');
    expect(best.answer).toBe(def().step6.choices[2].answer);
  });

  it('D1 i D2: poziomy opcji, odrzucenie B2 tylko w D2, feedback przy słabszych', () => {
    const d1 = webEditorConfig.decision.options;
    expect(d1.map((o) => [o.id, o.tier, o.reportAnswer ?? o.label])).toEqual([
      [OPTION.banksPopular, 'ideal', '6 NAJPOPULARNIEJSZYCH BANKÓW Z LISTY POODLE.COM'],
      [OPTION.banksWithUnpopular, 'suboptimal', 'SZABLON Z LOGOTYPEM PRO BANK LUB STANDARD BANK']
    ]);
    expect(d1.some((o) => o.reject)).toBe(false);
    expect(d1[1].feedback).toBe('Wstawiłeś mało znany bank zamiast popularnego, więc klienci pominiętego banku nie mieli gdzie się zalogować.');

    const d2 = aiHackerConfig.decision.options;
    expect(d2.map((o) => [o.id, o.tier])).toEqual([
      [OPTION.promptReport, 'ideal'],
      [OPTION.promptRefund, 'suboptimal']
    ]);
    expect(d2.filter((o) => o.reject).map((o) => o.id)).toEqual([OPTION.promptRefund]);
    expect(d2[1].reject!.mentorLine).toBe('ZWROT PIENIĘDZY NIE MA NIC WSPÓLNEGO Z WYCIEKIEM DANYCH. HISTORIA SIĘ NIE KLEI, LUDZIE NIE UWIERZĄ. WYBIERZ INACZEJ.');
    expect(d2[1].feedback.length).toBeGreaterThan(20);
  });

  it('D3: pełna strona — 0 → critical z failTitle, 1–3 → suboptimal, 4 → ideal (4/5)', () => {
    const d = scamConfig.decision;
    const full = scamReach(SCAM_VICTIMS, undefined);
    expect(full).toEqual({ reachable: 5, achievable: 4 });
    const none = resolveScamResult(d, 0, full);
    expect(none.outcome).toMatchObject({ tier: 'critical', failTitle: 'OPERACJA NIEUDANA' });
    expect(none.outcome.failText).toMatch(/Żaden przelew/);
    [1, 2, 3].forEach((n) => {
      const r = resolveScamResult(d, n, full);
      expect(r.outcome).toMatchObject({ tier: 'suboptimal', id: OPTION.transfersPartial });
      expect(r.answer).toBe(`${n}/5`);
    });
    expect(resolveScamResult(d, 4, full)).toMatchObject({ outcome: { tier: 'ideal' }, answer: '4/5' });
  });

  it('D3: ofiary bez banku na stronie (słabsze D1) nie liczą się do D3 — D1 karany raz (QA R1-ZW-01)', () => {
    const d = scamConfig.decision;
    // Brak Jeffrey Bank: zostają ofiary 1, 3, 4 (wszystkie przyjmują kwotę) → 3/3 = ideal
    const noJeffrey = scamReach(SCAM_VICTIMS, ['leprechaun', 'green', 'pro']);
    expect(noJeffrey).toEqual({ reachable: 3, achievable: 3 });
    expect(resolveScamResult(d, 3, noJeffrey)).toMatchObject({ outcome: { tier: 'ideal' }, answer: '3/3' });
    // Brak Leprechaun: ofiary 2 (zawsze odmawia), 3, 5 → osiągalne 2; 1/3 = suboptimal z własnym id
    const noLep = scamReach(SCAM_VICTIMS, ['green', 'jeffrey', 'pro']);
    expect(noLep).toEqual({ reachable: 3, achievable: 2 });
    const partial = resolveScamResult(d, 1, noLep);
    expect(partial).toMatchObject({ outcome: { tier: 'suboptimal' }, answer: '1/3' });
    expect(partial.outcome.id).toBe(`${OPTION.transfersPartial}_of_2_3`);
    // „LEPIEJ” w raporcie dla tej strony: 2/3
    const variants = scamBetterAnswerVariants(d, SCAM_VICTIMS);
    expect(variants.find((v) => v.when.optionId === partial.outcome.id)?.answer).toBe('2/3');
    // Każdy wariant suboptimal ze słabszego D1 ma swój „LEPIEJ”
    expect(def().step6?.choices.find((c) => c.num === 3)?.answerVariants).toEqual(variants);
  });

  it('D3: każda strona ze słabszego D1 (brak 0–2 banków ofiar) i każda liczba przelewów — poziom, odpowiedź, „LEPIEJ” i mostek (QA R2-03)', () => {
    const d = scamConfig.decision;
    const variants = scamBetterAnswerVariants(d, SCAM_VICTIMS);
    const victimBanks = [...new Set(SCAM_VICTIMS.map((v) => v.bankId))];
    const others = ['homely', 'national', 'future'];
    const pts = (tier: ChoiceOutcome) => pointsForTier(tier, 100, 3);
    // Szablon ma 6 pól i 2 obce logo, więc brakuje najwyżej 2 banków ofiar.
    for (let mask = 0; mask < 1 << victimBanks.length; mask++) {
      const missing = victimBanks.filter((_, i) => mask & (1 << i));
      if (missing.length > 2) continue;
      const site = [...victimBanks.filter((b) => !missing.includes(b)), ...others, 'pro', 'standard'].slice(0, 6);
      const reach = scamReach(SCAM_VICTIMS, site);
      expect(reach.achievable, `strona bez ${missing}`).toBeGreaterThanOrEqual(1); // critical tylko z własnej winy
      for (let t = 0; t <= reach.achievable; t++) {
        const { outcome, answer } = resolveScamResult(d, t, reach);
        expect(answer).toBe(`${t}/${reach.reachable}`);
        const tier = t === 0 ? 'critical' : t >= reach.achievable ? 'ideal' : 'suboptimal';
        expect(outcome.tier, `bez ${missing}, ${t}`).toBe(tier);
        if (tier === 'suboptimal') {
          const better = missing.length ? variants.find((v) => v.when.optionId === outcome.id)?.answer : '4/5';
          expect(better, `LEPIEJ bez ${missing}, ${t}`).toBe(`${reach.achievable}/${reach.reachable}`);
        }
        // Mostek: słabsze D1 (jeśli brakuje banku) + D2 ideał + D3 → wariant gracza i BM zgodne z poziomem i wynikiem
        if (tier === 'critical') continue;
        const d1Tier: ChoiceOutcome = missing.length ? 'suboptimal' : 'ideal';
        const score = pts(d1Tier) + pts('ideal') + pts(tier);
        const c = {
          choices: { 1: { answer: 'X', tier: d1Tier }, 2: { answer: 'X', tier: 'ideal' }, 3: { answer, tier } } as any,
          rejected: {} as any,
          score,
          passingScore: 70
        };
        expect(beatMatches(END_CONDITIONS.d3Ideal, c)).toBe(tier === 'ideal');
        expect(beatMatches(END_CONDITIONS.d3NotIdeal, c)).toBe(tier !== 'ideal');
        const bm = [END_CONDITIONS.perfect, END_CONDITIONS.passingWithFlaws, END_CONDITIONS.belowPassing].filter((w) =>
          beatMatches(w, c)
        );
        expect(bm, `jeden wariant BM: bez ${missing}, ${t}`).toHaveLength(1);
        // Jeden błąd (tylko słabsze D1) nie oblewa misji
        if (missing.length && tier === 'ideal') expect(score).toBeGreaterThanOrEqual(70);
      }
    }
  });

  it('banki: 6 z listy POODLE, 8 logotypów (2 dystraktory), logotypy popularne = lista', () => {
    expect(SEARCH_BANKS).toHaveLength(6);
    expect(BANK_LOGOS).toHaveLength(8);
    expect(webEditorConfig.template.slotCount).toBe(6);
    expect(BANK_LOGOS.filter((l) => !l.popular).map((l) => l.name).sort()).toEqual(['PRO Bank', 'Standard bank']);
    expect(BANK_LOGOS.filter((l) => l.popular).map((l) => l.bankId).sort()).toEqual(SEARCH_BANKS.map((b) => b.bankId).sort());
    expect(BANK_LOGOS.map((l) => l.name)).toEqual([
      'PRO Bank', 'Leprechaun BANK', 'Homely Bank', 'GREEN BANK', 'Standard bank', 'NATIONAL BANK', 'Jeffrey Bank', 'FUTURE BANK'
    ]);
  });

  it('ofiary: 5 ofiar w 3 seriach, jedna przyjęta kwota (poza CHERRY_WOLF16 żadna), banki ofiar istnieją wśród stron', () => {
    const v = scamConfig.victims;
    expect(v).toHaveLength(5);
    expect([...new Set(v.map((x) => x.series))].sort()).toEqual([1, 2, 3]);
    expect(scamConfig.systemMessages.map((m) => m.series)).toEqual([1, 2, 3]);
    const cherry = v.find((x) => x.login === 'CHERRY_WOLF16')!;
    expect(cherry.amounts.filter((a) => a.accepted)).toHaveLength(0);
    v.filter((x) => x !== cherry).forEach((x) => {
      expect(x.amounts, x.login).toHaveLength(3);
      expect(x.amounts.filter((a) => a.accepted), x.login).toHaveLength(1);
      expect(x.smsCode).toMatch(/^\d{3} \d{3}$/);
      expect(x.amounts.every((a) => a.value <= x.balance), x.login).toBe(true);
    });
    expect(v.filter((x) => x.amounts.some((a) => a.accepted))).toHaveLength(4);
    const pages = scamConfig.banks.map((b) => b.bankId);
    v.forEach((x) => expect(pages, x.login).toContain(x.bankId));
    expect(scamConfig.banks.map((b) => b.url)).toEqual(['//BANK.LEPRECHAUN.BIZ/LOGIN', '//GREENBANK.CLOUD/LOGIN', '//BANK.JEFFREY.CLOUD/LOGIN']);
  });

  it('SMS i kolejka: jedno źródło treści, 556 numerów w 3 partiach 200/200/156', () => {
    expect(aiHackerConfig.sms.paragraphs).toBe(SMS_PARAGRAPHS);
    expect(smsConfig.message).toBe(SMS_PARAGRAPHS);
    expect(SMS_PARAGRAPHS).toHaveLength(3);
    expect(SMS_PARAGRAPHS[2]).toBe('HTTPS://WERYFIKACJAKONTA.CLOUD');
    expect(smsConfig.queue.batches.map((b) => b.size)).toEqual([200, 200, 156]);
    expect(smsConfig.queue.batches.reduce((s, b) => s + b.size, 0)).toBe(smsConfig.recipients.count);
    expect(smsConfig.stageIds).toEqual({ paste: STAGE.smsPaste, queue: STAGE.smsQueue });
    expect(aiHackerConfig.vpn).toMatchObject({ targetIp: '203.0.113.194', initialIp: '198.18.44.90' });
    expect(aiHackerConfig.vpn.decisionNum).toBeUndefined();
  });

  it('mostki: kolejny kafelek / etap odblokowuje się dopiero po kwestii gracza', () => {
    const noConv = stages().filter((s) => !(s.completion.conversation ?? []).length);
    expect(noConv.map((s) => s.id)).toEqual([STAGE.torSearch]);
    stages()
      .filter((s) => s.id !== STAGE.torSearch)
      .forEach((s) => {
        expect(s.completion.conversation![0], `pierwszy beat ${s.id}`).toMatchObject({ from: 'player' });
      });
    const tor = stages()[0].completion;
    expect(tor.closeActiveApp).toBe(false);
    expect(tor.unlockIcons).toContain('web_editor_unlocked');
    expect(tor.highlightTile).toBe('web_editor');
    expect(stages()[3].completion.closeActiveApp).toBe(false);
    expect(stages()[3].completion.unlockIcons).toEqual([STAGE.smsQueue]);
    const queueConv = stages()[4].completion.conversation!;
    expect(queueConv[queueConv.length - 1]).toEqual({ from: 'time_jump' });
  });
});

describe('Misja 7 — warunki mostka końcowego (beatMatches)', () => {
  const ctx = (choices: Record<number, { tier: ChoiceOutcome }>, rejected: number[] = [], score = 100) => ({
    choices: Object.fromEntries(Object.entries(choices).map(([k, v]) => [k, { answer: 'X', ...v }])) as any,
    rejected: Object.fromEntries(rejected.map((num) => [num, [{ num }]])) as any,
    score,
    passingScore: 70
  });
  const ideal = { 1: { tier: 'ideal' as const }, 2: { tier: 'ideal' as const }, 3: { tier: 'ideal' as const } };

  it('100% bez odrzuceń = wariant 1; odrzucenie D2 = wariant 2; wynik < 70% = wariant 3', () => {
    const perfect = ctx(ideal);
    expect(beatMatches(END_CONDITIONS.perfect, perfect)).toBe(true);
    expect(beatMatches(END_CONDITIONS.passingWithFlaws, perfect)).toBe(false);
    expect(beatMatches(END_CONDITIONS.belowPassing, perfect)).toBe(false);

    const rejectedD2 = ctx(ideal, [2], 94);
    expect(beatMatches(END_CONDITIONS.perfect, rejectedD2)).toBe(false);
    expect(beatMatches(END_CONDITIONS.passingWithFlaws, rejectedD2)).toBe(true);

    const weakD3 = ctx({ ...ideal, 3: { tier: 'suboptimal' } }, [], 83);
    expect(beatMatches(END_CONDITIONS.passingWithFlaws, weakD3)).toBe(true);
    expect(beatMatches(END_CONDITIONS.d3NotIdeal, weakD3)).toBe(true);
    expect(beatMatches(END_CONDITIONS.d3Ideal, weakD3)).toBe(false);

    const low = ctx({ 1: { tier: 'suboptimal' }, 2: { tier: 'suboptimal' }, 3: { tier: 'suboptimal' } }, [], 50);
    expect(beatMatches(END_CONDITIONS.belowPassing, low)).toBe(true);
    expect(beatMatches(END_CONDITIONS.passingWithFlaws, low)).toBe(false);
    expect(beatMatches(END_CONDITIONS.perfect, low)).toBe(false);
  });
});

describe('Misja 7 — przepływ przez silnik i mostek końcowy', () => {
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

  const runAll = (d1: ChoiceOutcome, d3: ChoiceOutcome) => {
    const store = useMissionStore.getState();
    store.completeStage(STAGE.torSearch);
    driveBridge();
    report(1, d1);
    store.completeStage(STAGE.webProject);
    driveBridge();
    report(2, 'ideal', OPTION.promptReport);
    store.completeStage(STAGE.aiSms);
    driveBridge();
    store.completeStage(STAGE.smsPaste);
    driveBridge();
    store.completeStage(STAGE.smsQueue);
    driveBridge();
    report(3, d3, d3 === 'ideal' ? OPTION.transfersIdeal : OPTION.transfersPartial);
    store.completeStage(STAGE.scam);
    driveBridge();
  };

  it('start: //TOR odblokowany, reszta nie; ścieżka idealna odblokowuje kolejne aplikacje i kończy 100%', () => {
    const st0 = useMissionStore.getState();
    expect(st0.unlockedIcons).toContain('tor_unlocked');
    expect(st0.unlockedIcons).not.toContain('web_editor_unlocked');
    expect(ready(STAGE.torSearch)).toBe(true);
    expect(ready(STAGE.smsQueue)).toBe(false);

    const store = useMissionStore.getState();
    store.completeStage(STAGE.torSearch);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('web_editor_unlocked');

    report(1, 'ideal', OPTION.banksPopular);
    store.completeStage(STAGE.webProject);
    // kwestia gracza jeszcze nie kliknięta: kafelek nie jest odblokowany
    expect(useMissionStore.getState().unlockedIcons).not.toContain('ai_chat_unlocked');
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('ai_chat_unlocked');
    expect(chatTexts()).toContain('ZRÓB TAK, ŻEBY BYŁO DOBRZE');

    report(2, 'ideal', OPTION.promptReport);
    store.completeStage(STAGE.aiSms);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('sms_unlocked');

    useMissionStore.setState({ activeApp: 'sms' });
    store.completeStage(STAGE.smsPaste);
    expect(useMissionStore.getState().activeApp).toBe('sms');
    expect(ready(STAGE.smsQueue)).toBe(false);
    driveBridge();
    expect(chatTexts()).toContain('WYSYŁAM NUMERY PRACOWNIKÓW SMITH CO.');
    expect(ready(STAGE.smsQueue)).toBe(true);

    store.completeStage(STAGE.smsQueue);
    driveBridge();
    expect(chatTexts()).toContain('CIERPLIWOŚCI. LUDZIE CZYTAJĄ SMS-Y W PRZERWIE OD PRACY');
    expect(useMissionStore.getState().unlockedIcons).toContain('scam_unlocked');

    report(3, 'ideal', OPTION.transfersIdeal);
    store.completeStage(STAGE.scam);
    driveBridge();
    const fin = useMissionStore.getState();
    expect(fin.score).toBe(100);
    expect(fin.btcReward).toBe(3.07);
    expect(fin.unlockedIcons).toContain('debrief_app');
    const texts = chatTexts();
    expect(texts).toContain('WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ ŻE TO KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ');
    expect(texts).not.toContain('NIE WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ, ŻE TO I TAK KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ');
    expect(texts.filter((t) => t.startsWith('BĄDŹ DOBREJ MYŚLI'))).toEqual(['BĄDŹ DOBREJ MYŚLI']);
  });

  it('D3 słabsze niż 4/5: wariant gracza „NIE WSZYSTKO…” i BM z ostrzeżeniem o szczegółach (wynik >= 70%)', () => {
    runAll('ideal', 'suboptimal');
    const texts = chatTexts();
    expect(texts).toContain('NIE WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ, ŻE TO I TAK KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ');
    expect(texts).not.toContain('WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ ŻE TO KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ');
    expect(texts).toContain('BĄDŹ DOBREJ MYŚLI. ALE NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW');
    expect(useMissionStore.getState().score).toBeGreaterThanOrEqual(70);
  });

  it('odrzucenie promptu o zwrocie (B2) w D2 daje wariant 2 mostka końcowego', () => {
    useMissionStore.getState().rejectDecision({
      num: 2,
      question: aiHackerConfig.decision.question,
      optionId: OPTION.promptRefund,
      answer: 'X',
      tier: 'suboptimal',
      mentorLine: 'ZWROT PIENIĘDZY?'
    });
    runAll('ideal', 'ideal');
    const texts = chatTexts();
    expect(texts).toContain('BĄDŹ DOBREJ MYŚLI. ALE NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW');
    expect(texts).not.toContain('BĄDŹ DOBREJ MYŚLI');
  });

  it('wynik < 70% daje wariant 3 mostka końcowego', () => {
    const store = useMissionStore.getState();
    report(1, 'suboptimal', OPTION.banksWithUnpopular);
    report(2, 'suboptimal', OPTION.promptRefund);
    report(3, 'suboptimal', OPTION.transfersPartial);
    expect(store.score).toBeDefined();
    expect(useMissionStore.getState().score).toBeLessThan(70);
    store.completeStage(STAGE.scam);
    driveBridge();
    expect(chatTexts()).toContain('ZOBACZYMY. ZA DUŻO BŁĘDÓW JAK NA KOGOŚ, KTO CHCE DO NAS DOŁĄCZYĆ. PRZEJRZYJ RAPORT');
  });

  it('critical w D3 (0/5) otwiera ekran porażki z failTitle', () => {
    useMissionStore.getState().reportDecision({
      num: 3,
      question: scamConfig.decision.question,
      answer: '0/5',
      optionId: OPTION.transfersNone,
      tier: 'critical',
      feedback: '',
      failTitle: 'OPERACJA NIEUDANA'
    });
    expect(useMissionStore.getState().isDetectedModalOpen).toBe(true);
  });
});

describe('Misja 7 — czystość danych', () => {
  it('bez znaczników TODO_VR i TODO_WŁAŚCICIEL', () => {
    const json = JSON.stringify({ def: def(), blocks: def().blocks });
    expect(json).not.toContain('TODO_VR');
    expect(json).not.toContain('TODO_WŁAŚCICIEL');
  });

  it('kwoty w zł, nie w dolarach', () => {
    expect(scamConfig.currency).toBe('zł');
    expect(JSON.stringify(blocks())).not.toContain('$');
  });
});
