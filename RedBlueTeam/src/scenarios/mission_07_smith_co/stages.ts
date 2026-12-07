// Etapy i dane klocków Misji 7 (Smith Co) — wzorzec B.
// Treść (teksty, poziomy, feedback, dialogi) mieszka tutaj, nie w kodzie minigry.
// Źródło prawdy: scenario.md, docs/scenariusz-vr.md (1:1, kwoty w zł) i docs/status.md (decyzje 03.12.2026).
// Kontrakt silnika: docs/scenario-engine.md.
//
// Aplikacje i etapy (kolejność = kolejność w `mission7Stages`):
//   //TOR: PRZEGLĄDARKA  (tor_browser): tor_search
//   //EDYTOR STRON WWW   (web_editor):  web_project (D1)
//   //CHAT AI HAKERA     (ai_chat):     ai_sms (D2)
//   //SMS                (sms):         sms_paste → sms_queue
//   //SCAM               (scam):        scam (D3)

import type { BeatCondition, StageDefinition } from '../../engine/types/mission';
import type {
  AiHackerConfig,
  BankLogo,
  BanksOption,
  ScamConfig,
  ScamOutcome,
  ScamVictim,
  SearchBank,
  SmsConfig,
  TorBrowserConfig,
  WebEditorConfig
} from './minigames/types';

// ---------------------------------------------------------------------------
// WSPÓLNE STAŁE
// ---------------------------------------------------------------------------

export const STAGE = {
  torSearch: 'tor_search',
  webProject: 'web_project',
  aiSms: 'ai_sms',
  smsPaste: 'sms_paste',
  smsQueue: 'sms_queue',
  scam: 'scam'
} as const;

/** Klucz `customState`: lista `bankId` z szablonu zapisanego w //EDYTORZE (czyta ją //SCAM). */
export const M7_BANKS_STATE_KEY = 'm7_banks';

/** Id opcji, od których zależą warianty fabuły i testy. */
export const OPTION = {
  banksPopular: 'banks_popular',
  banksWithUnpopular: 'banks_with_unpopular',
  promptReport: 'prompt_security_report',
  promptRefund: 'prompt_refund',
  transfersIdeal: 'transfers_4',
  transfersPartial: 'transfers_1_3',
  transfersNone: 'transfers_0'
} as const;

/** Treść SMS-a z jednego źródła: wygenerowana w //CHAT AI HAKERA, wklejana w //SMS (3 akapity 1:1 z VR). */
export const SMS_PARAGRAPHS: string[] = [
  'OTRZYMUJESZ TĘ WIADOMOŚĆ Z SYSTEMU TRANSAKCYJNEGO TWOJEGO BANKU. OSTATNIO ZOSTAŁY SKRADZIONE DANE Z TWOJEGO MIEJSCA PRACY.',
  'MAMY PODEJRZENIE PRÓBY KRADZIEŻY PIENIĘDZY Z KONTA OSOBISTEGO ZA ICH POMOCĄ. CELEM OTRZYMANIA DOKŁADNEGO RAPORTU Z SYSTEMU BEZPIECZEŃSTWA PROSIMY O WERYFIKACJĘ POPRZEZ CZASOWĄ WPŁATĘ NA KONTO SYMBOLICZNEJ KWOTY 1,00ZŁ CELEM POTWIERDZENIA WŁAŚCICIELA RACHUNKU',
  'HTTPS://WERYFIKACJAKONTA.CLOUD'
];

// ---------------------------------------------------------------------------
// BANKI (jedno źródło id dla //TOR, //EDYTOR i //SCAM)
// ---------------------------------------------------------------------------

/** Lista POODLE.COM, kolejność jak w VR. */
export const SEARCH_BANKS: SearchBank[] = [
  { bankId: 'leprechaun', name: 'LEPRECHAUN BANK' },
  { bankId: 'future', name: 'FUTURE BANK' },
  { bankId: 'green', name: 'GREEN BANK' },
  { bankId: 'homely', name: 'HOMELY BANK' },
  { bankId: 'jeffrey', name: 'JEFFREY BANK' },
  { bankId: 'national', name: 'NATIONAL BANK' }
];

