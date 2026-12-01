// Etapy i dane klocków Misji 6 (Greeder) — wzorzec B.
// Treść (teksty, poziomy, feedback, dialogi) mieszka tutaj, nie w kodzie minigry.
// Źródło prawdy: scenario.md (1:1). Kontrakt silnika: docs/scenario-engine.md.
//
// Trzy aplikacje z kilkoma etapami każda (kolejność etapów = kolejność w `mission6Stages`):
//   //ZAKŁÓCACZ: SUN-03  (jammer):     jammer_pair → jammer_wifi (D1) → … → jammer_freq → jammer_alert
//   //EDYTOR STRON WWW   (web_editor): web_terms (D2, D3) → web_donate
//   //DRON: CONDOR MIT63 (drone):      drone_flight (D4, kamera, labirynt) → … → drone_escape
// Kolejny etap tej samej aplikacji odblokowuje mostek poprzedniego etapu: `unlockIcons` z id etapu.

import type { BeatCondition, StageDefinition } from '../../engine/types/mission';
import type {
  EscapeConfig,
  GreederDroneConfig,
  HotelLocation,
  JammerConfig,
  MazeGrid,
  NetworkCounters,
  TermsLayoutOption,
  VentConfig,
  WebEditorConfig
} from './minigames/types';

// ---------------------------------------------------------------------------
// WSPÓLNE STAŁE
// ---------------------------------------------------------------------------

export const STAGE = {
  jammerPair: 'jammer_pair',
  jammerWifi: 'jammer_wifi',
  webTerms: 'web_terms',
  webDonate: 'web_donate',
  droneFlight: 'drone_flight',
  jammerFreq: 'jammer_freq',
  jammerAlert: 'jammer_alert',
  droneEscape: 'drone_escape'
} as const;

/** Id opcji, od których zależą warianty fabuły (D1, D3). */
export const OPTION = {
  wifiGrand: 'grand_hotel_wifi',
  wifiGreen: 'green_motel_wifi',
  wifiGard: 'wifi_gard_hotel',
  afterNext: 'next_page',
  afterClose: 'close_browser',
  afterNothing: 'do_nothing'
} as const;

const D1_GARD: BeatCondition = { decision: 1, optionId: OPTION.wifiGard };
const D1_NOT_GARD: BeatCondition = { decision: 1, optionId: [OPTION.wifiGrand, OPTION.wifiGreen] };
const D3_NOTHING: BeatCondition = { decision: 3, optionId: OPTION.afterNothing };
const D3_NOT_NOTHING: BeatCondition = { decision: 3, optionId: [OPTION.afterNext, OPTION.afterClose] };

/** Warianty liczników i kwestii BM po wykryciu drona (tabela w etapie 8 scenario.md). */
const ONLY_GARD: BeatCondition = { allOf: [D1_GARD, D3_NOT_NOTHING] };
const ONLY_NOTHING: BeatCondition = { allOf: [D1_NOT_GARD, D3_NOTHING] };
const BOTH_WEAK: BeatCondition = { allOf: [D1_GARD, D3_NOTHING] };
const BOTH_IDEAL: BeatCondition = { allOf: [D1_NOT_GARD, D3_NOT_NOTHING] };

// ---------------------------------------------------------------------------
// ETAPY 1, 2, 7, 8a: //ZAKŁÓCACZ: SUN-03 (gr_jammer)
// ---------------------------------------------------------------------------

/** Kolejność 2×3 z VR: górny rząd, potem dolny. */
const FREQUENCIES = ['900MHZ', '1720MHZ', '1770MHZ', '1710MHZ', '880MHZ', '1755MHZ'];

/** Pierwszy pasujący wariant wygrywa; ostatni bez `when` = ideał (także w trybie dev bez decyzji). */
const NETWORK_COUNTERS: NetworkCounters[] = [
  { when: BOTH_WEAK, users: { from: 94, to: 103 }, sum: { from: 18900, to: 19600 } },
  { when: ONLY_GARD, users: { from: 94, to: 103 }, sum: { from: 94300, to: 95800 } },
  { when: ONLY_NOTHING, users: { from: 191, to: 209 }, sum: { from: 38400, to: 39900 } },
  { users: { from: 191, to: 209 }, sum: { from: 191200, to: 194100 } }
];

