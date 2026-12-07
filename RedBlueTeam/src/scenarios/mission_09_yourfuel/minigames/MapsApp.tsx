// //MAPY (Misja 9, etapy maps_cameras / maps_send oraz wariant maps_tarnogaj):
// 1. Wczytanie lokalizacji kamer z kupionej listy (przy D1 = Tarnogaj: punkty daleko, komunikat i powrót do //TOR).
// 2. Zaznaczenie prostokątem 9 kamer najbliżej znacznika BM.
// 3. Siatka 3x3 kamer + panel boczny DOMYŚLNE HASŁA PRODUCENTÓW KAMER (`useSlotBoard` z `reusable: true`).
// 4. Rozmowa z BM w czacie (closeActiveApp: false) -> wysyłka 3 wskazanych podglądów przyciskiem WYŚLIJ NA CZAT.

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, Lock, Map as MapIcon, MapPin, Send, Video } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ChoiceZone } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { ModuleLoader } from '../../../engine/components/ModuleLoader';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import { DragGhost } from '../../../engine/components/usePointerDrag';
import { sounds } from '../../../engine/audio/soundEffects';
import { useShuffled } from '../../../engine/core/shuffle';
import { useSlotBoard } from '../../../engine/hooks/useSlotBoard';
import { useStageStatus } from '../../../engine/hooks/useStageStatus';
import { useDecisionChoice, useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import { evaluateCameraSelection, normalizeRect, type SelectionRect } from './mapsLogic';
import { resolveAsset } from './siteAssets';
import { ImageSlot } from './ui';
import type { CameraUnit, MapsConfig } from './types';

type MapPhase = 'map_idle' | 'loading_map' | 'tarnogaj_empty' | 'map_select' | 'loading_grid' | 'grid';

const LOADER_MAP_MS = 1000;
const LOADER_GRID_MS = 1100;

/** Zastępcza scenka SVG podglądu z przejętej kamery (gdy brak zdjęcia w assets/cameras/). */
const CameraSceneFallback: React.FC<{ scene: CameraUnit['scene'] }> = ({ scene }) => {
  switch (scene) {
    case 'street_buildings':
      return (
        <svg viewBox="0 0 160 90" className="w-full h-full bg-[#131d28]" aria-hidden="true">
          <rect width="160" height="58" fill="#1e293b" />
          <rect x="8" y="18" width="32" height="40" fill="#334155" />
          <rect x="46" y="10" width="38" height="48" fill="#475569" />
          <rect x="92" y="22" width="30" height="36" fill="#334155" />
          <rect x="128" y="14" width="26" height="44" fill="#3f4e63" />
          <rect y="58" width="160" height="32" fill="#0f172a" />
          <line x1="8" y1="74" x2="152" y2="74" stroke="#94a3b8" strokeDasharray="8 6" strokeWidth="2" />
        </svg>
      );
    case 'bedroom':
      return (
        <svg viewBox="0 0 160 90" className="w-full h-full bg-[#1a1824]" aria-hidden="true">
          <rect width="160" height="90" fill="#231f30" />
          <rect x="18" y="14" width="42" height="28" fill="#3b3650" stroke="#64748b" strokeWidth="2" />
          <rect x="34" y="44" width="92" height="34" rx="4" fill="#475569" />
          <rect x="40" y="48" width="28" height="14" rx="2" fill="#cbd5e1" />
          <rect x="96" y="46" width="24" height="30" rx="2" fill="#334155" />
        </svg>
      );
    case 'shop':
      return (
        <svg viewBox="0 0 160 90" className="w-full h-full bg-[#19202a]" aria-hidden="true">
          <rect width="160" height="90" fill="#1e293b" />
          <rect x="12" y="16" width="136" height="14" fill="#334155" />
          <rect x="16" y="34" width="54" height="40" fill="#293548" stroke="#475569" />
          <rect x="84" y="42" width="60" height="34" fill="#0f172a" stroke="#64748b" />
          <circle cx="114" cy="34" r="6" fill="#94a3b8" />
        </svg>
      );
    case 'street_cars':
      return (
        <svg viewBox="0 0 160 90" className="w-full h-full bg-[#111827]" aria-hidden="true">
          <rect width="160" height="46" fill="#1f2937" />
          <rect y="46" width="160" height="44" fill="#0b1220" />
          <line x1="6" y1="68" x2="154" y2="68" stroke="#facc15" strokeDasharray="10 8" strokeWidth="2" />
          <rect x="24" y="52" width="32" height="14" rx="3" fill="#38bdf8" />
          <rect x="98" y="64" width="36" height="15" rx="3" fill="#e2e8f0" />
        </svg>
      );
    case 'viaduct':
      return (
        <svg viewBox="0 0 160 90" className="w-full h-full bg-[#101924]" aria-hidden="true">
          <rect width="160" height="90" fill="#0f172a" />
          <path d="M0 54 Q80 28 160 54 L160 72 Q80 46 0 72 Z" fill="#334155" />
          <line x1="12" y1="56" x2="148" y2="56" stroke="#cbd5e1" strokeDasharray="6 6" strokeWidth="1.5" />
          <rect x="28" y="66" width="14" height="24" fill="#475569" />
          <rect x="118" y="66" width="14" height="24" fill="#475569" />
        </svg>
      );
    case 'alley_tenements':
    default:
      return (
        <svg viewBox="0 0 160 90" className="w-full h-full bg-[#161e29]" aria-hidden="true">
          <polygon points="0,0 52,18 52,72 0,90" fill="#334155" />
          <polygon points="160,0 108,18 108,72 160,90" fill="#293548" />
          <polygon points="52,72 108,72 160,90 0,90" fill="#0f172a" />
          <rect x="66" y="24" width="28" height="48" fill="#1e293b" />
        </svg>
      );
  }
};

export const MapsApp: React.FC<BlockProps<MapsConfig>> = ({ config: cfg, onComplete }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const d1Choice = useDecisionChoice(cfg.d1DecisionNum);
  const camerasStage = useStageStatus(cfg.stageIds.cameras);
  const sendStage = useStageStatus(cfg.stageIds.send);
  const rebuyStage = useStageStatus(cfg.stageIds.rebuy);

  const isTarnogajActive = d1Choice?.optionId === cfg.tarnogajOptionId && !rebuyStage.completed;

  const [phase, setPhase] = useState<MapPhase>(() => (camerasStage.completed ? 'grid' : 'map_idle'));
  const [drawRect, setDrawRect] = useState<SelectionRect | null>(null);
  const [areaError, setAreaError] = useState(false);
  const [sentIds, setSentIds] = useState<string[]>(() =>
    sendStage.completed ? cfg.cameras.filter((c) => c.requestedByMentor).map((c) => c.id) : []
  );
  const [wrongSendCamId, setWrongSendCamId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const drawingRef = useRef(false);
  const camerasDoneRef = useRef(camerasStage.completed);
  const sendDoneRef = useRef(sendStage.completed);
  const tarnogajDoneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const cameraIds = useMemo(() => cfg.cameras.map((c) => c.id), [cfg.cameras]);
  const vendorById = useMemo(
    () => new Map(cfg.vendorPasswords.map((v) => [v.id, v])),
    [cfg.vendorPasswords]
  );
  const cameraById = useMemo(() => new Map(cfg.cameras.map((c) => [c.id, c])), [cfg.cameras]);
  const shuffledVendors = useShuffled(cfg.vendorPasswords);

  const board = useSlotBoard<string>({
    slotIds: cameraIds,
    reusable: true,
    locked: camerasStage.completed || phase !== 'grid',
    fits: (vendorId, cameraId) => {
      const vendor = vendorById.get(vendorId);
      const camera = cameraById.get(cameraId);
      return !!vendor && !!camera && vendor.vendor === camera.vendor;
    }
  });

  // Po dokupieniu właściwej listy w //TOR (rebuyStage.completed) mapa wraca do wczytania kamer Śródmieścia.
  useEffect(() => {
    if (rebuyStage.completed && phase === 'tarnogaj_empty') {
      setPhase('map_idle');
    }
  }, [rebuyStage.completed, phase]);

  // Wariant Tarnogaju: po pokazaniu komunikatu „BRAK KAMER…” zgłaszamy maps_tarnogaj raz.
  useEffect(() => {
    if (phase !== 'tarnogaj_empty' || tarnogajDoneRef.current) return;
    tarnogajDoneRef.current = true;
    useMissionStore.getState().completeStage(cfg.stageIds.tarnogaj);
  }, [phase, cfg.stageIds.tarnogaj]);

  // Po sprawdzeniu wszystkich 9 kamer: chowamy panel haseł i zgłaszamy etap `maps_cameras` (raz).
  useEffect(() => {
    if (phase !== 'grid' || !board.complete || camerasDoneRef.current) return;
    camerasDoneRef.current = true;
    const t = setTimeout(() => onCompleteRef.current(), 350);
    return () => clearTimeout(t);
  }, [phase, board.complete]);

  const requestedCount = useMemo(() => cfg.cameras.filter((c) => c.requestedByMentor).length, [cfg.cameras]);
  const allRequestedSent = sentIds.length >= requestedCount;

  // Po wysłaniu 3 wymaganych podglądów: komunikat z DALEJ; dopiero DALEJ zalicza `maps_send` (wyniki czekają na DALEJ).
  const showSendDone = sendStage.ready && allRequestedSent && !sendStage.completed;
  const confirmSendDone = () => {
    if (sendDoneRef.current) return;
    sendDoneRef.current = true;
    sounds.playClick();
    onCompleteRef.current();
  };

  const toMapPercent = (e: React.PointerEvent<SVGSVGElement>): { x: number; y: number } | null => {
    const box = svgRef.current?.getBoundingClientRect();
    if (!box || box.width === 0 || box.height === 0) return null;
    const x = Math.max(0, Math.min(100, ((e.clientX - box.left) / box.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - box.top) / box.height) * 100));
    return { x, y };
  };

  const handleLoadLocations = () => {
    if (phase !== 'map_idle') return;
    sounds.playClick();
    setPhase('loading_map');
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (phase !== 'map_select') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const pt = toMapPercent(e);
    if (!pt) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }
    drawingRef.current = true;
    setAreaError(false);
    setDrawRect({ x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y });
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingRef.current || phase !== 'map_select') return;
    const pt = toMapPercent(e);
    if (!pt) return;
    setDrawRect((prev) => (prev ? { ...prev, x2: pt.x, y2: pt.y } : null));
  };

  const finishDraw = () => {
    if (!drawingRef.current || !drawRect || phase !== 'map_select') return;
    drawingRef.current = false;
    const res = evaluateCameraSelection(cfg.srodmiesciePoints, drawRect);
    if (res.ok) {
      sounds.playSuccess();
      setDrawRect(null);
      setAreaError(false);
      setPhase('loading_grid');
    } else {
      sounds.playError();
      setAreaError(true);
      setDrawRect(null);
    }
  };

  const handleSendCamera = (cam: CameraUnit) => {
    if (!sendStage.ready || sendStage.completed || sentIds.includes(cam.id)) return;
    if (!cam.requestedByMentor) {
      sounds.playError();
      setWrongSendCamId(cam.id);
      setTimeout(() => setWrongSendCamId((prev) => (prev === cam.id ? null : prev)), 1800);
      return;
    }
    sounds.playSuccess();
    setWrongSendCamId(null);
    setSentIds((prev) => (prev.includes(cam.id) ? prev : [...prev, cam.id]));
  };

  const task = useMemo(() => {
    if (phase === 'tarnogaj_empty') return cfg.tasks.tarnogaj;
    if (phase === 'map_idle' || phase === 'loading_map') return cfg.tasks.load;
    if (phase === 'map_select' || phase === 'loading_grid') return cfg.tasks.selectArea;
    if (sendStage.completed || allRequestedSent) return cfg.tasks.sent;
    if (sendStage.ready) return cfg.tasks.send;
    return cfg.tasks.passwords;
  }, [phase, sendStage.completed, sendStage.ready, allRequestedSent, cfg.tasks]);

  const showSideMonitor = phase === 'grid' && !board.complete && !camerasStage.completed;
  const mapAsset = isTarnogajActive && phase === 'tarnogaj_empty' ? cfg.tarnogajImage : cfg.mapImage;
  const mapUrl = resolveAsset(mapAsset.group, mapAsset.name);
  const norm = drawRect ? normalizeRect(drawRect) : null;

  const sidePanel = (
    <SidePanel
      accent={accent}
      heading={cfg.texts.panelHeading}
      sub={cfg.texts.panelSub}
      footer={
        <div className="shrink-0 flex items-center justify-between text-xs border-t border-gray-800 pt-2">
          <span className="text-gray-300">SPRAWDZONE KAMERY:</span>
          <span className="font-black text-white">
            {board.onBoard.length} / {cfg.cameras.length}
          </span>
        </div>
      }
    >
      <ChoiceZone accent={accent} label={cfg.texts.zoneLabel}>
        <div className="flex flex-col gap-2">
          {shuffledVendors.map((v) => {
            const isSelected = board.selectedId === v.id;
            const isDragged = board.drag.draggedId === v.id;
            return (
              <div
                key={v.id}
                {...board.drag.getDragProps(v.id)}
                data-testid={`vendor-tile-${v.id}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    board.toggleSelect(v.id);
                  }
                }}
                style={{
                  ...board.drag.getDragProps(v.id).style,
                  borderColor: isSelected ? accent : `${accent}66`,
                  backgroundColor: isSelected ? `${accent}24` : '#0b1724'
                }}
                className={`px-3 py-2 rounded-lg border-2 flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing transition-all ${
                  isDragged ? 'opacity-40' : 'hover:-translate-y-0.5'
                }`}
              >
                <span className="text-xs font-black tracking-wider text-white">{v.vendor}</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-black/50 border border-gray-700" style={{ color: accent }}>
                  {v.password}
                </span>
              </div>
            );
          })}
        </div>
      </ChoiceZone>
    </SidePanel>
  );

  const draggedVendor = board.drag.draggedId ? vendorById.get(board.drag.draggedId) : undefined;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      {showSideMonitor && <SideMonitor>{sidePanel}</SideMonitor>}

      <AppHeader icon={MapIcon} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      {(phase === 'loading_map' || phase === 'loading_grid') && (
        <div className="flex-1 min-h-0">
          <ModuleLoader
            accent={accent}
            label={phase === 'loading_map' ? cfg.texts.loadingCameras : cfg.texts.loadingGrid}
            durationMs={phase === 'loading_map' ? LOADER_MAP_MS : LOADER_GRID_MS}
            onDone={() => {
              if (phase === 'loading_map') {
                setPhase(isTarnogajActive ? 'tarnogaj_empty' : 'map_select');
              } else {
                setPhase('grid');
              }
            }}
          />
        </div>
      )}

      {(phase === 'map_idle' || phase === 'tarnogaj_empty' || phase === 'map_select') && (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
          <div
            className="relative flex-1 min-h-0 rounded-xl border-2 overflow-hidden bg-[#08131d]"
            style={{ borderColor: `${accent}55` }}
          >
            {/* Wektorowa mapa dzielnicy (albo grafika z assets/maps/ gdy dostarczona) */}
            <svg
              ref={svgRef}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              data-testid="maps-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDraw}
              onPointerCancel={finishDraw}
              className={`w-full h-full block ${phase === 'map_select' ? 'cursor-crosshair' : ''}`}
              style={{ touchAction: 'none' }}
            >
              <rect width="100" height="100" fill="#091521" />
              {mapUrl && <image href={mapUrl} width="100" height="100" preserveAspectRatio="xMidYMid slice" />}
              {!mapUrl && (
                <g stroke="#16324a" strokeWidth="0.45">
                  {[12, 25, 38, 50, 62, 75, 88].map((v) => (
                    <React.Fragment key={v}>
                      <line x1={v} y1={0} x2={v} y2={100} />
                      <line x1={0} y1={v} x2={100} y2={v} />
                    </React.Fragment>
                  ))}
                  <path d="M 8 20 L 92 20 L 92 82 L 15 82 Z" fill="none" stroke="#1e4b6e" strokeWidth="0.8" />
                  <path d="M 22 0 L 44 100" fill="none" stroke="#1e4b6e" strokeWidth="0.8" />
                  <path d="M 0 65 L 100 42" fill="none" stroke="#1e4b6e" strokeWidth="0.8" />
                </g>
              )}

              {/* Znacznik BYTE_MASTERA (Śródmieście) */}
              <g transform="translate(50 50)">
                <circle r="16" fill="none" stroke="#00f0ff" strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="2 2" />
                <circle r="3.2" fill="#00f0ff" stroke="#05090f" strokeWidth="0.8" />
                <text y="6.8" textAnchor="middle" fill="#00f0ff" fontSize="3.2" fontWeight="bold">
                  {cfg.markerLabel}
                </text>
              </g>

              {/* Punkty kamer Śródmieścia (12) */}
              {phase === 'map_select' &&
                cfg.srodmiesciePoints.map((pt) => (
                  <g key={pt.id} transform={`translate(${pt.x} ${pt.y})`} data-testid={`map-pt-${pt.id}`}>
                    <circle r="2.2" fill={accent} fillOpacity="0.3" />
                    <circle r="1.2" fill={accent} stroke="#05090f" strokeWidth="0.35" />
                  </g>
                ))}

              {/* Punkty z błędnej listy Tarnogaju (daleko od znacznika) */}
              {phase === 'tarnogaj_empty' &&
                cfg.tarnogajPoints.map((pt) => (
                  <g key={pt.id} transform={`translate(${pt.x} ${pt.y})`} data-testid={`tarnogaj-pt-${pt.id}`}>
                    <circle r="1.8" fill="#f59e0b" fillOpacity="0.35" />
                    <circle r="1" fill="#f59e0b" />
                  </g>
                ))}

              {/* Rysowany prostokąt zaznaczenia */}
              {norm && (
                <rect
                  x={norm.left}
                  y={norm.top}
                  width={Math.max(0.5, norm.right - norm.left)}
                  height={Math.max(0.5, norm.bottom - norm.top)}
                  fill={accent}
                  fillOpacity="0.18"
                  stroke={accent}
                  strokeWidth="0.6"
                  strokeDasharray="1.8 1.2"
                />
              )}
            </svg>

            {/* Nakładki informacyjne nad mapą */}
            {phase === 'map_idle' && (
              <div className="absolute inset-0 flex items-end justify-center p-5 bg-gradient-to-t from-black/75 via-transparent to-transparent">
                <ConfirmButton
                  accent={accent}
                  label={cfg.texts.loadButton}
                  onClick={handleLoadLocations}
                  icon={<MapPin size={18} />}
                  className="w-auto px-8 py-3.5 text-sm sm:text-base"
                />
              </div>
            )}

            {phase === 'map_select' && (
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1.5 rounded-lg bg-black/80 border border-emerald-500/40 text-xs font-bold text-emerald-200">
                  {cfg.texts.areaPrompt}
                </span>
                {areaError && (
                  <span
                    data-testid="maps-area-error"
                    className="px-3 py-1.5 rounded-lg bg-red-950/90 border border-red-500 text-xs font-black text-red-300 flex items-center gap-1.5"
                  >
                    <AlertTriangle size={14} />
                    {cfg.texts.areaError}
                  </span>
                )}
              </div>
            )}

            {phase === 'tarnogaj_empty' && (
              <div className="absolute inset-x-4 bottom-4 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-amber-950/90 border-2 border-amber-400 text-amber-100">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle size={20} className="text-amber-400 shrink-0" />
                  <div>
                    <div data-testid="tarnogaj-warning" className="text-sm font-black tracking-wider">
                      {cfg.texts.tarnogajNoCameras}
                    </div>
                    <div className="text-xs text-amber-200/90">{cfg.texts.tarnogajGoTorHint}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === 'grid' && (
        <div className="relative flex-1 min-h-0 flex flex-col gap-2">
          {board.warning && (
            <div
              data-testid="maps-password-warning"
              className="absolute top-2 left-1/2 -translate-x-1/2 z-20 shadow-lg px-3 py-1.5 rounded-lg bg-red-950/80 border border-red-500 text-xs font-black text-red-200 flex items-center gap-2"
            >
              <AlertTriangle size={14} />
              <span>{cfg.texts.wrongPassword}</span>
            </div>
          )}

          {wrongSendCamId && (
            <div
              data-testid="maps-wrong-camera"
              className="absolute top-2 left-1/2 -translate-x-1/2 z-20 shadow-lg px-3 py-1.5 rounded-lg bg-amber-950/80 border border-amber-400 text-xs font-black text-amber-200 flex items-center gap-2"
            >
              <AlertTriangle size={14} />
              <span>{cfg.texts.wrongCamera}</span>
            </div>
          )}

          <div
            data-testid="camera-grid"
            className="flex-1 min-h-0 grid grid-cols-3 grid-rows-3 gap-2.5"
          >
            {cfg.cameras.map((cam) => {
              const placedVendorId = board.placement[cam.id];
              const unlocked = !!placedVendorId || camerasStage.completed;
              const isOver = board.drag.isOver(cam.id);
              const isBounce = board.bounceSlot === cam.id;
              const isSent = sentIds.includes(cam.id);
              const canSend = unlocked && cam.defaultPasswordActive && sendStage.ready && !sendStage.completed;
              const hasCustomImg = !!resolveAsset(cam.image.group, cam.image.name);

              return (
                <div
                  key={cam.id}
                  ref={board.drag.zoneRef(cam.id)}
                  data-testid={`camera-card-${cam.id}`}
                  onClick={() => {
                    if (!unlocked) board.handleSlotClick(cam.id);
                  }}
                  style={{
                    borderColor: isBounce
                      ? '#ff3366'
                      : isSent
                      ? '#00ff66'
                      : isOver
                      ? accent
                      : unlocked
                      ? `${accent}66`
                      : '#334155',
                    backgroundColor: isOver ? `${accent}18` : '#08101a'
                  }}
                  className={`min-h-0 rounded-xl border-2 p-2 flex flex-col justify-between gap-1.5 transition-all ${
                    !unlocked && board.selectedId ? 'cursor-pointer hover:border-emerald-400' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 shrink-0">
                    <span className="text-xs font-black text-white truncate">{cam.name}</span>
                    {unlocked && cam.defaultPasswordActive && (
                      <span className="flex items-center gap-1 text-[0.625rem] font-black text-emerald-400 shrink-0">
                        <Video size={11} />
                        LIVE
                      </span>
                    )}
                  </div>

                  <div className="relative flex-1 min-h-0 rounded-lg overflow-hidden border border-gray-800 bg-black/50 flex items-center justify-center">
                    {!unlocked ? (
                      <div className="flex flex-col items-center justify-center text-center p-2 gap-1 text-gray-400">
                        <Lock size={20} className={isBounce ? 'text-red-400' : 'text-gray-500'} />
                        <span className="text-[0.6875rem] font-bold">
                          {isBounce ? cfg.texts.wrongPassword : board.selectedId ? 'KLIKNIJ, ABY UŻYĆ HASŁA' : 'ZABLOKOWANA'}
                        </span>
                      </div>
                    ) : !cam.defaultPasswordActive ? (
                      <div className="flex flex-col items-center justify-center text-center p-2 gap-1 text-amber-300 bg-amber-950/20 w-full h-full">
                        <Camera size={18} />
                        <span className="text-[0.6875rem] font-black leading-tight">{cfg.texts.changedPassword}</span>
                      </div>
                    ) : hasCustomImg ? (
                      <ImageSlot asset={cam.image} label={cam.previewLabel} />
                    ) : (
                      <CameraSceneFallback scene={cam.scene} />
                    )}
                  </div>

                  {canSend && (
                    <div className="shrink-0">
                      {isSent ? (
                        <div className="w-full py-1 rounded-md bg-emerald-950/60 border border-emerald-500 text-emerald-300 text-[0.6875rem] font-black flex items-center justify-center gap-1">
                          <CheckCircle2 size={12} />
                          <span>{cfg.texts.sentBadge}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          data-testid={`send-cam-${cam.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSendCamera(cam);
                          }}
                          className="w-full py-1 px-2 rounded-md bg-[#0b1f2c] hover:bg-[#103044] border border-cyan-400/60 text-cyan-200 text-[0.6875rem] font-black flex items-center justify-center gap-1 cursor-pointer transition-colors"
                        >
                          <Send size={11} />
                          <span>{cfg.texts.sendButton}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {showSendDone && (
            <div
              data-testid="maps-send-done"
              className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 backdrop-blur-[1px] animate-in fade-in duration-200"
            >
              <div
                className="w-full max-w-xl rounded-xl border-2 bg-[#08101a] p-6 flex flex-col items-center gap-4 text-center"
                style={{ borderColor: accent, boxShadow: `0 0 24px ${accent}33` }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: `${accent}24`, color: accent }}>
                  <CheckCircle2 size={32} />
                </div>
                <p className="text-base sm:text-lg font-black tracking-wider text-white leading-snug">{cfg.texts.completedTitle}</p>
                <ConfirmButton accent={accent} label={cfg.texts.nextLabel} onClick={confirmSendDone} className="w-auto px-10" />
              </div>
            </div>
          )}
        </div>
      )}

      <DragGhost dragging={board.drag.dragging}>
        {draggedVendor ? `${draggedVendor.vendor}: ${draggedVendor.password}` : ''}
      </DragGhost>
    </div>
  );
};
