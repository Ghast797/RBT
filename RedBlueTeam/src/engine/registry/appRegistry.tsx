import React from 'react';
import {
  Terminal,
  MessageSquareCode,
  Globe,
  HardDrive,
  Crosshair,
  Radio,
  Award,
  Mail,
  ShieldAlert,
  Bug,
  Lock,
  Cpu,
  FileArchive,
  FileText,
  Phone,
  Send,
  Wifi,
  Server,
  Key,
  FolderOpen,
  Search,
  Users,
  Monitor,
  HelpCircle,
  Map as MapIcon
} from 'lucide-react';
import { useMissionStore } from '../store/useMissionStore';
import { guardByRun } from '../core/runGuard';
import { currentAppStage, stageToComplete } from '../core/appStage';
import { useStageStatus } from '../hooks/useStageStatus';
import type { StageStatus } from '../types/mission';
import { ActiveAppProvider } from '../components/SideMonitor';
import { ChatApp } from '../apps/ChatApp';
import { DebriefApp } from '../apps/DebriefApp';
import { ChoiceCards, DialogueTree, PoodleBrowser, VpnRouter } from '../blocks';

// Minigry misji rejestrują się same (registerScenarioApps / registerApp) przy
// załadowaniu swojego modułu scenariusza — nie importujemy ich tutaj, żeby paczka
// SCORM jednej misji nie zawierała kodu innych.

// Base Application Registry for Generic / Shared Apps
export const appComponentRegistry: Record<string, React.ComponentType<any>> = {
  chat: ChatApp,
  debrief_app: DebriefApp,

  // Katalog klocków (docs/scenario-engine.md, sekcja 6)
  choice_cards: ChoiceCards,
  dialogue_tree: DialogueTree,
  vpn_router: VpnRouter,
  vpn_app: VpnRouter,
  poodle_browser: PoodleBrowser
};

/**
 * Rejestr minigier per scenariusz (zapobiega kolizjom componentId między misjami w trybie dev)
 */
export const scenarioAppRegistry: Record<string, Record<string, React.ComponentType<any>>> = {};

/**
 * Rejestruje zestaw minigier dedykowanych dla danego scenariusza
 */
export function registerScenarioApps(missionId: string, apps: Record<string, React.ComponentType<any>>): void {
  scenarioAppRegistry[missionId] = {
    ...(scenarioAppRegistry[missionId] || {}),
    ...apps
  };
}

/**
 * Register a custom app component dynamically
 */
export function registerApp(componentId: string, component: React.ComponentType<any>): void {
  appComponentRegistry[componentId] = component;
}

/**
 * Renderuje aplikację otwartą na pulpicie i dostarcza jej kontrakt klocka.
 *
 * `appKey` to identyfikator kafelka z `desktopApps` (ze zgodnością wstecz dla
 * samego `componentId`). Każdy komponent dostaje `config`, `onDecision` i
 * `onComplete`.
 * Zob. docs/scenario-engine.md, sekcja 5.
 */
export const AppRenderer: React.FC<{ componentId: string; onClose?: () => void }> = ({ componentId: appKey }) => {
  const activeMission = useMissionStore(s => s.activeMission);
  const reportDecision = useMissionStore(s => s.reportDecision);
  const completeStageRaw = useMissionStore(s => s.completeStage);
  const appRunId = useMissionStore(s => s.appRunId);

  // Zabezpieczenie przed „duchami” poprzedniego podejścia: callbacki przekazane klockowi
  // w danym podejściu (appRunId) są ignorowane, gdy misję zresetowano w międzyczasie
  // (np. opóźniony setTimeout klocka woła onComplete po powtórce).
  const runIdRef = React.useRef(appRunId);
  const getRun = () => useMissionStore.getState().appRunId;
  const completeStage = React.useCallback(
    (stageId: string) => guardByRun(getRun, runIdRef.current, completeStageRaw)(stageId),
    [completeStageRaw]
  );
  const guardedDecision = React.useCallback(
    (report: Parameters<typeof reportDecision>[0]) =>
      guardByRun(getRun, runIdRef.current, reportDecision)(report),
    [reportDecision]
  );

  const tiles = activeMission?.desktopApps || [];
  const tile = tiles.find(t => t.id === appKey) || tiles.find(t => t.componentId === appKey);

  const componentId = tile?.componentId || appKey;
  const tileId = tile?.id || appKey;

  const missionId = activeMission?.mission?.id;
  const Component = (missionId && scenarioAppRegistry[missionId]?.[componentId]) || appComponentRegistry[componentId];

  const config = (activeMission?.blocks as Record<string, unknown> | undefined)?.[tileId];

  // Bieżący etap aplikacji (aplikacja może mieć kilka etapów — docs/scenario-engine.md, sekcja 5).
  const stageId = useMissionStore(s => currentAppStage(s.activeMission?.stages, tileId, s.completedStages)?.id);
  const stageStatus = useStageStatus(stageId ?? '');
  const stage = React.useMemo<StageStatus | undefined>(
    () => (stageId ? { id: stageId, ready: stageStatus.ready, completed: stageStatus.completed } : undefined),
    [stageId, stageStatus.ready, stageStatus.completed]
  );

  // Etap liczony w chwili wywołania (nie z domknięcia), więc opóźnione onComplete minigry
  // trafia w aktualny etap; przed gotowością kolejnego etapu działa jak ponowne onComplete zaliczonego.
  const handleComplete = React.useCallback(() => {
    const s = useMissionStore.getState();
    const target = stageToComplete(s.activeMission?.stages, tileId, s.completedStages, s.unlockedIcons);
    if (target) completeStage(target.id);
  }, [tileId, completeStage]);

  if (!Component) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center font-mono select-none">
        <div className="w-16 h-16 rounded-full bg-[#ff3366]/20 border-2 border-[#ff3366] flex items-center justify-center text-[#ff3366] mb-4">
          <HelpCircle size={32} />
        </div>
        <h3 className="text-sm font-bold text-[#ff3366] tracking-wider mb-2">
          //BRAK MODUŁU: {componentId.toUpperCase()}
        </h3>
        <p className="text-xs text-gray-400 max-w-sm">
          Aplikacja nie została zarejestrowana w appRegistry dla scenariusza{' '}
          {activeMission?.mission?.title || activeMission?.mission?.id}.
        </p>
      </div>
    );
  }

  return <Component config={config} onDecision={guardedDecision} onComplete={handleComplete} stage={stage} />;
};