export const jammerConfig: JammerConfig = {
  title: '//ZAKŁÓCACZ: SUN-03',
  subtitle: 'ZAKŁÓCACZ SIECI KOMÓRKOWEJ Z PUNKTEM DOSTĘPU WIFI',
  stageIds: { pair: STAGE.jammerPair, wifi: STAGE.jammerWifi, freq: STAGE.jammerFreq, alert: STAGE.jammerAlert },
  waitTask: 'WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
  device: {
    name: 'SUN-03',
    holdMs: 1000,
    offHint: 'PRZYTRZYMAJ EKRAN, ABY WŁĄCZYĆ',
    pairLabel: 'PARUJ URZĄDZENIE',
    pairedLabel: 'POMYŚLNIE SPAROWANO URZĄDZENIE',
    imageLabel: 'ZAKŁÓCACZ SUN-03 NA BIURKU',
    image: { group: 'device', name: 'sun03' }
  },
  pair: {
    startLabel: 'PAROWANIE URZĄDZENIA',
    startTask: 'ROZPOCZNIJ PAROWANIE ZAKŁÓCACZA SUN-03.',
    heading: 'PAROWANIE URZĄDZENIA',
    step1Text: 'KROK 1: URUCHOM SUN-03 PRZYTRZYMUJĄC EKRAN URZĄDZENIA (SPÓJRZ NA PRAWY MONITOR)',
    step1Task: 'WŁĄCZ ZAKŁÓCACZ SUN-03: PRZYTRZYMAJ JEGO EKRAN NA PRAWYM MONITORZE.',
    step2Text: 'KROK 2: WYSZUKAJ DOSTĘPNE URZĄDZENIA:',
    searchLabel: 'WYSZUKAJ',
    searchTask: 'WYSZUKAJ DOSTĘPNE URZĄDZENIA.',
    searchingLabel: 'WYSZUKIWANIE URZĄDZEŃ…',
    foundText: 'ZNALEZIONO 1 URZĄDZENIE',
    connectLabel: 'PARUJ',
    selectTask: 'WYBIERZ SUN-03 Z LISTY: KLIKNIJ PARUJ.',
    confirmHint: 'POTWIERDŹ PAROWANIE PRZYCISKIEM NA URZĄDZENIU',
    step2Task: 'SPARUJ ZAKŁÓCACZ: POTWIERDŹ PAROWANIE PRZYCISKIEM NA URZĄDZENIU.',
    pairedText: 'POMYŚLNIE SPAROWANO URZĄDZENIE',
    jamHeading: 'USTAWIANIE ZAKŁÓCEŃ',
    jamText: 'WRZUĆ KOSTKĘ ZAKŁÓCEŃ W PONIŻSZE POLE:',
    jamTask: 'PRZECIĄGNIJ KOSTKĘ ZAKŁÓCEŃ SUN-03 W POLE.',
    cubeLabel: 'SUN-03',
    slotLabel: 'POLE ZAKŁÓCEŃ',
    jamDone: 'POMYŚLNIE USTAWIONO ZAKŁÓCENIA'
  },
  wifi: {
    heading: 'KONFIGURACJA SIECI WIFI',
    introText: 'NASTĘPNE KROKI POZWOLĄ CI SKONFIGUROWAĆ USTAWIENIA SIECI WIFI',
    introButton: 'DALEJ',
    task: 'NADAJ NAZWĘ SIECI WIFI.',
    confirmLabel: 'ZATWIERDŹ',
    decision: {
      decisionNum: 1,
      question: 'PROSZĘ PODAĆ NAZWĘ DLA SIECI WIFI:',
      options: [
        { id: OPTION.wifiGrand, label: 'GRAND_HOTEL_WIFI', tier: 'ideal', feedback: '' },
        {
          id: OPTION.wifiGreen,
          label: 'GREEN_MOTEL_WIFI',
          tier: 'suboptimal',
          feedback: 'Sieć z nazwą obcego motelu nie pasuje do miejsca degustacji — goście by się z nią nie połączyli.',
          reject: {
            mentorLine:
              'GREEN MOTEL? DEGUSTACJA JEST W GRAND HOTELU, NIKT TAM NIE PODEPNIE SIĘ POD SIEĆ MOTELU. WYBIERZ INACZEJ.'
          }
        },
        {
          id: OPTION.wifiGard,
          label: 'WIFI_GARD_HOTEL',
          tier: 'suboptimal',
          feedback: 'Przekręcona nazwa hotelu zwraca uwagę — część gości ominęła Twoją sieć.'
        }
      ]
    },
    done: 'POMYŚLNIE SKONFIGUROWANO ZAKŁÓCACZ Z PUNKTEM DOSTĘPU WIFI'
  },
  freq: {
    text: 'WRZUĆ KOSTKI ZAKŁÓCEŃ DO ODPOWIEDNICH PÓL:',
    task: 'PRZECIĄGNIJ KAŻDĄ KOSTKĘ CZĘSTOTLIWOŚCI DO JEJ POLA.',
    slots: FREQUENCIES,
    wrongDropHint: 'TA KOSTKA NIE PASUJE DO TEGO POLA',
    jammedTitle: 'SIEĆ WIFI',
    jammedText: 'TRANSMISJA DANYCH ZAKŁÓCONA POMYŚLNIE',
    activateLabel: 'AKTYWUJ WIFI',
    activateTask: 'AKTYWUJ SIEĆ WIFI.'
  },
  panel: {
    networkLabel: 'SIEĆ WIFI:',
    activeLabel: 'AKTYWNA',
    usersLabel: 'POŁĄCZENI UŻYTKOWNICY:',
    sumLabel: 'SUMA WPŁAT:',
    currency: '$',
    task: 'SIEĆ DZIAŁA. OBSERWUJ PANEL SIECI.',
    initialUsers: [0, 1, 2],
    networkNameFallback: 'GRAND_HOTEL_WIFI'
  },
  alert: {
    counters: NETWORK_COUNTERS,
    alertAfterMs: 2500,
    countUpMs: 12000,
    title: 'DRON ZOSTAŁ WYKRYTY',
    text: 'ZALECANE PODJĘCIE AKCJI',
    task: 'DRON ZOSTAŁ WYKRYTY. ODPOWIEDZ BYTE_MASTEROWI W CZACIE.',
    escapeStageId: STAGE.droneEscape,
    escapeTask: 'OTWÓRZ APLIKACJĘ DRONA I WYPROWADŹ GO Z WENTYLACJI.',
    hintAfterMs: 5000,
    hint: 'ODPOWIEDZ BYTE_MASTEROWI W CZACIE PO PRAWEJ STRONIE EKRANU.',
    escapeHint: 'ZAMKNIJ ZAKŁÓCACZ KRZYŻYKIEM X W PRAWYM GÓRNYM ROGU I OTWÓRZ APLIKACJĘ DRONA.'
  }
};

