// Klocek „dron” (M3 //DRON: CONDOR MIT63, M6 Greeder): wspólna część aplikacji drona.
// Przebieg: aktywacja (AKTYWUJ) -> panel drona (PRZYGOTUJ DO WYLOTU) -> ładunek przeciągnięty (albo kliknięty) na
// drona -> plan miasta z pinami i decyzją o celu (submitDecision: B2 odrzucenie, `critical` z failTitle/failText
// blokuje plan) -> lot z paskiem postępu -> część misji po przylocie (`renderArrived`).
//
// To fragment aplikacji misji (jak ScratchMatrix), nie samodzielny etap: minigra misji (BlockProps) renderuje
// <DroneFlight …/> i sama woła onComplete w swojej części po przylocie. Stan to zwykły useState — komponent żyje
// w AppHost, więc zamknięcie okna niczego nie kasuje (także część misji, która jest jego dzieckiem).
// Silnik nie zna grafik ani ładunku misji: rysuje je `renderPayload()` i `renderMapImage()` misji.
// Interfejs milczy o ocenie: poziom idzie wyłącznie przez onDecision.

import React, { useEffect, useState } from 'react';
import { Crosshair, Camera, Radio, Power, Navigation, type LucideIcon } from 'lucide-react';
import { sounds } from '../../audio/soundEffects';
import { useMissionStore } from '../../store/useMissionStore';
import { LOADER_MS, ModuleLoader } from '../../components/ModuleLoader';
import { AppHeader } from '../../components/AppHeader';
import { ChoiceZone } from '../../components/ChoiceZone';
import { ConfirmButton } from '../../components/ConfirmButton';
import { DragGhost, usePointerDrag } from '../../components/usePointerDrag';
import { MentorRejectNotice, isRejected, useRejectedAmong } from '../../components/MentorRejectNotice';
import { submitDecision } from '../../core/report';
import type { DecisionReport } from '../../types/mission';
import { DroneMap } from './DroneMap';
import { FLIGHT_MS, droneStatusFor, flightProgress, type DroneFlightPhase } from './droneFlightLogic';
import type { DroneArrivedContext, DroneFlightConfig } from './types';

/** Klasy ekranu aplikacji drona (kolumna: nagłówek + treść). */
const SHELL =
  'flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3 animate-in fade-in duration-200';

/** Dron z góry (cztery wirniki). */
export const DroneGlyph: React.FC<{ accent: string; className?: string }> = ({ accent, className = '' }) => (
  <svg viewBox="-60 -50 120 110" className={className} role="img" aria-label="Dron">
    {[[-40, -30], [40, -30], [-40, 30], [40, 30]].map(([cx, cy]) => (
      <g key={`${cx}${cy}`}>
        <line x1="0" y1="0" x2={cx} y2={cy} stroke="#00f0ff" strokeWidth="4" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="17" fill="#07131d" stroke="#00f0ff" strokeWidth="3" />
        <line x1={cx - 12} y1={cy} x2={cx + 12} y2={cy} stroke="#00f0ff" strokeOpacity="0.6" strokeWidth="2" />
      </g>
    ))}
    <rect x="-16" y="-14" width="32" height="28" rx="7" fill="#07131d" stroke={accent} strokeWidth="3" />
    <circle r="6" fill={accent} />
  </svg>
);

/** Duży przycisk akcji drona (AKTYWUJ, PRZYGOTUJ DO WYLOTU, URUCHOM KAMERĘ…). */
export const DroneActionButton: React.FC<{ accent: string; label: string; icon: React.ReactNode; onClick: () => void }> = ({
  accent,
  label,
  icon,
  onClick
}) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full px-6 py-5 rounded-xl border-2 space-y-1.5 transition-all duration-150 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
    style={{ borderColor: accent, backgroundColor: `${accent}26`, boxShadow: `0 0 20px ${accent}50` }}
  >
    <span className="flex justify-center" style={{ color: accent }}>
      {icon}
    </span>
    <span className="block text-base font-black text-white uppercase tracking-wider">{label}</span>
  </button>
);

