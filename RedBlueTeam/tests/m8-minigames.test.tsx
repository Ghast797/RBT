// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useMissionStore } from '../src/engine/store/useMissionStore';
import {
  AGENCY_EMAIL,
  CRACKED_PASSWORD,
  HACKER_EMAIL,
  HACKER_IBAN,
  NEW_INVOICE_DATE,
  NEW_INVOICE_NO,
  OPTION,
  STAGE,
  crackerConfig,
  mailConfig,
  passManagerConfig,
  pdfEditorConfig
} from '../src/scenarios/mission_08_vinci_pr/stages';
import {
  CRACK_STEP_MS,
  PasswordCrackerApp
} from '../src/scenarios/mission_08_vinci_pr/minigames/PasswordCrackerApp';
import { PasswordManagerApp } from '../src/scenarios/mission_08_vinci_pr/minigames/PasswordManagerApp';
import { PdfEditorApp } from '../src/scenarios/mission_08_vinci_pr/minigames/PdfEditorApp';
import { MailApp } from '../src/scenarios/mission_08_vinci_pr/minigames/MailApp';
import { M8_CRACKED_KEY } from '../src/scenarios/mission_08_vinci_pr/minigames/types';
import type { StageStatus } from '../src/engine/types/mission';

describe('M8 minigry — //ŁAMACZ HASEŁ, //MENEDŻER HASEŁ, //EDYTOR PDF, //MAIL', () => {
  beforeEach(() => {
    useMissionStore.getState().loadMission('mission-8-vinci-pr');
    useMissionStore.setState({ bootStage: 'desktop', pendingBridge: null, timeJump: null });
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

  it('//ŁAMACZ HASEŁ: przeniesienie adresu, łamanie brute-force, zapis do customState i onComplete', () => {
    const onComplete = vi.fn();
    render(
      <PasswordCrackerApp
        config={crackerConfig}
        onDecision={vi.fn()}
        onComplete={onComplete}
        stage={{ id: STAGE.cracker, ready: true, completed: false }}
      />
    );
    const startBtn = screen.getByText(crackerConfig.startLabel).closest('button') as HTMLButtonElement;
    expect(startBtn.disabled).toBe(true);

    tap('cracker-email-source');
    fireEvent.click(screen.getByTestId('cracker-email-target'));
    expect(startBtn.disabled).toBe(false);

    fireEvent.click(startBtn);
    tick(CRACK_STEP_MS * (crackerConfig.logs.length + 2));

    expect(screen.getByTestId('cracker-password').textContent).toBe(CRACKED_PASSWORD);
    expect(useMissionStore.getState().customState[M8_CRACKED_KEY]).toBe(CRACKED_PASSWORD);

    fireEvent.click(screen.getByText(crackerConfig.nextLabel));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('//MENEDŻER HASEŁ: hasło główne, odblokowany sejf z 3 kontami (T.ANDERSON@VINCI-PR.CLOUD wyróżnione), DALEJ → onComplete', () => {
    const onComplete = vi.fn();
    render(
      <PasswordManagerApp
        config={passManagerConfig}
        onDecision={vi.fn()}
        onComplete={onComplete}
        stage={{ id: STAGE.passManager, ready: true, completed: false }}
      />
    );
    const loginBtn = screen.getByText(passManagerConfig.loginButtonLabel).closest('button') as HTMLButtonElement;
    expect(loginBtn.disabled).toBe(true);

    fireEvent.click(screen.getByTestId('passmgr-master-field'));
    tick(800);
    expect(loginBtn.disabled).toBe(false);

    fireEvent.click(loginBtn);
    tick(2500);

    expect(screen.getByTestId('passmgr-account-acc_hacker').textContent).toContain('HACKER123@CLOUD.COM');
    expect(screen.getByTestId('passmgr-account-acc_moss').textContent).toContain('K.A.MOSS@VPR.CLOUD');

    expect(screen.getByTestId('passmgr-account-acc_anderson').textContent).toContain(HACKER_EMAIL);
    expect(screen.getByTestId('passmgr-target-acc_anderson')).toBeTruthy();
    expect(screen.queryByTestId('passmgr-target-acc_moss')).toBeNull();
    expect(screen.getByTestId('passmgr-unlocked-notice').textContent).toContain('//MAIL');

    fireEvent.click(screen.getByText(passManagerConfig.nextLabel));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('//EDYTOR PDF: aktualizacja daty/numeru wywołuje onComplete, karta IBAN dopiero po mostku i zwolnieniu pendingBridge', () => {
    const onComplete = vi.fn();
    const { rerender } = render(
      <PdfEditorApp
        config={pdfEditorConfig}
        onDecision={vi.fn()}
        onComplete={onComplete}
        stage={{ id: STAGE.pdfFields, ready: true, completed: false }}
      />
    );

    const confirmBtn = screen.getByText(pdfEditorConfig.confirmLabel).closest('button') as HTMLButtonElement;
    expect(confirmBtn.disabled).toBe(true);
    expect(screen.queryByTestId('pdf-account-source')).toBeNull();

    fireEvent.click(screen.getByTestId('pdf-update-date'));
    fireEvent.click(screen.getByTestId('pdf-update-invoice'));
    expect(screen.getByTestId('pdf-date-value').textContent).toBe(NEW_INVOICE_DATE);
    expect(screen.getByTestId('pdf-invoice-value').textContent).toBe(NEW_INVOICE_NO);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Mostek nadal trwa (pendingBridge != null) → prawy monitor nie zasłania czatu
    act(() => {
      useMissionStore.setState((s) => ({
        completedStages: [...s.completedStages, STAGE.pdfFields],
        unlockedIcons: [...s.unlockedIcons, STAGE.pdfAccount],
        pendingBridge: { beats: [{ from: 'byte_master', text: HACKER_IBAN }], index: 0, unlock: {} }
      }));
    });
    rerender(
      <PdfEditorApp
        config={pdfEditorConfig}
        onDecision={vi.fn()}
        onComplete={onComplete}
        stage={{ id: STAGE.pdfAccount, ready: true, completed: false }}
      />
    );
    expect(screen.queryByTestId('pdf-account-source')).toBeNull();

    // Mostek zakończony → karta numeru konta na prawym monitorze
    act(() => {
      useMissionStore.setState({ pendingBridge: null });
    });
    expect(screen.getByTestId('pdf-account-source')).toBeTruthy();

    tap('pdf-account-source');
    fireEvent.click(screen.getByTestId('pdf-account-target'));
    expect(confirmBtn.disabled).toBe(false);

    fireEvent.click(confirmBtn);
    // Wynik czeka na DALEJ — zatwierdzenie nie zamyka aplikacji samo.
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('pdf-confirmed').textContent).toContain(pdfEditorConfig.confirmedLabel);
    fireEvent.click(screen.getByText(pdfEditorConfig.nextLabel).closest('button') as HTMLButtonElement);
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it('//MAIL etap 2: logowanie agencji, blokada załącznika bez filtra, D1 (B2 + ideal), pobranie i sesja wygasła', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const loginStage: StageStatus = { id: STAGE.mailLogin, ready: true, completed: false };
    const { rerender } = render(
      <MailApp config={mailConfig} onDecision={onDecision} onComplete={onComplete} stage={loginStage} />
    );

    const loginBtn = screen.getByText(mailConfig.agencyLogin.submitLabel).closest('button') as HTMLButtonElement;
    expect(loginBtn.disabled).toBe(true);

    tap('mail-login-source');
    fireEvent.click(screen.getByTestId('mail-login-target'));
    // Brak złamanego hasła — nadal zablokowane
    expect(loginBtn.disabled).toBe(true);

    act(() => {
      useMissionStore.getState().setCustomState(M8_CRACKED_KEY, CRACKED_PASSWORD);
    });
    expect(screen.getByTestId('mail-login-password').textContent).toBe(CRACKED_PASSWORD);
    expect(loginBtn.disabled).toBe(false);

    fireEvent.click(loginBtn);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Przejście do skrzynki agencji
    rerender(
      <MailApp
        config={mailConfig}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.mailAgency, ready: true, completed: false }}
      />
    );
    expect(screen.getByText(mailConfig.agencyInbox.tasks.openSettings)).toBeTruthy();

    // Próba pobrania załącznika przed filtrem jest blokowana
    fireEvent.click(screen.getByTestId('mail-row-msg_25_old_invoice'));
    fireEvent.click(screen.getByTestId('mail-download-attachment'));
    expect(screen.getByTestId('mail-filter-required')).toBeTruthy();

    // Ustawienia → Filtry → Utwórz → Dodaj przekierowanie
    fireEvent.click(screen.getByTestId('mail-open-settings'));
    fireEvent.click(screen.getByTestId('mail-settings-filters'));
    fireEvent.click(screen.getByText(mailConfig.agencyInbox.createFilterLabel));
    fireEvent.click(screen.getByText(mailConfig.agencyInbox.addForwardLabel));

    // Odrzucenie B2 HACKER123@CLOUD.COM, potem ideal T.ANDERSON@VINCI-PR.CLOUD
    fireEvent.click(screen.getByText(/HACKER123/));
    fireEvent.click(screen.getByText(mailConfig.agencyInbox.forwardConfirmLabel));
    expect(onDecision).not.toHaveBeenCalled();
    expect(useMissionStore.getState().rejectedAttempts[1]?.[0].optionId).toBe(OPTION.d1Hacker);
    expect(screen.getByText(/Z TAKIEGO ADRESU NIKT W GREEDER/)).toBeTruthy();

    fireEvent.click(screen.getByText(/VINCI-PR/));
    fireEvent.click(screen.getByText(mailConfig.agencyInbox.forwardConfirmLabel));
    expect(onDecision).toHaveBeenCalledWith(
      expect.objectContaining({ num: 1, optionId: OPTION.d1Anderson, tier: 'ideal' })
    );
    expect(screen.getByTestId('mail-filter-saved').textContent).toContain(HACKER_EMAIL);

    fireEvent.click(screen.getByText(mailConfig.agencyInbox.backToInboxLabel));
    fireEvent.click(screen.getByTestId('mail-download-attachment'));
    tick(1300);
    expect(screen.getByTestId('mail-session-expired')).toBeTruthy();

    fireEvent.click(screen.getByText(mailConfig.agencyInbox.sessionExpiredNextLabel));
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it('//MAIL etapy 3 i 5: menedżer haseł na stronie logowania, kod 2FA z tabletu (bez oceny), sygnał, NOWY MAIL i spór z bankiem', () => {
    const onDecision = vi.fn();
    const onComplete = vi.fn();
    const { rerender } = render(
      <MailApp
        config={mailConfig}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.mail2fa, ready: true, completed: false }}
      />
    );

    // Tablet: jedno powiadomienie z kodem 79513 (jak w VR)
    expect(screen.getByTestId('tablet-notif').textContent).toContain('79513');
    // Przed uzupełnieniem danych: puste pola, brak pola kodu
    expect(screen.getByTestId('mail-2fa-login').textContent).toBe(mailConfig.twoFa.loginPlaceholder);
    expect(screen.queryByTestId('mail-2fa-code-target')).toBeNull();

    // Ikona menedżera haseł → lista zapisanych kont → UZUPEŁNIJ
    fireEvent.click(screen.getByTestId('mail-2fa-passmgr'));
    expect(screen.getByTestId('mail-2fa-passmgr-popup')).toBeTruthy();
    expect(screen.queryByTestId('mail-2fa-fill-acc_moss')).toBeNull();
    fireEvent.click(screen.getByTestId('mail-2fa-fill-acc_anderson'));
    expect(screen.queryByTestId('mail-2fa-passmgr-popup')).toBeNull();

    // Login i hasło wpisują się znak po znaku
    tick(200);
    const partial = screen.getByTestId('mail-2fa-login').textContent ?? '';
    expect(partial.length).toBeGreaterThan(0);
    expect(partial.length).toBeLessThan(HACKER_EMAIL.length);
    tick(3000);
    expect(screen.getByTestId('mail-2fa-login').textContent).toBe(HACKER_EMAIL);
    expect(screen.getByTestId('mail-2fa-password').textContent).toBe(mailConfig.twoFa.maskedPassword);
    expect(screen.getByTestId('mail-2fa-autofill-status').textContent).toBe(
      mailConfig.twoFa.passwordManager.filledLabel
    );

    // Kod 2FA przeniesiony z tabletu (klik–klik) → ZALOGUJ Z KODEM → BRAK MAILI → onComplete
    const codeBtn = screen.getByText(mailConfig.twoFa.confirmLabel).closest('button') as HTMLButtonElement;
    expect(codeBtn.disabled).toBe(true);
    tap('mail-2fa-code-source');
    fireEvent.click(screen.getByTestId('mail-2fa-code-target'));
    expect(codeBtn.disabled).toBe(false);
    fireEvent.click(codeBtn);
    expect(onDecision).not.toHaveBeenCalled();
    expect(screen.getByTestId('mail-empty-inbox')).toBeTruthy();
    tick(1100);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Sygnał po przeskoku
    rerender(
      <MailApp
        config={mailConfig}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.mailSignal, ready: true, completed: false }}
      />
    );
    const signalNext = screen.getByText(mailConfig.signalInbox.nextLabel).closest('button') as HTMLButtonElement;
    expect(signalNext.disabled).toBe(true);
    fireEvent.click(screen.getByTestId('mail-row-sig_28_signal'));
    expect(signalNext.disabled).toBe(false);
    fireEvent.click(signalNext);
    expect(onComplete).toHaveBeenCalledTimes(2);

    // NOWY MAIL (etap 5)
    rerender(
      <MailApp
        config={mailConfig}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.mailCompose, ready: true, completed: false }}
      />
    );
    expect(screen.getByTestId('compose-from').textContent).toBe(HACKER_EMAIL);
    expect(screen.getByTestId('compose-to').textContent).toBe(mailConfig.greederEmail);

    const sendBtn = screen.getByText(mailConfig.compose.sendLabel).closest('button') as HTMLButtonElement;
    expect(sendBtn.disabled).toBe(true);
    fireEvent.click(screen.getByTestId('compose-subject'));
    fireEvent.click(screen.getByTestId('compose-body'));
    tick(2000);
    fireEvent.click(screen.getByTestId('compose-attach'));
    expect(sendBtn.disabled).toBe(false);
    fireEvent.click(sendBtn);
    tick(2000);
    expect(onComplete).toHaveBeenCalledTimes(3);

    // Spór i przelew z banku (etap 5)
    rerender(
      <MailApp
        config={mailConfig}
        onDecision={onDecision}
        onComplete={onComplete}
        stage={{ id: STAGE.mailDispute, ready: true, completed: false }}
      />
    );
    const disputeNext = screen.getByText(mailConfig.disputeInbox.nextLabel).closest('button') as HTMLButtonElement;
    expect(disputeNext.disabled).toBe(true);
    fireEvent.click(screen.getByTestId('mail-row-disp_bank_transfer'));
    fireEvent.click(screen.getByTestId('mail-row-disp_vinci_mistake'));
    expect(disputeNext.disabled).toBe(true);
    fireEvent.click(screen.getByTestId('mail-row-disp_greeder_police'));
    expect(disputeNext.disabled).toBe(false);
    fireEvent.click(disputeNext);
    expect(onComplete).toHaveBeenCalledTimes(4);
    expect(AGENCY_EMAIL).toBe('MARKETING@VINCIPR.CLOUD');
  });
});
