import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { getMission } from '../src/engine/registry/missionRegistry';
import { appComponentRegistry } from '../src/engine/registry/appRegistry';
import { resolveDecisionCount } from '../src/engine/core/scoring';
import { isStageReady } from '../src/engine/core/appStage';
import { beatMatches } from '../src/engine/core/beatCondition';
import { scorm2004 } from '../src/engine/scorm/scorm2004';
import type { ChoiceOutcome, MissionDefinition } from '../src/engine/types/mission';
import {
  AGENCY_EMAIL,
  CRACKED_PASSWORD,
  END_CONDITIONS,
  GREEDER_EMAIL,
  HACKER_EMAIL,
  HACKER_IBAN,
  OPTION,
  REAL_ANDERSON_EMAIL,
  STAGE,
  crackerConfig,
  mailConfig,
  passManagerConfig,
  pdfEditorConfig,
  vpnConfig
} from '../src/scenarios/mission_08_vinci_pr/stages';

// ---------------------------------------------------------------------------
// TESTY MISJI 8 (VINCI PR), wzorzec B (etapy + minigry)
// Źródło prawdy: RedBlueTeam/src/scenarios/mission_08_vinci_pr/scenario.md
// ---------------------------------------------------------------------------

const MISSION_ID = 'mission-8-vinci-pr';
const def = (): MissionDefinition => getMission(MISSION_ID) as MissionDefinition;
const stages = () => def().stages ?? [];
const blocks = (): Record<string, any> => (def().blocks ?? {}) as Record<string, any>;

const EXPECTED_STAGES: Array<[string, string, number[]]> = [
  ['vpn', 'vpn_app', []],
  ['cracker', 'password_cracker', []],
  ['mail_login', 'mail', []],
  ['mail_agency', 'mail', [1]],
  ['pass_manager', 'password_manager', []],
  ['mail_2fa', 'mail', []],
  ['mail_signal', 'mail', []],
  ['pdf_fields', 'pdf_editor', []],
  ['pdf_account', 'pdf_editor', []],
  ['mail_compose', 'mail', []],
  ['mail_dispute', 'mail', []]
];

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

describe('Misja 8 — metadane, intro i raport (scenario.md)', () => {
  it('ładuje definicję Vinci PR (1 decyzja, próg 70%, 2.38 BTC, #00ff66, 28.05.2026)', () => {
    const m = def().mission;
    expect(m.id).toBe(MISSION_ID);
    expect(m.title).toBe('MISJA 8 – VINCI PR');
    expect(m.targetCompany).toBe('Vinci PR');
    expect(m.rewardBtc).toBe(2.38);
    expect(m.hideLiveScore).toBe(true);
    expect(m.decisionCount).toBe(1);
    expect(m.passingScore).toBe(70);
    expect(m.accentColor).toBe('#00ff66');
    expect(m.date).toBe('28.05.2026');
    expect(resolveDecisionCount(def())).toBe(1);
  });

  it('intro: 5 węzłów BM 1:1 z VR, odblokowanie //VPN', () => {
    const intro = def().intro as any;
    expect(intro.dialogue).toHaveLength(5);
    expect(intro.dialogue[0].text).toBe('TO JUŻ CHYBA BĘDZIE OSTATNI TEST. MOŻEMY ZACZYNAĆ?');
    expect(intro.dialogue[0].playerResponse).toBe('W KOŃCU, NIE MOGĘ SIĘ JUŻ DOCZEKAĆ');
    expect(intro.dialogue[4].text).toContain('MARKETING@VINCIPR.CLOUD');
    expect(intro.dialogue[4].playerResponse).toMatch(/DAJ MI TYLKO CHWILĘ NA ZMIANĘ IP$/);
    expect(intro.firstUnlock).toEqual({
      unlockIcons: ['vpn_unlocked', 'vpn_app'],
      badges: { vpn_app: 1 },
      highlightTile: 'vpn_app'
    });
  });

  it('raport: 1 pozycja z tytułem i lekcją (przejęcie skrzynki bez 2FA + filtr na sobowtóra), odpowiedź idealna', () => {
    expect(def().step6.summary).toMatchObject({
      title: 'ZHAKOWANO VINCI PR',
      subtitle: 'UKOŃCZONO ZADANIE 8',
      btcReward: 2.38,
      perfectChoices: 1
    });
    expect(def().step6.choices.map((c) => [c.title, c.answer])).toEqual([['PRZEKIEROWANIE I SOBOWTÓR', HACKER_EMAIL]]);
    // Lekcja o 2FA i haśle wcielona do D1 po usunięciu oceny kodu 2FA (decyzja właściciela 04.12.2026)
    const d1 = def().step6.choices[0];
    expect(d1.attack).toContain('VINCIPR123');
    expect(d1.defense).toContain('2FA');
    // Audyt merytoryczny 07.12.2026 (M8-Ś1–Ś3): przekierowanie na sobowtóra, zmiana hasła nie wystarcza, faktura → telefon
    expect(d1.defense).toContain('przekierowanie poczty poza firmę');
    expect(d1.defense).toContain('sama zmiana hasła');
    expect(d1.defense).toContain('numer z umowy');
    def().step6.choices.forEach((c) => {
      expect((c.attack ?? '').length, `attack D${c.num}`).toBeGreaterThan(60);
      expect((c.defense ?? '').length, `defense D${c.num}`).toBeGreaterThan(60);
    });
  });
});

