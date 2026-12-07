// Typy configów minigier Misji 7 (Smith Co). Dane (teksty, poziomy, liczby) są w ../stages.ts,
// komponenty tylko je wyświetlają. Źródło prawdy: ../scenario.md i ../docs/status.md.

import type { ReportableDecision, ReportableOption } from '../../../engine/core/report';
import type { VpnRouterConfig } from '../../../engine/blocks/VpnRouter';

/** Oceniana decyzja z listą opcji (numer i pytanie identyczne z raportem `step6`). */
export interface GradedDecision<O extends ReportableOption = ReportableOption> extends ReportableDecision {
  options: O[];
}

// ---------------------------------------------------------------------------
// Banki — jedno źródło id dla //TOR (lista POODLE), //EDYTOR (logotypy) i //SCAM (strony banków)
// ---------------------------------------------------------------------------

/** Pozycja listy najpopularniejszych banków w wynikach POODLE.COM (kolejność jak w VR). */
export interface SearchBank {
  bankId: string;
  /** Nazwa w wynikach wyszukiwania (wersaliki jak w VR). */
  name: string;
}

/** Logotyp banku do przeciągnięcia na szablon strony (nazwa dokładnie jak w VR). */
export interface BankLogo {
  /** Id logotypu (= `bankId`). */
  id: string;
  /** Nazwa na logotypie, np. `Leprechaun BANK`, `PRO Bank`. */
  name: string;
  /** Łączy logotyp z bankiem z listy POODLE i ze stroną banku w //SCAM. */
  bankId: string;
  /** `true` = bank z listy najpopularniejszych. Tylko dane — nie wyświetlać graczowi. */
  popular: boolean;
  /** Wygląd logotypu rysowany z danych: kolor główny (hex). */
  color?: string;
  /** Wygląd logotypu: nazwa ikony (patrz `bankLogoIcons` w `bankLogo.tsx`). */
  icon?: string;
  /** Docelowa grafika logotypu (`assets/<group>/<name>.*`); bez pliku rysowany jest logotyp z danych. */
  image?: { group: string; name: string };
}

// ---------------------------------------------------------------------------
// //TOR: PRZEGLĄDARKA — etap 1a (bez oceny)
// ---------------------------------------------------------------------------

export interface TorBrowserConfig {
  title: string;
  subtitle: string;
  /** Etap tej aplikacji (zamyka go `onComplete` po pokazaniu wyników). */
  stageId: string;
  /** Ekran powitalny wyszukiwarki. */
  home: {
    brand: string;
    prompt: string;
    searchLabel: string;
    task: string;
  };
  /** Zapytanie wpisywane po kliknięciu `home.searchLabel`. */
  query: string;
  results: {
    /** [NOWY TEKST] ZADANIE na ekranie wyników. */
    task: string;
    brand: string;
    heading: string;
    /** 6 banków w kolejności z VR. */
    banks: SearchBank[];
  };
}

// ---------------------------------------------------------------------------
// //EDYTOR STRON WWW — etap 1b (D1)
// ---------------------------------------------------------------------------

/** Opcja D1: ocena zależy od składu szablonu (nie jest kartą do wyboru). */
export interface BanksOption extends ReportableOption {
  /** `all_popular` = wszystkie 6 pól to banki z listy POODLE; `has_unpopular` = co najmniej jedno logo z `popular: false`. */
  match: 'all_popular' | 'has_unpopular';
}

export interface WebEditorConfig {
  title: string;
  subtitle: string;
  stageId: string;
  /** Klucz `customState`, pod którym minigra zapisuje listę `bankId` z zapisanego szablonu. */
  banksStateKey: string;

  menu: {
    heading: string;
    /** Pozycje menu; aktywny jest tylko `NOWY PROJEKT` (`enabled`). */
    items: { id: 'new' | 'load' | 'save' | 'exit'; label: string; enabled: boolean }[];
    task: string;
    /** Napis ładowania po kliknięciu `NOWY PROJEKT`. */
    loadingLabel: string;
  };

  panel: {
    heading: string;
    stepText: string;
  };

  template: {
    heading: string;
    /** Liczba pól na szablonie (6). */
    slotCount: number;
    /** Podpis każdego pola. */
    slotLabel: string;
    task: string;
    saveLabel: string;
  };

  /** 8 logotypów w kolejności z VR (gra je tasuje). */
  logos: BankLogo[];

