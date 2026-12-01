// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import { sounds } from '../src/engine/audio/soundEffects';
import { OPTION, STAGE, webEditorConfig as cfg } from '../src/scenarios/mission_06_greeder/stages';
import { WebEditorApp, SAVED_SCREEN_MS } from '../src/scenarios/mission_06_greeder/minigames/WebEditorApp';
import {
  clearSlot,
  isPlacementComplete,
  matchLayoutOption,
  placeElement,
  type TermsPlacement
} from '../src/scenarios/mission_06_greeder/minigames/termsLogic';
import type { StageStatus } from '../src/engine/types/mission';

const EL = {
  button: 'el_button_accept',
  wifi: 'el_icon_wifi',
  chat: 'el_icon_chat',
  titleTerms: 'el_title_terms',
  titleSun: 'el_title_sun03',
  body: 'el_body_terms'
};

const termsStage: StageStatus = { id: STAGE.webTerms, ready: true, completed: false };
const donateWaiting: StageStatus = { id: STAGE.webDonate, ready: false, completed: false };
const donateReady: StageStatus = { id: STAGE.webDonate, ready: true, completed: false };

const full = (icon: string, title: string): TermsPlacement => ({ icon, title, body: EL.body, button: EL.button });

describe('M6 //EDYTOR STRON WWW — czysta logika układanki regulaminu (D2)', () => {
  it('każda z 4 kombinacji ikona + tytuł wskazuje właściwą opcję D2', () => {
    const opts = cfg.terms.decision.options;
    expect(matchLayoutOption(opts, full(EL.wifi, EL.titleTerms))).toMatchObject({ id: 'terms_wifi_icon', tier: 'ideal' });
    expect(matchLayoutOption(opts, full(EL.chat, EL.titleTerms))).toMatchObject({ id: 'terms_chat_icon', tier: 'suboptimal' });
    expect(matchLayoutOption(opts, full(EL.wifi, EL.titleSun))).toMatchObject({
      id: 'terms_sun_title_wifi_icon',
      tier: 'critical'
    });
    expect(matchLayoutOption(opts, full(EL.chat, EL.titleSun))).toMatchObject({
      id: 'terms_sun_title_chat_icon',
      tier: 'critical'
    });
  });

  it('zła kategoria jest odbijana, zajęte pole podmienia element, zdjęcie zwalnia pole', () => {
    const els = cfg.terms.elements;
    expect(placeElement({}, els, EL.body, 'title')).toEqual({ ok: false });
    expect(placeElement({}, els, EL.wifi, 'button')).toEqual({ ok: false });
    expect(placeElement({}, els, EL.titleSun, 'icon')).toEqual({ ok: false });

    const a = placeElement({}, els, EL.wifi, 'icon');
    expect(a).toEqual({ ok: true, placement: { icon: EL.wifi } });
    const b = placeElement(a.ok ? a.placement : {}, els, EL.chat, 'icon');
    expect(b).toEqual({ ok: true, placement: { icon: EL.chat }, displaced: EL.wifi });
    expect(clearSlot({ icon: EL.chat, title: EL.titleTerms }, 'icon')).toEqual({ title: EL.titleTerms });
  });

  it('zapis wymaga zajęcia wszystkich 4 pól', () => {
    expect(isPlacementComplete({}, cfg.terms.slots)).toBe(false);
    expect(isPlacementComplete({ icon: EL.wifi, title: EL.titleTerms, body: EL.body }, cfg.terms.slots)).toBe(false);
    expect(isPlacementComplete(full(EL.wifi, EL.titleTerms), cfg.terms.slots)).toBe(true);
  });
});

