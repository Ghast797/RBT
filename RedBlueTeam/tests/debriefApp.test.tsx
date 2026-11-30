// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { DebriefApp } from '../src/engine/apps/DebriefApp';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { mission2Definition } from '../src/scenarios/mission_02_carbon_flow';
import type { MissionDefinition, PlayerChoiceRecord } from '../src/engine/types/mission';

const def = {
  ...mission2Definition,
  step6: {
    ...mission2Definition.step6,
    choices: [
      { num: 1, question: 'Pytanie 1', answer: 'IDEALNA ODPOWIEDŹ', correct: true, details: 'd', outcome: 'ideal', attack: 'Dlaczego to działa.', defense: 'Jak się bronić.' }
    ]
  }
} as MissionDefinition;

const choice = (extra: Partial<PlayerChoiceRecord>): PlayerChoiceRecord => ({
  num: 1,
  question: 'Pytanie 1',
  answer: 'MOJA ODPOWIEDŹ',
  isCorrect: false,
  details: 'szczegóły',
  outcome: 'suboptimal',
  ...extra
});

describe('DebriefApp (komponent)', () => {
  beforeEach(() => useMissionStore.getState().loadMission(def));
  afterEach(cleanup);

  const show = (c: PlayerChoiceRecord) => {
    useMissionStore.setState({ playerChoices: [c], expandedChoiceIndex: 0 });
    return render(<DebriefApp initialView="summary" />);
  };

  it('ENG-16: przy wyborze innym niż idealny raport mówi „CO BYŁO ŹLE” i „LEPIEJ” z idealną odpowiedzią', () => {
    show(choice({}));
    expect(screen.getByText('Co było źle:')).toBeTruthy();
    expect(screen.getByText('LEPIEJ')).toBeTruthy();
    expect(screen.getByText(/IDEALNA ODPOWIEDŹ/)).toBeTruthy();
    expect(screen.queryByText(/dlaczego to zadziałało/)).toBeNull();
    expect(screen.getByText('Dlaczego to działa.')).toBeTruthy();
  });

  it('ENG-16: przy idealnym wyborze bez „co było źle” i „lepiej”, same lekcje', () => {
    show(choice({ outcome: 'ideal', isCorrect: true, answer: 'IDEALNA ODPOWIEDŹ' }));
    expect(screen.queryByText('LEPIEJ')).toBeNull();
    expect(screen.queryByText('Co było źle:')).toBeNull();
    expect(screen.getByText(/Atak — jak to zadziałało:/)).toBeTruthy();
  });

  it('tytuł decyzji z lekcji zastępuje pytanie z ekranu', () => {
    useMissionStore.getState().loadMission({
      ...def,
      step6: { ...def.step6, choices: def.step6.choices.map((c) => ({ ...c, title: 'FAŁSZYWA DOMENA' })) }
    } as typeof def);
    show(choice({}));
    expect(screen.getByText('DECYZJA 1 · FAŁSZYWA DOMENA')).toBeTruthy();
    expect(screen.queryByText('Pytanie 1')).toBeNull();
  });

  it('NEW-07: feedback odrzuconej opcji pod linią „odrzucone przez BYTE_MASTERA”', () => {
    show(choice({ rejectedAttempts: [{ optionId: 'o', answer: 'ZŁA', tier: 'suboptimal', mentorLine: 'Nie.', feedback: 'Bo to ryzykowne.' }] }));
    expect(screen.getByText(/Najpierw: ZŁA — odrzucone przez BYTE_MASTERA/)).toBeTruthy();
    expect(screen.getByText('Bo to ryzykowne.')).toBeTruthy();
  });

  it('NEW-07: bez feedbacku nie ma dodatkowej linii', () => {
    const { container } = show(choice({ rejectedAttempts: [{ optionId: 'o', answer: 'ZŁA', tier: 'suboptimal', mentorLine: 'Nie.' }] }));
    expect(container.querySelector('[data-rejected-feedback]')).toBeNull();
  });

  it('NEW-06: ciąg dalszy rozmowy widać pod odpowiedzią jako „→ odpowiedź”', () => {
    show(choice({ followUps: ['CHWILA, NIE TAK SZYBKO…'] }));
    expect(screen.getByText(/→ CHWILA, NIE TAK SZYBKO…/)).toBeTruthy();
  });
});

