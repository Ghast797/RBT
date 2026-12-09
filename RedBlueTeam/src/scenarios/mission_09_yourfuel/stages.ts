// Etapy i dane klocków Misji 9 (YourFuel) — wzorzec B.
// Źródło prawdy: scenario.md, docs/scenariusz-vr.md i docs/status.md (decyzje 04.12.2026).

import type { BeatCondition, StageDefinition } from '../../engine/types/mission';
import type { PoodleBrowserConfig } from '../../engine/blocks/PoodleBrowser';
import type {
  JammerCodeConfig,
  MapsConfig,
  ParkDroneConfig,
  ScriptBuilderConfig
} from './minigames/types';

export const STAGE = {
  torBuy: 'tor_buy',
  mapsCameras: 'maps_cameras',
  mapsSend: 'maps_send',
  mapsTarnogaj: 'maps_tarnogaj',
  torRebuy: 'tor_rebuy',
  virusScript: 'virus_script',
  jammerCode: 'jammer_code',
  droneDrop: 'drone_drop'
} as const;

export const OPTION = {
  srodmiescie: 'srodmiescie',
  tarnogaj: 'tarnogaj',
  customScript: 'custom_script',
  malware: 'malware',
  code473849: 'code_473849',
  code418350: 'code_418350',
  parkPolnocny: 'park_polnocny',
  parkSzczytnicki: 'park_szczytnicki',
  parkGrabiszynski: 'park_grabiszynski',
  parkPoludniowy: 'park_poludniowy',
  redBench: 'red_bench',
  otherBench: 'other_bench',
  ground: 'ground'
} as const;

export const END_CONDITIONS = {
  perfectRun: {
    allOf: [
      { decision: 1, tier: 'ideal' },
      { decision: 2, tier: 'ideal' },
      { decision: 3, tier: 'ideal', rejected: false },
      { decision: 4, tier: 'ideal' },
      { decision: 5, tier: 'ideal' }
    ]
  } satisfies BeatCondition,
  passedWithMistakes: {
    allOf: [
      { belowPassing: false },
      {
        anyOf: [
          { decision: 1, tier: 'suboptimal' },
          { decision: 3, rejected: true },
          { decision: 5, tier: 'suboptimal' }
        ]
      }
    ]
  } satisfies BeatCondition,
  belowPassing: { belowPassing: true } satisfies BeatCondition
};

// ---------------------------------------------------------------------------
// ETAP 1: //TOR: PRZEGLĄDARKA (PoodleBrowser w trybie zakupu, D1 + powrót rebuy)
// ---------------------------------------------------------------------------

