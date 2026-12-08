// Typy configów minigier Misji 9 (YourFuel). Dane są w ../stages.ts,
// komponenty tylko je wyświetlają. Źródło prawdy: ../scenario.md i ../docs/scenariusz-vr.md.

import type { DroneFlightConfig } from '../../../engine/blocks/drone';
import type { ChoiceOption } from '../../../engine/types/mission';
import type { ReportableDecision, ReportableOption } from '../../../engine/core/report';
import type { CodeBlockItem } from '../../../engine/blocks/CodeAssembler';

export interface AssetRef {
  group: 'cameras' | 'maps' | 'device' | 'drone';
  name: string;
}

// ---------------------------------------------------------------------------
// //MAPY — etap 2 (bez oceny; wariant Tarnogaju przy D1 = suboptimal)
// ---------------------------------------------------------------------------

export interface MapCameraPoint {
  id: string;
  /** Pozycja na planie miasta (układ viewBox 160 x 100). */
  x: number;
  y: number;
  /** Czy kamera należy do 9 najbliższych znacznika BM. */
  inCluster: boolean;
}

export interface CameraUnit {
  id: string;
  name: string;
  vendor: string;
  /** Czy kamera używa domyślnego hasła (true -> podgląd, false -> UŻYTKOWNIK ZMIENIŁ DOMYŚLNE HASŁO). */
  defaultPasswordActive: boolean;
  /** Czy BM prosi o podgląd tej kamery. */
  requestedByMentor: boolean;
  previewLabel: string;
  /** Wariant zastępczej scenki SVG, gdy brak pliku w assets/cameras/. */
  scene: 'street_buildings' | 'bedroom' | 'shop' | 'street_cars' | 'viaduct' | 'alley_tenements';
  image: AssetRef;
}

export interface VendorPasswordTile {
  id: string;
  vendor: string;
  password: string;
}

export interface MapsConfig {
  title: string;
  subtitle: string;
  stageIds: {
    cameras: string;
    send: string;
    tarnogaj: string;
    rebuy: string;
  };
  d1DecisionNum: number;
  tarnogajOptionId: string;
  mapImage: AssetRef;
  tarnogajImage: AssetRef;
  /** Podpis pinezki: adres, który BYTE_MASTER podał na czacie. */
  markerLabel: string;
  /** Położenie pinezki na planie miasta (układ 160 x 100). */
  marker: { x: number; y: number };
  /** Punkty kamer z listy Śródmieścia (9 w klastrze wokół adresu BM, reszta rozrzucona po mieście). */
  srodmiesciePoints: MapCameraPoint[];
  /** Punkty na widoku Tarnogaju (daleko od znacznika BM). */
  tarnogajPoints: MapCameraPoint[];
  /** 9 kamer w dokładnej kolejności z VR. */
  cameras: CameraUnit[];
  /** 8 kafelków domyślnych haseł producentów z VR. */
  vendorPasswords: VendorPasswordTile[];
  tasks: {
    load: string;
    selectArea: string;
    passwords: string;
    send: string;
    sent: string;
    tarnogaj: string;
  };
  texts: {
    loadButton: string;
    loadingCameras: string;
    loadingGrid: string;
    areaError: string;
    areaPrompt: string;
    tarnogajNoCameras: string;
    tarnogajGoTorHint: string;
    panelHeading: string;
    panelSub: string;
    zoneLabel: string;
    wrongPassword: string;
    changedPassword: string;
    sendButton: string;
    sentBadge: string;
    wrongCamera: string;
    completedTitle: string;
    /** Przycisk pod komunikatem po wysłaniu podglądów (zalicza `maps_send`). */
    nextLabel: string;
  };
}

// ---------------------------------------------------------------------------
// //BAZA_WIRUSÓW — etap 3 (D2 + składanie skryptu + hasło)
// ---------------------------------------------------------------------------

export interface ScriptBuilderConfig {
  title: string;
  subtitle: string;
  stageId: string;
  fileChoice: {
    decisionNum: number;
    question: string;
    heading: string;
    options: ChoiceOption[];
  };
  assembler: {
    panelHeading: string;
    panelSub: string;
    zoneLabel: string;
    actionLabel: string;
    editorHeading: string;
    counterLabel: string;
    blocks: CodeBlockItem[];
    /** Kolejne fragmenty klasy DESTROYER odsłaniane z każdym przeciągniętym blokiem (1:1 z VR). */
    codeSegments: string[];
  };
  passwordStep: {
    heading: string;
    label: string;
    placeholder: string;
    /** Hasło wpisane w pole (widoczne, żeby gracz je poznał; można je zmienić). */
    value: string;
    confirmLabel: string;
    loadingSave: string;
    loadingProtect: string;
  };
  done: {
    message: string;
    nextLabel: string;
  };
  tasks: {
    chooseType: string;
    assemble: string;
    protect: string;
    done: string;
  };
}

// ---------------------------------------------------------------------------
// //ZAKŁÓCACZ: SUN-03 — etap 4 (położenie obudowy -> odczyt kodu 473 849)
// ---------------------------------------------------------------------------

export interface JammerCodeConfig {
  title: string;
  subtitle: string;
  stageId: string;
  deviceLabel: string;
  deviceHint: string;
  diskLabel: string;
  diskHint: string;
  readingLabel: string;
  code: string;
  codeCaption: string;
  deviceImage: AssetRef;
  diskImage: AssetRef;
  /** Numer decyzji z kodem (D3): po jej rozstrzygnięciu ZADANIE zmienia się na `tasks.codeSent`. */
  decisionNum: number;
  tasks: {
    place: string;
    sendCode: string;
    codeSent: string;
  };
}

// ---------------------------------------------------------------------------
// //DRON: CONDOR MIT63 — etap 5 (DroneFlight + sterowanie nad parkiem D5)
// ---------------------------------------------------------------------------

export interface ParkBench {
  id: string;
  label: string;
  /** Pozycja środka ławki w scenie SVG (0..1000 x 0..600). */
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  isTarget: boolean;
}

export interface ParkDropOption extends ReportableOption {
  kind: 'red_bench' | 'other_bench' | 'ground';
}

export interface ParkDroneConfig extends DroneFlightConfig {
  diskImage: AssetRef;
  mapImage: AssetRef;
  parkImage: AssetRef;
  diskTitle: string;
  cameraLabel: string;
  dropLabel: string;
  exitLabel: string;
  cameraActiveLabel: string;
  batteryPercent: number;
  transmissionLabel: string;
  controlsHint: string;
  benches: ParkBench[];
  dropDecision: ReportableDecision & { options: ParkDropOption[] };
  messages: {
    droppedIdeal: string;
    droppedSuboptimal: string;
    returning: string;
  };
  loaders: DroneFlightConfig['texts']['loaders'] & {
    camera: string;
    drop: string;
  };
  parkTasks: {
    cameraOff: string;
    fly: string;
    dropped: string;
  };
}
