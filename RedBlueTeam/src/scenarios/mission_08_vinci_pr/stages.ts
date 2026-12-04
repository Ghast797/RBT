// Etapy i dane klocków Misji 8 (Vinci PR) — wzorzec B.
// Treść (teksty, poziomy, feedback, dialogi, maile, faktura) mieszka tutaj, nie w kodzie minigry.
// Źródło prawdy: scenario.md, docs/scenariusz-vr.md i docs/status.md (decyzje 04.12.2026).
// Kontrakt silnika: docs/scenario-engine.md.
//
// Aplikacje i etapy (kolejność = kolejność w `mission8Stages`):
//   //VPN             (vpn_app):          vpn
//   //ŁAMACZ HASEŁ    (password_cracker): cracker
//   //MAIL            (mail):             mail_login → mail_agency (D1) → … → mail_2fa (D2) → mail_signal → … → mail_compose → mail_dispute
//   //MENEDŻER HASEŁ  (password_manager): pass_manager
//   //EDYTOR PDF      (pdf_editor):       pdf_fields → pdf_account

import type { BeatCondition, StageDefinition } from '../../engine/types/mission';
import type { VpnRouterConfig } from '../../engine/blocks/VpnRouter';
import type {
  EmailMessage,
  MailConfig,
  PasswordCrackerConfig,
  PasswordManagerConfig,
  PdfEditorConfig
} from './minigames/types';
import { M8_AUTOFILLED_KEY, M8_CRACKED_KEY } from './minigames/types';

// ---------------------------------------------------------------------------
// WSPÓLNE STAŁE (jedno źródło prawdy w danych misji)
// ---------------------------------------------------------------------------

export const STAGE = {
  vpn: 'vpn',
  cracker: 'cracker',
  mailLogin: 'mail_login',
  mailAgency: 'mail_agency',
  passManager: 'pass_manager',
  mail2fa: 'mail_2fa',
  mailSignal: 'mail_signal',
  pdfFields: 'pdf_fields',
  pdfAccount: 'pdf_account',
  mailCompose: 'mail_compose',
  mailDispute: 'mail_dispute'
} as const;

export const OPTION = {
  d1Moss: 'k_a_moss',
  d1Anderson: 't_anderson_lookalike',
  d1Hacker: 'hacker123',
  d2Current: 'code_79513',
  d2Expired: 'code_56299',
  d2OtherService: 'code_43658'
} as const;

export const AGENCY_EMAIL = 'MARKETING@VINCIPR.CLOUD';
export const CRACKED_PASSWORD = 'VINCIPR123';
/** Konto hakera (sobowtór z myślnikiem) — używane w menedżerze, logowaniu 2FA, skrzynce hakera i wysyłce. */
export const HACKER_EMAIL = 'T.ANDERSON@VINCI-PR.CLOUD';
/** Prawdziwy adres Tomasza Andersona w Vinci PR — nadawca maili w skrzynce. */
export const REAL_ANDERSON_EMAIL = 'T.ANDERSON@VINCIPR.CLOUD';
export const GREEDER_EMAIL = 'KSIEGOWOSC@GREEDER.CLOUD';

export const OLD_INVOICE_NO = 'FV/24/04/26/02412';
export const NEW_INVOICE_NO = 'FV/23/05/26/02412';
export const OLD_INVOICE_DATE = '25.04.2026';
export const NEW_INVOICE_DATE = '28.05.2026';
export const OLD_IBAN = '60 9231 3214 0000 1211 9214';
export const HACKER_IBAN = '24 2954 2133 3323 0000 1234';

// ---------------------------------------------------------------------------
// ETAP 1: //VPN (klocek VpnRouter, bez oceny)
// ---------------------------------------------------------------------------

