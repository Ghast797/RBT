// //DRON: CONDOR MIT63 (M6 Greeder, kafelek `drone`, componentId `gr_drone`) — dwa etapy jednej aplikacji:
//   drone_flight  (etapy 5+6 scenario.md): klocek silnika `DroneFlight` (aktywacja, ładunek = zakłócacz SUN-03,
//                 plan miasta z D4, lot), po przylocie kamera nad dachem, kratka szybu, wlot i labirynt do sali;
//   drone_escape  (etap 8b): alarm, ten sam labirynt w drugą stronę na czas (`escape.timeLimitSec`).
// Bieżący etap przychodzi w propie `stage` (docs/scenario-engine.md, sekcja 5 „Kilka etapów w jednej aplikacji”).
// Koniec czasu ucieczki = wykrycie bez decyzji (`triggerDetection`; modal i powtórkę robi silnik).
// Stan to zwykły useState (aplikacja żyje w AppHost), więc licznik ucieczki biegnie także po zamknięciu okna.
// Interfejs milczy o ocenie: D4 idzie przez onDecision w klocku. Teksty wyłącznie z configu (stages.ts).

import React, { useMemo, useRef, useState, useEffect } from 'react';
import { AlertTriangle, Camera, CheckCircle2, Crosshair, Move, Power, Radio, Timer } from 'lucide-react';
import { sounds } from '../../../engine/audio/soundEffects';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import type { BlockProps, StageStatus } from '../../../engine/types/mission';
import {
  DroneActionButton,
  DroneFlight,
  formatClock,
  type DroneArrivedContext
} from '../../../engine/blocks/drone';
import type { GreederDroneConfig } from './types';
import { resolveAsset } from './siteAssets';
import { RoofCamera } from './droneRoof';
import { MazeBoard, useMazeFlight } from './mazeBoard';
import { cellCenter, mazeRoute, type MazeRoute } from './mazeLogic';

/** Akcent = kolor kafelka //DRON na pulpicie (mission6.json, `desktopApps`). */
const ACCENT = '#22d3ee';
/** Kolor alarmu ucieczki. */
const ALERT = '#ef4444';
const ICON = Crosshair;
/** Jak długo gracz widzi `vent.doneText`, zanim etap zakończy się sam. */
const DONE_MS = 1500;
/** Od ilu sekund licznik ucieczki świeci na czerwono. */
const TIMER_WARN_SEC = 10;
/** Co ile ms odświeża się licznik ucieczki (liczony od znacznika czasu, więc dokładny). */
const TIMER_TICK_MS = 200;
/** Jak długo widać komunikat o kliknięciu obok kratki. */
const MISS_HINT_MS = 1800;

/** Klasy ekranu aplikacji drona — te same co w klocku (`DroneFlight`), żeby ekrany poza klockiem wyglądały tak samo. */
const SHELL =
  'flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3 animate-in fade-in duration-200';

// ---------------------------------------------------------------------------
// Ładunek: zakłócacz SUN-03
// ---------------------------------------------------------------------------