export const torBrowserConfig: PoodleBrowserConfig = {
  title: '//TOR: PRZEGLĄDARKA',
  subtitle: 'WYSZUKIWARKA POODLE.COM',
  stageId: STAGE.torBuy,
  home: {
    brand: 'POODLE.COM',
    searchLabel: 'SZUKAJ',
    task: 'ZNAJDŹ W POODLE.COM LISTĘ KAMER Z OKOLICY BYTE_MASTERA I KUP JĄ.'
  },
  query: 'LISTY KAMER',
  results: {
    task: 'ZNAJDŹ W POODLE.COM LISTĘ KAMER Z OKOLICY BYTE_MASTERA I KUP JĄ.',
    brand: 'POODLE.COM',
    heading: 'WYNIKI WYSZUKIWANIA:',
    buyLabel: 'KUP ZA ₿',
    decision: {
      decisionNum: 1,
      question: 'KTÓRA LISTA KAMER ZOSTAŁA ZAKUPIONA?',
      options: [
        {
          id: OPTION.srodmiescie,
          label: 'LISTA KAMER ŚRÓDMIEŚCIE',
          desc: 'NAJPOPULARNIEJSZE PUBLICZNE I PRYWATNE KAMERY',
          tier: 'ideal',
          feedback: 'Kupiłeś listę kamer z dzielnicy podanej przez BYTE_MASTERA.'
        },
        {
          id: OPTION.tarnogaj,
          label: 'LISTA KAMER TARNOGAJ',
          desc: 'TUTAJ ZNAJDZIESZ KAMERY Z FABRYCZNYMI ZABEZPIECZENIAMI',
          tier: 'suboptimal',
          feedback: 'Kupiłeś listę kamer z innej dzielnicy, niż podał BYTE_MASTER, i musiałeś dokupić właściwą.'
        }
      ]
    }
  },
  purchased: {
    title: 'ZAKUPIONO LISTĘ KAMER',
    task: 'LISTA KUPIONA. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    nextLabel: 'DALEJ'
  },
  rebuy: {
    stageId: STAGE.torRebuy,
    task: 'KUP LISTĘ KAMER Z OKOLICY BYTE_MASTERA.',
    boughtLabel: 'KUPIONO',
    purchasedTask: 'LISTA KUPIONA. KLIKNIJ DALEJ I WRÓĆ DO //MAPY.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 2: //MAPY (wczytanie lokalizacji, obrysowanie 9 kamer, 8 haseł, wysyłka 3)
// ---------------------------------------------------------------------------

export const mapsConfig: MapsConfig = {
  title: '//MAPY',
  subtitle: 'LOKALIZACJA I PRZEJĘCIE KAMER IOT',
  stageIds: {
    cameras: STAGE.mapsCameras,
    send: STAGE.mapsSend,
    tarnogaj: STAGE.mapsTarnogaj,
    rebuy: STAGE.torRebuy
  },
  d1DecisionNum: 1,
  tarnogajOptionId: OPTION.tarnogaj,
  mapImage: { group: 'maps', name: 'srodmiescie' },
  tarnogajImage: { group: 'maps', name: 'tarnogaj' },
  markerLabel: 'UL. ZEGARMISTRZÓW 14',
  marker: { x: 73, y: 48.8 },
  // Plan miasta w układzie 160 x 100. Wokół adresu BM 9 kamer rozrzuconych nieregularnie
  // (to 9 najbliższych adresu); pozostałe kamery z listy rozsiane po mieście, co najmniej 6 jednostek
  // poza prostokątem obejmującym klaster, żeby dało się go obrysować.
  srodmiesciePoints: [
    { id: 'p1', x: 62, y: 36, inCluster: true },
    { id: 'p2', x: 68, y: 43.5, inCluster: true },
    { id: 'p3', x: 79, y: 34, inCluster: true },
    { id: 'p4', x: 85, y: 43, inCluster: true },
    { id: 'p5', x: 65, y: 49, inCluster: true },
    { id: 'p6', x: 79, y: 52, inCluster: true },
    { id: 'p7', x: 61, y: 57, inCluster: true },
    { id: 'p8', x: 71, y: 58, inCluster: true },
    { id: 'p9', x: 84, y: 56, inCluster: true },
    { id: 'p10', x: 12, y: 15, inCluster: false },
    { id: 'p11', x: 31, y: 22, inCluster: false },
    { id: 'p12', x: 45, y: 31, inCluster: false },
    { id: 'p13', x: 23, y: 57, inCluster: false },
    { id: 'p14', x: 52, y: 63, inCluster: false },
    { id: 'p15', x: 39, y: 86, inCluster: false },
    { id: 'p16', x: 58, y: 79, inCluster: false },
    { id: 'p17', x: 72, y: 68, inCluster: false },
    { id: 'p18', x: 93, y: 29, inCluster: false },
    { id: 'p19', x: 96, y: 62, inCluster: false },
    { id: 'p20', x: 109, y: 21, inCluster: false },
    { id: 'p21', x: 119, y: 47, inCluster: false },
    { id: 'p22', x: 104, y: 74, inCluster: false },
    { id: 'p23', x: 137, y: 29, inCluster: false }
  ],
  // Lista z Tarnogaju: wszystkie kamery w tej dzielnicy, daleko od adresu BM.
  tarnogajPoints: [
    { id: 't1', x: 127, y: 77, inCluster: false },
    { id: 't2', x: 136, y: 84, inCluster: false },
    { id: 't3', x: 123, y: 89, inCluster: false },
    { id: 't4', x: 146, y: 75, inCluster: false },
    { id: 't5', x: 141, y: 91, inCluster: false },
    { id: 't6', x: 151, y: 85, inCluster: false },
    { id: 't7', x: 132, y: 70, inCluster: false }
  ],
  cameras: [
    {
      id: 'cam_1',
      name: 'DAHIL DH-P 500',
      vendor: 'DAHIL',
      defaultPasswordActive: true,
      requestedByMentor: true,
      previewLabel: 'Ulica z budynkami (DAHIL DH-P 500)',
      scene: 'street_buildings',
      image: { group: 'cameras', name: 'cam_1_dahil_dh_p_500' }
    },
    {
      id: 'cam_2',
      name: 'DARAGSON SMART V-200',
      vendor: 'DARAGSON',
      defaultPasswordActive: true,
      requestedByMentor: false,
      previewLabel: 'Pokój z łóżkiem (DARAGSON SMART V-200)',
      scene: 'bedroom',
      image: { group: 'cameras', name: 'cam_2_daragson_smart_v200' }
    },
    {
      id: 'cam_3',
      name: 'BESTVISION DS-CD1020',
      vendor: 'BESTVISION',
      defaultPasswordActive: false,
      requestedByMentor: false,
      previewLabel: 'Kamera ze zmienionym hasłem',
      scene: 'street_buildings',
      image: { group: 'cameras', name: 'cam_3_bestvision' }
    },
    {
      id: 'cam_4',
      name: 'HOVIS ELITE 2.0',
      vendor: 'HOVIS',
      defaultPasswordActive: true,
      requestedByMentor: false,
      previewLabel: 'Wnętrze sklepu (HOVIS ELITE 2.0)',
      scene: 'shop',
      image: { group: 'cameras', name: 'cam_4_hovis_elite' }
    },
    {
      id: 'cam_5',
      name: 'NOVA GO B-8070',
      vendor: 'NOVA',
      defaultPasswordActive: true,
      requestedByMentor: true,
      previewLabel: 'Ulica z samochodami (NOVA GO B-8070)',
      scene: 'street_cars',
      image: { group: 'cameras', name: 'cam_5_nova_go_b8070' }
    },
    {
      id: 'cam_6',
      name: 'DAHIL DH-L 360',
      vendor: 'DAHIL',
      defaultPasswordActive: true,
      requestedByMentor: false,
      previewLabel: 'Wiadukt z góry (DAHIL DH-L 360)',
      scene: 'viaduct',
      image: { group: 'cameras', name: 'cam_6_dahil_dh_l_360' }
    },
    {
      id: 'cam_7',
      name: 'DARAGSON V-720',
      vendor: 'DARAGSON',
      defaultPasswordActive: false,
      requestedByMentor: false,
      previewLabel: 'Kamera ze zmienionym hasłem',
      scene: 'street_buildings',
      image: { group: 'cameras', name: 'cam_7_daragson_v720' }
    },
    {
      id: 'cam_8',
      name: 'HOVIS 1.2',
      vendor: 'HOVIS',
      defaultPasswordActive: true,
      requestedByMentor: true,
      previewLabel: 'Ulica między kamienicami (HOVIS 1.2)',
      scene: 'alley_tenements',
      image: { group: 'cameras', name: 'cam_8_hovis_1_2' }
    },
    {
      id: 'cam_9',
      name: 'DARAGSON PRO V-800 HD',
      vendor: 'DARAGSON',
      defaultPasswordActive: false,
      requestedByMentor: false,
      previewLabel: 'Kamera ze zmienionym hasłem',
      scene: 'street_buildings',
      image: { group: 'cameras', name: 'cam_9_daragson_pro' }
    }
  ],
  vendorPasswords: [
    { id: 'v_optimax', vendor: 'OPTIMAX', password: 'SYSTEM' },
    { id: 'v_nova', vendor: 'NOVA', password: 'SECURITY' },
    { id: 'v_daragson', vendor: 'DARAGSON', password: 'PASSWORD' },
    { id: 'v_hovis', vendor: 'HOVIS', password: 'ADMIN' },
    { id: 'v_eyeone', vendor: 'EYEONE', password: 'CLIENT' },
    { id: 'v_dahil', vendor: 'DAHIL', password: 'MANAGER' },
    { id: 'v_bestvision', vendor: 'BESTVISION', password: 'CAMERA' },
    { id: 'v_bird', vendor: 'BIRD', password: 'BIRD' }
  ],
  tasks: {
    load: 'WCZYTAJ LOKALIZACJE KAMER Z ZAKUPIONEJ LISTY.',
    selectArea: 'ZAZNACZ NA MAPIE OBSZAR Z 9 KAMERAMI NAJBLIŻEJ ADRESU BYTE_MASTERA.',
    passwords: 'PRZECIĄGNIJ NA KAŻDĄ KAMERĘ DOMYŚLNE HASŁO JEJ PRODUCENTA.',
    send: 'WYŚLIJ BYTE_MASTEROWI PODGLĄD KAMER, O KTÓRE PROSI.',
    sent: 'PODGLĄDY WYSŁANE. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.',
    tarnogaj: 'KUP WŁAŚCIWĄ LISTĘ KAMER W //TOR: PRZEGLĄDARKA.'
  },
  texts: {
    loadButton: 'WCZYTAJ LOKALIZACJE KAMER',
    loadingCameras: 'Wczytywanie lokalizacji kamer z listy…',
    loadingGrid: 'Łączenie z wybranymi kamerami…',
    areaError: 'OBRYSUJ PROSTOKĄTEM 9 KAMER NAJBLIŻEJ ADRESU BYTE_MASTERA.',
    areaPrompt: 'Zaznacz prostokątem 9 kamer najbliżej adresu BYTE_MASTERA (UL. ZEGARMISTRZÓW 14).',
    tarnogajNoCameras: 'BRAK KAMER Z LISTY W POBLIŻU',
    tarnogajGoTorHint: 'Sprawdź czat po prawej i dokup listę ze Śródmieścia w //TOR.',
    panelHeading: 'DOMYŚLNE HASŁA PRODUCENTÓW KAMER',
    panelSub: 'Przeciągnij (lub kliknij) hasło pasujące do producenta każdej kamery.',
    zoneLabel: 'PRZECIĄGNIJ HASŁO',
    wrongPassword: 'NIEPRAWIDŁOWE HASŁO',
    changedPassword: 'UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO',
    sendButton: 'WYŚLIJ NA CZAT',
    sentBadge: 'WYSŁANO',
    wrongCamera: 'BYTE_MASTER PROSIŁ O INNE KAMERY',
    completedTitle: 'PODGLĄDY PRZECHWYCONE',
    nextLabel: 'DALEJ'
  }
};

// ---------------------------------------------------------------------------
// ETAP 3: //BAZA_WIRUSÓW (D2 + składanie skryptu DESTROYER + hasło)
// ---------------------------------------------------------------------------

export const scriptBuilderConfig: ScriptBuilderConfig = {
  title: '//BAZA_WIRUSÓW',
  subtitle: 'TWORZENIE SKRYPTU NISZCZĄCEGO KOPIE ZAPASOWE',
  stageId: STAGE.virusScript,
  fileChoice: {
    decisionNum: 2,
    question: 'WYBIERZ RODZAJ PLIKU DO STWORZENIA:',
    heading: 'BAZA WIRUSÓW — WYBIERZ RODZAJ PLIKU DO STWORZENIA:',
    options: [
      {
        id: OPTION.customScript,
        label: 'NIESTANDARDOWY',
        desc: 'UTWÓRZ NIESTANDARDOWY SKRYPT',
        tier: 'ideal',
        feedback: 'Własny skrypt nie ma znanej sygnatury w bazie antywirusowej.'
      },
      {
        id: OPTION.malware,
        label: 'MALWARE',
        desc: 'WYBIERZ DOWOLNY RODZAJ WIRUSA',
        tier: 'critical',
        feedback: 'Gotowy wirus ma znaną sygnaturę, więc antywirus w chmurze podniósł alarm, który zauważyli ludzie YourFuel.',
        failText:
          'Gotowy wirus z bazy ma znaną sygnaturę. Gdy trafił do chmury z kopiami, antywirus podniósł alarm i zablokował konto, a ludzie YourFuel, którzy monitorują komputer BYTE_MASTERA, dowiedzieli się, gdzie są kopie.'
      }
    ]
  },
  assembler: {
    panelHeading: '//BAZA_WIRUSÓW: CZĘŚCI SKRYPTU',
    panelSub: 'Przeciągnij kolejne części skryptu na ekran po lewej.',
    zoneLabel: 'PRZECIĄGNIJ CZĘŚCI SKRYPTU NA EKRAN:',
    actionLabel: 'ZAPISZ SKRYPT',
    editorHeading: 'SKRYPT NISZCZĄCY // DESTROYER',
    counterLabel: 'Dodane części skryptu:',
    blocks: [
      { id: 's1', code: 'ZALOGUJ_DO_CHMURY();' },
      { id: 's2', code: 'ZNISZCZ_KOPIE();' },
      { id: 's3', code: 'USUN_DANE();' },
      { id: 's4', code: 'OMIN_FIREWALLA();' },
      { id: 's5', code: 'WYLOGUJ();' }
    ],
    codeSegments: [
      'PUBLIC CLASS DESTROYER : SCRIPT\n{\n    VOID START()\n    {',
      '        FOR (INT I=0; I<BACKUP.COUNT; I++)\n        {\n            IF (BACKUP[I].TYPE == CLOUD)\n            {',
      '                BACKUP[I].CONNECTTOCLOUD();\n                BACKUP[I].LOGINTOCLOUD();',
      '                IF (BACKUP[I].INVALID())\n                    BACKUP[I].DESTROY();\n            }',
      '            ELSE IF (BACKUP[I].TYPE == HARDWARE)\n                BACKUP[I].DESTROY();\n        }\n    }\n}'
    ]
  },
  passwordStep: {
    heading: 'ZABEZPIECZ SKRYPT HASŁEM',
    label: 'HASŁO DOSTĘPU DO SKRYPTU:',
    placeholder: 'Wpisz hasło zabezpieczające…',
    value: 'HJ3105081#@!*S',
    confirmLabel: 'ZABEZPIECZ HASŁEM',
    loadingSave: 'Zapisywanie skryptu…',
    loadingProtect: 'Szyfrowanie skryptu hasłem…'
  },
  done: {
    message: 'POMYŚLNIE UTWORZONO SKRYPT, KTÓRY ZNISZCZY KOPIE ZAPASOWE',
    nextLabel: 'DALEJ'
  },
  tasks: {
    chooseType: 'WYBIERZ RODZAJ PLIKU, KTÓRY ZNISZCZY KOPIE ZAPASOWE.',
    assemble: 'PRZECIĄGNIJ WSZYSTKIE CZĘŚCI SKRYPTU NA EKRAN.',
    protect: 'ZAPISZ SKRYPT I ZABEZPIECZ GO HASŁEM.',
    done: 'SKRYPT GOTOWY. KLIKNIJ DALEJ I WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 4: //ZAKŁÓCACZ: SUN-03 (położenie obudowy + D3 na czacie)
// ---------------------------------------------------------------------------

export const jammerCodeConfig: JammerCodeConfig = {
  title: '//ZAKŁÓCACZ: SUN-03',
  subtitle: 'USTAWIENIE SZYFRU AUTODESTRUKCJI OBUDOWY DYSKU',
  stageId: STAGE.jammerCode,
  deviceLabel: 'ZAKŁÓCACZ SUN-03',
  deviceHint: 'POŁÓŻ OBUDOWĘ DYSKU NA URZĄDZENIU',
  diskLabel: 'SAMONISZCZĄCA OBUDOWA DYSKU',
  diskHint: 'Przeciągnij obudowę na tablet SUN-03 (albo kliknij)',
  readingLabel: 'ODCZYT SZYFRU AUTODESTRUKCJI…',
  code: '473 849',
  codeCaption: 'KOD AUTODESTRUKCJI OBUDOWY:',
  deviceImage: { group: 'device', name: 'sun03' },
  diskImage: { group: 'device', name: 'disk_enclosure' },
  decisionNum: 3,
  tasks: {
    place: 'POŁÓŻ OBUDOWĘ DYSKU NA ZAKŁÓCACZU SUN-03.',
    sendCode: 'WYŚLIJ BYTE_MASTEROWI KOD AUTODESTRUKCJI Z WYŚWIETLACZA.',
    codeSent: 'SZYFR USTAWIONY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.'
  }
};

// ---------------------------------------------------------------------------
// ETAP 5: //DRON: CONDOR MIT63 (DroneFlight D4 + widok parku D5)
// ---------------------------------------------------------------------------

export const parkDroneConfig: ParkDroneConfig = {
  title: '//DRON: CONDOR MIT63',
  subtitle: 'TRANSPORT KOPII OFFLINE NA UMÓWIONE MIEJSCE',
  droneStats: {
    model: '//DRON: CONDOR MIT63',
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
    payloadDragHint: 'Przeciągnij obudowę dysku na drona (albo kliknij)',
    payloadAttaching: 'Mocowanie zaszyfrowanej obudowy dysku…',
    flightCaption: 'ZLOKALIZOWANO DRONA — LECI Z WYSOKĄ PRĘDKOŚCIĄ',
    loaders: { activate: 'Nawiązywanie połączenia z dronem…' },
    tasks: {
      activate: 'AKTYWUJ DRONA.',
      payload: 'PRZYGOTUJ DRONA DO WYLOTU I PODWIEŚ ŁADUNEK: PRZECIĄGNIJ OBUDOWĘ DYSKU NA DRONA.',
      map: 'WSKAŻ NA PLANIE MIASTA PARK, W KTÓRYM CZEKA KURIER.'
    }
  },
  address: {
    decisionNum: 4,
    question: 'WSKAŻ DRONOWI UMÓWIONE MIEJSCE:',
    options: [
      {
        id: OPTION.parkPolnocny,
        label: '1 PARK PÓŁNOCNY',
        reportAnswer: 'PARK PÓŁNOCNY',
        tier: 'critical',
        feedback: 'Dron poleciał do innego parku niż umówiony, więc kopia offline nie trafiła do kuriera.',
        failTitle: 'OPERACJA NIEUDANA',
        failText:
          'Dron zostawił obudowę w Parku Północnym, a kurier BYTE_MASTERA czekał w Parku Południowym. Kurier jej nie odebrał, więc kopia offline przepadła i z trzech kopii zostały dwie. Miejsce odbioru ustaliłeś z BYTE_MASTEREM na czacie.'
      },
      {
        id: OPTION.parkSzczytnicki,
        label: '2 PARK SZCZYTNICKI',
        reportAnswer: 'PARK SZCZYTNICKI',
        tier: 'critical',
        feedback: 'Dron poleciał do innego parku niż umówiony, więc kopia offline nie trafiła do kuriera.',
        failTitle: 'OPERACJA NIEUDANA',
        failText:
          'Dron zostawił obudowę w Parku Szczytnickim, a kurier BYTE_MASTERA czekał w Parku Południowym. Kurier jej nie odebrał, więc kopia offline przepadła i z trzech kopii zostały dwie. Miejsce odbioru ustaliłeś z BYTE_MASTEREM na czacie.'
      },
      {
        id: OPTION.parkGrabiszynski,
        label: '3 PARK GRABISZYŃSKI',
        reportAnswer: 'PARK GRABISZYŃSKI',
        tier: 'critical',
        feedback: 'Dron poleciał do innego parku niż umówiony, więc kopia offline nie trafiła do kuriera.',
        failTitle: 'OPERACJA NIEUDANA',
        failText:
          'Dron zostawił obudowę w Parku Grabiszyńskim, a kurier BYTE_MASTERA czekał w Parku Południowym. Kurier jej nie odebrał, więc kopia offline przepadła i z trzech kopii zostały dwie. Miejsce odbioru ustaliłeś z BYTE_MASTEREM na czacie.'
      },
      {
        id: OPTION.parkPoludniowy,
        label: '4 PARK POŁUDNIOWY',
        reportAnswer: 'PARK POŁUDNIOWY',
        tier: 'ideal',
        feedback: 'Wysłałeś drona dokładnie do Parku Południowego, gdzie czekał kurier.'
      }
    ]
  },
  mapLocations: [
    { id: OPTION.parkPolnocny, number: 1, address: '1 PARK PÓŁNOCNY', x: 24, y: 22, tier: 'critical' },
    { id: OPTION.parkSzczytnicki, number: 2, address: '2 PARK SZCZYTNICKI', x: 76, y: 28, tier: 'critical' },
    { id: OPTION.parkGrabiszynski, number: 3, address: '3 PARK GRABISZYŃSKI', x: 22, y: 72, tier: 'critical' },
    { id: OPTION.parkPoludniowy, number: 4, address: '4 PARK POŁUDNIOWY', x: 64, y: 78, tier: 'ideal' }
  ],
  diskImage: { group: 'device', name: 'disk_enclosure' },
  mapImage: { group: 'drone', name: 'city_parks' },
  parkImage: { group: 'drone', name: 'park_top' },
  diskTitle: 'OBUDOWA DYSKU (ZASZYFROWANA)',
  cameraLabel: 'URUCHOM KAMERĘ',
  dropLabel: 'ZRZUĆ ŁADUNEK',
  exitLabel: 'WYŁĄCZ APLIKACJĘ DRONA',
  cameraActiveLabel: 'KAMERA AKTYWNA',
  batteryPercent: 84,
  transmissionLabel: 'TRANSMISJA',
  controlsHint: 'Sterowanie: strzałki / WASD albo przyciski',
  benches: [
    { id: 'red', label: 'Czerwona ławka', x: 575, y: 227, w: 62, h: 58, color: '#dc2626', isTarget: true },
    { id: 'green_w', label: 'Zielona ławka (alejka zachodnia)', x: 267, y: 258, w: 66, h: 28, color: '#16a34a', isTarget: false },
    { id: 'brown_e', label: 'Brązowa ławka (alejka wschodnia)', x: 735, y: 344, w: 66, h: 26, color: '#92400e', isTarget: false },
    { id: 'green_s', label: 'Zielona ławka (alejka południowa)', x: 545, y: 522, w: 26, h: 68, color: '#15803d', isTarget: false }
  ],
  dropDecision: {
    decisionNum: 5,
    question: 'ZOSTAW OBUDOWĘ DYSKU NA CZERWONEJ ŁAWCE W PARKU',
    options: [
      {
        id: OPTION.redBench,
        kind: 'red_bench',
        label: 'CZERWONA ŁAWKA - UMÓWIONE MIEJSCE',
        tier: 'ideal',
        feedback: 'Zostawiłeś obudowę dokładnie na umówionej czerwonej ławce dla kuriera.'
      },
      {
        id: OPTION.otherBench,
        kind: 'other_bench',
        label: 'INNA ŁAWKA',
        tier: 'suboptimal',
        feedback: 'Zostawiłeś obudowę poza umówioną ławką, więc kurier musiał jej szukać, a obcy mógł ją znaleźć pierwszy.'
      },
      {
        id: OPTION.ground,
        kind: 'ground',
        label: 'POZA ŁAWKĄ (TRAWA, ALEJKA)',
        tier: 'suboptimal',
        feedback: 'Zostawiłeś obudowę poza umówioną ławką, więc kurier musiał jej szukać, a obcy mógł ją znaleźć pierwszy.'
      }
    ]
  },
  messages: {
    droppedIdeal: 'ŁADUNEK ZOSTAŁ POMYŚLNIE ZRZUCONY NA ŁAWKĘ W PARKU',
    droppedSuboptimal: 'ŁADUNEK ZOSTAŁ ZRZUCONY W PARKU, POZA CZERWONĄ ŁAWKĄ',
    returning: 'DRON WRACA DO POKOJU HAKERA'
  },
  loaders: {
    activate: 'Nawiązywanie połączenia z dronem…',
    camera: 'Uruchamianie podglądu z kamery drona…',
    drop: 'Zwalnianie zaczepu ładunku…'
  },
  parkTasks: {
    cameraOff: 'URUCHOM KAMERĘ DRONA NAD PARKIEM POŁUDNIOWYM.',
    fly: 'ZRZUĆ OBUDOWĘ DYSKU W UMÓWIONYM MIEJSCU.',
    dropped: 'ŁADUNEK ZRZUCONY. WRÓĆ DO ROZMOWY Z BYTE_MASTEREM.'
  }
};

// ---------------------------------------------------------------------------
// ETAPY MISJI 9
// ---------------------------------------------------------------------------

export const mission9Stages: StageDefinition[] = [
  {
    id: STAGE.torBuy,
    appId: 'tor_browser',
    decisions: [1],
    completion: {
      conversation: [
        { from: 'player', id: 'm9_after_tor', label: 'MAM LISTĘ. SPRAWDZĘ NA MAPIE, KTÓRE KAMERY SĄ W TWOJEJ OKOLICY' }
      ],
      unlockIcons: ['maps_unlocked'],
      badges: { maps: 1 },
      highlightTile: 'maps'
    }
  },
  {
    id: STAGE.mapsCameras,
    appId: 'maps',
    decisions: [],
    completion: {
      closeActiveApp: false,
      conversation: [
        {
          from: 'player',
          id: 'm9_maps_1',
          label:
            'WSZYSTKO POKRYWA SIĘ Z MOIMI PODEJRZENIAMI. NIEKTÓRE KAMERY W TWOJEJ OKOLICY MAJĄ WCIĄŻ USTAWIENIA FABRYCZNE. TO ZABAWNE, ŻE LUDZIE CHCĄ MIEĆ NAJLEPSZE TECHNOLOGIE, SMART DOMY I INNE SZMERY BAJERY, A ZAPOMINAJĄ O TAK PROSTYCH RZECZACH JAK ZMIANA DOMYŚLNEGO HASŁA'
        },
        { from: 'player', id: 'm9_maps_2', label: 'OK. KTÓRY OBRAZ PRZECHWYCIĆ?' },
        {
          from: 'byte_master',
          text: 'CHCĘ DOSTĘP DO DAHILA DH-P 500, NOVA GO B-8070 ORAZ HOVIS 1.2. WYŚLIJ MI JE NA CZACIE'
        }
      ],
      unlockIcons: [STAGE.mapsSend]
    }
  },
  {
    id: STAGE.mapsSend,
    appId: 'maps',
    decisions: [],
    completion: {
      conversation: [
        {
          from: 'byte_master',
          text: 'TERAZ JESZCZE MUSIMY ZABEZPIECZYĆ ZEBRANE PRZEZ NAS DANE. POTRZEBUJEMY 3 KOPII ZAPASOWYCH, W TYM JEDNEJ NA DYSKU ZEWNĘTRZNYM, A DRUGIEJ W CHMURZE'
        },
        { from: 'player', id: 'm9_kevin_1', label: 'CO DO BACKUPU W CHMURZE, MAM ZNAJOMEGO, KTÓRY SIĘ TYM ZAJMUJE' },
        { from: 'byte_master', text: 'MYŚLISZ, ŻE MOŻEMY MU ZAUFAĆ?' },
        {
          from: 'player',
          id: 'm9_kevin_2',
          label: 'TO KEVIN. SKONTAKTOWAŁ NAS ZE SOBĄ. MYŚLĘ, ŻE TO RACZEJ OSOBA GODNA ZAUFANIA :)'
        },
        { from: 'byte_master', text: 'SKORO TAK MÓWISZ. ALE NA WSZELKI WYPADEK MIEJ PLAN B' },
        {
          from: 'player',
          id: 'm9_kevin_3',
          label: 'DLA BEZPIECZEŃSTWA STWORZĘ SKRYPT NISZCZĄCY, GDYBY JEDNAK LUDZIE Z YOURFUEL ZNALEŹLI SPOSÓB, JAK DOSTAĆ SIĘ DO TYCH DANYCH'
        }
      ],
      unlockIcons: ['virus_database_unlocked'],
      badges: { virus_database: 1 },
      highlightTile: 'virus_database'
    }
  },
  {
    id: STAGE.mapsTarnogaj,
    appId: 'maps',
    decisions: [],
    completion: {
      closeActiveApp: false,
      conversation: [
        {
          from: 'byte_master',
          text: 'TO KAMERY Z TARNOGAJU. JA JESTEM W ŚRÓDMIEŚCIU. DOKUP WŁAŚCIWĄ LISTĘ, BITCOINY Z TAMTEJ POSZŁY W BŁOTO'
        },
        { from: 'player', id: 'm9_tarnogaj_rebuy', label: 'JUŻ DOKUPUJĘ' }
      ],
      unlockIcons: [STAGE.torRebuy],
      badges: { tor_browser: 1 },
      highlightTile: 'tor_browser'
    }
  },
  {
    id: STAGE.torRebuy,
    appId: 'tor_browser',
    decisions: [],
    completion: {
      badges: { maps: 1 },
      highlightTile: 'maps'
    }
  },
  {
    id: STAGE.virusScript,
    appId: 'virus_database',
    decisions: [2],
    completion: {
      conversation: [
        {
          from: 'player',
          id: 'm9_script_1',
          label: 'SKRYPT ZABEZPIECZYŁEM HASŁEM. PODAM CI JE INNĄ DROGĄ, NIE PRZEZ CZAT'
        },
        {
          from: 'byte_master',
          text: 'OK. W TYM CZASIE PRZERZUCĘ I ZASZYFRUJĘ DANE NA DYSK ZEWNĘTRZNY, ALE DO TEGO TEŻ MOGĄ SIĘ DOBRAĆ'
        },
        {
          from: 'player',
          id: 'm9_script_2',
          label:
            'MAM SPECJALNĄ SAMONISZCZĄCĄ SIĘ OBUDOWĘ. USTAWIĘ TYLKO SZYFR AUTODESTRUKCJI KŁADĄC JĄ NA TABLECIE. PRZYGOTUJ SWOJEGO KURIERA PO ODBIÓR PRZESYŁKI W PARKU POŁUDNIOWYM'
        }
      ],
      unlockIcons: ['jammer_unlocked'],
      badges: { jammer: 1 },
      highlightTile: 'jammer'
    }
  },
  {
    id: STAGE.jammerCode,
    appId: 'jammer',
    decisions: [3],
    completion: {
      closeActiveApp: 'after_bridge',
      conversation: [
        {
          from: 'player_choice',
          decisionNum: 3,
          question: 'CZY WYSŁANO POPRAWNY KOD AUTODESTRUKCJI OBUDOWY DYSKU?',
          options: [
            {
              id: OPTION.code473849,
              label: 'KOD DO AUTODESTRUKCJI OBUDOWY TO 473 849',
              reportAnswer: 'TAK — 473 849',
              tier: 'ideal',
              feedback: 'Wysłałeś poprawny kod autodestrukcji odczytany z wyświetlacza SUN-03.'
            },
            {
              id: OPTION.code418350,
              label: 'KOD DO AUTODESTRUKCJI OBUDOWY TO 418 350',
              reportAnswer: 'NIE — 418 350',
              tier: 'suboptimal',
              feedback: 'Wysłałeś kod inny niż na wyświetlaczu, więc obudowa nie przyjęła szyfru autodestrukcji.',
              reject: {
                mentorLine:
                  'OBUDOWA ODRZUCIŁA TEN SZYFR. SPRAWDŹ JESZCZE RAZ, CO POKAZUJE WYŚWIETLACZ. WYBIERZ INACZEJ.'
              }
            }
          ]
        },
        { from: 'byte_master', text: 'SZYFR USTAWIONY. KURIER JUŻ JEDZIE DO PARKU' },
        { from: 'player', id: 'm9_jammer_done', label: 'NO TO LECIMY. ZOSTAWIĘ PRZESYŁKĘ NA CZERWONEJ ŁAWCE' }
      ],
      unlockIcons: ['drone_unlocked'],
      badges: { drone: 1 },
      highlightTile: 'drone'
    }
  },
  {
    id: STAGE.droneDrop,
    appId: 'drone',
    decisions: [4, 5],
    completion: {
      conversation: [
        {
          from: 'player',
          id: 'm9_end_ideal',
          label: 'ZOSTAWIŁEM OBUDOWĘ W UMÓWIONYM MIEJSCU',
          when: { decision: 5, tier: 'ideal' }
        },
        {
          from: 'player',
          id: 'm9_end_sub',
          label: 'ZOSTAWIŁEM OBUDOWĘ W PARKU, ALE NIE NA SAMEJ ŁAWCE. KURIER BĘDZIE MUSIAŁ JEJ POSZUKAĆ',
          when: { decision: 5, tier: 'suboptimal' }
        },
        {
          from: 'byte_master',
          text: 'KURIER JĄ ZNALAZŁ, ALE SZUKAŁ DŁUŻSZĄ CHWILĘ. KTOŚ INNY MÓGŁ GO UBIEC',
          when: { decision: 5, tier: 'suboptimal' }
        },
        {
          from: 'player',
          id: 'm9_end_common',
          label: 'TO CHYBA TYLE NA TEN MOMENT. MASZ WGLĄD W SWOJĄ OKOLICĘ, A DANE O FREEVOLT POWINNY BYĆ BEZPIECZNE'
        },
        {
          from: 'byte_master',
          text: 'DZIĘKI ZA POMOC. SPRAWDŹ KONTO, PRZELAŁEM CI KILKA BITCOINÓW W RAMACH PODZIĘKOWANIA',
          when: END_CONDITIONS.perfectRun
        },
        {
          from: 'byte_master',
          text: 'DZIĘKI ZA POMOC. NIE WSZYSTKO POSZŁO GŁADKO, ALE DANE SĄ BEZPIECZNE. SPRAWDŹ KONTO, PRZELAŁEM CI KILKA BITCOINÓW',
          when: END_CONDITIONS.passedWithMistakes
        },
        {
          from: 'byte_master',
          text: 'DANE SĄ BEZPIECZNE, ALE BYŁO ZA DUŻO POTKNIĘĆ. PRZEJRZYJ RAPORT. BITCOINY I TAK PRZELAŁEM, UMOWA TO UMOWA',
          when: END_CONDITIONS.belowPassing
        }
      ],
      unlockIcons: ['mission_completed'],
      badges: { debrief_app: 1 },
      highlightTile: 'debrief_app',
      sound: 'success'
    }
  }
];

export const mission9Blocks: Record<string, unknown> = {
  tor_browser: torBrowserConfig,
  maps: mapsConfig,
  virus_database: scriptBuilderConfig,
  jammer: jammerCodeConfig,
  drone: parkDroneConfig
};