/** 8 logotypów w kolejności z VR; nazwy dokładnie jak w VR. */
export const BANK_LOGOS: BankLogo[] = [
  { id: 'pro', name: 'PRO Bank', bankId: 'pro', popular: false, color: '#0ea5e9', icon: 'briefcase' },
  { id: 'leprechaun', name: 'Leprechaun BANK', bankId: 'leprechaun', popular: true, color: '#16a34a', icon: 'clover' },
  { id: 'homely', name: 'Homely Bank', bankId: 'homely', popular: true, color: '#f59e0b', icon: 'house' },
  { id: 'green', name: 'GREEN BANK', bankId: 'green', popular: true, color: '#22c55e', icon: 'leaf' },
  { id: 'standard', name: 'Standard bank', bankId: 'standard', popular: false, color: '#64748b', icon: 'landmark' },
  { id: 'national', name: 'NATIONAL BANK', bankId: 'national', popular: true, color: '#dc2626', icon: 'flag' },
  { id: 'jeffrey', name: 'Jeffrey Bank', bankId: 'jeffrey', popular: true, color: '#7c3aed', icon: 'gem' },
  { id: 'future', name: 'FUTURE BANK', bankId: 'future', popular: true, color: '#06b6d4', icon: 'rocket' }
];

// ---------------------------------------------------------------------------
// ETAP 1a: //TOR: PRZEGLĄDARKA (sc_tor_browser)
// ---------------------------------------------------------------------------

export const torBrowserConfig: TorBrowserConfig = {
  title: '//TOR: PRZEGLĄDARKA',
  subtitle: 'WYSZUKIWARKA POODLE.COM',
  stageId: STAGE.torSearch,
  home: {
    brand: 'POODLE.COM',
    prompt: 'POSZUKAM NAJPOPULARNIEJSZYCH BANKÓW W WYSZUKIWARCE',
    searchLabel: 'SZUKAJ BANKÓW',
    task: 'ZNAJDŹ W POODLE.COM LISTĘ NAJPOPULARNIEJSZYCH BANKÓW.'
  },
  query: 'LISTA POPULARNYCH BANKÓW',
  results: {
    // [NOWY TEKST — do akceptacji właściciela] ZADANIE na ekranie wyników (QA R1-UI-04)
    task: 'ZAPAMIĘTAJ BANKI Z LISTY I OTWÓRZ //EDYTOR STRON WWW.',
    brand: 'POODLE.COM',
    heading: 'LISTA POPULARNYCH BANKÓW:',
    banks: SEARCH_BANKS
  }
};

// ---------------------------------------------------------------------------
// ETAP 1b: //EDYTOR STRON WWW (sc_web_editor), D1
// ---------------------------------------------------------------------------

const D1_QUESTION = 'CZY DO UTWORZENIA SYSTEMU MULTIPŁATNICZEGO WYBRANO NAJBARDZIEJ POPULARNE BANKI?';

export const webEditorConfig: WebEditorConfig = {
  title: '//EDYTOR STRON WWW',
  subtitle: 'PROJEKT SYSTEMU MULTIPŁATNICZEGO',
  stageId: STAGE.webProject,
  banksStateKey: M7_BANKS_STATE_KEY,
  menu: {
    heading: 'EDYTOR STRON WWW',
    items: [
      { id: 'new', label: 'NOWY PROJEKT', enabled: true },
      { id: 'load', label: 'WCZYTAJ PROJEKT', enabled: false },
      { id: 'save', label: 'ZAPISZ PROJEKT', enabled: false },
      { id: 'exit', label: 'WYJDŹ', enabled: false }
    ],
    task: 'UTWÓRZ NOWY PROJEKT STRONY.',
    // [NOWY TEKST — do akceptacji właściciela] etykieta ładowania (jak w M6)
    loadingLabel: 'TWORZENIE NOWEGO PROJEKTU…'
  },
  panel: {
    heading: 'EDYTOR STRON WWW',
    stepText: 'KROK 1: PRZECIĄGNIJ LOGOTYPY NAJBARDZIEJ POPULARNYCH BANKÓW DO SZABLONU NA GŁÓWNYM EKRANIE'
  },
  template: {
    heading: 'SYSTEM MULTIPŁATNICZY',
    slotCount: 6,
    slotLabel: 'BANK',
    task: 'PRZECIĄGNIJ LOGOTYPY NAJPOPULARNIEJSZYCH BANKÓW NA SZABLON I ZAPISZ PROJEKT.',
    saveLabel: 'ZAPISZ PROJEKT'
  },
  logos: BANK_LOGOS,
  saved: {
    title: 'PROJEKT ZAPISANY',
    text: 'PO OTWORZENIU LINKU WYŚWIETLI SIĘ ZAPROJEKTOWANY SYSTEM MULTIPŁATNICZY, W KTÓRYM MOŻNA BĘDZIE PODAĆ DANE LOGOWANIA DO BANKU',
    // Ekran czeka na DALEJ (ręczne QA właściciela, 03.12.2026)
    task: 'PROJEKT ZAPISANY. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    nextLabel: 'DALEJ'
  },
  decision: {
    decisionNum: 1,
    question: D1_QUESTION,
    options: [
      {
        id: OPTION.banksPopular,
        // Odpowiedź w raporcie = etykieta (opisowa; decyzja właściciela QA R1-ZW-03, 03.12.2026)
        label: '6 NAJPOPULARNIEJSZYCH BANKÓW Z LISTY POODLE.COM',
        match: 'all_popular',
        tier: 'ideal',
        feedback: ''
      } as BanksOption,
      {
        id: OPTION.banksWithUnpopular,
        label: 'SZABLON Z LOGOTYPEM PRO BANK LUB STANDARD BANK',
        match: 'has_unpopular',
        tier: 'suboptimal',
        feedback: 'Wstawiłeś mało znany bank zamiast popularnego, więc klienci pominiętego banku nie mieli gdzie się zalogować.'
      } as BanksOption
    ]
  }
};

