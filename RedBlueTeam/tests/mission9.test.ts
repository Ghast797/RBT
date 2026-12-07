import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useMissionStore, __setBridgeDelayForTests } from '../src/engine/store/useMissionStore';
import { getMission } from '../src/engine/registry/missionRegistry';
import { appComponentRegistry } from '../src/engine/registry/appRegistry';
import { resolveDecisionCount } from '../src/engine/core/scoring';
import { scorm2004, MockSCORM2004 } from '../src/engine/scorm/scorm2004';
import { mission9Definition, mission9Apps } from '../src/scenarios/mission_09_yourfuel';
import {
  STAGE,
  OPTION,
  torBrowserConfig,
  mapsConfig,
  scriptBuilderConfig,
  jammerCodeConfig,
  parkDroneConfig,
  mission9Stages
} from '../src/scenarios/mission_09_yourfuel/stages';
import type { ChoiceOption, MissionDefinition } from '../src/engine/types/mission';

const MISSION_ID = 'mission-9-yourfuel';
const def = (): MissionDefinition => getMission(MISSION_ID) as MissionDefinition;

function driveBridge() {
  for (let i = 0; i < 60; i++) {
    vi.runAllTimers();
    const st = useMissionStore.getState();
    if (st.timeJump) {
      st.endTimeJump();
      continue;
    }
    if (!st.pendingBridge) return;
    const beat = st.pendingBridge.beats[st.pendingBridge.index];
    if (beat?.from === 'player_choice') return;
    const choice = st.chatAvailableChoices.find((c) => c.bridgeBeat);
    if (choice) st.chooseChatOption(choice.id);
    else return;
  }
}

