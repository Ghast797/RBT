// //DRON M6, etap 6: obraz z kamery drona nad dachem Grand Hotelu. Gracz klika kratkę szybu wentylacyjnego
// (`ventHotspot` w % obrazu); klik obok nie posuwa gry (komunikat rysuje rodzic). Obraz: `vent.roofImage`
// z assets/drone/ (najlepiej 16:9 — kadr ma te proporcje), a gdy pliku nie ma — rysunek SVG dachu z kilkoma
// elementami (lądowisko, klimatyzatory, właz, świetlik, wywietrznik, kominki); kratka nie jest podpisana,
// ale tylko ona ma lamele (QA R3-04: dwie podobne kratki myliły).
// HUD jak w kamerze M3 (`DroneCamera`): REC + napis kamery, bateria, zegar transmisji rosnący co sekundę.

import React, { useEffect, useId, useState } from 'react';
import { BatteryMedium } from 'lucide-react';
import { formatClock } from '../../../engine/blocks/drone';
import { ImageSlot } from './ui';
import { resolveAsset } from './siteAssets';
import type { VentConfig } from './types';

/** Kadr kamery (szerokość / wysokość); rysunek SVG ma viewBox w tych proporcjach. */
const FRAME_W = 160;
const FRAME_H = 90;
const RETICLE = '#00ff66';

/** Klimatyzator z góry: obudowa i wentylator z kratką. */
const AcUnit: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const r = Math.min(w / 2, h) * 0.36;
  const cx = x + w * 0.3;
  const cx2 = x + w * 0.72;
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x + 1.4} y={y + 1.6} width={w} height={h} rx={1} fill="#000" opacity={0.35} />
      <rect x={x} y={y} width={w} height={h} rx={1} fill="#8d969f" stroke="#59616a" strokeWidth={0.5} />
      {[cx, cx2].map((c) => (
        <g key={c}>
          <circle cx={c} cy={cy} r={r} fill="#3b4148" stroke="#4b535c" strokeWidth={0.4} />
          <line x1={c - r} y1={cy} x2={c + r} y2={cy} stroke="#6b737c" strokeWidth={0.35} />
          <line x1={c} y1={cy - r} x2={c} y2={cy + r} stroke="#6b737c" strokeWidth={0.35} />
          <circle cx={c} cy={cy} r={r * 0.3} fill="#6b737c" />
        </g>
      ))}
    </g>
  );
};

/** Prostokąt z lamelami: kratka szybu wentylacyjnego (jedyny taki element na dachu). */
const Louvre: React.FC<{ x: number; y: number; w: number; h: number; slats: number; body?: string }> = ({
  x,
  y,
  w,
  h,
  slats,
  body = '#3a4149'
}) => (
  <g>
    <rect x={x + 1.2} y={y + 1.4} width={w} height={h} rx={0.6} fill="#000" opacity={0.35} />
    <rect x={x} y={y} width={w} height={h} rx={0.6} fill={body} stroke="#5d656e" strokeWidth={0.6} />
    {Array.from({ length: slats }, (_, i) => {
      const ly = y + ((i + 1) * h) / (slats + 1);
      return <line key={i} x1={x + 1.2} y1={ly} x2={x + w - 1.2} y2={ly} stroke="#1c2127" strokeWidth={0.8} />;
    })}
  </g>
);