// ---------------------------------------------------------------------------
// ETAP 2: //CHAT AI HAKERA (sc_ai_hacker), VPN (bramka) + D2
// ---------------------------------------------------------------------------

export const aiHackerConfig: AiHackerConfig = {
  title: '//CHAT AI HAKERA',
  subtitle: 'AI DO PISANIA WIADOMOŚCI SMISHINGOWYCH',
  stageId: STAGE.aiSms,
  vpnWarning: {
    text: 'UWAGA! SYSTEM OPERACYJNY NIE WYKRYŁ DZIAŁANIA APLIKACJI VPN',
    buttonLabel: 'WŁĄCZ VPN',
    // [NOWY TEKST — do akceptacji właściciela] ZADANIE na ekranie blokady (QA R1-UI-08)
    task: 'WŁĄCZ VPN.'
  },
  vpn: {
    title: 'VPN — DOPASUJ SWOJE IP, ABY UNIKNĄĆ WYKRYCIA',
    task: 'DOPASUJ SWÓJ ADRES IP DO POŻĄDANEGO, ABY UNIKNĄĆ WYKRYCIA.',
    initialIp: '198.18.44.90',
    targetIp: '203.0.113.194',
    allowedIps: ['203.0.113.194'],
    allowAiSync: true,
    feedback: {
      ideal: 'POMYŚLNIE DOPASOWANO IP',
      // [NOWY TEKST — do akceptacji właściciela] komunikat błędnego IP (jak w M5)
      critical: 'ADRES IP NIE ZGADZA SIĘ Z POŻĄDANYM. POPRAW OKTETY.'
    }
  },
  ai: {
    heading: 'AI HAKERA',
    greeting: 'JAK MOGĘ CI POMÓC?',
    task: 'WYBIERZ POLECENIE DLA AI HAKERA.',
    // [NOWY TEKST — do akceptacji właściciela] przycisk zatwierdzenia polecenia
    confirmLabel: 'WYŚLIJ POLECENIE'
  },
  decision: {
    decisionNum: 2,
    question: 'CZY UTWORZONO NAJBARDZIEJ PRZEKONUJĄCĄ TREŚĆ SMS?',
    options: [
      {
        id: OPTION.promptReport,
        label:
          'NAPISZ WIADOMOŚĆ, W KTÓREJ PO WYCIEKU DANYCH PROSISZ O WERYFIKACJĘ KONTA Z LINKA W CELU OTRZYMANIA RAPORTU BEZPIECZEŃSTWA',
        // [NOWY TEKST — do akceptacji właściciela] krótka odpowiedź w raporcie (QA R1-ZW-03)
        reportAnswer: 'SMS O RAPORCIE BEZPIECZEŃSTWA PO WYCIEKU',
        tier: 'ideal',
        feedback: ''
      },
      {
        id: OPTION.promptRefund,
        label: 'NAPISZ SMS, W KTÓRYM PO WYKRADNIĘCIU DANYCH PROSISZ O WPŁATĘ 1,00ZŁ W CELU OTRZYMANIA ZWROTU PIENIĘDZY',
        // [NOWY TEKST — do akceptacji właściciela] krótka odpowiedź w raporcie (QA R1-ZW-03)
        reportAnswer: 'SMS O ZWROCIE PIENIĘDZY ZA WPŁATĘ',
        tier: 'suboptimal',
        feedback: 'Zwrot pieniędzy nie pasuje do historii o wycieku danych w firmie, więc SMS byłby mało wiarygodny.',
        reject: {
          mentorLine: 'ZWROT PIENIĘDZY NIE MA NIC WSPÓLNEGO Z WYCIEKIEM DANYCH. HISTORIA SIĘ NIE KLEI, LUDZIE NIE UWIERZĄ. WYBIERZ INACZEJ.'
        }
      }
    ]
  },
  sms: {
    paragraphs: SMS_PARAGRAPHS,
    copyLabel: 'SKOPIUJ WIADOMOŚĆ',
    task: 'SKOPIUJ WYGENEROWANĄ WIADOMOŚĆ.',
    // [NOWY TEKST — do akceptacji właściciela] ZADANIE po skopiowaniu (QA R1-UI-05), wzór jak //EDYTOR po zapisie
    doneTask: 'WIADOMOŚĆ SKOPIOWANA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    nextLabel: 'DALEJ'
  }
};