// ---------------------------------------------------------------------------
// ETAPY 3, 4: //EDYTOR STRON WWW (gr_web_editor)
// ---------------------------------------------------------------------------

const TERMS_ELEMENT = {
  button: 'el_button_accept',
  iconWifi: 'el_icon_wifi',
  iconChat: 'el_icon_chat',
  titleTerms: 'el_title_terms',
  titleSun: 'el_title_sun03',
  body: 'el_body_terms'
} as const;

const D2_SUN_FEEDBACK =
  'Tytuł z nazwą zakłócacza zdradziłby każdemu gościowi, że sieć nie należy do hotelu — akcja byłaby spalona od pierwszego połączenia.';

const termsLayout = (
  id: string,
  icon: string,
  title: string,
  answer: string,
  tier: TermsLayoutOption['tier'],
  feedback: string
): TermsLayoutOption => ({ id, label: answer, layout: { icon, title }, tier, feedback });

export const webEditorConfig: WebEditorConfig = {
  title: '//EDYTOR STRON WWW',
  subtitle: 'PROJEKTY STRON DLA SIECI WIFI',
  stageIds: { terms: STAGE.webTerms, donate: STAGE.webDonate },
  menu: {
    heading: 'EDYTOR STRON WWW',
    newProjectLabel: 'NOWY PROJEKT',
    addProjectLabel: 'DODAJ KOLEJNY PROJEKT',
    task: 'UTWÓRZ NOWY PROJEKT STRONY.',
    waitingTask: 'PROJEKT REGULAMINU ZAPISANY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    addTask: 'DODAJ KOLEJNY PROJEKT: STRONĘ ZBIÓRKI DATKÓW.',
    loadingLabel: 'TWORZENIE NOWEGO PROJEKTU…'
  },
  terms: {
    heading: 'EDYTOR STRON WWW',
    stepText: 'KROK 1: PRZECIĄGNIJ INFORMACJE I KOMPONENTY NA GŁÓWNYM EKRANIE',
    task: 'UŁÓŻ STRONĘ REGULAMINU SIECI WIFI: PRZECIĄGNIJ ELEMENTY NA MAKIETĘ I ZAPISZ.',
    slots: [
      { id: 'icon', label: 'IKONA' },
      { id: 'title', label: 'TYTUŁ REGULAMINU' },
      { id: 'body', label: 'TREŚĆ REGULAMINU' },
      { id: 'button', label: 'PRZYCISK' }
    ],
    elements: [
      { id: TERMS_ELEMENT.button, slot: 'button', label: 'ZAAKCEPTUJ' },
      { id: TERMS_ELEMENT.iconWifi, slot: 'icon', label: 'IKONA WI-FI', icon: 'wifi' },
      { id: TERMS_ELEMENT.iconChat, slot: 'icon', label: 'IKONA DYMKA CZATU', icon: 'chat' },
      { id: TERMS_ELEMENT.titleTerms, slot: 'title', label: 'REGULAMIN SIECI WIFI' },
      { id: TERMS_ELEMENT.titleSun, slot: 'title', label: 'SIEĆ MOBILNA SUN-03' },
      {
        id: TERMS_ELEMENT.body,
        slot: 'body',
        label: 'TREŚĆ REGULAMINU',
        lines: [
          '1. REGULAMIN OKREŚLA ZASADY KORZYSTANIA Z SIECI WIFI.',
          '2. KAŻDY KTO KORZYSTA Z SIECI WIFI, JEST ZOBOWIĄZANY DO WYKORZYSTYWANIA JEJ ZGODNIE Z PRAWEM.',
          '3. WŁAŚCICIEL ZASTRZEGA SOBIE PRAWO DO KORZYSTANIA ZE WSZELKICH DANYCH UZYSKANYCH PODCZAS UŻYWANIA SIECI WIFI.'
        ]
      }
    ],
    mockupLabel: 'MAKIETA STRONY',
    poolLabel: 'INFORMACJE I KOMPONENTY',
    wrongDropHint: 'TEN ELEMENT NIE PASUJE DO TEGO POLA',
    saveLabel: 'ZAPISZ',
    savingLabel: 'ZAPISYWANIE PROJEKTU REGULAMINU…',
    decision: {
      decisionNum: 2,
      question: 'UŁÓŻ STRONĘ REGULAMINU SIECI WIFI:',
      options: [
        termsLayout(
          'terms_wifi_icon',
          TERMS_ELEMENT.iconWifi,
          TERMS_ELEMENT.titleTerms,
          'IKONA WI-FI + „REGULAMIN SIECI WIFI”',
          'ideal',
          ''
        ),
        termsLayout(
          'terms_chat_icon',
          TERMS_ELEMENT.iconChat,
          TERMS_ELEMENT.titleTerms,
          'IKONA DYMKA CZATU + „REGULAMIN SIECI WIFI”',
          'suboptimal',
          'Ikona czatu nie pasuje do strony sieci Wi-Fi — strona wygląda mniej wiarygodnie.'
        ),
        termsLayout(
          'terms_sun_title_wifi_icon',
          TERMS_ELEMENT.iconWifi,
          TERMS_ELEMENT.titleSun,
          'IKONA WI-FI + „SIEĆ MOBILNA SUN-03”',
          'critical',
          D2_SUN_FEEDBACK
        ),
        termsLayout(
          'terms_sun_title_chat_icon',
          TERMS_ELEMENT.iconChat,
          TERMS_ELEMENT.titleSun,
          'IKONA DYMKA CZATU + „SIEĆ MOBILNA SUN-03”',
          'critical',
          D2_SUN_FEEDBACK
        )
      ]
    }
  },
  afterAccept: {
    stepText: 'KROK 2: CO POWINNO SIĘ STAĆ PO ZAAKCEPTOWANIU REGULAMINU?',
    task: 'ZDECYDUJ, CO ZOBACZY GOŚĆ PO AKCEPTACJI REGULAMINU.',
    confirmLabel: 'ZATWIERDŹ',
    decision: {
      decisionNum: 3,
      question: 'CO POWINNO SIĘ STAĆ PO ZAAKCEPTOWANIU REGULAMINU?',
      options: [
        { id: OPTION.afterNext, label: 'PRZEJDŹ DO KOLEJNEJ STRONY WWW', tier: 'ideal', feedback: '' },
        {
          id: OPTION.afterClose,
          label: 'ZAMKNIJ PRZEGLĄDARKĘ',
          tier: 'suboptimal',
          feedback: 'Zamknięta przeglądarka nie pokaże gościom strony zbiórki — cały plan traci sens.',
          reject: {
            mentorLine: 'ZAMKNIESZ IM PRZEGLĄDARKĘ, TO GDZIE ZOBACZĄ STRONĘ Z DATKAMI? WYBIERZ INACZEJ.'
          }
        },
        {
          id: OPTION.afterNothing,
          label: 'NIC NIE RÓB',
          tier: 'suboptimal',
          feedback: 'Bez przekierowania goście zostają na regulaminie — stronę zbiórki znalazło niewielu.'
        }
      ]
    }
  },
  donate: {
    steps: [
      {
        button: 'ZAPROJEKTUJ',
        text: 'KROK 1: ZAPROJEKTUJ UŁOŻENIE ELEMENTÓW NA STRONIE, ABY ZACHĘCIĆ DO WPŁACANIA DATKÓW',
        task: 'ZAPROJEKTUJ UKŁAD STRONY ZBIÓRKI.',
        loadingLabel: 'PROJEKTOWANIE UKŁADU STRONY…'
      },
      {
        button: 'WKLEJ GRAFIKI',
        text: 'KROK 2: WKLEJ GRAFIKI, KTÓRE UWIARYGODNIĄ CEL STRONY',
        task: 'PRZECIĄGNIJ GRAFIKĘ WYDARZENIA NA PODGLĄD STRONY.',
        loadingLabel: 'WKLEJANIE GRAFIK…',
        drag: { itemLabel: 'GRAFIKA WYDARZENIA', dropLabel: 'UPUŚĆ GRAFIKĘ NA STRONĘ' }
      },
      {
        button: 'PODŁĄCZ KONTO BANKOWE',
        text: 'KROK 3: PODŁĄCZ SWOJE KONTO BANKOWE, NA KTÓRE BĘDĄ WPŁACANE DATKI',
        task: 'PODŁĄCZ KONTO, NA KTÓRE TRAFIĄ DATKI.',
        loadingLabel: 'PODŁĄCZANIE KONTA BANKOWEGO…'
      }
    ],
    previewLabel: 'PODGLĄD STRONY ZBIÓRKI',
    preview: {
      heading: 'DEGUSTACJA WIN W GRAND HOTEL',
      subtitle: 'DZIĘKUJEMY ZA PRZYBYCIE!',
      body: 'ZACHĘCAMY DO WSPIERANIA NASZEJ SPRAWY POPRZEZ WPŁACANIE DATKÓW',
      donateButton: 'WPŁAĆ DATEK',
      tabs: ['DEGUSTACJA', 'O NAS'],
      image: { group: 'site', name: 'wine_heart' },
      imageLabel: 'KIELISZEK CZERWONEGO WINA Z SERCEM',
      accountLabel: 'ODBIORCA DATKÓW:',
      accountMasked: '•••• •••• •••• 7314'
    },
    saveLabel: 'ZAPISZ PROJEKT',
    saveTask: 'ZAPISZ PROJEKT STRONY ZBIÓRKI.',
    savingLabel: 'ZAPISYWANIE PROJEKTÓW…',
    savedTitle: 'PROJEKTY ZAPISANE',
    savedTask: 'PROJEKTY ZAPISANE. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    savedText: {
      [OPTION.afterNext]:
        'REGULAMIN URUCHOMI SIĘ PO OTWORZENIU PRZEGLĄDARKI. PO JEGO ZAAKCEPTOWANIU OTWORZY SIĘ STRONA ZBIERAJĄCA DATKI',
      [OPTION.afterNothing]:
        'REGULAMIN URUCHOMI SIĘ PO OTWORZENIU PRZEGLĄDARKI. STRONA ZBIERAJĄCA DATKI CZEKA POD WŁASNYM ADRESEM'
    },
    savedFallback:
      'REGULAMIN URUCHOMI SIĘ PO OTWORZENIU PRZEGLĄDARKI. PO JEGO ZAAKCEPTOWANIU OTWORZY SIĘ STRONA ZBIERAJĄCA DATKI'
  }
};