/** Zakłócacz SUN-03: pudełko z antenami, ekranikiem i diodami, podpis z configu. */
const JammerPayload: React.FC<{ accent: string; caption: string }> = ({ accent, caption }) => (
  <div className="rounded-xl border-2 p-3 space-y-2.5" style={{ borderColor: `${accent}88`, backgroundColor: `${accent}12` }}>
    <div className="rounded-md bg-[#0b1118] border border-gray-700 px-4 py-3 flex items-center justify-center">
      <svg viewBox="0 0 120 80" className="w-full max-w-[13rem] h-auto" role="img" aria-label={caption}>
        {/* anteny */}
        {[
          [36, 30, 26, 5],
          [60, 30, 60, 2],
          [84, 30, 94, 5]
        ].map(([x1, y1, x2, y2]) => (
          <g key={`${x2}`}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9ca3af" strokeWidth={3} strokeLinecap="round" />
            <circle cx={x2} cy={y2} r={2.6} fill="#d1d5db" />
          </g>
        ))}
        {/* obudowa */}
        <rect x={16} y={29} width={88} height={46} rx={6} fill="#1f2937" stroke={accent} strokeWidth={2} />
        <rect x={20} y={33} width={80} height={6} rx={2} fill="#111827" />
        {/* ekranik z wykresem sygnału */}
        <rect x={26} y={44} width={44} height={24} rx={2} fill="#04252b" stroke="#0e7490" strokeWidth={1} />
        <polyline points="29,62 34,54 38,60 43,49 48,58 53,52 58,61 63,50 67,57" fill="none" stroke={accent} strokeWidth={1.4} />
        {/* diody i pokrętło */}
        <circle cx={80} cy={50} r={2.6} fill="#00ff66" />
        <circle cx={90} cy={50} r={2.6} fill="#ef4444" />
        <circle cx={85} cy={62} r={5} fill="#111827" stroke="#6b7280" strokeWidth={1.2} />
        <line x1={85} y1={62} x2={85} y2={58} stroke="#d1d5db" strokeWidth={1.2} />
      </svg>
    </div>
    <div className="text-center text-xs font-black text-white tracking-wider">{caption}</div>
  </div>
);

// ---------------------------------------------------------------------------
// Ekran aplikacji poza klockiem (czekanie, ucieczka) — ten sam nagłówek co w klocku
// ---------------------------------------------------------------------------

const ConnectionBadge: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
    <span className="text-xs px-3 py-1.5 rounded-lg border border-gray-700 bg-black/30 font-mono font-bold text-gray-300 flex items-center gap-1.5">
      <Radio size={14} style={{ color: ACCENT }} />
      {label}
    </span>
  </div>
);

const DroneShell: React.FC<{ config: GreederDroneConfig; task: string; children: React.ReactNode }> = ({ config, task, children }) => (
  <div className={SHELL}>
    <AppHeader
      icon={ICON}
      accent={ACCENT}
      title={config.title}
      subtitle={config.subtitle}
      aside={<ConnectionBadge label={config.droneStats.connection} />}
      task={task}
    />
    {children}
  </div>
);