/** Zastępczy rysunek dachu (gdy brak pliku `vent.roofImage`). Kratka szybu leży dokładnie pod `hotspot`. */
const RoofDrawing: React.FC<{ hotspot: VentConfig['ventHotspot'] }> = ({ hotspot }) => {
  const gravelId = `roof-gravel-${useId().replace(/:/g, '')}`;
  const vx = (hotspot.x / 100) * FRAME_W;
  const vy = (hotspot.y / 100) * FRAME_H;
  const vw = (hotspot.w / 100) * FRAME_W;
  const vh = (hotspot.h / 100) * FRAME_H;
  return (
    <svg viewBox={`0 0 ${FRAME_W} ${FRAME_H}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <pattern id={gravelId} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#40464d" />
          <circle cx="1.2" cy="1.5" r="0.35" fill="#4d545c" />
          <circle cx="4.1" cy="3.8" r="0.3" fill="#363b41" />
          <circle cx="2.6" cy="4.9" r="0.25" fill="#4d545c" />
        </pattern>
      </defs>
      <rect width={FRAME_W} height={FRAME_H} fill={`url(#${gravelId})`} />
      {/* attyka */}
      <rect x={1.5} y={1.5} width={FRAME_W - 3} height={FRAME_H - 3} fill="none" stroke="#5b636c" strokeWidth={3} />
      {/* lądowisko */}
      <circle cx={36} cy={47} r={20} fill="#33383e" stroke="#facc15" strokeOpacity={0.7} strokeWidth={0.8} strokeDasharray="3 2" />
      <path d="M 29 38 V 56 M 43 38 V 56 M 29 47 H 43" stroke="#e5e7eb" strokeOpacity={0.75} strokeWidth={2.2} fill="none" />
      {/* właz serwisowy */}
      <rect x={7.6} y={9.6} width={13} height={12} rx={0.6} fill="#000" opacity={0.3} />
      <rect x={6} y={8} width={13} height={12} rx={0.6} fill="#6b7178" stroke="#4b5158" strokeWidth={0.6} />
      <rect x={10.5} y={13} width={4} height={1.2} rx={0.5} fill="#2c3136" />
      {/* klimatyzatory */}
      <AcUnit x={62} y={9} w={24} h={14} />
      <AcUnit x={122} y={62} w={26} h={16} />
      {/* rury od klimatyzatora do krawędzi */}
      <path d="M 86 16 H 104 V 5" stroke="#7b838c" strokeWidth={1.4} fill="none" />
      <path d="M 122 70 H 108 V 86" stroke="#7b838c" strokeWidth={1.4} fill="none" />
      {/* świetlik */}
      <rect x={61.4} y={63.4} width={22} height={16} fill="#000" opacity={0.3} />
      <rect x={60} y={62} width={22} height={16} fill="#22465a" stroke="#8a939c" strokeWidth={0.8} />
      <path d="M 71 62 V 78 M 60 70 H 82" stroke="#8a939c" strokeWidth={0.7} />
      <path d="M 62 64 L 68 64 L 62 69 Z" fill="#fff" opacity={0.12} />
      {/* wywietrznik dachowy (okrągły, łopatki) — jedyna kratka z lamelami to szyb (QA R3-04) */}
      <circle cx={136.8} cy={43.6} r={7} fill="#000" opacity={0.35} />
      <circle cx={136} cy={42.5} r={7} fill="#8d969f" stroke="#59616a" strokeWidth={0.6} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <path
            key={i}
            d={`M ${136 + 1.4 * Math.cos(a)} ${42.5 + 1.4 * Math.sin(a)} Q ${136 + 5 * Math.cos(a + 0.5)} ${42.5 + 5 * Math.sin(a + 0.5)} ${136 + 6.4 * Math.cos(a + 0.2)} ${42.5 + 6.4 * Math.sin(a + 0.2)}`}
            stroke="#4b535c"
            strokeWidth={0.7}
            fill="none"
          />
        );
      })}
      <circle cx={136} cy={42.5} r={1.4} fill="#4b535c" />
      {/* kratka szybu wentylacyjnego */}
      <Louvre x={vx} y={vy} w={vw} h={vh} slats={6} />
      {/* kominki wywiewne */}
      {[
        [133, 17],
        [142, 23],
        [124, 24]
      ].map(([cx, cy]) => (
        <g key={`${cx}${cy}`}>
          <circle cx={cx + 0.8} cy={cy + 1} r={3.2} fill="#000" opacity={0.35} />
          <circle cx={cx} cy={cy} r={3.2} fill="#7b838c" stroke="#59616a" strokeWidth={0.5} />
          <circle cx={cx} cy={cy} r={1.6} fill="#1c2127" />
        </g>
      ))}
      {/* maszt antenowy */}
      <line x1={150} y1={6} x2={150} y2={12} stroke="#9ca3af" strokeWidth={0.8} />
      <circle cx={150} cy={6} r={1.2} fill="#ef4444" />
    </svg>
  );
};