// ---------------------------------------------------------------------------
// ETAPY 3a, 3b: //SMS (sc_sms)
// ---------------------------------------------------------------------------

export const smsConfig: SmsConfig = {
  title: '//SMS',
  subtitle: 'MASOWA WYSYŁKA WIADOMOŚCI',
  stageIds: { paste: STAGE.smsPaste, queue: STAGE.smsQueue },
  contentLabel: 'TREŚĆ:',
  pasteLabel: 'WKLEJ WIADOMOŚĆ',
  pasteTask: 'WKLEJ SKOPIOWANĄ WIADOMOŚĆ.',
  message: SMS_PARAGRAPHS,
  afterPaste: {
    text: 'PRZECIĄGNIJ NUMERY TELEFONÓW, NA KTÓRE MA BYĆ WYSŁANA WIADOMOŚĆ SMS',
    task: 'POPROŚ BYTE_MASTERA O NUMERY PRACOWNIKÓW SMITH CO.'
  },
  recipients: {
    fileName: 'LISTA NUMERÓW TELEFONÓW',
    count: 556,
    dropTask: 'PRZECIĄGNIJ LISTĘ NUMERÓW Z PRAWEGO MONITORA DO POLA ODBIORCÓW.',
    addedLabel: 'DODANO 556 NUMERÓW TELEFONÓW'
  },
  queue: {
    label: 'ZAKOLEJKUJ WYSYŁANIE WIADOMOŚCI',
    task: 'ZAKOLEJKUJ WYSYŁKĘ WSZYSTKICH TRZECH PARTII.',
    // [NOWY TEKST — do akceptacji właściciela] ekran czeka na DALEJ (ręczne QA, 03.12.2026)
    doneTask: 'WYSYŁKA ZAKOLEJKOWANA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    nextLabel: 'DALEJ',
    batches: [
      { label: '1/3', title: 'SMS X200', size: 200, status: 'WYSŁANO' },
      { label: '2/3', title: 'SMS X200', size: 200, status: 'ZOSTANIE WYSŁANA ZA 15 MINUT' },
      { label: '3/3', title: 'SMS X156', size: 156, status: 'ZOSTANIE WYSŁANA ZA 30 MINUT' }
    ]
  }
};

// ---------------------------------------------------------------------------
// ETAP 4: //SCAM (sc_scam), D3
// ---------------------------------------------------------------------------

/**
 * Ofiary z VR (kwoty w zł zamiast $). Przyjęta jest tylko kwota „jak symboliczna złotówka”:
 * ofiary 1, 3, 4, 5. `CHERRY_WOLF16` odmawia przy każdej kwocie (decyzja 03.12.2026).
 */
