import type { ChoiceOption } from '../../../engine/types/mission';

/** Nazwy kluczy `customState` używanych przez minigry Misji 8. */
export const M8_CRACKED_KEY = 'm8_cracked_password';
export const M8_AUTOFILLED_KEY = 'm8_autofilled_account';

export interface EmailMessage {
  id: string;
  from: string;
  date: string;
  subject: string;
  preview: string;
  body: string[];
  attachment?: {
    name: string;
    sizeLabel: string;
  };
  /** Znacznik wiadomości wymaganej do przejścia dalej (np. faktura z 25.04, sygnał lub spór/bank). */
  role?: 'old_invoice' | 'signal' | 'bank_transfer' | 'greeder_dispute' | 'vinci_dispute';
}

export interface TabletNotification {
  id: string;
  appName: string;
  timeLabel: string;
  message: string;
  expired?: boolean;
}

export interface PasswordCrackerConfig {
  title: string;
  subtitle: string;
  stageId: string;
  crackedStateKey: string;
  targetEmail: string;
  crackedPassword: string;
  sourcePanel: {
    heading: string;
    sub: string;
    label: string;
  };
  targetField: {
    label: string;
    placeholder: string;
  };
  startLabel: string;
  logs: string[];
  successHeading: string;
  passwordLabel: string;
  nextLabel: string;
  tasks: {
    dropEmail: string;
    readyToCrack: string;
    cracking: string;
    done: string;
  };
}

export interface PasswordManagerAccount {
  id: string;
  service: string;
  login: string;
  maskedPassword?: string;
  selectable: boolean;
}

export interface PasswordManagerConfig {
  title: string;
  subtitle: string;
  stageId: string;
  autofillStateKey: string;
  masterPrompt: string;
  masterPasswordLabel: string;
  masterPasswordPlaceholder: string;
  masterMaskedValue: string;
  loginButtonLabel: string;
  loaderLabel: string;
  accountsHeading: string;
  loginPrefix: string;
  passwordPrefix: string;
  fillButtonLabel: string;
  filledBadgeLabel: string;
  filledNotice: string;
  nextLabel: string;
  accounts: PasswordManagerAccount[];
  tasks: {
    master: string;
    accounts: string;
    done: string;
  };
}

export interface PdfEditorConfig {
  title: string;
  subtitle: string;
  stageIds: {
    fields: string;
    account: string;
  };
  fileName: string;
  vendorLabel: string;
  vendorValue: string;
  buyerLabel: string;
  buyerValue: string;
  dateLabel: string;
  oldDate: string;
  newDate: string;
  invoiceLabel: string;
  oldInvoice: string;
  newInvoice: string;
  updateButtonLabel: string;
  updatedBadgeLabel: string;
  serviceHeader: string;
  qtyHeader: string;
  valueHeader: string;
  serviceName: string;
  qtyValue: string;
  amountValue: string;
  totalDueLabel: string;
  accountLabel: string;
  oldAccount: string;
  newAccount: string;
  accountSourcePanel: {
    heading: string;
    sub: string;
    label: string;
  };
  signatureLabel: string;
  signatureLeft: string;
  signatureRightPlaceholder: string;
  confirmLabel: string;
  /** Komunikat wyniku po zatwierdzeniu (czeka na DALEJ). */
  confirmedLabel: string;
  nextLabel: string;
  tasks: {
    updateFields: string;
    waitingForChat: string;
    dropAccount: string;
    done: string;
  };
}

export interface MailConfig {
  title: string;
  subtitle: string;
  stageIds: {
    login: string;
    agency: string;
    twoFa: string;
    signal: string;
    compose: string;
    dispute: string;
  };
  crackedStateKey: string;
  autofillStateKey: string;
  agencyEmail: string;
  hackerEmail: string;
  greederEmail: string;
  agencyLogin: {
    heading: string;
    sourcePanel: {
      heading: string;
      sub: string;
      label: string;
    };
    loginLabel: string;
    loginPlaceholder: string;
    passwordLabel: string;
    passwordLockedHint: string;
    submitLabel: string;
    tasks: {
      needCrack: string;
      readyToLogin: string;
    };
  };
  agencyInbox: {
    heading: string;
    settingsButtonLabel: string;
    backToInboxLabel: string;
    downloadLabel: string;
    downloadingLabel: string;
    filterRequiredNotice: string;
    emptyPreviewLabel: string;
    settingsHeading: string;
    settingsTiles: Array<{ id: string; label: string; enabled: boolean }>;
    filtersHeading: string;
    noFiltersText: string;
    createFilterLabel: string;
    addForwardLabel: string;
    filterSavedPrefix: string;
    forwardConfirmLabel: string;
    sessionExpiredTitle: string;
    sessionExpiredText: string;
    sessionExpiredNextLabel: string;
    emails: EmailMessage[];
    decision: {
      decisionNum: number;
      question: string;
      choiceLabel: string;
      options: ChoiceOption[];
    };
    tasks: {
      openSettings: string;
      chooseForwardAddress: string;
      downloadAttachment: string;
      sessionExpired: string;
    };
  };
  twoFa: {
    heading: string;
    loginLabel: string;
    passwordLabel: string;
    maskedPassword: string;
    tabletPanel: {
      heading: string;
      sub: string;
    };
    notifications: TabletNotification[];
    confirmLabel: string;
    /** Komunikat systemu poczty po błędnym kodzie (obok odrzucenia mentora). */
    invalidCodeLabel: string;
    emptyInboxTitle: string;
    emptyInboxSubtitle: string;
    waitingTitle: string;
    tasks: {
      enterCode: string;
      emptyInbox: string;
    };
    decision: {
      decisionNum: number;
      question: string;
      choiceLabel: string;
      options: ChoiceOption[];
    };
  };
  signalInbox: {
    heading: string;
    badgeLabel: string;
    nextLabel: string;
    emails: EmailMessage[];
    task: string;
  };
  compose: {
    heading: string;
    fromLabel: string;
    toLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    subjectText: string;
    bodyLabel: string;
    bodyPlaceholder: string;
    bodyLines: string[];
    attachLabel: string;
    attachedFileName: string;
    sendLabel: string;
    sendingLoaderLabel: string;
    task: string;
  };
  disputeInbox: {
    heading: string;
    badgeLabel: string;
    nextLabel: string;
    checklistLabels: {
      bank: string;
      greeder: string;
      vinci: string;
    };
    emails: EmailMessage[];
    task: string;
  };
}