describe('Misja 9 (YourFuel) — metadane, spójność danych i kanon', () => {
  it('ładuje definicję Misji 9 z rejestru pod pełnym id i skrótem "9"', () => {
    const m = def();
    expect(m).toBeDefined();
    expect(m.mission.id).toBe(MISSION_ID);
    expect(m.mission.title).toBe('MISJA 9 – YOURFUEL');
    expect(m.mission.targetCompany).toBe('YourFuel');
    expect(m.mission.date).toBe('28.05.2026');
    expect(m.mission.rewardBtc).toBe(2.38);
    expect(m.mission.decisionCount).toBe(5);
    expect(m.mission.passingScore).toBe(70);
    expect(m.mission.hideLiveScore).toBe(true);
    expect(resolveDecisionCount(m)).toBe(5);
    expect(getMission('9')?.mission.id).toBe(MISSION_ID);
    expect(getMission('yourfuel')?.mission.id).toBe(MISSION_ID);
  });

  it('każdy appId etapu istnieje w desktopApps i ma zarejestrowany komponent', () => {
    const m = def();
    const tileIds = m.desktopApps.map((a) => a.id);
    expect(tileIds).not.toContain('pendrive');
    expect(tileIds).not.toContain('mail');
    (m.stages ?? []).forEach((s) => expect(tileIds).toContain(s.appId));
    m.desktopApps.forEach((a) => {
      expect(appComponentRegistry[a.componentId] ?? mission9Apps[a.componentId]).toBeDefined();
    });
  });

  it('każda decyzja 1..5 należy do dokładnie jednego etapu i jest w step6.choices', () => {
    const m = def();
    const stages = m.stages ?? [];
    for (let k = 1; k <= 5; k++) {
      expect(stages.filter((s) => s.decisions?.includes(k))).toHaveLength(1);
      expect(m.step6.choices.filter((c) => c.num === k)).toHaveLength(1);
    }
    expect(m.step6.choices).toHaveLength(5);
    expect(m.step6.summary.title).toBe('DANE ZABEZPIECZONE PRZED YOURFUEL');
    expect(m.step6.summary.subtitle).toBe('UKOŃCZONO ZADANIE 9');
  });

  it('pytania w step6.choices są identyczne z ekranem (w tym D3 w czacie) i każda decyzja ma lekcje atak/obrona', () => {
    const m = def();
    const d3Beat = mission9Stages
      .find((s) => s.id === STAGE.jammerCode)!
      .completion.conversation!.find((b) => b.from === 'player_choice') as { question: string };
    const screenQuestions: Record<number, string> = {
      1: torBrowserConfig.results.decision!.question,
      2: scriptBuilderConfig.fileChoice.question,
      3: d3Beat.question,
      4: parkDroneConfig.address.question,
      5: parkDroneConfig.dropDecision.question
    };
    m.step6.choices.forEach((c) => {
      expect(c.question).toBe(screenQuestions[c.num]);
      expect((c.attack ?? '').length).toBeGreaterThan(40);
      expect((c.defense ?? '').length).toBeGreaterThan(40);
    });
    // D3–D5 to kroki ochrony: pole ataku opisuje zagrożenie pod własnym nagłówkiem (decyzja po QA 07.12.2026)
    const labels = Object.fromEntries(m.step6.choices.map((c) => [c.num, c.attackLabel]));
    expect(labels[1]).toBeUndefined();
    expect(labels[2]).toBeUndefined();
    [3, 4, 5].forEach((n) => expect(labels[n]).toBe('Zagrożenie — przed czym chronisz dane:'));
  });

  it('kwestie czatu nie zawierają jawnego hasła do skryptu', () => {
    const chatData = JSON.stringify([def().intro, mission9Stages]);
    expect(chatData).not.toContain('HJ3105081#@!*S');
  });

  it('D4 nie ma przycisku DEZAKTYWUJ w configu drona, a złe parki mają failTitle OPERACJA NIEUDANA', () => {
    expect(JSON.stringify(parkDroneConfig)).not.toContain('DEZAKTYWUJ');
    const badParks = parkDroneConfig.address.options.filter((o) => o.tier === 'critical');
    expect(badParks).toHaveLength(3);
    badParks.forEach((p) => {
      expect(p.failTitle).toBe('OPERACJA NIEUDANA');
      expect(p.failText).toContain('Parku Południowym');
    });
  });

  it('dane //MAPY: 9 kamer (6 z domyślnym hasłem, 3 ze zmienionym), 3 wskazane przez BM, 8 haseł producentów', () => {
    expect(mapsConfig.cameras).toHaveLength(9);
    expect(mapsConfig.cameras.filter((c) => c.defaultPasswordActive)).toHaveLength(6);
    expect(mapsConfig.cameras.filter((c) => !c.defaultPasswordActive)).toHaveLength(3);
    expect(mapsConfig.cameras.filter((c) => c.requestedByMentor).map((c) => c.name)).toEqual([
      'DAHIL DH-P 500',
      'NOVA GO B-8070',
      'HOVIS 1.2'
    ]);
    expect(mapsConfig.vendorPasswords).toHaveLength(8);
  });
});