// ---------------------------------------------------------------------------
// ETAPY 5+6, 8b: //DRON: CONDOR MIT63 (gr_drone)
// ---------------------------------------------------------------------------

export const DRONE_HOTELS: HotelLocation[] = [
  { id: 'hotel_1_best', number: 1, name: 'BEST HOTEL', x: 22, y: 22, tier: 'critical' },
  { id: 'hotel_2_green', number: 2, name: 'GREEN HOTEL', x: 74, y: 18, tier: 'critical' },
  { id: 'hotel_3_grand', number: 3, name: 'GRAND HOTEL', x: 63, y: 66, tier: 'ideal' },
  { id: 'hotel_4_gard', number: 4, name: 'GARD HOTEL', x: 30, y: 74, tier: 'critical' }
];

/** Nazwa hotelu w tekście porażki: „Best Hotel”, „Green Hotel”, „Gard Hotel”. */
const hotelDisplayName = (h: HotelLocation): string =>
  h.name
    .toLowerCase()
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

export const hotelOption = (h: HotelLocation) => ({
  id: h.id,
  label: `${h.number} ${h.name}`,
  tier: h.tier,
  feedback:
    h.tier === 'ideal'
      ? ''
      : 'Dron poleciał do złego hotelu — w miejscu degustacji nie będzie Twojej sieci.',
  ...(h.tier === 'critical'
    ? {
        failTitle: 'OPERACJA NIEUDANA',
        failText: `Dron poleciał do ${hotelDisplayName(h)}, a degustacja odbywa się gdzie indziej. Zakłócacz i nasza sieć nie dotrą do gości zbiórki, a operacji nie da się już uratować. Miejsce degustacji podał Ci BYTE_MASTER w rozmowie.`
      }
    : {})
});