  saved: {
    title: string;
    text: string;
    task: string;
    /** Przycisk DALEJ (zalicza etap). */
    nextLabel: string;
  };

  decision: GradedDecision<BanksOption>;
}

// ---------------------------------------------------------------------------
// //CHAT AI HAKERA — etap 2 (D2), VPN jako bramka bez oceny
// ---------------------------------------------------------------------------

export interface AiHackerConfig {
  title: string;
  subtitle: string;
  stageId: string;

  vpnWarning: {
    text: string;
    buttonLabel: string;
    /** [NOWY TEKST] ZADANIE na ekranie blokady. */
    task: string;
  };
  /** Klocek VpnRouter w trybie bramki (bez `decisionNum`); `title` = nagłówek VPN z VR. */
  vpn: VpnRouterConfig;

  ai: {
    heading: string;
    greeting: string;
    /** ZADANIE na ekranie wyboru polecenia. */
    task: string;
    /** [NOWY TEKST] etykieta przycisku zatwierdzenia polecenia. */
    confirmLabel: string;
  };
  /** D2: karty promptów bez opisów (druga opcja `suboptimal` z `reject`). */
  decision: GradedDecision;

  sms: {
    /** Treść wygenerowanego SMS-a: 3 akapity (ten sam tekst co `SmsConfig.message`). */
    paragraphs: string[];
    copyLabel: string;
    task: string;
    /** [NOWY TEKST] ZADANIE po skopiowaniu. */
    doneTask: string;
    /** Przycisk DALEJ po skopiowaniu (zalicza etap). */
    nextLabel: string;
  };
}

// ---------------------------------------------------------------------------
// //SMS — etapy 3a (wklejenie) i 3b (kolejka), bez oceny
// ---------------------------------------------------------------------------

export interface SmsBatch {
  /** Numer partii, np. `1/3`. */
  label: string;
  /** Tytuł partii, np. `SMS X200`. */
  title: string;
  size: number;
  /** Status po kliknięciu. */
  status: string;
}

export interface SmsConfig {
  title: string;
  subtitle: string;
  stageIds: { paste: string; queue: string };

  contentLabel: string;
  pasteLabel: string;
  pasteTask: string;
  /** Treść do wklejenia: akapity (ta sama stała co w `AiHackerConfig.sms.paragraphs`). */
  message: string[];

  afterPaste: {
    /** Komunikat po wklejeniu. */
    text: string;
    /** ZADANIE na czas czekania na numery. */
    task: string;
  };

  recipients: {
    /** Nazwa pliku z numerami na prawym monitorze. */
    fileName: string;
    count: number;
    /** ZADANIE po odebraniu pliku (przeciągnięcie do pola odbiorców). */
    dropTask: string;
    addedLabel: string;
  };

  queue: {
    label: string;
    task: string;
    /** [NOWY TEKST] ZADANIE po zakolejkowaniu wszystkich partii. */
    doneTask: string;
    /** Przycisk DALEJ po zakolejkowaniu (zalicza etap). */
    nextLabel: string;
    /** 3 partie: 200, 200, 156 (kolejka musi zsumować się do `recipients.count`). */
    batches: SmsBatch[];
  };
}

// ---------------------------------------------------------------------------
// //SCAM — etap 4 (D3)
// ---------------------------------------------------------------------------

/** Wygląd strony logowania banku (`BankLoginPage`): ta sama strona po lewej i po prawej. */
export interface ScamBankSkin {
  /** Wzór tła rysowany w kolorach banku. */
  pattern: 'clovers' | 'leaves' | 'diamonds';
  /** Drugi kolor strony (pasek pod nagłówkiem, hasło, ilustracja). */
  accent2: string;
  /** Ciemny odcień tła strony. */
  background: string;
  /** Hasło banku pod nazwą. */
  tagline: string;
  /** Pozycje menu w nagłówku (dekoracja). */
  nav: string[];
}

/** Strona logowania banku, przełączana ikoną. */
export interface ScamBankPage {
  bankId: string;
  name: string;
  url: string;
  skin: ScamBankSkin;
}

/** Przycisk kwoty przelewu; `accepted` = ofiara wyśle kod SMS (kwota „jak symboliczna złotówka”). */
export interface ScamAmount {
  value: number;
  accepted: boolean;
}