export interface DroneFlightProps {
  /** Wspólna część configu drona; misja podaje swój config, który ją rozszerza. */
  config: DroneFlightConfig;
  /** Decyzja o celu lotu (wybór pinu) — `onDecision` z kontraktu minigry misji. */
  onDecision: (report: DecisionReport) => void;
  /** Akcent aplikacji (kolor kafelka drona na pulpicie). */
  accent: string;
  /** Ikona nagłówka (domyślnie celownik). */
  icon?: LucideIcon;
  /** Ładunek na ekranie przygotowania (karta do przeciągnięcia na drona); ten sam rysunek jest duchem przy kursorze. */
  renderPayload: () => React.ReactNode;
  /** Grafika planu miasta (wypełnia pole); brak albo `null` = plan wektorowy. */
  renderMapImage?: () => React.ReactNode;
  /**
   * Część misji po przylocie: pełny ekran aplikacji (zwykle `ctx.screen(task, body)` / `ctx.loading(…)`).
   * Zwracaj element własnego komponentu misji (stan w jego useState), np. `(ctx) => <ParkingDrop ctx={ctx} … />`.
   */
  renderArrived: (ctx: DroneArrivedContext) => React.ReactNode;
}

export const DroneFlight: React.FC<DroneFlightProps> = ({
  config,
  onDecision,
  accent,
  icon = Crosshair,
  renderPayload,
  renderMapImage,
  renderArrived
}) => {
  const [phase, setPhase] = useState<DroneFlightPhase>('activate');
  const [prepared, setPrepared] = useState(false);
  const [selectedLocId, setSelectedLocId] = useState<string | null>(null);
  const [flight, setFlight] = useState(0);
  const [locked, setLocked] = useState(false);
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const rejectedLocs = useRejectedAmong(config.address.decisionNum, config.address.options);

  // Ładunek: przeciągnięcie na drona (albo klik w ładunek) podwiesza go i rusza dalej.
  const attachPayload = () => {
    sounds.playSuccess();
    setPhase('attaching');
  };
  const drag = usePointerDrag<string>({
    onDrop: attachPayload,
    onTap: attachPayload,
    canDrag: () => phase === 'payload' && prepared
  });

  const { droneStats, texts } = config;
  const status = droneStatusFor(phase, prepared, config.statuses);

  // Lot: pasek postępu napędza dron na planie; po dolocie część misji.
  useEffect(() => {
    if (phase !== 'flying') return;
    const started = Date.now();
    const id = setInterval(() => {
      const pct = flightProgress(Date.now() - started, FLIGHT_MS);
      setFlight(pct);
      if (pct >= 100) {
        clearInterval(id);
        sounds.playSuccess();
        setPhase('arrived');
      }
    }, 60);
    return () => clearInterval(id);
  }, [phase]);

  const handleLocConfirm = () => {
    const option = config.address.options.find((o) => o.id === selectedLocId);
    if (!option || locked) return;
    // B2: mentor odrzuca cel — zostajemy na planie, pin się blokuje.
    if (submitDecision(config.address, option, { onDecision, rejectDecision }) === 'rejected') {
      setSelectedLocId(null);
      return;
    }
    sounds.playSuccess();
    if (option.tier === 'critical') {
      setLocked(true);
      return;
    }
    setFlight(0);
    setPhase('flying');
  };

  const statusBadge = (
    <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
      {status ? (
        <span
          className="text-xs px-3 py-1.5 rounded-lg border font-mono tracking-wider font-black"
          style={{ backgroundColor: `${accent}1a`, borderColor: `${accent}66`, color: accent }}
        >
          {status}
        </span>
      ) : (
        <span className="text-xs px-3 py-1.5 rounded-lg border border-gray-700 bg-black/30 font-mono font-bold text-gray-300 flex items-center gap-1.5">
          <Radio size={14} style={{ color: accent }} />
          {droneStats.connection}
        </span>
      )}
    </div>
  );

  const screen = (task: string | undefined, body: React.ReactNode) => (
    <div className={SHELL}>
      <AppHeader icon={icon} accent={accent} title={config.title} subtitle={config.subtitle} aside={statusBadge} task={task} />
      {body}
    </div>
  );

  // Ekrany ładowania: każda akcja ma widoczny odzew; nagłówek aplikacji zostaje nad paskiem.
  const loading = (label: string, onDone: () => void) =>
    screen(
      undefined,
      // `key`: dwa ekrany ładowania pod rząd (inne napisy) to dwa osobne paski, nie jeden zatrzymany.
      <div key={label} className="flex-1 min-h-0">
        <ModuleLoader label={label} durationMs={LOADER_MS} accent={accent} onDone={onDone} />
      </div>
    );

  if (phase === 'arrived' && selectedLocId) {
    return <>{renderArrived({ locationId: selectedLocId, accent, screen, loading })}</>;
  }
  if (phase === 'activating') return loading(texts.loaders.activate, () => setPhase('payload'));
  if (phase === 'attaching') return loading(texts.payloadAttaching, () => setPhase('map'));

  if (phase === 'activate') {
    return screen(
      texts.tasks.activate,
      <div className="flex-1 min-h-0 flex items-center justify-center">
        <div
          className="w-full max-w-2xl p-5 rounded-2xl border-2 text-center space-y-4"
          style={{ borderColor: `${accent}99`, backgroundColor: `${accent}12`, boxShadow: `0 0 24px ${accent}30` }}
        >
          <DroneGlyph accent={accent} className="mx-auto h-24 w-auto" />
          <div className="text-2xl font-black text-white tracking-widest">{droneStats.model}</div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-gray-200">
            {[
              { icon: Camera, text: droneStats.video },
              { icon: Navigation, text: droneStats.speed },
              { icon: Radio, text: droneStats.connection }
            ].map(({ icon: Icon, text }) => (
              <span key={text} className="px-2.5 py-1.5 rounded border border-gray-700 bg-black/30 flex items-center gap-1.5 font-bold">
                <Icon size={14} style={{ color: accent }} />
                {text}
              </span>
            ))}
          </div>
          <DroneActionButton
            accent={accent}
            label={texts.activateLabel}
            icon={<Power size={34} />}
            onClick={() => {
              sounds.playClick();
              setPhase('activating');
            }}
          />
        </div>
      </div>
    );
  }

  if (phase === 'payload') {
    return (
      <div className={SHELL}>
        <DragGhost dragging={drag.dragging}>
          <div className="w-40">{renderPayload()}</div>
        </DragGhost>
        <AppHeader icon={icon} accent={accent} title={config.title} subtitle={config.subtitle} aside={statusBadge} task={texts.tasks.payload} />
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
            <div
              ref={drag.zoneRef('drone')}
              data-testid="drone-dropzone"
              className="rounded-2xl border-2 p-4 text-center space-y-2 transition-all duration-150"
              style={{
                borderColor: drag.isOver('drone') ? '#00ff66' : drag.isDropTarget('drone') ? accent : `${accent}55`,
                backgroundColor: drag.isOver('drone') ? '#00ff6622' : '#07131d',
                borderStyle: drag.isDropTarget('drone') ? 'dashed' : 'solid'
              }}
            >
              <DroneGlyph accent={accent} className="mx-auto h-28 w-auto" />
              <div className="text-sm font-black text-white tracking-widest">{droneStats.model}</div>
            </div>
            <div className="space-y-3">
              {!prepared ? (
                <DroneActionButton
                  accent={accent}
                  label={texts.prepareLabel}
                  icon={<Power size={34} />}
                  onClick={() => {
                    sounds.playClick();
                    setPrepared(true);
                  }}
                />
              ) : (
                <>
                  <div
                    {...drag.getDragProps('payload')}
                    data-testid="drone-payload"
                    className={`cursor-grab active:cursor-grabbing transition-opacity ${drag.draggedId === 'payload' ? 'opacity-40' : ''}`}
                  >
                    {renderPayload()}
                  </div>
                  <div className="text-center text-xs font-black tracking-widest animate-pulse" style={{ color: accent }}>
                    {texts.payloadDragHint}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 'map' i 'flying' (także 'arrived' bez wybranego pinu, czego przebieg nie dopuszcza).
  const flying = phase === 'flying';
  return screen(
    flying ? texts.flightCaption : texts.tasks.map,
    <>
      <ChoiceZone accent={accent} label={config.address.question} className="flex-1 min-h-0 flex flex-col">
        <MentorRejectNotice attempts={rejectedLocs} />
        <div className="flex-1 min-h-0">
          <DroneMap
            accent={accent}
            locations={config.mapLocations}
            selectedId={selectedLocId}
            blockedIds={rejectedLocs.map((a) => a.optionId)}
            onSelect={
              flying || locked
                ? undefined
                : (id) => {
                    if (isRejected(rejectedLocs, id)) return;
                    sounds.playClick();
                    setSelectedLocId(id);
                  }
            }
            flightPct={flying ? flight : undefined}
            originLabel={config.statuses.idle}
            renderImage={renderMapImage}
          />
        </div>
      </ChoiceZone>
      <div className="shrink-0 flex justify-end items-center min-h-[2.5rem]">
        {flying ? (
          <div className="flex items-center gap-3 w-full">
            <div className="flex-1 h-3 bg-[#0a1610] border rounded p-0.5" style={{ borderColor: accent }}>
              <div className="h-full rounded transition-all duration-100" style={{ width: `${flight}%`, backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }} />
            </div>
            <span className="text-xs font-bold text-gray-300 w-10 text-right tabular-nums">{flight}%</span>
          </div>
        ) : (
          <ConfirmButton
            accent={accent}
            label={texts.confirmLabel}
            enabled={!!selectedLocId && !locked}
            onClick={handleLocConfirm}
            className="w-auto px-8"
          />
        )}
      </div>
    </>
  );
};