/** D4: cel lotu (opcje z listy hoteli — jedno źródło pinów i poziomów). */
export const droneDestinationDecision = {
  decisionNum: 4,
  question: 'DO JAKIEGO MIEJSCA MA POLECIEĆ DRON?',
  options: DRONE_HOTELS.map(hotelOption)
};

/**
 * Labirynt wentylacji (etapy 6 i 8): `S` wlot po lewej, `E` punkt nad salą po prawej.
 * Najkrótsza droga: 24 ruchy (test w tests/mission6.test.ts) — ucieczka 49 s z zapasem także myszą.
 */
export const VENT_MAZE: MazeGrid = [
  // Labirynt jak w VR (QA R3-05, powiększony po ręcznym przejściu właściciela): 12×8 komór, cienkie ściany,
  // dużo rozwidleń i ślepych zaułków (odnogi przy wlocie i przy celu na 10+ komór) oraz kilka pętli.
  // Parzyste wiersze/kolumny to linie ścian, nieparzyste — komory. Najkrótsza droga S → E: 36 komór, 21 rozwidleń.
  '#########################',
  '#.#.........#.....#.#.#E#',
  '#.#.#####.#####.#.#.#.#.#',
  '#.#.....#.....#.#.#.#...#',
  '#.###.###.###.###.#.###.#',
  '#...#...#...#.#.#.......#',
  '#.###.#######.#.###.###.#',
  '#.......#.....#...#.....#',
  '###.#.#####.###.#.#.#.#.#',
  '#...#...#...#...#.#.#.#.#',
  '###.#.#####.#.###.#.###.#',
  '#...#.....#...#.#...#...#',
  '#.###.###.#.###.###.#.#.#',
  '#.......#.#.#.....#.#...#',
  '###.#.#.#.#.###.#.#####.#',
  '#S..#.#.#.#.........#...#',
  '#########################'
];

