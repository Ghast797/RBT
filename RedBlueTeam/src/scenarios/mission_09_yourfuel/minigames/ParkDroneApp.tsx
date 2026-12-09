// //DRON: CONDOR MIT63 (Misja 9, etap drone_drop):
// Część do przylotu (aktywacja, ładunek = obudowa dysku, plan miasta z D4, lot) realizuje klocek silnika `DroneFlight`.
// Po przylocie nad Park Południowy: uruchomienie kamery -> widok z góry, ręczne sterowanie strzałkami/WASD
// oraz przyciskami na ekranie -> ZRZUĆ ŁADUNEK (D5, działa wszędzie bez podpowiedzi kolorem) -> komunikat -> wyłącz.

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BatteryMedium, Camera, CheckCircle2, Crosshair, Power } from 'lucide-react';
import { DroneActionButton, DroneFlight, formatClock, type DroneArrivedContext } from '../../../engine/blocks/drone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { useIsActiveApp } from '../../../engine/components/SideMonitor';
import { sounds } from '../../../engine/audio/soundEffects';
import { buildReport } from '../../../engine/core/report';
import type { BlockProps } from '../../../engine/types/mission';
import {
  DRONE_START_POS,
  PARK_SCENE,
  resolveParkDrop,
  stepDronePosition,
  type MoveInput,
  type ParkPoint
} from './parkDroneLogic';
import { resolveAsset } from './siteAssets';
import { DiskEnclosureArt } from './ui';
import type { ParkDroneConfig } from './types';

type CameraPhase = 'cameraOff' | 'cameraLoading' | 'flying' | 'dropping' | 'done';

const ACCENT = '#22d3ee';
const TICK_MS = 33;