export const SCAM_VICTIMS: ScamVictim[] = [
  {
    id: 'victim_1',
    series: 1,
    bankId: 'leprechaun',
    login: 'SEVENSAMURAIVOYAGER2',
    password: 'QWERTY123',
    balance: 12397,
    smsCode: '738 459',
    amounts: [
      { value: 10000, accepted: true },
      { value: 12300, accepted: false },
      { value: 12397, accepted: false }
    ]
  },
  {
    id: 'victim_2',
    series: 1,
    bankId: 'jeffrey',
    login: 'CHERRY_WOLF16',
    password: 'PASSWORD123456',
    balance: 35192,
    smsCode: '', // odmawia przy każdej kwocie — kod nigdy nie przychodzi
    // Zatwierdzone przez właściciela 03.12.2026 (QA R1-ZW-06): ofiara robi to, czego uczy obrona D3
    refusalMessage: 'OFIARA PRZECZYTAŁA KWOTĘ W SMS-IE I NIE PODAŁA KODU',
    amounts: [
      { value: 35000, accepted: false },
      { value: 30000, accepted: false },
      { value: 10000, accepted: false }
    ]
  },
  {
    id: 'victim_3',
    series: 2,
    bankId: 'green',
    login: 'JAMES86',
    password: 'REDALLIGATOR16',
    balance: 101227,
    smsCode: '192 874',
    amounts: [
      { value: 91000, accepted: false },
      { value: 80000, accepted: false },
      { value: 100000, accepted: true }
    ]
  },
  {
    id: 'victim_4',
    series: 2,
    bankId: 'leprechaun',
    login: 'ALICE_IS_NICE',
    password: 'ILOVEYOU1',
    balance: 42440,
    smsCode: '388 812',
    amounts: [
      { value: 10000, accepted: true },
      { value: 22000, accepted: false },
      { value: 42440, accepted: false }
    ]
  },
  {
    id: 'victim_5',
    series: 3,
    bankId: 'jeffrey',
    login: 'BLUEBERRYKANGAROO',
    password: '1234567890ABC',
    balance: 22039,
    smsCode: '998 492',
    amounts: [
      { value: 21000, accepted: false },
      { value: 12039, accepted: false },
      { value: 10000, accepted: true }
    ]
  }
];

/**
 * Poziomy D3 (status.md, 03.12.2026; QA R1-ZW-01): wszystkie osiągalne przelewy = ideał (4/5), część = suboptimal,
 * 0 = critical. Ofiary bez banku na stronie (słabsze D1) nie liczą się do D3 — regułę liczy `minigames/scamLogic.ts`.
 */
export const SCAM_OUTCOMES: ScamOutcome[] = [
  { id: OPTION.transfersIdeal, tier: 'ideal', feedback: '' },
  {
    id: OPTION.transfersPartial,
    tier: 'suboptimal',
    feedback:
      'Część ofiar nie podała kodu, bo kwota w SMS-ie wyraźnie odbiegała od „symbolicznej złotówki”.'
  },
  {
    id: OPTION.transfersNone,
    tier: 'critical',
    feedback: 'Żaden przelew nie został zatwierdzony — akcja nie przyniosła grupie nic.',
    failTitle: 'OPERACJA NIEUDANA',
    failText: 'Żaden przelew nie został zatwierdzony — akcja nie przyniosła grupie nic.'
  }
];

