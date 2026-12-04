import type { StageStatus } from '../../../engine/types/mission';
import type { EmailMessage, MailConfig } from './types';

export type MailSection =
  | 'agency_login'
  | 'agency_inbox'
  | 'agency_expired'
  | 'two_fa'
  | 'waiting_jump'
  | 'signal_inbox'
  | 'compose'
  | 'dispute_inbox';

/**
 * Wybiera aktywny ekran aplikacji `//MAIL` na podstawie bieżącego etapu oraz tego,
 * czy trwa przeskok czasu / rozmowa mostkująca (`busy`).
 */
export function mailSection(
  stageIds: MailConfig['stageIds'],
  stage: StageStatus,
  busy: boolean
): MailSection {
  if (stage.id === stageIds.login) return 'agency_login';
  if (stage.id === stageIds.agency) return 'agency_inbox';
  if (stage.id === stageIds.twoFa) {
    return stage.ready ? 'two_fa' : 'agency_expired';
  }
  if (stage.id === stageIds.signal) {
    return stage.ready && !busy ? 'signal_inbox' : 'waiting_jump';
  }
  if (stage.id === stageIds.compose) {
    return stage.ready ? 'compose' : 'signal_inbox';
  }
  if (stage.id === stageIds.dispute) {
    return stage.ready && !busy ? 'dispute_inbox' : 'waiting_jump';
  }
  return 'agency_login';
}

/** Czy w etapie `mail_signal` otwarto już wiadomość o planowanej wysyłce faktury. */
export function hasReadSignalEmail(emails: readonly EmailMessage[], readIds: ReadonlySet<string>): boolean {
  return emails.some((e) => e.role === 'signal' && readIds.has(e.id));
}

/**
 * Czy w etapie `mail_dispute` gracz odczytał potwierdzenie przelewu z banku
 * oraz korespondencję obu stron sporu (Greeder i Vinci PR).
 */
export function disputeProgress(emails: readonly EmailMessage[], readIds: ReadonlySet<string>) {
  const bankRead = emails.some((e) => e.role === 'bank_transfer' && readIds.has(e.id));
  const greederRead = emails.some((e) => e.role === 'greeder_dispute' && readIds.has(e.id));
  const vinciRead = emails.some((e) => e.role === 'vinci_dispute' && readIds.has(e.id));
  return {
    bankRead,
    greederRead,
    vinciRead,
    complete: bankRead && greederRead && vinciRead
  };
}