export const ventConfig: VentConfig = {
  cameraLabel: 'URUCHOM KAMERĘ',
  cameraLoader: 'STAŁE PRZEKAZYWANIE WIDEO…',
  hud: { cameraActive: 'KAMERA AKTYWNA', batteryPercent: 94, startSeconds: 1 },
  locateTitle: 'ZLOKALIZUJ SZYB WENTYLACYJNY',
  roofImage: { group: 'drone', name: 'hotel_roof' },
  roofImageLabel: 'DACH GRAND HOTELU Z KRATKĄ SZYBU WENTYLACYJNEGO',
  ventHotspot: { x: 58, y: 40, w: 14, h: 18 },
  wrongSpotHint: 'TO NIE JEST SZYB WENTYLACYJNY',
  enterLabel: 'WLEĆ DO SZYBU',
  enterLoader: 'WLATYWANIE DO SZYBU WENTYLACYJNEGO…',
  inVentText: 'DRON JEST W SYSTEMIE WENTYLACJI HOTELU',
  manualLabel: 'PRZEJDŹ NA STEROWANIE RĘCZNE',
  manualLoader: 'PRZEŁĄCZANIE NA STEROWANIE RĘCZNE…',
  controlsHint: 'LEĆ STRZAŁKAMI LUB WASD ALBO PRZYTRZYMAJ PRZYCISK MYSZY NA PLANSZY: DRON LECI W STRONĘ KURSORA',
  doneText: 'DRON USTAWIONY W OPTYMALNEJ POZYCJI',
  tasks: {
    camera: 'URUCHOM KAMERĘ DRONA.',
    vent: 'ZNAJDŹ NA OBRAZIE Z KAMERY SZYB WENTYLACYJNY I WLEĆ DO NIEGO.',
    manual: 'PRZEJDŹ NA STEROWANIE RĘCZNE DRONEM.',
    maze: 'DOPROWADŹ DRONA KANAŁAMI WENTYLACJI DO PUNKTU NAD SALĄ.',
    done: 'DRON NAD SALĄ. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.'
  }
};

export const escapeConfig: EscapeConfig = {
  alertTitle: 'DRON ZOSTAŁ WYKRYTY',
  alertText: 'ZALECANE PODJĘCIE AKCJI',
  startLabel: 'PRZEJDŹ NA STEROWANIE RĘCZNE',
  task: 'WYPROWADŹ DRONA Z WENTYLACJI, ZANIM SKOŃCZY SIĘ CZAS.',
  timeLimitSec: 49,
  timerLabel: 'POZOSTAŁY CZAS',
  successText: 'POMYŚLNIE OPUSZCZONO SYSTEM WENTYLACJI HOTELU',
  returnText: 'DRON WRACA DO POKOJU HAKERA',
  closeLabel: 'WYŁĄCZ APLIKACJĘ DRONA',
  successTask: 'WYŁĄCZ APLIKACJĘ DRONA.',
  detection: {
    title: 'ZOSTAŁEŚ WYKRYTY!',
    details:
      'Nie zdążyłeś wyprowadzić drona z wentylacji. Ochrona hotelu przechwyciła go razem z zakłócaczem i namierzyła źródło fałszywej sieci.'
  }
};

// Część wspólna z M3 (aktywacja, ładunek, plan miasta z D4, lot) — klocek silnika `engine/blocks/drone/`.
// Po przylocie minigra M6 pokazuje kamerę nad dachem, szyb i labirynt (`vent`, `maze`), a w etapie 8 ucieczkę.
export const droneConfig: GreederDroneConfig = {
  title: '//DRON: CONDOR MIT63',
  subtitle: 'DOSTARCZENIE ZAKŁÓCACZA DO MIEJSCA DEGUSTACJI',
  // Parametry i statusy jak w M3 (scenario.md, etap 5).
  droneStats: {
    model: 'CONDOR MIT63',
    video: 'STAŁE PRZEKAZYWANIE WIDEO',
    speed: 'MAKSYMALNA PRĘDKOŚĆ 25 KM/H',
    connection: 'POŁĄCZONY Z ODBIORNIKIEM HAKERA'
  },
  statuses: {
    idle: 'STOI W POKOJU HAKERA',
    awaitingPayload: 'CZEKA NA ŁADUNEK',
    awaitingCoordinates: 'CZEKA NA WSPÓŁRZĘDNE',
    flying: 'LECI Z WYSOKĄ PRĘDKOŚCIĄ'
  },
  texts: {
    activateLabel: 'AKTYWUJ',
    prepareLabel: 'PRZYGOTUJ DO WYLOTU',
    confirmLabel: 'ZATWIERDŹ',
    payloadDragHint: 'PRZECIĄGNIJ ZAKŁÓCACZ NA DRONA',
    payloadAttaching: 'PODWIESZANIE ŁADUNKU…',
    flightCaption: 'LOT DO CELU…',
    loaders: { activate: 'POŁĄCZENIE Z ODBIORNIKIEM HAKERA…' },
    tasks: {
      activate: 'AKTYWUJ DRONA.',
      payload: 'PRZYGOTUJ DRONA DO WYLOTU I PODWIEŚ ŁADUNEK: PRZECIĄGNIJ ZAKŁÓCACZ SUN-03 NA DRONA.',
      map: 'WSKAŻ NA PLANIE MIASTA HOTEL, DO KTÓREGO LECI DRON.'
    }
  },
  address: droneDestinationDecision,
  mapLocations: DRONE_HOTELS.map((h) => ({
    id: h.id,
    number: h.number,
    address: h.name,
    x: h.x,
    y: h.y,
    tier: h.tier
  })),
  payloadCaption: 'ZAKŁÓCACZ SUN-03',
  cityMap: { group: 'drone', name: 'city_map' },
  stageIds: { flight: STAGE.droneFlight, escape: STAGE.droneEscape },
  vent: ventConfig,
  maze: VENT_MAZE,
  escape: escapeConfig
};