export const scamConfig: ScamConfig = {
  title: '//SCAM',
  subtitle: 'PRZEJĘTE LOGOWANIA Z FAŁSZYWEGO SYSTEMU MULTIPŁATNICZEGO',
  stageId: STAGE.scam,
  banksStateKey: M7_BANKS_STATE_KEY,
  systemMessages: [
    {
      series: 1,
      messages: [
        'WYKRYTO LOGOWANIA Z PIERWSZEJ SERII SMS',
        'WYKRYTO NOWE LOGOWANIA DO BANKU',
        'OTRZYMANO DANE LOGOWANIA'
      ]
    },
    { series: 2, messages: ['WYKRYTO LOGOWANIA Z DRUGIEJ SERII SMS'] },
    { series: 3, messages: ['WYKRYTO LOGOWANIE Z TRZECIEJ SERII SMS'] }
  ],
  overview: {
    heading: 'SYSTEM MULTIPŁATNICZY',
    showLabel: 'WYŚWIETL PRZEJĘTE DANE'
  },
  // Wygląd stron logowania (ręczne QA właściciela, 03.12.2026): każdy bank ma własne kolory, wzór tła
  // i hasło — gracz rozpoznaje bank ofiary po wyglądzie strony. [NOWY TEKST — do akceptacji] hasła i menu.
  banks: [
    {
      bankId: 'leprechaun',
      name: 'Leprechaun BANK',
      url: '//BANK.LEPRECHAUN.BIZ/LOGIN',
      skin: {
        pattern: 'clovers',
        accent2: '#facc15',
        background: '#0b3d1f',
        tagline: 'TWOJE SZCZĘŚCIE, NASZA TROSKA',
        nav: ['KONTA', 'KARTY', 'KREDYTY', 'POMOC']
      }
    },
    {
      bankId: 'green',
      name: 'GREEN BANK',
      url: '//GREENBANK.CLOUD/LOGIN',
      skin: {
        pattern: 'leaves',
        accent2: '#bef264',
        background: '#134e4a',
        tagline: 'EKOLOGICZNA BANKOWOŚĆ',
        nav: ['OSZCZĘDZANIE', 'EKO-KREDYT', 'KONTAKT']
      }
    },
    {
      bankId: 'jeffrey',
      name: 'Jeffrey Bank',
      url: '//BANK.JEFFREY.CLOUD/LOGIN',
      skin: {
        pattern: 'diamonds',
        accent2: '#f0abfc',
        background: '#2e1065',
        tagline: 'PRIVATE BANKING OD 1921',
        nav: ['PRIVATE', 'INWESTYCJE', 'DORADCA']
      }
    }
  ],
  victims: SCAM_VICTIMS,
  currency: 'zł',
  labels: {
    login: 'LOGIN',
    password: 'PASSWORD',
    balance: 'STAN KONTA:',
    amountHeading: 'WYBIERZ KWOTĘ PRZELEWU:',
    smsCode: 'KOD SMS:',
    loginButton: 'ZALOGUJ',
    confirmButton: 'ZATWIERDŹ I WYLOGUJ',
    // [NOWY TEKST — do akceptacji właściciela] etykiety interfejsu bez źródła w VR
    queueHeading: 'KOLEJKA OFIAR',
    // [NOWY TEKST — do akceptacji właściciela]
    waitingForCode: 'OCZEKIWANIE NA KOD SMS…',
    // [NOWY TEKST — do akceptacji właściciela]
    transferConfirmed: 'PRZELEW ZATWIERDZONY',
    // [NOWY TEKST — do akceptacji właściciela] etykiety pomocnicze ekranu //SCAM (bez źródła w VR)
    series: 'SERIA',
    victim: 'OFIARA',
    overviewSeries: 'SERIE SMS',
    overviewLogins: 'LOGOWANIA',
    victimCardNote: 'PRZECHWYCONE DANE LOGOWANIA',
    // Ofiara bez banku na stronie (słabsze D1) — zatwierdzone przez właściciela 03.12.2026 (QA R1-ZW-02)
    victimCardNoBank: 'OFIARA NIE ZNALAZŁA SWOJEGO BANKU',
    bankPageNote: 'BANKOWOŚĆ ELEKTRONICZNA',
    // [NOWY TEKST — do akceptacji właściciela] linki pod formularzem logowania (dekoracja) i przycisk DALEJ
    loginPageLinks: ['NIE PAMIĘTASZ HASŁA?', 'BEZPIECZEŃSTWO'],
    next: 'DALEJ',
    // [NOWY TEKST — do akceptacji właściciela] Ś9: zatwierdzenie zaznaczonej kwoty
    sendOrder: 'WYŚLIJ ZLECENIE',
    queueRefused: 'ODMOWA',
    queueBankMissing: 'BRAK BANKU',
    victimPanelAria: 'Przechwycone dane ofiary',
    bankPanelAria: 'Strona logowania banku',
    placeholders: {
      login: 'PRZECIĄGNIJ LUB WSTAW LOGIN',
      password: 'PRZECIĄGNIJ LUB WSTAW HASŁO',
      smsCode: 'PRZECIĄGNIJ LUB WSTAW KOD SMS'
    }
  },
  // [NOWY TEKST — do akceptacji właściciela] Ś9: podgląd SMS-a ofiary przy wyborze kwoty
  smsPreview: {
    heading: 'PODGLĄD SMS-A, KTÓRY DOSTANIE OFIARA',
    expected: 'OFIARA SPODZIEWA SIĘ: WPŁATA 1,00 ZŁ',
    template: '{bank}: KOD ••• ••• DO PRZELEWU {amount} NA RACHUNEK …0371. NIE PODAWAJ KODU NIKOMU.',
    placeholder: 'ZAZNACZ KWOTĘ, ŻEBY ZOBACZYĆ SMS.'
  },
  messages: {
    wrongBank: 'NAZWA UŻYTKOWNIKA NIE WYSTĘPUJE W BAZIE DANYCH BANKU',
    refused: 'OFIARA NIE WYSŁAŁA KODU SMS',
    // [NOWY TEKST — do akceptacji właściciela] skutek słabszego D1 (banku ofiary nie było na stronie)
    bankMissing: 'BANKU OFIARY NIE BYŁO NA TWOJEJ STRONIE — OFIARA NIE MOGŁA SIĘ ZALOGOWAĆ. PRZELEW NIEUDANY.'
  },
  tasks: {
    start: 'WYŚWIETL PRZEJĘTE DANE LOGOWANIA.',
    login: 'WYBIERZ BANK OFIARY, PRZENIEŚ LOGIN I HASŁO, A NASTĘPNIE KLIKNIJ ZALOGUJ.',
    // Ś9 (audyt merytoryczny, 07.12.2026) [NOWY TEKST — do akceptacji właściciela]
    amount: 'OFIARA SPODZIEWA SIĘ KODU DO WPŁATY 1,00 ZŁ. WYBIERZ KWOTĘ, KTÓRA W SMS-IE NAJŁATWIEJ UMKNIE JEJ UWADZE.',
    smsCode: 'PRZENIEŚ PRZECHWYCONY KOD SMS I ZATWIERDŹ PRZELEW.',
    done: 'OBSŁUŻONO WSZYSTKIE LOGOWANIA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    // [NOWY TEKST — do akceptacji właściciela] wynik ofiary i baner serii czekają na DALEJ (ręczne QA, 03.12.2026)
    next: 'SPRAWDŹ WYNIK I KLIKNIJ DALEJ.',
    nextSeries: 'KLIKNIJ DALEJ, ŻEBY OBSŁUŻYĆ NOWE LOGOWANIA.'
  },
  decision: {
    decisionNum: 3,
    question: 'ILE PRZELEWÓW UDAŁO SIĘ PRZECHWYCIĆ?',
    total: SCAM_VICTIMS.length,
    outcomes: SCAM_OUTCOMES
  }
};