describe('DebriefApp: blokada powtórki po wysłaniu wyniku (NEW-01)', () => {
  beforeEach(() => {
    useMissionStore.setState({ isScormTerminated: false });
    useMissionStore.getState().loadMission(def);
  });
  afterEach(() => {
    cleanup();
    useMissionStore.setState({ isScormTerminated: false });
  });

  it('po Terminate zamiast „POWTÓRZ ZADANIE” jest komunikat o zamknięciu okna', () => {
    useMissionStore.setState({ playerChoices: [choice({})], expandedChoiceIndex: 0, isScormTerminated: true });
    render(<DebriefApp initialView="summary" />);
    expect(screen.getByTestId('scorm-sent-notice').textContent).toBe(
      'WYNIK ZOSTAŁ WYSŁANY DO MOODLE. ABY ZAGRAĆ PONOWNIE, ZAMKNIJ TO OKNO I URUCHOM AKTYWNOŚĆ W MOODLE JESZCZE RAZ.'
    );
    expect(screen.queryByText('POWTÓRZ ZADANIE')).toBeNull();
  });

  it('bez wysłanego wyniku przycisk „POWTÓRZ ZADANIE” jest dostępny', () => {
    useMissionStore.setState({ playerChoices: [choice({})], expandedChoiceIndex: 0 });
    render(<DebriefApp initialView="summary" />);
    expect(screen.queryByTestId('scorm-sent-notice')).toBeNull();
    expect(screen.getAllByText('POWTÓRZ ZADANIE').length).toBeGreaterThan(0);
  });
});

describe('DebriefApp: omówienie decyzji przed podsumowaniem', () => {
  beforeEach(() => useMissionStore.getState().loadMission(def));
  afterEach(cleanup);

  const two = () => {
    useMissionStore.setState({
      playerChoices: [choice({ num: 1 }), choice({ num: 2, question: 'Pytanie 2', answer: 'DRUGA', outcome: 'ideal', isCorrect: true })],
      expandedChoiceIndex: null
    });
    return render(<DebriefApp />);
  };

  it('domyślnie pokazuje omówienie pierwszej decyzji bez wyniku, BTC i wyjścia do Moodle', () => {
    const { container } = two();
    expect(container.querySelector('[data-debrief-view="review"]')).toBeTruthy();
    expect(screen.getByText('DECYZJA 1 Z 2')).toBeTruthy();
    expect(screen.getByText('Dlaczego to działa.')).toBeTruthy();
    expect(screen.queryByText(/OTRZYMANE BITCOINY/)).toBeNull();
    expect(screen.queryByText(/ZAKOŃCZ I WRÓĆ DO MOODLE/)).toBeNull();
    expect(screen.queryByText('POWTÓRZ ZADANIE')).toBeNull();
  });

  it('DALEJ przechodzi do kolejnej decyzji, a po ostatniej do podsumowania', () => {
    const { container } = two();
    fireEvent.click(container.querySelector('[data-review-next]')!);
    expect(screen.getByText('DECYZJA 2 Z 2')).toBeTruthy();
    fireEvent.click(container.querySelector('[data-review-prev]')!);
    expect(screen.getByText('DECYZJA 1 Z 2')).toBeTruthy();
    fireEvent.click(container.querySelector('[data-review-next]')!);
    fireEvent.click(screen.getByText('PRZEJDŹ DO PODSUMOWANIA'));
    expect(container.querySelector('[data-debrief-view="summary"]')).toBeTruthy();
    expect(screen.getByText(/ZAKOŃCZ I WRÓĆ DO MOODLE/)).toBeTruthy();
  });
});