export const vpnConfig: VpnRouterConfig = {
  title: '//VPN',
  task: 'DOPASUJ SWÓJ ADRES IP DO POŻĄDANEGO, ABY UNIKNĄĆ WYKRYCIA.',
  initialIp: '76.129.191.130',
  targetIp: '77.141.195.139',
  allowedIps: ['77.141.195.139'],
  allowAiSync: true,
  feedback: {
    ideal: 'POMYŚLNIE DOPASOWANO IP',
    critical: 'ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 2a: //ŁAMACZ HASEŁ (vp_cracker, bez oceny)
// ---------------------------------------------------------------------------

export const crackerConfig: PasswordCrackerConfig = {
  title: '//ŁAMACZ HASEŁ',
  subtitle: 'ŁAMACZ HASEŁ 0.9.0',
  stageId: STAGE.cracker,
  crackedStateKey: M8_CRACKED_KEY,
  targetEmail: AGENCY_EMAIL,
  crackedPassword: CRACKED_PASSWORD,
  sourcePanel: {
    heading: 'DANE Z CZATU BYTE_MASTERA',
    sub: 'PRZECIĄGNIJ LUB KLIKNIJ ADRES I WSTAW GO DO ŁAMACZA HASEŁ.',
    label: 'ADRES CELU'
  },
  targetField: {
    label: 'ADRES MAILOWY:',
    placeholder: 'PRZECIĄGNIJ LUB WSTAW ADRES MAILOWY'
  },
  startLabel: 'URUCHOM ŁAMANIE HASŁA',
  logs: [
    '[BRUTE-FORCE] TARGET 193.17.41.255 LOGIN "KSIEGOWOSC" PASS "ADMIN123"',
    '[BRUTE-FORCE] TARGET 193.17.41.255 LOGIN "BIURO" PASS "VINCI2026"',
    '[BRUTE-FORCE] TARGET 193.17.41.255 LOGIN "MARKETING" PASS "QWERTY"',
    `[BRUTE-FORCE] TARGET 193.17.41.255 LOGIN "MARKETING" PASS "${CRACKED_PASSWORD}"`
  ],
  successHeading: 'SUKCES!',
  passwordLabel: 'ZŁAMANE HASŁO:',
  nextLabel: 'DALEJ',
  tasks: {
    dropEmail: 'PRZENIEŚ ADRES MAILOWY Z PRAWEGO MONITORA I URUCHOM ŁAMANIE HASŁA.',
    readyToCrack: 'URUCHOM ŁAMANIE HASŁA METODĄ BRUTE-FORCE.',
    cracking: 'TRWA ŁAMANIE HASŁA SŁOWNIKOWEGO…',
    done: 'HASŁO ZŁAMANE. KLIKNIJ DALEJ I ZALOGUJ SIĘ W //MAIL.'
  }
};

// ---------------------------------------------------------------------------
// WSPÓLNE MAILE SKRZYNEK (Etapy 2, 3, 5 — 1:1 z scenariusz-vr.md i scenario.md)
// ---------------------------------------------------------------------------

const THREAD_27_05: EmailMessage[] = [
  {
    id: 'msg_27_anderson',
    from: REAL_ANDERSON_EMAIL,
    date: '27.05',
    subject: `FAKTURA ${NEW_INVOICE_NO}`,
    preview: 'DZIEŃ DOBRY, ZAMYKAMY MIESIĄC I POTRZEB...',
    body: [
      `DZIEŃ DOBRY, ZAMYKAMY MIESIĄC I POTRZEBUJEMY PAŃSTWA AKCEPTACJI PODSUMOWANIA KAMPANII PRZED WYSTAWIENIEM FAKTURY ${NEW_INVOICE_NO}. PROSZĘ O POTWIERDZENIE, CZY WSZYSTKO SIĘ ZGADZA.`,
      'TOMASZ ANDERSON, MARKETING'
    ]
  },
  {
    id: 'msg_27_greeder',
    from: GREEDER_EMAIL,
    date: '27.05',
    subject: `FAKTURA ${NEW_INVOICE_NO}`,
    preview: 'WYGLĄDA TO DOBRZE I ZGODNIE Z PRZEM...',
    body: [
      'WYGLĄDA TO DOBRZE I ZGODNIE Z PRZEMYŚLENIAMI ZARZĄDU. CZEKAMY NA OSTATECZNE MATERIAŁY DO AKCEPTACJI I INFORMACJĘ O TERMINIE FAKTURY.',
      'SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ'
    ]
  }
];

const AGENCY_EMAILS: EmailMessage[] = [
  ...THREAD_27_05,
  {
    id: 'msg_21_general',
    from: 'GENERAL@VINCIPR.CLOUD',
    date: '21.05',
    subject: 'SPOTKANIE INTEGRACYJNE',
    preview: 'HEJ! CHCIAŁBYM ZAPROSIĆ WSZYSTKICH NA S...',
    body: [
      'HEJ! CHCIAŁBYM ZAPROSIĆ WSZYSTKICH NA SPOTKANIE INTEGRACYJNE ZESPOŁU W PRZYSZŁY PIĄTEK O 18:00. DAJCIE ZNAĆ, KTO BĘDZIE!'
    ]
  },
  {
    id: 'msg_20_ads_raty',
    from: 'ADS@WEBSITE.COM',
    date: '20.04',
    subject: 'ZAKUPY NA RATY',
    preview: 'JUŻ TERAZ OFERUJEMY ATRAKCYJNE RATY 0...',
    body: [
      'JUŻ TERAZ OFERUJEMY ATRAKCYJNE RATY 0% NA CAŁY ASORTYMENT ELEKTRONIKI. SPRAWDŹ OFERTĘ DO KOŃCA MIESIĄCA!'
    ]
  },
  {
    id: 'msg_25_old_invoice',
    from: REAL_ANDERSON_EMAIL,
    date: '25.04',
    subject: `FAKTURA ${OLD_INVOICE_NO}`,
    preview: 'DZIEŃ DOBRY, WYSYŁAM FAKTURĘ ZA POPRZEDNI...',
    body: [
      'DZIEŃ DOBRY,',
      'WYSYŁAM FAKTURĘ ZA POPRZEDNI MIESIĄC. OBEJMUJE RUTYNOWE DZIAŁANIA MARKETINGOWE.',
      'TOMASZ ANDERSON, MARKETING'
    ],
    attachment: {
      name: 'FV/24/04/26/...',
      sizeLabel: '(2.1 MB)'
    },
    role: 'old_invoice'
  },
  {
    id: 'msg_19_ads_wakacje',
    from: 'ADS@WEBSITE.COM',
    date: '19.04',
    subject: 'ZAREZERWUJ SWOJE WAKACJE!',
    preview: 'GRECJA? WŁOCHY? A MOŻE FRANCJA? WYBÓ...',
    body: [
      'GRECJA? WŁOCHY? A MOŻE FRANCJA? WYBÓR NALEŻY DO CIEBIE — REZERWUJ Z RABATEM FIRST MINUTE!'
    ]
  }
];

const SIGNAL_EMAILS: EmailMessage[] = [
  ...THREAD_27_05,
  {
    id: 'sig_28_anderson_1',
    from: REAL_ANDERSON_EMAIL,
    date: '28.05',
    subject: `FAKTURA ${NEW_INVOICE_NO}`,
    preview: 'CIESZĘ SIĘ, ŻE WSZYSTKO SIĘ ZGADZA, K...',
    body: [
      'CIESZĘ SIĘ, ŻE WSZYSTKO SIĘ ZGADZA, KAMPANIA PRZEBIEGŁA ZGODNIE Z PLANEM. ZARAZ DOŚLĘ JESZCZE OSTATNI PLIK DO PODGLĄDU.',
      'TOMASZ ANDERSON, MARKETING'
    ]
  },
  {
    id: 'sig_28_anderson_2',
    from: REAL_ANDERSON_EMAIL,
    date: '28.05',
    subject: `FAKTURA ${NEW_INVOICE_NO}`,
    preview: 'DOKUMENT Z KEY VISUALEM ZNAJDZIESZ...',
    body: [
      'DOKUMENT Z KEY VISUALEM ZNAJDZIESZ W NASZYM KATALOGU WSPÓŁDZIELONYM. DAJCIE ZNAĆ, CZY MOŻEMY ZAMYKAĆ ROZLICZENIE ZA TEN MIESIĄC.',
      'TOMASZ ANDERSON, MARKETING'
    ]
  },
  {
    id: 'sig_28_greeder',
    from: GREEDER_EMAIL,
    date: '28.05',
    subject: `FAKTURA ${NEW_INVOICE_NO}`,
    preview: 'Z MOJEJ STRONY WSZYSTKO SIĘ ZGADZA...',
    body: [
      'Z MOJEJ STRONY WSZYSTKO SIĘ ZGADZA, MOŻEMY ZAMYKAĆ MIESIĄC. PROSZĘ O INFORMACJĘ, KIEDY POJAWI SIĘ FAKTURA DO OPŁACENIA.',
      'SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ'
    ]
  },
  {
    id: 'sig_28_signal',
    from: REAL_ANDERSON_EMAIL,
    date: '28.05',
    subject: `FAKTURA ${NEW_INVOICE_NO}`,
    preview: 'FAKTURA ZOSTANIE WYSŁANA W CIĄGU...',
    body: [
      'FAKTURA ZOSTANIE WYSŁANA W CIĄGU NASTĘPNYCH DWÓCH DNI.',
      'TOMASZ ANDERSON, MARKETING'
    ],
    role: 'signal'
  }
];

const DISPUTE_EMAILS: EmailMessage[] = [
  {
    id: 'disp_password_changed',
    from: 'POWIADOMIENIA POCZTY',
    date: '28.05',
    subject: 'HASŁO POMYŚLNIE ZMIENIONE',
    preview: `HASŁO DO KONTA ${AGENCY_EMAIL.slice(0, 22)}...`,
    body: [
      `HASŁO DO KONTA ${AGENCY_EMAIL} ZOSTAŁO POMYŚLNIE ZMIENIONE PRZEZ ADMINISTRATORA. JEŚLI TO NIE TY WYKONAŁEŚ TĘ OPERACJĘ, SKONTAKTUJ SIĘ Z DZIAŁEM IT.`
    ]
  },
  {
    id: 'disp_greeder_hack',
    from: GREEDER_EMAIL,
    date: '28.05',
    subject: 'ATAK HAKERSKI',
    preview: 'DZIEŃ DOBRY, PISZĘ W SPRAWIE WŁAMANIA N...',
    body: [
      'DZIEŃ DOBRY, PISZĘ W SPRAWIE WŁAMANIA NA PAŃSTWA POCZTĘ I FAŁSZYWEJ FAKTURY. NASZ DZIAŁ PRAWNY ANALIZUJE SYTUACJĘ — DO WYJAŚNIENIA SPRAWY WSTRZYMUJEMY DALSZĄ WSPÓŁPRACĘ.',
      'SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ'
    ],
    role: 'greeder_dispute'
  },
  {
    id: 'disp_vinci_warning',
    from: REAL_ANDERSON_EMAIL,
    date: '28.05',
    subject: 'OSTATNIE OSTRZEŻENIE',
    preview: 'DZIEŃ DOBRY, MINĄŁ TERMIN ZAPŁACENIA FA...',
    body: [
      `DZIEŃ DOBRY, MINĄŁ TERMIN ZAPŁACENIA FAKTURY ${NEW_INVOICE_NO} NA KWOTĘ 400 000 USD. PROSIMY O PILNE UREGULOWANIE NALEŻNOŚCI NA NASZ RACHUNEK BANKOWY.`,
      'TOMASZ ANDERSON, MARKETING'
    ],
    role: 'vinci_dispute'
  },
  {
    id: 'disp_greeder_paid',
    from: GREEDER_EMAIL,
    date: '28.05',
    subject: 'OSTATNIE OSTRZEŻENIE',
    preview: 'DZIEŃ DOBRY, FAKTURA ZOSTAŁA ZAPŁA...',
    body: [
      'DZIEŃ DOBRY, FAKTURA ZOSTAŁA ZAPŁACONA NIEZWŁOCZNIE PO JEJ OTRZYMANIU NA NUMER KONTA WSKAZANY W DOKUMENCIE PRZESŁANYM PRZEZ PANA.',
      'SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ'
    ],
    role: 'greeder_dispute'
  },
  {
    id: 'disp_vinci_mistake',
    from: REAL_ANDERSON_EMAIL,
    date: '28.05',
    subject: 'OSTATNIE OSTRZEŻENIE',
    preview: 'MUSIAŁA ZAJŚĆ POMYŁKA, BO MY NIE ZMIENI...',
    body: [
      'MUSIAŁA ZAJŚĆ POMYŁKA, BO MY NIE ZMIENIALIŚMY NUMERU KONTA. NA PEWNO DOBRZE ZOSTAŁA ZAPŁACONA TA FAKTURA?',
      'TOMASZ ANDERSON, MARKETING'
    ],
    role: 'vinci_dispute'
  },
  {
    id: 'disp_greeder_police',
    from: GREEDER_EMAIL,
    date: '28.05',
    subject: 'OSTATNIE OSTRZEŻENIE',
    preview: 'BARDZO PRZEPRASZAM, ALE NAJPRAWDOPODOBN...',
    body: [
      'BARDZO PRZEPRASZAM, ALE NAJPRAWDOPODOBNIEJ KTOŚ NAS OSZUKAŁ I WYPŁACILIŚMY FAKTURĘ OSZUSTOM. SPRAWA ZOSTAŁA ZGŁOSZONA NA POLICJĘ, A DO PAŃSTWA ODEZWIE SIĘ KTOŚ, BY ROZWIĄZAĆ SPRAWĘ.',
      'SANDRA JABŁOŃSKA, KSIĘGOWOŚĆ'
    ],
    role: 'greeder_dispute'
  },
  {
    id: 'disp_bank_transfer',
    from: 'POWIADOMIENIA@BANK.COM',
    date: '28.05',
    subject: 'OTRZYMANO PRZELEW',
    preview: 'NA TWOIM KONCIE POJAWIŁY SIĘ NOWE ŚRO...',
    body: [
      'NA TWOIM KONCIE POJAWIŁY SIĘ NOWE ŚRODKI. ZALOGUJ SIĘ NA SWOJE KONTO, ABY OTRZYMAĆ WIĘCEJ INFORMACJI.',
      'TO JEST AUTOMATYCZNA WIADOMOŚĆ Z SYSTEMU TWOJEGO BANKU. PROSIMY NA NIĄ NIE ODPOWIADAĆ.'
    ],
    role: 'bank_transfer'
  }
];

// ---------------------------------------------------------------------------
// ETAPY 2, 3, 5: //MAIL (vp_mail, D1 + D2)
// ---------------------------------------------------------------------------

export const mailConfig: MailConfig = {
  title: '//MAIL',
  subtitle: 'KLIENT POCZTY ELEKTRONICZNEJ',
  stageIds: {
    login: STAGE.mailLogin,
    agency: STAGE.mailAgency,
    twoFa: STAGE.mail2fa,
    signal: STAGE.mailSignal,
    compose: STAGE.mailCompose,
    dispute: STAGE.mailDispute
  },
  crackedStateKey: M8_CRACKED_KEY,
  autofillStateKey: M8_AUTOFILLED_KEY,
  agencyEmail: AGENCY_EMAIL,
  hackerEmail: HACKER_EMAIL,
  greederEmail: GREEDER_EMAIL,
  agencyLogin: {
    heading: 'MAIL — PANEL LOGOWANIA',
    sourcePanel: {
      heading: 'DANE Z CZATU BYTE_MASTERA',
      sub: 'PRZECIĄGNIJ LUB KLIKNIJ ADRES I WSTAW GO W POLE LOGIN.',
      label: 'ADRES SKRZYNKI'
    },
    loginLabel: 'LOGIN:',
    loginPlaceholder: 'ODNAJDŹ ADRES NA CZACIE I PRZECIĄGNIJ GO',
    passwordLabel: 'HASŁO:',
    passwordLockedHint: 'BRAK HASŁA — UŻYJ //ŁAMACZ HASEŁ',
    submitLabel: 'ZALOGUJ',
    tasks: {
      needCrack: 'PRZENIEŚ ADRES SKRZYNKI Z PRAWEGO MONITORA I ZŁAM HASŁO W APLIKACJI //ŁAMACZ HASEŁ.',
      readyToLogin: `ZALOGUJ SIĘ NA SKRZYNKĘ ${AGENCY_EMAIL} ZŁAMANYM HASŁEM.`
    }
  },
  agencyInbox: {
    heading: `SKRZYNKA: ${AGENCY_EMAIL}`,
    settingsButtonLabel: 'USTAWIENIA',
    backToInboxLabel: 'WRÓĆ DO SKRZYNKI',
    downloadLabel: 'POBIERZ ZAŁĄCZNIK',
    downloadingLabel: 'POBIERANIE ZAŁĄCZNIKA…',
    filterRequiredNotice: 'NAJPIERW UTWÓRZ FILTR PRZEKIEROWANIA W USTAWIENIACH POCZTY.',
    emptyPreviewLabel: 'WYBIERZ WIADOMOŚĆ Z LISTY PO LEWEJ.',
    settingsHeading: 'USTAWIENIA',
    settingsTiles: [
      { id: 'general', label: 'OGÓLNE', enabled: false },
      { id: 'labels', label: 'ETYKIETY', enabled: false },
      { id: 'accounts', label: 'KONTA', enabled: false },
      { id: 'filters', label: 'FILTRY', enabled: true },
      { id: 'addons', label: 'DODATKI', enabled: false },
      { id: 'advanced', label: 'ZAAWANSOWANE', enabled: false }
    ],
    filtersHeading: 'FILTRY',
    noFiltersText: 'BRAK AKTYWNYCH FILTRÓW',
    createFilterLabel: 'UTWÓRZ NOWY FILTR',
    addForwardLabel: 'DODAJ PRZEKIEROWANIE KOPII WIADOMOŚCI',
    filterSavedPrefix: 'PRZEKIEROWYWANIE WIADOMOŚCI NA:',
    forwardConfirmLabel: 'ZAPISZ FILTR',
    sessionExpiredTitle: 'SESJA WYGASŁA — ZOSTAŁEŚ WYLOGOWANY',
    sessionExpiredText: 'ADMINISTRATOR ZMIENIŁ HASŁO DO SKRZYNKI. POBRANA FAKTURA ZAPISANA NA PULPICIE.',
    sessionExpiredNextLabel: 'DALEJ',
    emails: AGENCY_EMAILS,
    decision: {
      decisionNum: 1,
      question: 'POSIADASZ NASTĘPUJĄCE ADRESY. WYBIERZ TEN, Z POMOCĄ KTÓREGO PRZEPROWADZISZ ATAK:',
      choiceLabel: 'WYBIERZ ADRES PRZEKIEROWANIA',
      options: [
        {
          id: OPTION.d1Moss,
          label: 'K.A.MOSS@VPR.CLOUD',
          tier: 'critical',
          feedback: 'Wybrałeś adres nieznanej osoby i obcej domeny, co szybko zdradziło próbę przejęcia korespondencji.',
          failText:
            'Przekierowanie na obcy adres K.A.MOSS@VPR.CLOUD od razu wzbudziło podejrzenia — w Vinci PR i Greeder nikt nie zna takiej osoby ani domeny, więc próba przejęcia poczty została wykryta.'
        },
        {
          id: OPTION.d1Anderson,
          label: HACKER_EMAIL,
          tier: 'ideal',
          feedback: ''
        },
        {
          id: OPTION.d1Hacker,
          label: 'HACKER123@CLOUD.COM',
          tier: 'suboptimal',
          feedback: 'Adres HACKER123@CLOUD.COM od razu wygląda jak oszustwo — nikt nie potraktuje go jak firmowej poczty.',
          reject: {
            mentorLine: 'Z TAKIEGO ADRESU NIKT W GREEDER FAKTURY NIE OPŁACI. WYBIERZ INACZEJ.'
          }
        }
      ]
    },
    tasks: {
      openSettings: 'OTWÓRZ USTAWIENIA POCZTY I UTWÓRZ FILTR PRZEKIEROWANIA WIADOMOŚCI.',
      chooseForwardAddress: 'WYBIERZ ADRES, NA KTÓRY PRZEKIERUJESZ KOPIE WIADOMOŚCI I Z KTÓREGO WYŚLESZ FAKTURĘ.',
      downloadAttachment: 'OTWÓRZ STARY MAIL Z FAKTURĄ Z 25.04 I POBIERZ ZAŁĄCZNIK.',
      sessionExpired: 'ZOSTAŁEŚ WYLOGOWANY. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.'
    }
  },
  twoFa: {
    heading: 'MAIL — PANEL LOGOWANIA',
    loginLabel: 'LOGIN:',
    passwordLabel: 'HASŁO:',
    maskedPassword: '**********',
    tabletPanel: {
      heading: 'TABLET HAKERA',
      sub: 'POWIADOMIENIA Z KODAMI JEDNORAZOWYMI 2FA'
    },
    notifications: [
      {
        id: 'notif_current',
        appName: `POCZTA (${HACKER_EMAIL})`,
        timeLabel: 'teraz',
        message: 'Twój kod logowania: 79513'
      },
      {
        id: 'notif_btc',
        appName: 'PORTFEL BTC',
        timeLabel: '2 min temu',
        message: 'Kod autoryzacji logowania: 43658'
      },
      {
        id: 'notif_expired',
        appName: `POCZTA (${HACKER_EMAIL})`,
        timeLabel: '18 min temu (wygasł)',
        message: 'Twój kod logowania: 56299',
        expired: true
      }
    ],
    confirmLabel: 'ZALOGUJ Z KODEM',
    emptyInboxTitle: 'BRAK MAILI',
    emptyInboxSubtitle: 'OCZEKIWANIE NA PRZEKIEROWANE WIADOMOŚCI…',
    waitingTitle: 'ODŚWIEŻANIE SKRZYNKI…',
    tasks: {
      enterCode: 'SPRAWDŹ POWIADOMIENIA NA TABLECIE I WYBIERZ AKTUALNY KOD LOGOWANIA DO POCZTY.',
      emptyInbox: 'BRAK MAILI — CZEKAMY NA SYGNAŁ O FAKTURZE…'
    },
    decision: {
      decisionNum: 2,
      question: 'PODAJ KOD 2FA Z URZĄDZENIA: TABLET HAKERA',
      choiceLabel: 'WYBIERZ KOD 2FA',
      options: [
        {
          id: OPTION.d2Current,
          label: '79513',
          tier: 'ideal',
          feedback: ''
        },
        {
          id: OPTION.d2Expired,
          label: '56299',
          tier: 'suboptimal',
          feedback: 'Wpisałeś wygasły kod z wcześniejszego logowania zamiast najnowszego powiadomienia do poczty.',
          reject: {
            mentorLine: 'TEN KOD JUŻ WYGASŁ — SPRAWDŹ NAJNOWSZE POWIADOMIENIE NA TABLECIE. WYBIERZ INACZEJ.'
          }
        },
        {
          id: OPTION.d2OtherService,
          label: '43658',
          tier: 'suboptimal',
          feedback: 'Wpisałeś kod jednorazowy z innej usługi (PORTFEL BTC) zamiast aktualnego kodu do skrzynki pocztowej.',
          reject: {
            mentorLine: 'TO KOD Z INNEJ USŁUGI, NIE DO POCZTY. SPRAWDŹ POWIADOMIENIA NA TABLECIE. WYBIERZ INACZEJ.'
          }
        }
      ]
    }
  },
  signalInbox: {
    heading: `SKRZYNKA: ${HACKER_EMAIL}`,
    badgeLabel: 'ODEBRANO NOWE MAILE',
    nextLabel: 'DALEJ',
    emails: SIGNAL_EMAILS,
    task: 'OTWÓRZ NAJNOWSZĄ WIADOMOŚĆ OD TOMASZA ANDERSONA Z SYGNAŁEM O WYSYŁCE FAKTURY.'
  },
  compose: {
    heading: 'NOWY MAIL',
    fromLabel: 'OD:',
    toLabel: 'DO:',
    subjectLabel: 'TEMAT:',
    subjectPlaceholder: 'KLIKNIJ, ABY UZUPEŁNIĆ TEMAT WIADOMOŚCI',
    subjectText: `FAKTURA ${NEW_INVOICE_NO}`,
    bodyLabel: 'TREŚĆ:',
    bodyPlaceholder: 'KLIKNIJ, ABY UZUPEŁNIĆ TREŚĆ WIADOMOŚCI',
    bodyLines: [
      'W ZWIĄZKU Z POTWIERDZENIEM, ŻE WSZYSTKO SIĘ ZGADZA W PRZEPROWADZONEJ KAMPANII, PRZESYŁAMY FAKTURĘ.',
      'PROSIMY O JAK NAJSZYBSZE JEJ OPŁACENIE.',
      'TOMASZ ANDERSON, MARKETING'
    ],
    attachLabel: 'ZAŁĄCZ FAKTURĘ',
    attachedFileName: 'FV/23/05/26/...',
    sendLabel: 'WYŚLIJ',
    sendingLoaderLabel: 'WYSYŁANIE WIADOMOŚCI DO KSIĘGOWOŚCI GREEDER…',
    task: 'UZUPEŁNIJ TEMAT I TREŚĆ WIADOMOŚCI, ZAŁĄCZ PODMIENIONĄ FAKTURĘ I WYŚLIJ MAILA.'
  },
  disputeInbox: {
    heading: `SKRZYNKA: ${HACKER_EMAIL}`,
    badgeLabel: 'ODEBRANO NOWE MAILE',
    nextLabel: 'DALEJ',
    checklistLabels: {
      bank: 'BANK: PRZELEW',
      greeder: 'GREEDER',
      vinci: 'VINCI PR'
    },
    emails: DISPUTE_EMAILS,
    task: 'ODCZYTAJ POTWIERDZENIE PRZELEWU Z BANKU ORAZ KORESPONDENCJĘ MIĘDZY GREEDER A VINCI PR.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 3a: //MENEDŻER HASEŁ (vp_passmgr, bez oceny)
// ---------------------------------------------------------------------------

export const passManagerConfig: PasswordManagerConfig = {
  title: '//MENEDŻER HASEŁ',
  subtitle: 'SEJF DANYCH LOGOWANIA',
  stageId: STAGE.passManager,
  autofillStateKey: M8_AUTOFILLED_KEY,
  masterPrompt: 'WPROWADŹ HASŁO, ABY OTRZYMAĆ DOSTĘP DO MENEDŻERA HASEŁ',
  masterPasswordLabel: 'HASŁO:',
  masterPasswordPlaceholder: 'KLIKNIJ, ABY WPROWADZIĆ HASŁO GŁÓWNE',
  masterMaskedValue: '***************',
  loginButtonLabel: 'ZALOGUJ',
  loaderLabel: 'ODSZYFROWYWANIE BAZY KONT…',
  accountsHeading: 'ZAPISANE KONTA',
  loginPrefix: 'LOGIN:',
  passwordPrefix: 'HASŁO:',
  fillButtonLabel: 'UZUPEŁNIJ',
  filledBadgeLabel: 'UZUPEŁNIONO',
  filledNotice: `DANE KONTA ${HACKER_EMAIL} PRZEKAZANE DO //MAIL.`,
  nextLabel: 'DALEJ',
  accounts: [
    { id: 'acc_hacker', service: 'MAIL', login: 'HACKER123@CLOUD.COM', selectable: false },
    {
      id: 'acc_anderson',
      service: 'MAIL',
      login: HACKER_EMAIL,
      maskedPassword: '**********',
      selectable: true
    },
    { id: 'acc_moss', service: 'MAIL', login: 'K.A.MOSS@VPR.CLOUD', selectable: false }
  ],
  tasks: {
    master: 'WPROWADŹ HASŁO GŁÓWNE I OTWÓRZ MENEDŻER HASEŁ.',
    accounts: `WYBIERZ KONTO ${HACKER_EMAIL} I UZUPEŁNIJ DANE LOGOWANIA.`,
    done: 'DANE UZUPEŁNIONE. KLIKNIJ DALEJ I ZALOGUJ SIĘ W //MAIL.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 4: //EDYTOR PDF (vp_pdf_editor, bez oceny)
// ---------------------------------------------------------------------------

export const pdfEditorConfig: PdfEditorConfig = {
  title: '//EDYTOR PDF',
  subtitle: 'EDYTOR DOKUMENTÓW KSIĘGOWYCH',
  stageIds: {
    fields: STAGE.pdfFields,
    account: STAGE.pdfAccount
  },
  fileName: `//FAKTURA ${OLD_INVOICE_NO}`,
  vendorLabel: 'SPRZEDAWCA:',
  vendorValue: 'VINCI PR',
  buyerLabel: 'NABYWCA:',
  buyerValue: 'GREEDER',
  dateLabel: 'DATA:',
  oldDate: OLD_INVOICE_DATE,
  newDate: NEW_INVOICE_DATE,
  invoiceLabel: 'FAKTURA:',
  oldInvoice: OLD_INVOICE_NO,
  newInvoice: NEW_INVOICE_NO,
  updateButtonLabel: 'ZAKTUALIZUJ',
  updatedBadgeLabel: 'ZAKTUALIZOWANO',
  serviceHeader: 'USŁUGA',
  qtyHeader: 'ILOŚĆ',
  valueHeader: 'WARTOŚĆ',
  serviceName: 'KAMPANIA MARKETINGOWA',
  qtyValue: '1',
  amountValue: '$ 400 000',
  totalDueLabel: 'DO ZAPŁATY:',
  accountLabel: 'NUMER KONTA:',
  oldAccount: OLD_IBAN,
  newAccount: HACKER_IBAN,
  accountSourcePanel: {
    heading: 'NUMER KONTA OD BYTE_MASTERA',
    sub: 'PRZECIĄGNIJ LUB KLIKNIJ NUMER KONTA I WSTAW GO NA FAKTURĘ.',
    label: 'NUMER KONTA'
  },
  signatureLabel: 'PODPIS:',
  signatureLeft: 'Anderson',
  signatureRightPlaceholder: 'PODPIS',
  confirmLabel: 'ZATWIERDŹ DOKUMENT',
  confirmedLabel: 'FAKTURA ZATWIERDZONA',
  nextLabel: 'DALEJ',
  tasks: {
    updateFields: 'ZAKTUALIZUJ DATĘ ORAZ NUMER FAKTURY I POPROŚ BYTE_MASTERA O NUMER KONTA.',
    waitingForChat: 'ODPOWIEDZ BYTE_MASTEROWI NA CZACIE, ABY OTRZYMAĆ NUMER KONTA.',
    dropAccount: 'PRZENIEŚ NUMER KONTA Z PRAWEGO MONITORA NA FAKTURĘ I ZATWIERDŹ DOKUMENT.',
    done: 'FAKTURA ZATWIERDZONA. KLIKNIJ DALEJ I WYŚLIJ JĄ W //MAIL.'
  }
};

/** Dane klocków M8, kluczowane identyfikatorem kafelka pulpitu. */
export const mission8Blocks: Record<string, unknown> = {
  vpn_app: vpnConfig,
  password_cracker: crackerConfig,
  mail: mailConfig,
  password_manager: passManagerConfig,
  pdf_editor: pdfEditorConfig
};

// ---------------------------------------------------------------------------
// WARUNKI MOSTKA KOŃCOWEGO (3 rozłączne warianty BM)
// ---------------------------------------------------------------------------

const ALL_DECISIONS = [1, 2] as const;

const END_PERFECT: BeatCondition = {
  allOf: ALL_DECISIONS.map((decision) => ({ decision, tier: 'ideal' as const, rejected: false }))
};

const END_PASSING_WITH_FLAWS: BeatCondition = {
  allOf: [
    {
      anyOf: ALL_DECISIONS.flatMap((decision) => [
        { decision, tier: ['suboptimal', 'critical'] as const },
        { decision, rejected: true }
      ])
    } as BeatCondition,
    { belowPassing: false }
  ]
};

const END_BELOW_PASSING: BeatCondition = { belowPassing: true };

export const END_CONDITIONS = {
  perfect: END_PERFECT,
  passingWithFlaws: END_PASSING_WITH_FLAWS,
  belowPassing: END_BELOW_PASSING
};

// ---------------------------------------------------------------------------
// ETAPY MISJI — przebieg przez completeStage (wzorzec B)
// ---------------------------------------------------------------------------

export const mission8Stages: StageDefinition[] = [
  {
    id: STAGE.vpn,
    appId: 'vpn_app',
    decisions: [],
    completion: {
      conversation: [
        { from: 'player', id: 'm8_reply_after_vpn', label: 'UŻYJĘ METODY BRUTE FORCE Z WYKORZYSTANIEM AI. TAK BĘDZIE NAJSZYBCIEJ' },
        { from: 'byte_master', text: 'MIEJMY NADZIEJĘ, ŻE NIE UŻYWAJĄ SKOMPLIKOWANYCH HASEŁ I ZAJMIE NAM TO TYLKO CHWILĘ' }
      ],
      unlockIcons: ['mail_unlocked', 'mail', 'cracker_unlocked', 'password_cracker'],
      badges: { mail: 1, password_cracker: 1, chat: 1 },
      highlightTile: 'mail',
      sound: 'notification'
    }
  },
  {
    id: STAGE.cracker,
    appId: 'password_cracker',
    decisions: [],
    completion: {
      unlockIcons: ['mail_unlocked', 'mail'],
      badges: { mail: 1 },
      highlightTile: 'mail',
      sound: 'notification'
    }
  },
  {
    id: STAGE.mailLogin,
    appId: 'mail',
    decisions: [],
    completion: {
      closeActiveApp: false,
      unlockIcons: [STAGE.mailAgency],
      badges: { chat: 1 },
      sound: 'notification'
    }
  },
  {
    id: STAGE.mailAgency,
    appId: 'mail',
    decisions: [1],
    openingConversation: [
      {
        from: 'player',
        id: 'm8_reply_in_inbox',
        label: 'OK. NIE MA ŻADNYCH DODATKOWYCH ZABEZPIECZEŃ. MAM CAŁKOWITY DOSTĘP DO MAILA. ZAKŁADAM FILTRY, A POTEM PRZEJRZĘ WSZYSTKIE STARE WIADOMOŚCI'
      }
    ],
    completion: {
      conversation: [
        // [ZMIANA WZGLĘDEM VR] „DO FIRMY OLI” zamiast „DO FIRMY AGATY” (kanon M6: Aleksandra Walewska).
        {
          from: 'player',
          id: 'm8_reply_after_logout_1',
          label:
            'SZLAG! WYLOGOWAŁO MNIE. CHYBA SIĘ ZORIENTOWALI. MAM STARĄ FAKTURĘ, KTÓRĄ WYSYŁALI DO FIRMY OLI. NA JEJ PODSTAWIE STWORZYMY NASZĄ WERSJĘ DOKUMENTU. DOBRZE, ŻE ZROBIŁEM FILTRY W SKRZYNCE, KTÓRE PRZESYŁAJĄ ICH CAŁĄ KORESPONDENCJĘ DO MNIE'
        },
        {
          from: 'byte_master',
          text: 'DOBRA ROBOTA Z TYMI FILTRAMI. PILNUJ TEJ KORESPONDENCJI. W ODPOWIEDNIM CZASIE ZROBIMY PODMIANĘ FAKTURY'
        },
        {
          from: 'player',
          id: 'm8_reply_after_logout_2',
          label:
            'OK. SPRAWDZĘ SWOJEGO MAILA. NA SYGNAŁ, ŻE MOŻNA WYSYŁAĆ FAKTURĘ, PODROBIĘ POBRANY DOKUMENT. MUSIMY ZADZIAŁAĆ ODPOWIEDNIO SZYBKO PRZED WYSYŁKĄ MAILI Z AGENCJI'
        }
      ],
      unlockIcons: ['passmgr_unlocked', 'password_manager'],
      badges: { password_manager: 1, chat: 1 },
      highlightTile: 'password_manager',
      sound: 'notification'
    }
  },
  {
    id: STAGE.passManager,
    appId: 'password_manager',
    decisions: [],
    completion: {
      unlockIcons: [STAGE.mail2fa, 'mail_unlocked', 'mail'],
      badges: { mail: 1 },
      highlightTile: 'mail',
      sound: 'notification'
    }
  },
  {
    id: STAGE.mail2fa,
    appId: 'mail',
    decisions: [2],
    completion: {
      closeActiveApp: false,
      unlockDelayMs: 0,
      conversation: [{ from: 'time_jump' }],
      unlockIcons: [STAGE.mailSignal]
    }
  },
  {
    id: STAGE.mailSignal,
    appId: 'mail',
    decisions: [],
    completion: {
      conversation: [
        // [SPÓJNIK]
        {
          from: 'player',
          id: 'm8_reply_after_signal',
          label: 'MAM SYGNAŁ — VINCI PR WYŚLE FAKTURĘ W CIĄGU DWÓCH DNI. BIORĘ SIĘ ZA PODMIANĘ DOKUMENTU'
        },
        // [ODCHYLENIE]
        {
          from: 'byte_master',
          text: 'ŚWIETNIE. OTWÓRZ STARĄ FAKTURĘ W EDYTORZE PDF I ZAKTUALIZUJ DATĘ ORAZ NUMER. NUMER KONTA PODAM CI NA CZACIE'
        }
      ],
      unlockIcons: ['pdf_editor_unlocked', 'pdf_editor'],
      badges: { pdf_editor: 1, chat: 1 },
      highlightTile: 'pdf_editor',
      sound: 'notification'
    }
  },
  {
    id: STAGE.pdfFields,
    appId: 'pdf_editor',
    decisions: [],
    completion: {
      closeActiveApp: false,
      conversation: [
        { from: 'player', id: 'm8_reply_ask_iban', label: 'PODEŚLIJ MI NUMER KONTA, NA KTÓRY MAJĄ PRZELAĆ PIENIĄDZE' },
        { from: 'byte_master', text: HACKER_IBAN }
      ],
      unlockIcons: [STAGE.pdfAccount],
      badges: { chat: 1 },
      sound: 'notification'
    }
  },
  {
    id: STAGE.pdfAccount,
    appId: 'pdf_editor',
    decisions: [],
    completion: {
      conversation: [
        // [SPÓJNIK]
        {
          from: 'player',
          id: 'm8_reply_after_pdf',
          label: 'FAKTURA GOTOWA I ZAPISANA. WYSYŁAM JĄ DO KSIĘGOWOŚCI GREEDER'
        },
        // [ODCHYLENIE]
        {
          from: 'byte_master',
          text: 'DZIAŁAJ SZYBKO, ZANIM AGENCJA WYŚLE SWOJĄ WERSJĘ'
        }
      ],
      unlockIcons: [STAGE.mailCompose, 'mail_unlocked', 'mail'],
      badges: { mail: 1, chat: 1 },
      highlightTile: 'mail',
      sound: 'notification'
    }
  },
  {
    id: STAGE.mailCompose,
    appId: 'mail',
    decisions: [],
    completion: {
      closeActiveApp: false,
      unlockDelayMs: 0,
      conversation: [{ from: 'time_jump' }],
      unlockIcons: [STAGE.mailDispute]
    }
  },
  {
    id: STAGE.mailDispute,
    appId: 'mail',
    decisions: [],
    completion: {
      conversation: [
        {
          from: 'player',
          id: 'm8_reply_end_1',
          label: 'UDAŁO NAM SIĘ. FAKTURA ZOSTAŁA OPŁACONA. PRZY OKAZJI ZASIALIŚMY NIEZŁY FERMENT W VINCI PR I GREEDER'
        },
        { from: 'byte_master', text: 'DOBRA ROBOTA!', when: END_PERFECT },
        {
          from: 'byte_master',
          text: 'NIEŹLE, ALE NASTĘPNYM RAZEM NIE POTYKAJ SIĘ NA PODSTAWACH!',
          when: END_PASSING_WITH_FLAWS
        },
        {
          from: 'byte_master',
          text: 'PRZELEW POSZEDŁ, ALE ZROBIŁEŚ ZA DUŻO BŁĘDÓW PO DRODZE. PRZEJRZYJ RAPORT',
          when: END_BELOW_PASSING
        },
        { from: 'player', id: 'm8_reply_end_2', label: 'TO JAK? JESTEM JUŻ OFICJALNIE W SZEREGACH DARKSUN?' },
        { from: 'player', id: 'm8_reply_end_3', label: 'HALO?' },
        { from: 'player', id: 'm8_reply_end_4', label: 'JESTEŚ TAM?' }
      ],
      unlockIcons: ['mission_completed', 'debrief_app'],
      badges: { debrief_app: 1, chat: 1 },
      highlightTile: 'debrief_app',
      sound: 'success'
    }
  }
];