export interface ScamVictim {
  id: string;
  /** Seria SMS (1–3), z której przyszło logowanie. */
  series: 1 | 2 | 3;
  bankId: string;
  login: string;
  password: string;
  balance: number;
  /** Kod SMS przechwytywany po wybraniu przyjętej kwoty. */
  smsCode: string;
  /** 3 przyciski kwot w kolejności z VR. */
  amounts: ScamAmount[];
  /** Własny komunikat odmowy (zamiast `messages.refused`), np. ofiara, która przeczytała kwotę w SMS-ie. */
  refusalMessage?: string;
}

export interface ScamSystemMessage {
  series: 1 | 2 | 3;
  /** Kolejne komunikaty tej serii (seria 1 ma trzy). */
  messages: string[];
}

/** Poziom wyniku D3 (po jednym na `ideal` / `suboptimal` / `critical`); regułę progów ma `scamLogic.ts`. */
export type ScamOutcome = Omit<ReportableOption, 'label'>;

export interface ScamDecision extends ReportableDecision {
  /** Liczba ofiar (mianownik w odpowiedzi `N/total`). */
  total: number;
  /** Odpowiedź w raporcie = `${udane}/${ofiary, które mogły się zalogować}` (np. `4/5`, `3/3`); poziom: `scamLogic.ts`. */
  outcomes: ScamOutcome[];
}

export interface ScamConfig {
  title: string;
  subtitle: string;
  stageId: string;
  /** Klucz `customState` z listą `bankId` zapisaną w //EDYTORZE (banki, które są na stronie). */
  banksStateKey: string;

  /** Komunikaty systemowe serii 1–3. */
  systemMessages: ScamSystemMessage[];
  overview: {
    heading: string;
    showLabel: string;
  };

  banks: ScamBankPage[];
  victims: ScamVictim[];
  currency: string;

  labels: {
    login: string;
    password: string;
    balance: string;
    amountHeading: string;
    smsCode: string;
    loginButton: string;
    confirmButton: string;
    /** [NOWY TEKST] kolejka ofiar na prawym monitorze. */
    queueHeading: string;
    /** [NOWY TEKST] oczekiwanie na kod SMS. */
    waitingForCode: string;
    /** [NOWY TEKST] potwierdzenie przelewu. */
    transferConfirmed: string;
    /** [NOWY TEKST] etykiety pomocnicze ekranu (bez źródła w VR). */
    series: string;
    victim: string;
    overviewSeries: string;
    overviewLogins: string;
    victimCardNote: string;
    /** Podpis karty ofiary, której banku nie było na stronie. */
    victimCardNoBank: string;
    /** Tytuł karty logowania na stronie banku (po obu stronach). */
    bankPageNote: string;
    /** [NOWY TEKST] linki pod formularzem logowania (dekoracja strony banku). */
    loginPageLinks: string[];
    /** Przycisk przejścia dalej po wyniku, banerze serii i podsumowaniu. */
    next: string;
    /** Przycisk zatwierdzenia wybranej kwoty (Ś9: wybór kwoty w dwóch krokach). */
    sendOrder: string;
    queueRefused: string;
    queueBankMissing: string;
    victimPanelAria: string;
    bankPanelAria: string;
    placeholders: {
      login: string;
      password: string;
      smsCode: string;
    };
  };
  /**
   * Ś9 (audyt merytoryczny): podgląd SMS-a autoryzacyjnego, który dostanie ofiara, przy wyborze kwoty.
   * Kwota w SMS-ie bez spacji tysięcy (`10000,00 ZŁ`), żeby było widać, czemu w pośpiechu wygląda jak `1,00`.
   */
  smsPreview: {
    heading: string;
    /** Czego spodziewa się ofiara (treść wysłanego jej wcześniej SMS-a). */
    expected: string;
    /** Treść SMS-a banku; `{bank}` i `{amount}` są podstawiane. */
    template: string;
    /** Tekst dymka, zanim gracz zaznaczy kwotę. */
    placeholder: string;
  };
  messages: {
    wrongBank: string;
    refused: string;
    /** [NOWY TEKST] skutek słabszego D1: banku ofiary nie było na stronie. */
    bankMissing: string;
  };
  tasks: {
    start: string;
    login: string;
    amount: string;
    smsCode: string;
    done: string;
    /** [NOWY TEKST] ZADANIE przy wyniku ofiary (zatwierdzenie, odmowa, brak banku) — czeka na DALEJ. */
    next: string;
    /** [NOWY TEKST] ZADANIE na banerze kolejnej serii SMS — czeka na DALEJ. */
    nextSeries: string;
  };

  decision: ScamDecision;
}