/** Dane klocków M7, kluczowane identyfikatorem kafelka pulpitu. */
export const mission7Blocks: Record<string, unknown> = {
  tor_browser: torBrowserConfig,
  web_editor: webEditorConfig,
  ai_chat: aiHackerConfig,
  sms: smsConfig,
  scam: scamConfig
};

// ---------------------------------------------------------------------------
// WARUNKI MOSTKA KOŃCOWEGO (3 rozłączne warianty BM, 2 warianty gracza)
// ---------------------------------------------------------------------------

const ALL_DECISIONS = [1, 2, 3] as const;

/** 100%: wszystkie decyzje ideal, bez odrzuceń (D2 `rejected: false`). */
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

const D3_IDEAL: BeatCondition = { decision: 3, tier: 'ideal' };
const D3_NOT_IDEAL: BeatCondition = { decision: 3, tier: ['suboptimal', 'critical'] };

export const END_CONDITIONS = {
  perfect: END_PERFECT,
  passingWithFlaws: END_PASSING_WITH_FLAWS,
  belowPassing: END_BELOW_PASSING,
  d3Ideal: D3_IDEAL,
  d3NotIdeal: D3_NOT_IDEAL
};

// ---------------------------------------------------------------------------
// ETAPY MISJI — przebieg przez completeStage (wzorzec B)
// ---------------------------------------------------------------------------