describe('M6 //EDYTOR STRON WWW — WebEditorApp', () => {
  beforeEach(() => {
    useMissionStore.getState().resetGame();
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  const tick = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });

  const tap = (testId: string) => {
    const el = screen.getByTestId(testId);
    fireEvent.pointerDown(el, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 1, clientX: 10, clientY: 10 });
  };

  /** Klik–klik: element z puli, potem pole makiety. */
  const put = (elementId: string, slot: string) => {
    tap(`terms-pool-${elementId}`);
    fireEvent.click(screen.getByTestId(`terms-slot-${slot}`));
  };

  const saveButton = () => screen.getByRole('button', { name: new RegExp(`^${cfg.terms.saveLabel}`) }) as HTMLButtonElement;

  const openTerms = () => {
    expect(screen.getByText(cfg.menu.task)).toBeTruthy();
    fireEvent.click(screen.getByText(cfg.menu.newProjectLabel));
    tick(2100);
    expect(screen.getByText(cfg.terms.task)).toBeTruthy();
    expect(screen.getByText(cfg.terms.stepText)).toBeTruthy();
  };

  const renderApp = (stage: StageStatus = termsStage) => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const utils = render(<WebEditorApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={stage} />);
    return { onDecision, onComplete, ...utils };
  };

  const buildTerms = (icon: string, title: string) => {
    put(icon, 'icon');
    put(title, 'title');
    put(EL.body, 'body');
    put(EL.button, 'button');
  };

  it('ideał: ZAPISZ nieaktywny do zajęcia 4 pól, zła kategoria odbita bez kary, zapis zgłasza terms_wifi_icon', () => {
    const errorSpy = vi.spyOn(sounds, 'playError');
    const { onDecision, onComplete } = renderApp();
    openTerms();

    // 6 elementów w puli, 4 puste pola makiety
    for (const id of Object.values(EL)) expect(screen.getByTestId(`terms-pool-${id}`)).toBeTruthy();
    for (const slot of cfg.terms.slots) expect(screen.getByTestId(`terms-slot-${slot.id}`).textContent).toBe(slot.label);
    expect(saveButton().disabled).toBe(true);

    // Zła kategoria: tytuł w pole PRZYCISK -> dźwięk błędu i komunikat, pole puste, brak decyzji
    put(EL.titleSun, 'button');
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByText(cfg.terms.wrongDropHint)).toBeTruthy();
    expect(screen.getByTestId('terms-slot-button').getAttribute('data-element-id')).toBe('');
    expect(onDecision).not.toHaveBeenCalled();
    tick(1200);
    expect(screen.queryByText(cfg.terms.wrongDropHint)).toBeNull();

    // Przeciąganie wskaźnikiem: ikona Wi-Fi w pole IKONA
    const iconSlot = screen.getByTestId('terms-slot-icon');
    iconSlot.getBoundingClientRect = () =>
      ({ left: 100, top: 100, right: 300, bottom: 160, width: 200, height: 60, x: 100, y: 100, toJSON: () => ({}) }) as DOMRect;
    fireEvent.pointerDown(screen.getByTestId(`terms-pool-${EL.wifi}`), { pointerId: 2, clientX: 600, clientY: 300, button: 0 });
    fireEvent.pointerMove(window, { pointerId: 2, clientX: 200, clientY: 130 });
    fireEvent.pointerUp(window, { pointerId: 2, clientX: 200, clientY: 130 });
    expect(iconSlot.getAttribute('data-element-id')).toBe(EL.wifi);
    expect(screen.getByTestId(`terms-pool-${EL.wifi}`).getAttribute('data-placed')).toBe('true');

    put(EL.titleTerms, 'title');
    put(EL.body, 'body');
    expect(saveButton().disabled).toBe(true);
    put(EL.button, 'button');
    expect(saveButton().disabled).toBe(false);
    // Pole zajęte pokazuje element jak na stronie
    expect(screen.getByTestId('terms-slot-body').textContent).toContain(cfg.terms.elements.find((e) => e.id === EL.body)!.lines![2]);

    fireEvent.click(saveButton());
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({
      num: 2,
      question: cfg.terms.decision.question,
      optionId: 'terms_wifi_icon',
      tier: 'ideal'
    });
    expect(onComplete).not.toHaveBeenCalled();

    // Ładowanie, potem krok 2 (D3)
    tick(2100);
    expect(screen.getByText(cfg.afterAccept.task)).toBeTruthy();
    expect(screen.getByText(cfg.afterAccept.stepText)).toBeTruthy();
  });

  it('zajęte pole podmienia element (stary wraca do puli), klik w element na makiecie zwraca go do puli', () => {
    renderApp();
    openTerms();
    put(EL.wifi, 'icon');
    put(EL.chat, 'icon');
    expect(screen.getByTestId('terms-slot-icon').getAttribute('data-element-id')).toBe(EL.chat);
    expect(screen.getByTestId(`terms-pool-${EL.wifi}`).getAttribute('data-placed')).toBeNull();

    fireEvent.click(screen.getByTestId('terms-slot-icon'));
    expect(screen.getByTestId('terms-slot-icon').getAttribute('data-element-id')).toBe('');
    expect(screen.getByTestId(`terms-pool-${EL.chat}`).getAttribute('data-placed')).toBeNull();
  });

  it('ikona czatu + REGULAMIN SIECI WIFI -> suboptimal', () => {
    const { onDecision } = renderApp();
    openTerms();
    buildTerms(EL.chat, EL.titleTerms);
    fireEvent.click(saveButton());
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 2, optionId: 'terms_chat_icon', tier: 'suboptimal' });
  });

  it('tytuł SIEĆ MOBILNA SUN-03 -> critical; układanka zablokowana, bez kroku 2 i bez onComplete', () => {
    const { onDecision, onComplete } = renderApp();
    openTerms();
    buildTerms(EL.wifi, EL.titleSun);
    fireEvent.click(saveButton());
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 2, optionId: 'terms_sun_title_wifi_icon', tier: 'critical' });
    tick(3000);
    expect(screen.queryByText(cfg.afterAccept.stepText)).toBeNull();
    expect(saveButton().disabled).toBe(true);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('D3: ZAMKNIJ PRZEGLĄDARKĘ odrzucona przez mentora (bez onComplete), NIC NIE RÓB -> do_nothing + onComplete i menu', () => {
    const { onDecision, onComplete, rerender } = renderApp();
    openTerms();
    buildTerms(EL.wifi, EL.titleTerms);
    fireEvent.click(saveButton());
    tick(2100);
    onDecision.mockClear();

    const confirm = () => screen.getByRole('button', { name: new RegExp(`^${cfg.afterAccept.confirmLabel}`) }) as HTMLButtonElement;
    expect(confirm().disabled).toBe(true);

    fireEvent.click(screen.getByText('ZAMKNIJ PRZEGLĄDARKĘ'));
    fireEvent.click(confirm());
    expect(onDecision).not.toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
    expect(useMissionStore.getState().rejectedAttempts[3]?.[0]).toMatchObject({ optionId: OPTION.afterClose });
    expect(screen.getByText(/GDZIE ZOBACZĄ STRONĘ Z DATKAMI/)).toBeTruthy();
    // Karta zablokowana, gracz zostaje na ekranie wyboru
    expect((screen.getByText('ZAMKNIJ PRZEGLĄDARKĘ').closest('button') as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText(cfg.afterAccept.task)).toBeTruthy();

    fireEvent.click(screen.getByText('NIC NIE RÓB'));
    fireEvent.click(confirm());
    expect(onDecision).toHaveBeenCalledTimes(1);
    expect(onDecision.mock.calls[0][0]).toMatchObject({ num: 3, optionId: OPTION.afterNothing, tier: 'suboptimal' });
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Menu: DODAJ KOLEJNY PROJEKT wyszarzony, dopóki web_donate nie jest gotowy
    const project = () => screen.getByTestId('web-editor-project') as HTMLButtonElement;
    expect(project().textContent).toContain(cfg.menu.addProjectLabel);
    expect(project().disabled).toBe(true);
    expect(screen.getByText(cfg.menu.waitingTask)).toBeTruthy();

    rerender(<WebEditorApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={donateWaiting} />);
    expect(project().disabled).toBe(true);
    rerender(<WebEditorApp config={cfg} onDecision={onDecision} onComplete={onComplete} stage={donateReady} />);
    expect(project().disabled).toBe(false);
    expect(screen.getByText(cfg.menu.addTask)).toBeTruthy();
  });

  const runDonate = () => {
    const { onDecision, onComplete } = renderApp(donateReady);
    fireEvent.click(screen.getByText(cfg.menu.addProjectLabel));
    tick(2100);

    const page = () => screen.getByTestId('donate-page');
    expect(screen.getByTestId('donate-empty')).toBeTruthy();
    expect(screen.queryByText(cfg.donate.preview.heading)).toBeNull();

    // Krok 1: treść i przycisk
    expect(screen.getByText(cfg.donate.steps[0].task)).toBeTruthy();
    fireEvent.click(screen.getByText(cfg.donate.steps[0].button));
    expect(screen.getByText(cfg.donate.steps[0].loadingLabel)).toBeTruthy();
    tick(2100);
    expect(screen.getByText(cfg.donate.preview.heading)).toBeTruthy();
    expect(screen.getByText(cfg.donate.preview.subtitle)).toBeTruthy();
    expect(screen.getByText(cfg.donate.preview.body)).toBeTruthy();
    expect(screen.getByTestId('donate-button').textContent).toBe(cfg.donate.preview.donateButton);
    expect(page().getAttribute('data-theme')).toBe('plain');
    expect(screen.queryByTestId('donate-image')).toBeNull();

    // Krok 2: grafika, czerwona szata, zakładki
    // Krok 2 przeciągnięciem grafiki na podgląd (QA R3-03): klik podglądu bez wybranej grafiki nic nie robi
    expect(screen.getByText(cfg.donate.steps[1].task)).toBeTruthy();
    expect(screen.queryByText(cfg.donate.steps[1].button)).toBeNull();
    fireEvent.click(screen.getByTestId('donate-preview'));
    expect(screen.queryByText(cfg.donate.steps[1].loadingLabel)).toBeNull();
    const img = screen.getByTestId('donate-image-drag');
    fireEvent.pointerDown(img, { pointerId: 3, clientX: 10, clientY: 10, button: 0 });
    fireEvent.pointerUp(window, { pointerId: 3, clientX: 10, clientY: 10 });
    expect(screen.getByText(cfg.donate.steps[1].drag!.dropLabel)).toBeTruthy();
    fireEvent.click(screen.getByTestId('donate-preview'));
    expect(screen.getByText(cfg.donate.steps[1].loadingLabel)).toBeTruthy();
    tick(2100);
    expect(page().getAttribute('data-theme')).toBe('red');
    expect(screen.getByTestId('donate-image')).toBeTruthy();
    expect(screen.getByRole('img', { name: cfg.donate.preview.imageLabel })).toBeTruthy();
    for (const tab of cfg.donate.preview.tabs) expect(screen.getByText(tab)).toBeTruthy();
    expect(screen.queryByTestId('donate-account')).toBeNull();

    // Krok 3: konto odbiorcy pod przyciskiem
    expect(screen.getByText(cfg.donate.steps[2].task)).toBeTruthy();
    fireEvent.click(screen.getByText(cfg.donate.steps[2].button));
    tick(2100);
    const account = screen.getByTestId('donate-account');
    expect(account.textContent).toContain(cfg.donate.preview.accountLabel);
    expect(account.textContent).toContain(cfg.donate.preview.accountMasked);

    // Zapis
    expect(screen.getByText(cfg.donate.saveTask)).toBeTruthy();
    fireEvent.click(screen.getByText(cfg.donate.saveLabel));
    tick(2500);
    expect(screen.getByText(cfg.donate.savedTitle)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    tick(SAVED_SCREEN_MS + 100);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onDecision).not.toHaveBeenCalled();
  };

  it('etap donate: 3 kroki zmieniają podgląd, zapis z tekstem dla D3 = PRZEJDŹ DO KOLEJNEJ STRONY WWW', () => {
    act(() => {
      useMissionStore.setState({
        decisionChoices: { 3: { optionId: OPTION.afterNext, answer: 'PRZEJDŹ DO KOLEJNEJ STRONY WWW', tier: 'ideal' } }
      });
    });
    runDonate();
    expect(screen.getByText(cfg.donate.savedText[OPTION.afterNext])).toBeTruthy();
  });

  it('etap donate: tekst zapisu dla D3 = NIC NIE RÓB', () => {
    act(() => {
      useMissionStore.setState({
        decisionChoices: { 3: { optionId: OPTION.afterNothing, answer: 'NIC NIE RÓB', tier: 'suboptimal' } }
      });
    });
    runDonate();
    expect(screen.getByText(cfg.donate.savedText[OPTION.afterNothing])).toBeTruthy();
  });

  it('etap donate: grafikę można przeciągnąć na podgląd strony', () => {
    renderApp(donateReady);
    fireEvent.click(screen.getByText(cfg.menu.addProjectLabel));
    tick(2100);
    fireEvent.click(screen.getByText(cfg.donate.steps[0].button));
    tick(2100);
    const preview = screen.getByTestId('donate-preview');
    preview.getBoundingClientRect = () =>
      ({ left: 0, top: 0, right: 600, bottom: 400, width: 600, height: 400, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    const img = screen.getByTestId('donate-image-drag');
    fireEvent.pointerDown(img, { pointerId: 9, clientX: 700, clientY: 200, button: 0 });
    fireEvent.pointerMove(window, { pointerId: 9, clientX: 300, clientY: 200 });
    fireEvent.pointerUp(window, { pointerId: 9, clientX: 300, clientY: 200 });
    expect(screen.getByText(cfg.donate.steps[1].loadingLabel)).toBeTruthy();
    tick(2100);
    expect(screen.getByTestId('donate-page').getAttribute('data-theme')).toBe('red');
  });

  it('zaliczony etap donate pokazuje ekran PROJEKTY ZAPISANE bez ponownego onComplete', () => {
    const { onComplete } = renderApp({ id: STAGE.webDonate, ready: true, completed: true });
    expect(screen.getByText(cfg.donate.savedTitle)).toBeTruthy();
    expect(screen.getByText(cfg.donate.savedFallback)).toBeTruthy();
    tick(5000);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('bez propa stage zaczyna od regulaminu (NOWY PROJEKT)', () => {
    render(<WebEditorApp config={cfg} onDecision={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText(cfg.menu.newProjectLabel)).toBeTruthy();
    expect(screen.getByText(cfg.menu.task)).toBeTruthy();
  });
});

describe('M6 //EDYTOR STRON WWW — zgodność statyczna', () => {
  it('bez czcionek mniejszych niż 0.75rem i bez literałów label="..." w ImageSlot', () => {
    const dir = path.resolve(process.cwd(), 'src/scenarios/mission_06_greeder/minigames');
    for (const file of ['WebEditorApp.tsx', 'termsBuilder.tsx', 'donateBuilder.tsx']) {
      const src = fs.readFileSync(path.join(dir, file), 'utf8');
      expect(src, `${file}: ImageSlot z literałem label`).not.toMatch(/<ImageSlot[^>]*\slabel="/);
      const small = [...src.matchAll(/text-\[(\d*\.?\d+)rem\]/g)].filter((m) => parseFloat(m[1]) < 0.75).map((m) => m[0]);
      expect(small, `${file}: zbyt małe czcionki`).toEqual([]);
    }
  });
});