describe('Misja 8 — etapy, decyzja D1 i spójność danych', () => {
  it('kolejność 11 etapów i aplikacji', () => {
    expect(stages().map((s) => [s.id, s.appId, s.decisions])).toEqual(EXPECTED_STAGES);
  });

  it('pulpit: czat, 5 aplikacji, raport; komponenty zarejestrowane, dane klocków per kafelek', () => {
    expect(def().desktopApps.map((t) => t.id)).toEqual([
      'chat_shortcut',
      'vpn_app',
      'mail',
      'password_cracker',
      'password_manager',
      'pdf_editor',
      'debrief_app'
    ]);
    def().desktopApps.forEach((t) => expect(appComponentRegistry[t.componentId], t.componentId).toBeDefined());
    ['vpn_app', 'password_cracker', 'mail', 'password_manager', 'pdf_editor'].forEach((id) =>
      expect(blocks()[id], id).toBeDefined()
    );
    stages().forEach((s) => expect(def().desktopApps.some((t) => t.id === s.appId), s.id).toBe(true));
  });

  it('jedyna decyzja D1 jest w jednym etapie, w step6 i w danych z identycznym pytaniem i idealną odpowiedzią', () => {
    const decisions = collectDecisions();
    expect(Object.keys(decisions).map(Number).sort()).toEqual([1]);
    for (let k = 1; k <= 1; k++) {
      expect(stages().filter((s) => (s.decisions ?? []).includes(k))).toHaveLength(1);
      const step = def().step6.choices.find((c) => c.num === k)!;
      expect(decisions[k].question).toBe(step.question);
      const ideals = decisions[k].options.filter((o) => o.tier === 'ideal');
      expect(ideals).toHaveLength(1);
      expect(ideals[0].label).toBe(step.answer);
    }
  });

  it('D1: critical K.A.MOSS z failText, ideal T.ANDERSON@VINCI-PR.CLOUD, B2 HACKER123@CLOUD.COM', () => {
    const d1 = mailConfig.agencyInbox.decision.options;
    expect(d1.map((o) => [o.id, o.label, o.tier])).toEqual([
      [OPTION.d1Moss, 'K.A.MOSS@VPR.CLOUD', 'critical'],
      [OPTION.d1Anderson, HACKER_EMAIL, 'ideal'],
      [OPTION.d1Hacker, 'HACKER123@CLOUD.COM', 'suboptimal']
    ]);
    expect(d1[0].failText).toMatch(/VPR\.CLOUD/);
    expect(d1[2].reject?.mentorLine).toBe('Z TAKIEGO ADRESU NIKT W GREEDER FAKTURY NIE OPŁACI. WYBIERZ INACZEJ.');
    expect(d1[2].feedback.length).toBeGreaterThan(20);
  });

  it('logowanie 2FA bez oceny: menedżer haseł na stronie logowania i jeden kod 79513 na tablecie (jak w VR)', () => {
    expect((mailConfig.twoFa as any).decision).toBeUndefined();
    expect(mailConfig.twoFa.tabletPanel.code).toBe('79513');
    expect(mailConfig.twoFa.passwordManager.accounts).toBe(passManagerConfig.accounts);
    expect(mailConfig.twoFa.passwordManager.accounts.filter((a) => a.selectable).map((a) => a.login)).toEqual([
      HACKER_EMAIL
    ]);
  });

  it('spójność adresów, kont i wartości w danych misji', () => {
    expect(vpnConfig).toMatchObject({ initialIp: '198.51.100.76', targetIp: '198.18.141.39' });
    expect(vpnConfig.decisionNum).toBeUndefined();
    expect(crackerConfig.targetEmail).toBe(AGENCY_EMAIL);
    expect(crackerConfig.crackedPassword).toBe(CRACKED_PASSWORD);
    expect(passManagerConfig.accounts.find((a) => a.selectable)?.login).toBe(HACKER_EMAIL);
    expect(pdfEditorConfig.newAccount).toBe(HACKER_IBAN);
    expect(mailConfig.greederEmail).toBe(GREEDER_EMAIL);
    // Prawdziwy Anderson zostaje nadawcą maili, sobowtór — kontem hakera
    expect(REAL_ANDERSON_EMAIL).toBe('T.ANDERSON@VINCIPR.CLOUD');
    expect(HACKER_EMAIL).toBe('T.ANDERSON@VINCI-PR.CLOUD');
    expect(mailConfig.agencyInbox.emails.some((e) => e.from === REAL_ANDERSON_EMAIL)).toBe(true);
    expect(mailConfig.signalInbox.emails.some((e) => e.from === REAL_ANDERSON_EMAIL && e.role === 'signal')).toBe(true);
  });

  it('mostki: odblokowanie po kwestii gracza, openingConversation na mail_agency, bez godzin w time_jump', () => {
    const withConv = stages().filter((s) => (s.completion.conversation ?? []).length > 0);
    withConv
      .filter((s) => s.id !== STAGE.mail2fa && s.id !== STAGE.mailCompose)
      .forEach((s) => {
        expect(s.completion.conversation![0], `pierwszy beat ${s.id}`).toMatchObject({ from: 'player' });
      });

    const agencyStage = stages().find((s) => s.id === STAGE.mailAgency)!;
    expect(agencyStage.openingConversation).toHaveLength(1);
    expect(agencyStage.openingConversation![0]).toMatchObject({ from: 'player' });

    [STAGE.mail2fa, STAGE.mailCompose].forEach((id) => {
      const st = stages().find((s) => s.id === id)!;
      expect(st.completion.closeActiveApp).toBe(false);
      expect(st.completion.unlockDelayMs).toBe(0);
      expect(st.completion.conversation).toEqual([{ from: 'time_jump' }]);
    });

    const endConv = stages().find((s) => s.id === STAGE.mailDispute)!.completion.conversation!;
    const endPlayers = endConv.filter((b) => b.from === 'player').map((b) => (b as { label: string }).label);
    expect(endPlayers).toEqual([
      'UDAŁO NAM SIĘ. FAKTURA ZOSTAŁA OPŁACONA. PRZY OKAZJI ZASIALIŚMY NIEZŁY FERMENT W VINCI PR I GREEDER',
      'TO JAK? JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?',
      'HALO?',
      'JESTEŚ TAM?'
    ]);
  });
});