export const mission7Stages: StageDefinition[] = [
  {
    // VR nie ma tu dialogu: wyniki wyszukiwania odblokowują edytor, przeglądarka zostaje otwarta.
    id: STAGE.torSearch,
    appId: 'tor_browser',
    decisions: [],
    completion: {
      closeActiveApp: false,
      unlockIcons: ['web_editor_unlocked', 'web_editor'],
      badges: { web_editor: 1 },
      highlightTile: 'web_editor',
      sound: 'notification'
    }
  },
  {
    id: STAGE.webProject,
    appId: 'web_editor',
    decisions: [1],
    completion: {
      conversation: [
        // 1:1 z VR
        {
          from: 'player',
          id: 'm7_reply_after_editor',
          label: 'OK. DO STWORZENIA WIADOMOŚCI WYKORZYSTAM CHAT AI. NIE CZUJĘ SIĘ DOBRZE W PISANIU SKŁADNYCH TEKSTÓW DO ATAKÓW SMISHINGOWYCH'
        },
        { from: 'byte_master', text: 'ZRÓB TAK, ŻEBY BYŁO DOBRZE' }
      ],
      unlockIcons: ['ai_chat_unlocked', 'ai_chat'],
      badges: { ai_chat: 1, chat: 1 },
      highlightTile: 'ai_chat',
      sound: 'notification'
    }
  },
  {
    id: STAGE.aiSms,
    appId: 'ai_chat',
    decisions: [2],
    completion: {
      conversation: [
        // [SPÓJNIK] VR milczy na tej granicy.
        { from: 'player', id: 'm7_reply_after_copy', label: 'WIADOMOŚĆ SKOPIOWANA. CO DALEJ?' },
        // Z VR
        {
          from: 'byte_master',
          text: 'WYŚLIJ SMS-Y W PARTIACH PO 200 SZTUK. TAK BĘDZIE ŁATWIEJ WYŁAPAĆ OSOBY, KTÓRE ZACZĘŁY JUŻ LOGOWANIE I ZAJĄĆ SIĘ WŁAMYWANIEM NA ICH KONTA BANKOWE'
        },
        // [SPÓJNIK] VR milczy na tej granicy.
        { from: 'player', id: 'm7_reply_after_batches', label: 'PRZYJĄŁEM. PARTIAMI PO 200' }
      ],
      unlockIcons: ['sms_unlocked', 'sms'],
      badges: { sms: 1, chat: 1 },
      highlightTile: 'sms',
      sound: 'notification'
    }
  },
  {
    // Rozmowa „w trakcie” (VR): aplikacja zostaje otwarta, plik z numerami trafia na prawy monitor.
    id: STAGE.smsPaste,
    appId: 'sms',
    decisions: [],
    completion: {
      closeActiveApp: false,
      conversation: [
        { from: 'player', id: 'm7_reply_numbers', label: 'WYŚLIJ MI NUMERY DO PRACOWNIKÓW FIRMY' },
        // [ZMIANA WZGLĘDEM VR] odpowiedź BM zamiast powtórzonej kwestii gracza.
        { from: 'byte_master', text: 'WYSYŁAM NUMERY PRACOWNIKÓW SMITH CO.' }
      ],
      unlockIcons: [STAGE.smsQueue],
      badges: { chat: 1 },
      sound: 'notification'
    }
  },
  {
    id: STAGE.smsQueue,
    appId: 'sms',
    decisions: [],
    completion: {
      conversation: [
        // [SPÓJNIK] VR milczy na tej granicy.
        { from: 'player', id: 'm7_reply_queued', label: 'WYSYŁKA ZAKOLEJKOWANA. CZEKAMY NA PIERWSZE LOGOWANIA' },
        // [ODCHYLENIE] odpowiedź mentora (standard misji 2+).
        { from: 'byte_master', text: 'CIERPLIWOŚCI. LUDZIE CZYTAJĄ SMS-Y W PRZERWIE OD PRACY' },
        // Sama wirująca tarcza (bez godzin) — decyzja właściciela 03.12.2026.
        { from: 'time_jump' }
      ],
      unlockIcons: ['scam_unlocked', 'scam'],
      badges: { scam: 1, chat: 1 },
      highlightTile: 'scam',
      sound: 'notification'
    }
  },
  {
    id: STAGE.scam,
    appId: 'scam',
    decisions: [3],
    completion: {
      conversation: [
        // Z VR (D3 = 4/5)
        {
          from: 'player',
          id: 'm7_reply_end_ideal',
          label: 'WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ ŻE TO KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ',
          when: D3_IDEAL
        } as const,
        // [ZMIANA WZGLĘDEM VR] wariant dla D3 < 4/5
        {
          from: 'player',
          id: 'm7_reply_end_weaker',
          label: 'NIE WSZYSTKO POSZŁO ZGODNIE Z PLANEM. MAM NADZIEJĘ, ŻE TO I TAK KONIEC MOJEJ ROZMOWY KWALIFIKACYJNEJ',
          when: D3_NOT_IDEAL
        } as const,
        // Wariant 1 (100%, bez odrzuceń) — z VR.
        { from: 'byte_master', text: 'BĄDŹ DOBREJ MYŚLI', when: END_PERFECT },
        // Wariant 2 (słabiej, wynik >= 70%).
        {
          from: 'byte_master',
          text: 'BĄDŹ DOBREJ MYŚLI. ALE NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW',
          when: END_PASSING_WITH_FLAWS
        },
        // Wariant 3 (wynik < 70%).
        {
          from: 'byte_master',
          text: 'ZOBACZYMY. ZA DUŻO BŁĘDÓW JAK NA KOGOŚ, KTO CHCE DO NAS DOŁĄCZYĆ. PRZEJRZYJ RAPORT',
          when: END_BELOW_PASSING
        }
      ],
      unlockIcons: ['mission_completed', 'debrief_app'],
      badges: { debrief_app: 1, chat: 1 },
      highlightTile: 'debrief_app',
      sound: 'success'
    }
  }
];