/** Ekran ładowania poza klockiem (ten sam pasek co `ctx.loading`). */
const ShellLoading: React.FC<{ config: GreederDroneConfig; label: string; onDone: () => void }> = ({ config, label, onDone }) => (
  <div className={SHELL}>
    <AppHeader
      icon={ICON}
      accent={ACCENT}
      title={config.title}
      subtitle={config.subtitle}
      aside={<ConnectionBadge label={config.droneStats.connection} />}
    />
    <div key={label} className="flex-1 min-h-0">
      <ModuleLoader label={label} durationMs={LOADER_MS} accent={ACCENT} onDone={onDone} />
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Wspólne kawałki ekranów labiryntu
// ---------------------------------------------------------------------------

/** Pasek komunikatu sukcesu pod planszą. */
const SuccessBar: React.FC<{ text: string }> = ({ text }) => (
  <div className="shrink-0 flex items-center gap-2.5 w-full px-4 py-2 rounded-lg border-2 border-emerald-500/70 bg-emerald-500/10 text-sm font-bold text-emerald-300">
    <CheckCircle2 size={20} className="shrink-0" />
    {text}
  </div>
);

const ControlsHint: React.FC<{ text: string }> = ({ text }) => (
  <div className="shrink-0 text-xs font-bold text-gray-300 tracking-wider flex items-center gap-2">
    <Move size={14} style={{ color: ACCENT }} className="shrink-0" />
    {text}
  </div>
);

/** Dron stoi nad salą (`E`): plansza zablokowana + `vent.doneText` (etap 6 po dotarciu i ekran czekania). */
const VentDoneBody: React.FC<{ config: GreederDroneConfig; route: MazeRoute }> = ({ config, route }) => (
  <>
    <div className="flex-1 min-h-0">
      <MazeBoard grid={config.maze} route={route} pos={cellCenter(route.to)} accent={ACCENT} />
    </div>
    <SuccessBar text={config.vent.doneText} />
  </>
);

// ---------------------------------------------------------------------------
// Etap drone_flight po przylocie: kamera, szyb, labirynt do sali
// ---------------------------------------------------------------------------

type VentPhase = 'cameraOff' | 'cameraLoading' | 'locate' | 'entering' | 'inVent' | 'manualLoading' | 'maze' | 'done';

const VentMission: React.FC<{ ctx: DroneArrivedContext; config: GreederDroneConfig; onComplete: () => void }> = ({
  ctx,
  config,
  onComplete
}) => {
  const { vent } = config;
  const [phase, setPhase] = useState<VentPhase>('cameraOff');
  const [ventFound, setVentFound] = useState(false);
  const [missHint, setMissHint] = useState(0);
  const route = useMemo(() => mazeRoute(config.maze), [config.maze]);
  const runner = useMazeFlight(config.maze, route, phase === 'maze', () => {
    sounds.playSuccess();
    setPhase('done');
  });
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const completedRef = useRef(false);

  // Krok bez decyzji: po komunikacie etap kończy się sam (jeden raz).
  useEffect(() => {
    if (phase !== 'done') return;
    const id = setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, DONE_MS);
    return () => clearTimeout(id);
  }, [phase]);

  // Komunikat o kliknięciu obok kratki gaśnie po chwili.
  useEffect(() => {
    if (missHint === 0) return;
    const id = setTimeout(() => setMissHint(0), MISS_HINT_MS);
    return () => clearTimeout(id);
  }, [missHint]);

  if (phase === 'cameraLoading') return <>{ctx.loading(vent.cameraLoader, () => setPhase('locate'))}</>;
  if (phase === 'entering') return <>{ctx.loading(vent.enterLoader, () => setPhase('inVent'))}</>;
  if (phase === 'manualLoading') return <>{ctx.loading(vent.manualLoader, () => setPhase('maze'))}</>;

  if (phase === 'cameraOff') {
    return (
      <>
        {ctx.screen(
          vent.tasks.camera,
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="w-full max-w-md">
              <DroneActionButton
                accent={ACCENT}
                label={vent.cameraLabel}
                icon={<Camera size={34} />}
                onClick={() => {
                  sounds.playClick();
                  setPhase('cameraLoading');
                }}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  if (phase === 'locate') {
    return (
      <>
        {ctx.screen(
          vent.tasks.vent,
          <>
            <div className="shrink-0 text-sm font-black tracking-widest" style={{ color: ACCENT }}>
              {vent.locateTitle}
            </div>
            <div className="flex-1 min-h-0">
              <RoofCamera
                vent={vent}
                accent={ACCENT}
                videoLabel={config.droneStats.video}
                selected={ventFound}
                onHit={() => {
                  sounds.playClick();
                  setVentFound(true);
                  setMissHint(0);
                }}
                onMiss={() => {
                  if (ventFound) return;
                  sounds.playError();
                  setMissHint((n) => n + 1);
                }}
              />
            </div>
            <div className="shrink-0 flex items-center justify-end gap-4 min-h-[2.5rem]">
              {missHint > 0 && (
                <div
                  key={missHint}
                  role="status"
                  className="mr-auto px-3 py-1.5 rounded-lg border border-amber-500/60 bg-amber-500/10 text-xs font-black tracking-wider text-amber-300 animate-in fade-in duration-150"
                >
                  {vent.wrongSpotHint}
                </div>
              )}
              <ConfirmButton
                accent={ACCENT}
                label={vent.enterLabel}
                enabled={ventFound}
                onClick={() => {
                  sounds.playClick();
                  setPhase('entering');
                }}
                className="w-auto px-8"
              />
            </div>
          </>
        )}
      </>
    );
  }

  if (phase === 'inVent') {
    return (
      <>
        {ctx.screen(
          vent.tasks.manual,
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div
              className="w-full max-w-xl p-5 rounded-2xl border-2 text-center space-y-4"
              style={{ borderColor: `${ACCENT}99`, backgroundColor: `${ACCENT}12`, boxShadow: `0 0 24px ${ACCENT}30` }}
            >
              <div className="text-lg font-black text-white tracking-widest">{vent.inVentText}</div>
              <DroneActionButton
                accent={ACCENT}
                label={vent.manualLabel}
                icon={<Move size={34} />}
                onClick={() => {
                  sounds.playClick();
                  setPhase('manualLoading');
                }}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  if (phase === 'done') return <>{ctx.screen(vent.tasks.done, <VentDoneBody config={config} route={route} />)}</>;

  // 'maze'
  return (
    <>
      {ctx.screen(
        vent.tasks.maze,
        <>
          <ControlsHint text={vent.controlsHint} />
          <div className="flex-1 min-h-0">
            <MazeBoard grid={config.maze} route={route} pos={runner.pos} accent={ACCENT} onSteer={runner.steer} />
          </div>
        </>
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// Etap drone_escape: alarm i ucieczka na czas
// ---------------------------------------------------------------------------

type EscapePhase = 'alert' | 'loading' | 'run' | 'failed' | 'success';

const EscapeStage: React.FC<{ config: GreederDroneConfig; stage: StageStatus; onComplete: () => void }> = ({
  config,
  stage,
  onComplete
}) => {
  const { escape, vent } = config;
  const [phase, setPhase] = useState<EscapePhase>(stage.completed ? 'success' : 'alert');
  const [deadline, setDeadline] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const detectedRef = useRef(false);
  const route = useMemo(() => mazeRoute(config.maze, true), [config.maze]);
  const ventRoute = useMemo(() => mazeRoute(config.maze), [config.maze]);
  const runner = useMazeFlight(config.maze, route, phase === 'run', () => {
    sounds.playSuccess();
    setPhase('success');
  });

  // Licznik: liczony od znacznika czasu, biegnie także przy zamkniętym oknie (komponent żyje w AppHost).
  useEffect(() => {
    if (phase !== 'run' || deadline === null) return;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) setPhase('failed');
    };
    tick();
    const id = setInterval(tick, TIMER_TICK_MS);
    return () => clearInterval(id);
  }, [phase, deadline]);

  // Koniec czasu: wykrycie bez decyzji (modal „ZOSTAŁEŚ WYKRYTY!” i powtórka w silniku), raz.
  useEffect(() => {
    if (phase !== 'failed' || detectedRef.current) return;
    detectedRef.current = true;
    useMissionStore.getState().triggerDetection(escape.detection.title, escape.detection.details);
  }, [phase, escape.detection]);

  // Etap jeszcze nieodblokowany (mostek po etapie 6, etapy zakłócacza): dron czeka nad salą.
  if (!stage.ready && !stage.completed) {
    return (
      <DroneShell config={config} task={vent.tasks.done}>
        <VentDoneBody config={config} route={ventRoute} />
      </DroneShell>
    );
  }

  if (phase === 'loading') {
    return (
      <ShellLoading
        config={config}
        label={vent.manualLoader}
        onDone={() => {
          const start = Date.now();
          setNow(start);
          setDeadline(start + escape.timeLimitSec * 1000);
          setPhase('run');
        }}
      />
    );
  }

  if (phase === 'alert') {
    return (
      <DroneShell config={config} task={escape.task}>
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            role="alert"
            className="w-full max-w-xl p-5 rounded-2xl border-2 text-center space-y-4"
            style={{ borderColor: ALERT, backgroundColor: `${ALERT}1a`, boxShadow: `0 0 28px ${ALERT}55` }}
          >
            <AlertTriangle size={48} className="mx-auto animate-pulse" style={{ color: ALERT }} />
            <div className="text-2xl font-black tracking-widest" style={{ color: ALERT }}>
              {escape.alertTitle}
            </div>
            <div className="text-sm font-bold text-red-200 tracking-wider">{escape.alertText}</div>
            <DroneActionButton
              accent={ALERT}
              label={escape.startLabel}
              icon={<Move size={34} />}
              onClick={() => {
                sounds.playClick();
                setPhase('loading');
              }}
            />
          </div>
        </div>
      </DroneShell>
    );
  }

  if (phase === 'success') {
    return (
      <DroneShell config={config} task={escape.successTask}>
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div className="w-full max-w-xl p-5 rounded-2xl border-2 border-emerald-500/70 bg-emerald-500/10 text-center space-y-4">
            <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
            <div className="text-lg font-black text-emerald-300 tracking-widest">{escape.successText}</div>
            <div className="text-sm font-bold text-gray-200 tracking-wider">{escape.returnText}</div>
            <DroneActionButton
              accent={ACCENT}
              label={escape.closeLabel}
              icon={<Power size={34} />}
              onClick={() => {
                sounds.playClick();
                onComplete();
              }}
            />
          </div>
        </div>
      </DroneShell>
    );
  }

  // 'run' i 'failed'
  const failed = phase === 'failed';
  const remaining = deadline === null ? escape.timeLimitSec : Math.max(0, Math.ceil((deadline - now) / 1000));
  const warn = remaining <= TIMER_WARN_SEC;
  return (
    <DroneShell config={config} task={escape.task}>
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-3">
        <ControlsHint text={vent.controlsHint} />
        <div
          data-testid="escape-timer"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 text-sm font-black tracking-wider tabular-nums"
          style={{
            borderColor: warn ? ALERT : `${ACCENT}99`,
            backgroundColor: warn ? `${ALERT}22` : `${ACCENT}14`,
            color: warn ? '#fca5a5' : '#e5e7eb'
          }}
        >
          <Timer size={16} style={{ color: warn ? ALERT : ACCENT }} />
          {escape.timerLabel} <span className={warn && !failed ? 'animate-pulse' : undefined}>{formatClock(remaining)}</span>
        </div>
      </div>
      <div className="flex-1 min-h-0">
        <MazeBoard
          grid={config.maze}
          route={route}
          pos={runner.pos}
          accent={ACCENT}
          onSteer={failed ? undefined : runner.steer}
          failed={failed}
        />
      </div>
    </DroneShell>
  );
};

// ---------------------------------------------------------------------------
// Aplikacja
// ---------------------------------------------------------------------------

export const GreederDroneApp: React.FC<BlockProps<GreederDroneConfig>> = ({ config, onDecision, onComplete, stage }) => {
  const current: StageStatus = stage ?? { id: config.stageIds.flight, ready: true, completed: false };
  const cityMapUrl = resolveAsset(config.cityMap.group, config.cityMap.name);
  const ventRoute = useMemo(() => mazeRoute(config.maze), [config.maze]);

  if (current.id === config.stageIds.escape) {
    return <EscapeStage config={config} stage={current} onComplete={onComplete} />;
  }

  // Etap lotu zaliczony (np. aplikacja zamontowana od nowa): dron czeka nad salą.
  if (current.completed) {
    return (
      <DroneShell config={config} task={config.vent.tasks.done}>
        <VentDoneBody config={config} route={ventRoute} />
      </DroneShell>
    );
  }

  return (
    <DroneFlight
      config={config}
      onDecision={onDecision}
      accent={ACCENT}
      icon={ICON}
      renderPayload={() => <JammerPayload accent={ACCENT} caption={config.payloadCaption} />}
      renderMapImage={() =>
        cityMapUrl ? <img src={cityMapUrl} alt="" draggable={false} className="w-full h-full object-fill" /> : null
      }
      renderArrived={(ctx) => <VentMission ctx={ctx} config={config} onComplete={onComplete} />}
    />
  );
};