const ParkFlightView: React.FC<{
  ctx: DroneArrivedContext;
  config: ParkDroneConfig;
  onDecision: BlockProps['onDecision'];
  onComplete: () => void;
}> = ({ ctx, config, onDecision, onComplete }) => {
  const { accent } = ctx;
  const isActiveApp = useIsActiveApp();
  const [phase, setPhase] = useState<CameraPhase>('cameraOff');
  const [pos, setPos] = useState<ParkPoint>(DRONE_START_POS);
  const [droppedAt, setDroppedAt] = useState<ParkPoint | null>(null);
  const [dropKind, setDropKind] = useState<'red_bench' | 'other_bench' | 'ground' | null>(null);
  const [seconds, setSeconds] = useState(0);

  const inputRef = useRef<MoveInput>({});
  const posRef = useRef(pos);
  posRef.current = pos;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Zegar transmisji kamery tyka w trakcie lotu nad parkiem.
  useEffect(() => {
    if (phase !== 'flying' && phase !== 'done') return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Nasłuch klawiatury (Strzałki / WASD) tylko gdy aplikacja drona jest aktywna i lecimy nad parkiem.
  useEffect(() => {
    if (phase !== 'flying' || !isActiveApp) {
      inputRef.current = {};
      return;
    }
    const mapKey = (key: string): keyof MoveInput | null => {
      switch (key.toLowerCase()) {
        case 'arrowup':
        case 'w':
          return 'up';
        case 'arrowdown':
        case 's':
          return 'down';
        case 'arrowleft':
        case 'a':
          return 'left';
        case 'arrowright':
        case 'd':
          return 'right';
        default:
          return null;
      }
    };
    const onDown = (e: KeyboardEvent) => {
      const dir = mapKey(e.key);
      if (!dir) return;
      e.preventDefault();
      inputRef.current = { ...inputRef.current, [dir]: true };
    };
    const onUp = (e: KeyboardEvent) => {
      const dir = mapKey(e.key);
      if (!dir) return;
      inputRef.current = { ...inputRef.current, [dir]: false };
    };
    const onBlur = () => {
      inputRef.current = {};
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [phase, isActiveApp]);

  // Pętla ruchu drona.
  useEffect(() => {
    if (phase !== 'flying') return;
    let last = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const inp = inputRef.current;
      if (!inp.up && !inp.down && !inp.left && !inp.right) return;
      setPos((prev) => stepDronePosition(prev, inp, dt));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [phase]);

  const holdDir = (dir: keyof MoveInput, pressed: boolean) => {
    if (phase !== 'flying') return;
    inputRef.current = { ...inputRef.current, [dir]: pressed };
  };

  const nudgeDir = (dir: keyof MoveInput) => {
    if (phase !== 'flying') return;
    sounds.playClick(700, 0.02);
    setPos((prev) => stepDronePosition(prev, { [dir]: true }, 0.14));
  };

  const handleDrop = () => {
    if (phase !== 'flying') return;
    const current = posRef.current;
    const kind = resolveParkDrop(current, config.benches);
    const option = config.dropDecision.options.find((o) => o.kind === kind);
    if (!option) return;
    sounds.playSuccess();
    setDroppedAt(current);
    setDropKind(kind);
    onDecision(buildReport(config.dropDecision, option));
    setPhase('dropping');
  };

  if (phase === 'cameraLoading') {
    return <>{ctx.loading(config.loaders.camera, () => setPhase('flying'))}</>;
  }
  if (phase === 'dropping') {
    return <>{ctx.loading(config.loaders.drop, () => setPhase('done'))}</>;
  }

  if (phase === 'cameraOff') {
    return (
      <>
        {ctx.screen(
          config.parkTasks.cameraOff,
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="w-full max-w-md">
              <DroneActionButton
                accent={accent}
                label={config.cameraLabel}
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

  const parkUrl = resolveAsset(config.parkImage.group, config.parkImage.name);
  const { width, height } = PARK_SCENE;

  return (
    <>
      {ctx.screen(
        phase === 'done' ? config.parkTasks.dropped : config.parkTasks.fly,
        <div className="flex-1 min-h-0 flex flex-col gap-2.5">
          {/* Widok kamery z góry na Park Południowy */}
          <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden border border-gray-800 bg-[#14331d]">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full block"
              role="img"
              aria-label="Widok z kamery drona nad Parkiem Południowym"
            >
              <rect width={width} height={height} fill="#183a22" />
              {parkUrl ? (
                <image href={parkUrl} width={width} height={height} preserveAspectRatio="xMidYMid slice" />
              ) : (
                <g>
                  {/* Trawniki i krzewy */}
                  <circle cx="95" cy="95" r="52" fill="#122d1a" />
                  <circle cx="885" cy="110" r="64" fill="#122d1a" />
                  <circle cx="880" cy="495" r="58" fill="#122d1a" />
                  <circle cx="130" cy="300" r="44" fill="#122d1a" />
                  <circle cx="480" cy="80" r="38" fill="#122d1a" />
                  {/* Alejki parku */}
                  <path d="M 0 300 L 1000 300" stroke="#7c7566" strokeWidth="54" fill="none" />
                  <path d="M 500 0 L 500 600" stroke="#7c7566" strokeWidth="48" fill="none" />
                  <path d="M 140 500 Q 320 380 500 300" stroke="#7c7566" strokeWidth="36" fill="none" />
                  {/* Centralny plac */}
                  <circle cx="500" cy="300" r="105" fill="#8b8373" stroke="#645e52" strokeWidth="4" />
                  <circle cx="500" cy="300" r="32" fill="#2b4c5e" stroke="#64748b" strokeWidth="3" />
                </g>
              )}

              {/* Ławki w parku: gdy wczytane jest zdjęcie z realnymi ławkami, zostawiamy tylko przezroczysty hitbox; w wariancie SVG rysujemy listwy */}
              {config.benches.map((b) => {
                const bx = b.x - b.w / 2;
                const by = b.y - b.h / 2;
                if (parkUrl) {
                  return (
                    <g key={b.id} data-testid={`park-bench-${b.id}`}>
                      <rect x={bx} y={by} width={b.w} height={b.h} fill="transparent" />
                    </g>
                  );
                }
                return (
                  <g key={b.id} data-testid={`park-bench-${b.id}`}>
                    <rect x={bx + 4} y={by + 5} width={b.w} height={b.h} rx={3} fill="#000" opacity={0.42} />
                    <rect x={bx} y={by} width={b.w} height={b.h} rx={2.5} fill="#1e293b" stroke="#0f172a" strokeWidth={1.2} />
                    <rect x={bx + 3} y={by + 2.5} width={b.w - 6} height={5} rx={1} fill={b.color} />
                    <rect x={bx + 3} y={by + 9} width={b.w - 6} height={5.5} rx={1} fill={b.color} opacity={0.92} />
                    <rect x={bx + 3} y={by + 16} width={b.w - 6} height={5.5} rx={1} fill={b.color} opacity={0.82} />
                    <line x1={bx + 4} y1={by + 3.5} x2={bx + b.w - 4} y2={by + 3.5} stroke="#ffffff" strokeOpacity={0.32} strokeWidth={1} />
                    <rect x={bx + 1} y={by + 1.5} width={3} height={b.h - 3} rx={1} fill="#334155" />
                    <rect x={bx + b.w - 4} y={by + 1.5} width={3} height={b.h - 3} rx={1} fill="#334155" />
                  </g>
                );
              })}

              {/* Zrzucona obudowa dysku */}
              {droppedAt && (
                <g transform={`translate(${droppedAt.x - 14} ${droppedAt.y - 9})`} data-testid="dropped-enclosure">
                  <rect width="28" height="18" rx="3" fill="#0ea5e9" stroke="#ef4444" strokeWidth="2.5" />
                  <circle cx="22" cy="9" r="2.2" fill="#00ff66" />
                </g>
              )}

              {/* Celownik / pozycja drona na kamerze (bez podpowiedzi kolorem) */}
              {phase === 'flying' && (
                <g transform={`translate(${pos.x} ${pos.y})`} data-testid="park-drone-reticle">
                  <circle r="24" fill="none" stroke="#00f0ff" strokeWidth="2" strokeDasharray="5 4" />
                  <circle r="3.5" fill="#00f0ff" />
                  <line x1="-32" y1="0" x2="-16" y2="0" stroke="#00f0ff" strokeWidth="2" />
                  <line x1="16" y1="0" x2="32" y2="0" stroke="#00f0ff" strokeWidth="2" />
                  <line x1="0" y1="-32" x2="0" y2="-16" stroke="#00f0ff" strokeWidth="2" />
                  <line x1="0" y1="16" x2="0" y2="32" stroke="#00f0ff" strokeWidth="2" />
                </g>
              )}
            </svg>

            <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-20" />

            {/* HUD kamery jak w M3 */}
            <div className="absolute top-2.5 left-3 flex items-center gap-2 text-xs font-black text-white pointer-events-none bg-black/55 px-2.5 py-1 rounded">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span className="tracking-wider">REC</span>
              <span className="text-gray-200 hidden sm:inline">{config.cameraActiveLabel}</span>
            </div>
            <div className="absolute top-2.5 right-3 flex items-center gap-2.5 text-xs font-black pointer-events-none">
              <span className="flex items-center gap-1.5 bg-black/55 px-2.5 py-1 rounded text-white">
                <BatteryMedium size={15} style={{ color: accent }} />
                {config.batteryPercent}%
              </span>
              <span className="bg-black/55 px-2.5 py-1 rounded text-white tabular-nums">
                {config.transmissionLabel} {formatClock(seconds)}
              </span>
            </div>

            {/* Nakładka po zrzucie */}
            {phase === 'done' && (
              <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4">
                <div
                  data-testid="park-drop-result"
                  className="max-w-lg w-full rounded-xl border-2 p-5 text-center space-y-3 bg-[#08101a]"
                  style={{ borderColor: accent }}
                >
                  <CheckCircle2 size={32} className="mx-auto text-emerald-400" />
                  <p className="text-sm sm:text-base font-black tracking-wider text-white">
                    {dropKind === 'red_bench' ? config.messages.droppedIdeal : config.messages.droppedSuboptimal}
                  </p>
                  <p className="text-xs font-bold tracking-widest text-cyan-300">{config.messages.returning}</p>
                  <ConfirmButton
                    accent={accent}
                    label={config.exitLabel}
                    onClick={() => {
                      sounds.playClick();
                      onCompleteRef.current();
                    }}
                    icon={<Power size={16} />}
                    className="w-auto px-8 mx-auto"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Dolny pasek sterowania: strzałki ekranowe + przycisk ZRZUĆ ŁADUNEK (nie zmienia koloru nad ławką!) */}
          {phase === 'flying' && (
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-800 bg-[#08101a] px-4 py-2.5">
              <div className="flex items-center gap-3">
                <div className="grid grid-cols-3 gap-1" role="group" aria-label="Sterowanie lotem drona">
                  <div />
                  <button
                    type="button"
                    aria-label="Leć w górę"
                    data-testid="drone-move-up"
                    onPointerDown={() => holdDir('up', true)}
                    onPointerUp={() => holdDir('up', false)}
                    onPointerLeave={() => holdDir('up', false)}
                    onClick={() => nudgeDir('up')}
                    className="w-9 h-8 rounded bg-[#0d1b2a] border border-cyan-500/40 hover:border-cyan-400 flex items-center justify-center text-cyan-300 cursor-pointer"
                  >
                    <ArrowUp size={16} />
                  </button>
                  <div />
                  <button
                    type="button"
                    aria-label="Leć w lewo"
                    data-testid="drone-move-left"
                    onPointerDown={() => holdDir('left', true)}
                    onPointerUp={() => holdDir('left', false)}
                    onPointerLeave={() => holdDir('left', false)}
                    onClick={() => nudgeDir('left')}
                    className="w-9 h-8 rounded bg-[#0d1b2a] border border-cyan-500/40 hover:border-cyan-400 flex items-center justify-center text-cyan-300 cursor-pointer"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Leć w dół"
                    data-testid="drone-move-down"
                    onPointerDown={() => holdDir('down', true)}
                    onPointerUp={() => holdDir('down', false)}
                    onPointerLeave={() => holdDir('down', false)}
                    onClick={() => nudgeDir('down')}
                    className="w-9 h-8 rounded bg-[#0d1b2a] border border-cyan-500/40 hover:border-cyan-400 flex items-center justify-center text-cyan-300 cursor-pointer"
                  >
                    <ArrowDown size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Leć w prawo"
                    data-testid="drone-move-right"
                    onPointerDown={() => holdDir('right', true)}
                    onPointerUp={() => holdDir('right', false)}
                    onPointerLeave={() => holdDir('right', false)}
                    onClick={() => nudgeDir('right')}
                    className="w-9 h-8 rounded bg-[#0d1b2a] border border-cyan-500/40 hover:border-cyan-400 flex items-center justify-center text-cyan-300 cursor-pointer"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
                <span className="text-xs text-gray-300 hidden md:inline">{config.controlsHint}</span>
              </div>

              <ConfirmButton
                accent={accent}
                label={config.dropLabel}
                enabled={true}
                onClick={handleDrop}
                icon={<Crosshair size={16} />}
                className="w-auto px-8 py-3"
              />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export const ParkDroneApp: React.FC<BlockProps<ParkDroneConfig>> = ({ config, onDecision, onComplete }) => {
  const mapUrl = resolveAsset(config.mapImage.group, config.mapImage.name);
  return (
    <DroneFlight
      config={config}
      onDecision={onDecision}
      accent={ACCENT}
      icon={Crosshair}
      renderPayload={() => <DiskEnclosureArt asset={config.diskImage} title={config.diskTitle} accent={ACCENT} compact />}
      renderMapImage={() =>
        mapUrl ? <img src={mapUrl} alt="" draggable={false} className="w-full h-full object-fill" /> : null
      }
      renderArrived={(ctx) => (
        <ParkFlightView ctx={ctx} config={config} onDecision={onDecision} onComplete={onComplete} />
      )}
    />
  );
};