/** Celownik na zaznaczonej kratce (narożniki). */
const SelectedMark: React.FC = () => (
  <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
    {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map(
      (pos) => (
        <span key={pos} className={`absolute w-3 h-3 ${pos}`} style={{ borderColor: RETICLE }} />
      )
    )}
    <span className="absolute inset-0 rounded-sm" style={{ boxShadow: `0 0 0 1px ${RETICLE}99, 0 0 14px ${RETICLE}80` }} />
  </span>
);

export interface RoofCameraProps {
  vent: VentConfig;
  accent: string;
  /** Podpis łącza wideo przy znaczniku REC (jak M3). */
  videoLabel: string;
  /** Kratka zaznaczona: pokazuje celownik. */
  selected: boolean;
  /** Klik w kratkę szybu. */
  onHit: () => void;
  /** Klik w inne miejsce kadru. */
  onMiss: () => void;
}

/** Kadr kamery 16:9 wpasowany w rodzica (rodzic wypełnia dostępne miejsce; bez przewijania). */
export const RoofCamera: React.FC<RoofCameraProps> = ({ vent, accent, videoLabel, selected, onHit, onMiss }) => {
  const [seconds, setSeconds] = useState(vent.hud.startSeconds);
  const hasImage = !!resolveAsset(vent.roofImage.group, vent.roofImage.name);
  const { ventHotspot: spot } = vent;

  // Zegar transmisji tyka, dopóki kamera jest na ekranie.
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-full min-h-0 flex items-center justify-center" style={{ containerType: 'size' }}>
      <div
        data-testid="roof-camera"
        onClick={onMiss}
        className="relative rounded-lg overflow-hidden border border-gray-800 bg-[#1c2530] cursor-crosshair max-w-full max-h-full"
        style={{ width: `min(100cqw, calc(100cqh * ${FRAME_W} / ${FRAME_H}))`, aspectRatio: `${FRAME_W} / ${FRAME_H}` }}
      >
        {hasImage ? (
          <div className="absolute inset-0">
            <ImageSlot asset={vent.roofImage} label={vent.roofImageLabel} fit="cover" />
          </div>
        ) : (
          <RoofDrawing hotspot={spot} />
        )}
        <button
          type="button"
          data-testid="roof-vent"
          // Bez podpisu i poza kolejnością Tab: kratkę gracz ma znaleźć na obrazie (nieoceniane, bez podpowiedzi).
          tabIndex={-1}
          aria-hidden="true"
          onClick={(e) => {
            e.stopPropagation();
            onHit();
          }}
          className="absolute cursor-crosshair focus:outline-none"
          style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, height: `${spot.h}%` }}
        >
          {selected && <SelectedMark />}
        </button>

        <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-25" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.55) 100%)' }}
        />

        {/* HUD */}
        <div className="absolute top-2 left-3 flex items-center gap-2 text-xs font-black text-white pointer-events-none bg-black/50 px-2 py-1 rounded">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="tracking-wider">{vent.hud.cameraActive}</span>
          <span className="font-bold text-gray-200 hidden lg:inline">{videoLabel}</span>
        </div>
        <div className="absolute top-2 right-3 flex items-center gap-3 text-xs font-black pointer-events-none">
          <span className="flex items-center gap-1.5 bg-black/50 px-2 py-1 rounded text-white">
            <BatteryMedium size={16} style={{ color: accent }} />
            {vent.hud.batteryPercent}%
          </span>
          <span data-testid="roof-clock" className="bg-black/50 px-2 py-1 rounded text-white tabular-nums">
            {formatClock(seconds)}
          </span>
        </div>
      </div>
    </div>
  );
};