describe('Misja 8 — warunki mostka końcowego (beatMatches)', () => {
  const ctx = (rejected: number[], score: number) => ({
    choices: { 1: { answer: 'X', tier: 'ideal' as const }, 2: { answer: 'X', tier: 'ideal' as const } },
    rejected: Object.fromEntries(rejected.map((num) => [num, [{ num }]])) as any,
    score,
    passingScore: 70
  });

  it('100% bez odrzuceń = wariant 1; 50% (odrzucenie w D1) = wariant 3; wariant 2 nieosiągalny przy jednej decyzji', () => {
    const perfect = ctx([], 100);
    expect(beatMatches(END_CONDITIONS.perfect, perfect)).toBe(true);
    expect(beatMatches(END_CONDITIONS.passingWithFlaws, perfect)).toBe(false);
    expect(beatMatches(END_CONDITIONS.belowPassing, perfect)).toBe(false);

    const oneReject = ctx([1], 50);
    expect(beatMatches(END_CONDITIONS.perfect, oneReject)).toBe(false);
    expect(beatMatches(END_CONDITIONS.passingWithFlaws, oneReject)).toBe(false);
    expect(beatMatches(END_CONDITIONS.belowPassing, oneReject)).toBe(true);
  });
});

describe('Misja 8 — przepływ przez silnik i warianty końcowe', () => {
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

  const runIdealFlow = () => {
    const store = useMissionStore.getState();
    store.completeStage(STAGE.vpn);
    driveBridge();
    store.completeStage(STAGE.cracker);
    driveBridge();
    store.completeStage(STAGE.mailLogin);
    driveBridge();
    report(1, 'ideal', OPTION.d1Anderson);
    store.completeStage(STAGE.mailAgency);
    driveBridge();
    store.completeStage(STAGE.passManager);
    driveBridge();
    store.completeStage(STAGE.mail2fa);
    driveBridge();
    store.completeStage(STAGE.mailSignal);
    driveBridge();
    store.completeStage(STAGE.pdfFields);
    driveBridge();
    store.completeStage(STAGE.pdfAccount);
    driveBridge();
    store.completeStage(STAGE.mailCompose);
    driveBridge();
    store.completeStage(STAGE.mailDispute);
    driveBridge();
  };

  it('start: //VPN odblokowany, reszta nie; pełna ścieżka idealna kończy 100% i 2.38 BTC', () => {
    const st0 = useMissionStore.getState();
    expect(st0.unlockedIcons).toContain('vpn_unlocked');
    expect(st0.unlockedIcons).not.toContain('mail_unlocked');
    expect(ready(STAGE.vpn)).toBe(true);
    expect(ready(STAGE.mailAgency)).toBe(false);

    const store = useMissionStore.getState();
    store.completeStage(STAGE.vpn);
    expect(useMissionStore.getState().unlockedIcons).not.toContain('mail_unlocked');
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('mail_unlocked');
    expect(useMissionStore.getState().unlockedIcons).toContain('cracker_unlocked');

    store.completeStage(STAGE.cracker);
    driveBridge();
    useMissionStore.setState({ activeApp: 'mail' });
    store.completeStage(STAGE.mailLogin);
    driveBridge();
    expect(ready(STAGE.mailAgency)).toBe(true);
    expect(chatTexts()).toContain(
      'OK. NIE MA ŻADNYCH DODATKOWYCH ZABEZPIECZEŃ. MAM CAŁKOWITY DOSTĘP DO MAILA. ZAKŁADAM FILTRY, A POTEM PRZEJRZĘ WSZYSTKIE STARE WIADOMOŚCI'
    );

    report(1, 'ideal', OPTION.d1Anderson);
    store.completeStage(STAGE.mailAgency);
    driveBridge();
    expect(chatTexts()).toContain(
      'SZLAG! WYLOGOWAŁO MNIE. CHYBA SIĘ ZORIENTOWALI. MAM STARĄ FAKTURĘ, KTÓRĄ WYSYŁALI DO FIRMY OLI. NA JEJ PODSTAWIE STWORZYMY NASZĄ WERSJĘ DOKUMENTU. DOBRZE, ŻE ZROBIŁEM FILTRY W SKRZYNCE, KTÓRE PRZESYŁAJĄ ICH CAŁĄ KORESPONDENCJĘ DO MNIE'
    );
    expect(useMissionStore.getState().unlockedIcons).toContain('passmgr_unlocked');

    store.completeStage(STAGE.passManager);
    driveBridge();
    expect(ready(STAGE.mail2fa)).toBe(true);

    store.completeStage(STAGE.mail2fa);
    driveBridge();
    expect(ready(STAGE.mailSignal)).toBe(true);

    store.completeStage(STAGE.mailSignal);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('pdf_editor_unlocked');

    store.completeStage(STAGE.pdfFields);
    driveBridge();
    expect(chatTexts()).toContain(HACKER_IBAN);
    expect(ready(STAGE.pdfAccount)).toBe(true);

    store.completeStage(STAGE.pdfAccount);
    driveBridge();
    expect(ready(STAGE.mailCompose)).toBe(true);

    store.completeStage(STAGE.mailCompose);
    driveBridge();
    expect(ready(STAGE.mailDispute)).toBe(true);

    store.completeStage(STAGE.mailDispute);
    driveBridge();
    const fin = useMissionStore.getState();
    expect(fin.score).toBe(100);
    expect(fin.btcReward).toBe(2.38);
    expect(fin.unlockedIcons).toContain('debrief_app');
    expect(chatTexts()).toContain('DOBRA ROBOTA!');
    expect(chatTexts().slice(-3)).toEqual(['TO JAK? JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?', 'HALO?', 'JESTEŚ TAM?']);
  });

  it('odrzucenie B2 w D1 (50%, poniżej progu 70%) daje wariant 3 mostka końcowego', () => {
    useMissionStore.getState().rejectDecision({
      num: 1,
      question: mailConfig.agencyInbox.decision.question,
      optionId: OPTION.d1Hacker,
      answer: 'HACKER123@CLOUD.COM',
      tier: 'suboptimal',
      mentorLine: mailConfig.agencyInbox.decision.options[2].reject!.mentorLine
    });
    runIdealFlow();
    expect(useMissionStore.getState().score).toBe(50);
    expect(chatTexts()).toContain('PRZELEW POSZEDŁ, ALE ZROBIŁEŚ ZA DUŻO BŁĘDÓW PO DRODZE. PRZEJRZYJ RAPORT');
  });

  it('critical w D1 (K.A.MOSS@VPR.CLOUD) otwiera modal porażki z failText', () => {
    const moss = mailConfig.agencyInbox.decision.options[0];
    useMissionStore.getState().reportDecision({
      num: 1,
      question: mailConfig.agencyInbox.decision.question,
      answer: moss.label,
      optionId: moss.id,
      tier: 'critical',
      feedback: moss.feedback,
      failText: moss.failText
    });
    const st = useMissionStore.getState();
    expect(st.isDetectedModalOpen).toBe(true);
    expect(st.detectionReason?.details).toBe(moss.failText);
  });
});

describe('Misja 8 — czystość danych', () => {
  it('bez znaczników TODO_VR i TODO_WŁAŚCICIEL oraz bez FIRMY AGATY', () => {
    const json = JSON.stringify({ def: def(), blocks: def().blocks });
    expect(json).not.toContain('TODO_VR');
    expect(json).not.toContain('TODO_WŁAŚCICIEL');
    expect(json).not.toContain('FIRMY AGATY');
  });
});