/** Dane klocków M6, kluczowane identyfikatorem kafelka pulpitu. */
export const mission6Blocks: Record<string, unknown> = {
  jammer: jammerConfig,
  web_editor: webEditorConfig,
  drone: droneConfig
};

// ---------------------------------------------------------------------------
// WARUNKI MOSTKA KOŃCOWEGO (3 rozłączne warianty ze scenario.md)
// ---------------------------------------------------------------------------

const ALL_DECISIONS = [1, 2, 3, 4] as const;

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

// ---------------------------------------------------------------------------
// ETAPY MISJI — przebieg przez completeStage (wzorzec B)
// ---------------------------------------------------------------------------

export const mission6Stages: StageDefinition[] = [
  {
    id: STAGE.jammerPair,
    appId: 'jammer',
    decisions: [],
    completion: {
      conversation: [
        // [SPÓJNIK] VR milczy na tej granicy.
        { from: 'player', id: 'm6_reply_after_pair', label: 'SUN-03 SPAROWANY. TERAZ PUNKT DOSTĘPU WIFI' },
        // Z VR; przeniesione przed D1 (decyzja właściciela 30.11.2026).
        {
          from: 'byte_master',
          text: 'PAMIĘTAJ TYLKO, ŻEBY WYBRAĆ DOBRĄ NAZWĘ SIECI WIFI. TO ZBYT DOBRA OKAZJA, ŻEBY JĄ STRACIĆ PRZEZ GŁUPIE BŁĘDY'
        }
      ],
      unlockIcons: [STAGE.jammerWifi],
      badges: { jammer: 1, chat: 1 },
      highlightTile: 'jammer',
      sound: 'notification'
    }
  },
  {
    id: STAGE.jammerWifi,
    appId: 'jammer',
    decisions: [1],
    completion: {
      conversation: [
        { from: 'player', id: 'm6_reply_after_wifi', label: 'TERAZ TYLKO ODPOWIEDNI REGULAMIN ...' },
        // [ODCHYLENIE] odpowiedź mentora (standard misji 2+).
        { from: 'byte_master', text: 'IM NUDNIEJ WYGLĄDA, TYM LEPIEJ. NIKT NIE CZYTA NUDNYCH REGULAMINÓW' }
      ],
      unlockIcons: ['web_editor_unlocked', 'web_editor'],
      badges: { web_editor: 1, chat: 1 },
      highlightTile: 'web_editor',
      sound: 'notification'
    }
  },
  {
    id: STAGE.webTerms,
    appId: 'web_editor',
    decisions: [2, 3],
    completion: {
      conversation: [
        { from: 'player', id: 'm6_reply_after_terms', label: '... I STRONA...' },
        // [ODCHYLENIE] odpowiedź mentora (standard misji 2+).
        { from: 'byte_master', text: 'NIECH WYGLĄDA JAK OFICJALNA STRONA DEGUSTACJI. NA SZCZYTNY CEL LUDZIE DAJĄ CHĘTNIEJ' }
      ],
      unlockIcons: [STAGE.webDonate],
      badges: { web_editor: 1, chat: 1 },
      highlightTile: 'web_editor',
      sound: 'notification'
    }
  },
  {
    id: STAGE.webDonate,
    appId: 'web_editor',
    decisions: [],
    completion: {
      conversation: [
        {
          from: 'player',
          id: 'm6_reply_after_donate',
          label: '... I GOTOWE. TERAZ TYLKO ZAŁADUJĘ ZAKŁÓCACZ DO DRONA I MOŻEMY LECIEĆ'
        },
        { from: 'byte_master', text: 'DAJ ZNAĆ, JAK ZBIERZESZ JUŻ KASĘ' }
      ],
      unlockIcons: ['drone_unlocked', 'drone'],
      badges: { drone: 1, chat: 1 },
      highlightTile: 'drone',
      sound: 'notification'
    }
  },
  {
    // Etapy 5 i 6 scenariusza: VR nie ma mostka po locie (ta sama aplikacja przechodzi do kamery).
    id: STAGE.droneFlight,
    appId: 'drone',
    decisions: [4],
    completion: {
      conversation: [
        // [SPÓJNIK] VR milczy na tej granicy.
        { from: 'player', id: 'm6_reply_after_vent', label: 'DRON W OPTYMALNEJ POZYCJI. ODPALAM ZAKŁÓCACZ' },
        // [ODCHYLENIE] odpowiedź mentora (standard misji 2+).
        { from: 'byte_master', text: 'W SAMĄ PORĘ. WŁAŚNIE RUSZYŁA ZBIÓRKA' }
      ],
      unlockIcons: [STAGE.jammerFreq],
      badges: { jammer: 1, chat: 1 },
      highlightTile: 'jammer',
      sound: 'notification'
    }
  },
  {
    id: STAGE.jammerFreq,
    appId: 'jammer',
    decisions: [],
    completion: {
      // Aplikacja zostaje otwarta: po przeskoku czasu ten sam panel sieci pokazuje liczniki (etap 8).
      closeActiveApp: false,
      conversation: [{ from: 'time_jump', clockFrom: '20:00', clock: '22:36' }],
      unlockIcons: [STAGE.jammerAlert],
      badges: { jammer: 1 },
      highlightTile: 'jammer',
      sound: 'notification'
    }
  },
  {
    id: STAGE.jammerAlert,
    appId: 'jammer',
    decisions: [],
    completion: {
      // Aplikacja zostaje otwarta: liczniki rosną w trakcie rozmowy z mentorem.
      closeActiveApp: false,
      conversation: [
        { from: 'player', id: 'm6_reply_alert_1', label: 'JESTEŚMY SPALENI!' },
        { from: 'byte_master', text: 'CO SIĘ DZIEJE?' },
        { from: 'player', id: 'm6_reply_alert_2', label: 'WYKRYLI NAS, MUSZĘ SIĘ STĄD ZBIERAĆ' },
        {
          from: 'byte_master',
          text: 'SZKODA, MOGLIBYŚMY ZEBRAĆ O WIELE WIĘCEJ. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC',
          when: BOTH_IDEAL
        },
        {
          from: 'byte_master',
          text: 'SZKODA. PRZEZ TĘ PRZEKRĘCONĄ NAZWĘ SIECI POŁOWA GOŚCI CIĘ OMINĘŁA. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC',
          when: ONLY_GARD
        },
        {
          from: 'byte_master',
          text: 'SZKODA. BEZ PRZEKIEROWANIA DO ZBIÓRKI TRAFIŁO NIEWIELU. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC',
          when: ONLY_NOTHING
        },
        {
          from: 'byte_master',
          text: 'SZKODA. PRZEKRĘCONA NAZWA SIECI I BRAK PRZEKIEROWANIA KOSZTOWAŁY NAS WIĘKSZOŚĆ WPŁAT. ALE PAMIĘTAJ, JEŚLI CIĘ ZŁAPIĄ, TO KONIEC',
          when: BOTH_WEAK
        }
      ],
      unlockIcons: [STAGE.droneEscape],
      badges: { drone: 1, chat: 1 },
      highlightTile: 'drone',
      sound: 'alarm'
    }
  },
  {
    id: STAGE.droneEscape,
    appId: 'drone',
    decisions: [],
    completion: {
      conversation: [
        { from: 'player', id: 'm6_reply_end', label: 'MIŁO, ŻE MOGĘ NA CIEBIE LICZYĆ. CZEKAM NA KASĘ ZE ZLECENIA' },
        // Wariant 1 (100%, bez odrzuceń) — z VR.
        { from: 'byte_master', text: 'BITCOINY SĄ JUŻ NA TWOIM KONCIE. TYM RAZEM MIAŁEŚ SPORO SZCZĘŚCIA', when: END_PERFECT },
        // Wariant 2 (słabiej, wynik >= 70%).
        {
          from: 'byte_master',
          text: 'BITCOINY SĄ JUŻ NA TWOIM KONCIE, CHOĆ MNIEJ, NIŻ LICZYŁEM. TYM RAZEM MIAŁEŚ SPORO SZCZĘŚCIA. NASTĘPNYM RAZEM PILNUJ SZCZEGÓŁÓW',
          when: END_PASSING_WITH_FLAWS
        },
        // Wariant 3 (wynik < 70%).
        {
          from: 'byte_master',
          text: 'PRZELAŁEM TYLE, ILE BYŁA WARTA TA ROBOTA. ZA DUŻO BŁĘDÓW JAK NA KOGOŚ, KTO CHCE DO NAS DOŁĄCZYĆ. PRZEJRZYJ RAPORT',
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