describe('Misja 9 — przepływ przez silnik, warianty i punktacja', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    __setBridgeDelayForTests(0);
    scorm2004.reset();
    scorm2004.initialize();
    useMissionStore.getState().loadMission(MISSION_ID);
    useMissionStore.getState().finishBiosBoot();
    vi.runAllTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    __setBridgeDelayForTests(2000);
  });

  it('ścieżka idealna od początku do raportu: 100%, 2.38 BTC, wariant 1 BM i zapis SCORM passed', () => {
    const store = useMissionStore.getState();

    // Po BIOSie 5-beatowa rozmowa startowa odblokowuje //TOR dopiero po ostatniej kwestii gracza
    expect(useMissionStore.getState().unlockedIcons).not.toContain('tor_unlocked');
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('tor_unlocked');
    expect(useMissionStore.getState().highlightedTileId).toBe('tor_browser');

    // Etap 1: //TOR (D1 ideal)
    const d1 = torBrowserConfig.results.decision!.options.find((o) => o.id === OPTION.srodmiescie)!;
    store.reportDecision({
      num: 1,
      question: torBrowserConfig.results.decision!.question,
      answer: d1.label,
      optionId: d1.id,
      tier: d1.tier,
      feedback: d1.feedback
    });
    store.completeStage(STAGE.torBuy);
    vi.runAllTimers();
    expect(useMissionStore.getState().unlockedIcons).not.toContain('maps_unlocked');
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('maps_unlocked');
    expect(useMissionStore.getState().highlightedTileId).toBe('maps');

    // Etap 2: //MAPY (kamery -> rozmowa BM -> wysyłka 3 podglądów -> Kevin)
    store.completeStage(STAGE.mapsCameras);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain(STAGE.mapsSend);
    expect(useMissionStore.getState().chatMessages.some((m) => m.text.includes('DAHILA DH-P 500'))).toBe(true);

    store.completeStage(STAGE.mapsSend);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('virus_database_unlocked');
    expect(useMissionStore.getState().chatMessages.some((m) => m.text.includes('KEVIN'))).toBe(true);

    // Etap 3: //BAZA_WIRUSÓW (D2 ideal)
    const d2 = scriptBuilderConfig.fileChoice.options.find((o) => o.id === OPTION.customScript)!;
    store.reportDecision({
      num: 2,
      question: scriptBuilderConfig.fileChoice.question,
      answer: d2.label,
      optionId: d2.id,
      tier: d2.tier,
      feedback: d2.feedback
    });
    store.completeStage(STAGE.virusScript);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('jammer_unlocked');

    // Etap 4: //ZAKŁÓCACZ: SUN-03 (D3 w czacie przy otwartym oknie)
    store.openApp('jammer');
    store.completeStage(STAGE.jammerCode);
    vi.runAllTimers();
    expect(useMissionStore.getState().activeApp).toBe('jammer');
    expect(useMissionStore.getState().chatAvailableChoices.map((c) => c.id).sort()).toEqual([
      OPTION.code418350,
      OPTION.code473849
    ]);
    store.chooseChatOption(OPTION.code473849);
    driveBridge();
    expect(useMissionStore.getState().activeApp).toBeNull();
    expect(useMissionStore.getState().unlockedIcons).toContain('drone_unlocked');
    expect(useMissionStore.getState().decisionChoices[3]?.answer).toBe('TAK — 473 849');

    // Etap 5: //DRON: CONDOR MIT63 (D4 + D5 ideal)
    const d4 = parkDroneConfig.address.options.find((o) => o.id === OPTION.parkPoludniowy)!;
    store.reportDecision({
      num: 4,
      question: parkDroneConfig.address.question,
      answer: d4.reportAnswer!,
      optionId: d4.id,
      tier: d4.tier,
      feedback: d4.feedback
    });
    const d5 = parkDroneConfig.dropDecision.options.find((o) => o.id === OPTION.redBench)!;
    store.reportDecision({
      num: 5,
      question: parkDroneConfig.dropDecision.question,
      answer: d5.label,
      optionId: d5.id,
      tier: d5.tier,
      feedback: d5.feedback
    });
    store.completeStage(STAGE.droneDrop);
    driveBridge();

    const final = useMissionStore.getState();
    expect(final.unlockedIcons).toContain('mission_completed');
    expect(final.score).toBe(100);
    expect(final.btcReward).toBe(2.38);
    expect(final.chatMessages.some((m) => m.text === 'ZOSTAWIŁEM OBUDOWĘ W UMÓWIONYM MIEJSCU')).toBe(true);
    expect(
      final.chatMessages.some(
        (m) => m.text === 'DZIĘKI ZA POMOC. SPRAWDŹ KONTO, PRZELAŁEM CI KILKA BITCOINÓW W RAMACH PODZIĘKOWANIA'
      )
    ).toBe(true);

    const scormRes = store.submitScormAndExit();
    expect(scormRes.success).toBe(true);
    const api = scorm2004.getApi() as MockSCORM2004;
    expect(api.GetValue('cmi.success_status')).toBe('passed');
    expect(api.GetValue('cmi.score.raw')).toBe('100');
  });

  it('wariant Tarnogaj (D1 suboptimal): //MAPY kieruje do //TOR po właściwą listę bez ponownej oceny, wynik 90% i wariant 2 BM', () => {
    const store = useMissionStore.getState();
    driveBridge();

    const tarnogaj = torBrowserConfig.results.decision!.options.find((o) => o.id === OPTION.tarnogaj)!;
    store.reportDecision({
      num: 1,
      question: torBrowserConfig.results.decision!.question,
      answer: tarnogaj.label,
      optionId: tarnogaj.id,
      tier: tarnogaj.tier,
      feedback: tarnogaj.feedback
    });
    store.completeStage(STAGE.torBuy);
    driveBridge();

    // W //MAPY wykryto listę z Tarnogaju -> maps_tarnogaj odblokowuje tor_rebuy
    store.completeStage(STAGE.mapsTarnogaj);
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain(STAGE.torRebuy);
    expect(useMissionStore.getState().highlightedTileId).toBe('tor_browser');
    expect(useMissionStore.getState().chatMessages.some((m) => m.text.includes('TO KAMERY Z TARNOGAJU'))).toBe(true);

    store.completeStage(STAGE.torRebuy);
    driveBridge();
    expect(useMissionStore.getState().highlightedTileId).toBe('maps');

    // Reszta idealna
    store.completeStage(STAGE.mapsCameras);
    driveBridge();
    store.completeStage(STAGE.mapsSend);
    driveBridge();
    store.reportDecision({ num: 2, question: 'D2', answer: 'NIESTANDARDOWY', optionId: OPTION.customScript, tier: 'ideal', feedback: '' });
    store.completeStage(STAGE.virusScript);
    driveBridge();
    store.completeStage(STAGE.jammerCode);
    vi.runAllTimers();
    store.chooseChatOption(OPTION.code473849);
    driveBridge();
    store.reportDecision({ num: 4, question: 'D4', answer: 'PARK POŁUDNIOWY', optionId: OPTION.parkPoludniowy, tier: 'ideal', feedback: '' });
    store.reportDecision({ num: 5, question: 'D5', answer: 'CZERWONA ŁAWKA - UMÓWIONE MIEJSCE', optionId: OPTION.redBench, tier: 'ideal', feedback: '' });
    store.completeStage(STAGE.droneDrop);
    driveBridge();

    const final = useMissionStore.getState();
    expect(final.score).toBe(90);
    expect(final.chatMessages.some((m) => m.text.includes('NIE WSZYSTKO POSZŁO GŁADKO'))).toBe(true);
  });

  it('D2 MALWARE (critical) i D4 zły park (critical z OPERACJA NIEUDANA) odpalają ekran porażki', () => {
    const store = useMissionStore.getState();
    const malware = scriptBuilderConfig.fileChoice.options.find((o) => o.id === OPTION.malware)!;
    store.reportDecision({
      num: 2,
      question: scriptBuilderConfig.fileChoice.question,
      answer: malware.label,
      optionId: malware.id,
      tier: malware.tier,
      feedback: malware.feedback,
      failText: malware.failText
    });
    expect(useMissionStore.getState().isDetectedModalOpen).toBe(true);
    expect(useMissionStore.getState().detectionReason?.title).toBe('ZOSTAŁEŚ WYKRYTY!');
    expect(useMissionStore.getState().detectionReason?.details).toContain('antywirus podniósł alarm');

    store.retryFromChoices();
    const badPark = parkDroneConfig.address.options.find((o) => o.id === OPTION.parkPolnocny)!;
    store.reportDecision({
      num: 4,
      question: parkDroneConfig.address.question,
      answer: badPark.reportAnswer!,
      optionId: badPark.id,
      tier: badPark.tier,
      feedback: badPark.feedback,
      failTitle: badPark.failTitle,
      failText: badPark.failText
    });
    expect(useMissionStore.getState().isDetectedModalOpen).toBe(true);
    expect(useMissionStore.getState().detectionReason?.title).toBe('OPERACJA NIEUDANA');
    expect(useMissionStore.getState().detectionReason?.details).toContain('Parku Północnym');
  });

  it('D3 kod 418 350 (B2 w czacie) i D5 zrzut poza ławką dają wariant kuriera oraz wariant 2 BM', () => {
    const store = useMissionStore.getState();
    driveBridge();

    store.reportDecision({ num: 1, question: 'D1', answer: 'LISTA KAMER ŚRÓDMIEŚCIE', optionId: OPTION.srodmiescie, tier: 'ideal', feedback: '' });
    store.completeStage(STAGE.torBuy);
    driveBridge();
    store.completeStage(STAGE.mapsCameras);
    driveBridge();
    store.completeStage(STAGE.mapsSend);
    driveBridge();
    store.reportDecision({ num: 2, question: 'D2', answer: 'NIESTANDARDOWY', optionId: OPTION.customScript, tier: 'ideal', feedback: '' });
    store.completeStage(STAGE.virusScript);
    driveBridge();

    // D3: najpierw zły kod -> B2 odrzucenie, kara -10 pkt, wybór zostaje otwarty
    store.completeStage(STAGE.jammerCode);
    vi.runAllTimers();
    store.chooseChatOption(OPTION.code418350);
    vi.runAllTimers();
    expect(useMissionStore.getState().decisionTiers[3]).toBeUndefined();
    expect(useMissionStore.getState().score).toBe(90);
    expect(useMissionStore.getState().chatMessages.some((m) => m.text.includes('OBUDOWA ODRZUCIŁA TEN SZYFR'))).toBe(true);
    expect(useMissionStore.getState().chatAvailableChoices.map((c) => c.id)).toEqual([OPTION.code473849]);

    store.chooseChatOption(OPTION.code473849);
    driveBridge();

    // D4 ideal, D5 suboptimal (poza czerwoną ławką)
    store.reportDecision({ num: 4, question: 'D4', answer: 'PARK POŁUDNIOWY', optionId: OPTION.parkPoludniowy, tier: 'ideal', feedback: '' });
    const ground = parkDroneConfig.dropDecision.options.find((o) => o.id === OPTION.ground)!;
    store.reportDecision({
      num: 5,
      question: parkDroneConfig.dropDecision.question,
      answer: ground.label,
      optionId: ground.id,
      tier: ground.tier,
      feedback: ground.feedback
    });
    store.completeStage(STAGE.droneDrop);
    driveBridge();

    const final = useMissionStore.getState();
    expect(final.score).toBe(80);
    expect(
      final.chatMessages.some(
        (m) => m.text === 'ZOSTAWIŁEM OBUDOWĘ W PARKU, ALE NIE NA SAMEJ ŁAWCE. KURIER BĘDZIE MUSIAŁ JEJ POSZUKAĆ'
      )
    ).toBe(true);
    expect(
      final.chatMessages.some(
        (m) => m.text === 'KURIER JĄ ZNALAZŁ, ALE SZUKAŁ DŁUŻSZĄ CHWILĘ. KTOŚ INNY MÓGŁ GO UBIEC'
      )
    ).toBe(true);
    expect(final.chatMessages.some((m) => m.text.includes('NIE WSZYSTKO POSZŁO GŁADKO'))).toBe(true);
  });

  it('mostki odblokowują kafelki dopiero po kwestii gracza', () => {
    const store = useMissionStore.getState();
    driveBridge();
    store.reportDecision({ num: 1, question: 'D1', answer: 'A', optionId: OPTION.srodmiescie, tier: 'ideal', feedback: '' });
    store.completeStage(STAGE.torBuy);
    vi.runAllTimers();
    expect(useMissionStore.getState().unlockedIcons).not.toContain('maps_unlocked');
    driveBridge();
    expect(useMissionStore.getState().unlockedIcons).toContain('maps_unlocked');
  });
});

// Utrzymanie użycia typu ChoiceOption dla czytelności importów
export type _M9OptionCheck = ChoiceOption;