/**
 * Host aplikacji pulpitu z pamięcią stanu (zasada silnika: „aplikacja pamięta, gdzie
 * skończyłeś”). Każda aplikacja otwarta w tym podejściu zostaje zamontowana i jest
 * tylko ukrywana, gdy gracz wraca na pulpit — jej stan Reacta (postęp, wybory,
 * zebrane fakty) przetrwa zamknięcie i ponowne otwarcie. Minigry nie muszą nic
 * robić, by z tego korzystać. Powtórka misji zmienia `appRunId` i odmontowuje
 * wszystko, więc nowe podejście zaczyna się od zera.
 */
export const AppHost: React.FC = () => {
  const activeApp = useMissionStore(s => s.activeApp);
  const openedApps = useMissionStore(s => s.openedApps);
  const appRunId = useMissionStore(s => s.appRunId);
  const rememberApp = useMissionStore(s => s.rememberApp);

  React.useEffect(() => {
    if (activeApp) rememberApp(activeApp);
  }, [activeApp, rememberApp]);

  const mounted = activeApp && !openedApps.includes(activeApp) ? [...openedApps, activeApp] : openedApps;

  return (
    <React.Fragment key={appRunId}>
      {mounted.map(appKey => (
        <div
          key={appKey}
          className={appKey === activeApp ? 'flex-1 flex flex-col min-h-0' : 'hidden'}
          aria-hidden={appKey !== activeApp}
        >
          <ActiveAppProvider value={appKey === activeApp}>
            <AppRenderer componentId={appKey} />
          </ActiveAppProvider>
        </div>
      ))}
    </React.Fragment>
  );
};

/**
 * Icon Map for dynamic icon rendering from JSON
 */
export function renderAppIcon(iconName: string, size = 26): React.ReactNode {
  switch (iconName) {
    case 'Terminal':
      return <Terminal size={size} />;
    case 'MessageSquareCode':
      return <MessageSquareCode size={size} />;
    case 'Globe':
      return <Globe size={size} />;
    case 'HardDrive':
      return <HardDrive size={size} />;
    case 'Crosshair':
      return <Crosshair size={size} />;
    case 'Radio':
      return <Radio size={size} />;
    case 'Award':
      return <Award size={size} />;
    case 'Mail':
      return <Mail size={size} />;
    case 'ShieldAlert':
      return <ShieldAlert size={size} />;
    case 'Bug':
      return <Bug size={size} />;
    case 'Lock':
      return <Lock size={size} />;
    case 'Cpu':
      return <Cpu size={size} />;
    case 'FileArchive':
      return <FileArchive size={size} />;
    case 'FileText':
      return <FileText size={size} />;
    case 'Phone':
      return <Phone size={size} />;
    case 'Send':
      return <Send size={size} />;
    case 'Wifi':
      return <Wifi size={size} />;
    case 'Server':
      return <Server size={size} />;
    case 'Key':
      return <Key size={size} />;
    case 'FolderOpen':
      return <FolderOpen size={size} />;
    case 'Search':
      return <Search size={size} />;
    case 'Users':
      return <Users size={size} />;
    case 'Monitor':
      return <Monitor size={size} />;
    case 'Map':
      return <MapIcon size={size} />;
    default:
      return <Terminal size={size} />;
  }
}
