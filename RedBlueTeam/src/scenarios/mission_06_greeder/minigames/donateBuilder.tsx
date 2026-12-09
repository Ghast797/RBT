// Etap 4 (bez oceny): strona do wpłacania datków w //EDYTOR STRON WWW.
// Podgląd strony po lewej, kroki po kolei po prawej. Po każdym kroku krótkie ładowanie
// i wyraźna zmiana podglądu: 1 treść i przycisk, 2 grafika + czerwona szata + zakładki, 3 konto odbiorcy.
// Krok 2 (grafika) gracz robi przeciągnięciem grafiki na podgląd (QA R3-03), pozostałe przyciskiem.

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_LONG_MS, LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import { sounds } from '../../../engine/audio/soundEffects';
import { DragGhost, usePointerDrag } from '../../../engine/components/usePointerDrag';
import { resolveAsset } from './siteAssets';
import { ImageSlot } from './ui';
import type { WebEditorConfig } from './types';

type DonateCfg = WebEditorConfig['donate'];
type Preview = DonateCfg['preview'];

/** Zastępnik grafiki wydarzenia, gdy właściciel nie wrzucił pliku: kieliszek czerwonego wina z sercem. */
const WineHeartDrawing: React.FC<{ label: string }> = ({ label }) => (
  <svg viewBox="0 0 100 120" role="img" aria-label={label} className="w-full h-full">
    <path d="M24 8 H76 Q80 46 50 64 Q20 46 24 8 Z" fill="rgba(255,255,255,0.12)" stroke="#fde2e4" strokeWidth="2.5" />
    <path d="M26.5 26 H73.5 Q71 48 50 61 Q29 48 26.5 26 Z" fill="#9f1239" />
    <path
      d="M50 54 C41 47 37 40 42 36 C45.5 33.5 49 35.5 50 38.5 C51 35.5 54.5 33.5 58 36 C63 40 59 47 50 54 Z"
      fill="#fecdd3"
    />
    <line x1="50" y1="64" x2="50" y2="100" stroke="#fde2e4" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="50" cy="104" rx="19" ry="5" fill="none" stroke="#fde2e4" strokeWidth="3" />
  </svg>
);

/** Podgląd strony zbiórki na poziomie `level` (0 = pusty szablon, 1–3 = po kolejnych krokach). */
/** Podgląd jako strefa upuszczenia grafiki (krok z `drag`). */
interface PreviewDrop {
  ref: (el: HTMLElement | null) => void;
  /** Grafika wybrana albo w trakcie przeciągania: podgląd czeka na upuszczenie. */
  active: boolean;
  over: boolean;
  label: string;
  onClick: () => void;
}

export const DonatePreview: React.FC<{
  preview: Preview;
  level: number;
  label: string;
  accent: string;
  drop?: PreviewDrop;
}> = ({ preview, level, label, accent, drop }) => {
  const red = level >= 2;
  const hasImageFile = !!resolveAsset(preview.image.group, preview.image.name);
  const fresh = 'animate-in fade-in zoom-in-95 duration-500';
  return (
    <section
      ref={drop?.ref}
      aria-label={label}
      data-testid="donate-preview"
      data-level={level}
      onClick={drop?.active ? drop.onClick : undefined}
      className={`relative min-h-0 flex flex-col rounded-xl border overflow-hidden transition-all ${drop?.active ? 'cursor-pointer' : ''}`}
      style={{
        borderColor: drop?.over ? accent : drop?.active ? `${accent}cc` : `${accent}66`,
        boxShadow: drop?.active ? `0 0 0 2px ${accent}${drop.over ? '' : '88'}, 0 0 24px ${accent}55` : undefined
      }}
    >
      {drop?.active && (
        <div
          className="absolute inset-x-0 bottom-3 z-10 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <span
            className="px-3 py-1.5 rounded-md text-xs font-black tracking-widest"
            style={{ backgroundColor: accent, color: '#05090f' }}
          >
            {drop.label}
          </span>
        </div>
      )}
      <div className="shrink-0 px-3 py-1.5 bg-[#0d1624] border-b border-gray-800 flex items-center gap-2">
        <span className="flex gap-1" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-red-500/70" />
          <span className="w-2 h-2 rounded-full bg-amber-400/70" />
          <span className="w-2 h-2 rounded-full bg-green-500/70" />
        </span>
        <span className="text-xs font-black tracking-wider text-gray-300">{label}</span>
        {preview.url && <span className="ml-auto text-xs font-bold text-gray-400 truncate">{preview.url}</span>}
      </div>

      <div
        data-testid="donate-page"
        data-theme={red ? 'red' : 'plain'}
        className={`flex-1 min-h-0 flex flex-col font-sans transition-all duration-700 ${
          red ? 'text-white' : 'bg-slate-100 text-slate-900'
        }`}
        style={
          red
            ? {
                background: 'linear-gradient(135deg, #4a081e 0%, #7a1433 52%, #290510 100%)'
              }
            : undefined
        }
      >
        {red && (
          <nav
            key="tabs"
            data-testid="donate-tabs"
            className={`shrink-0 flex items-center gap-1.5 px-4 pt-3 border-b border-amber-200/25 ${fresh}`}
          >
            {preview.tabs.map((tab, i) => (
              <span
                key={tab}
                className={`px-3.5 py-1.5 rounded-t-md text-xs font-black tracking-wider ${
                  i === 0
                    ? 'bg-amber-100 text-[#5c0a24] shadow-sm'
                    : 'bg-black/25 text-amber-100/80 border-t border-x border-amber-200/15'
                }`}
              >
                {tab}
              </span>
            ))}
          </nav>
        )}

        <div className={`flex-1 min-h-0 flex items-center gap-5 px-5 py-4`}>
          {level === 0 ? (
            <div data-testid="donate-empty" className="flex-1 flex flex-col gap-3" aria-hidden="true">
              <div className="h-6 w-3/4 rounded bg-slate-300" />
              <div className="h-4 w-1/2 rounded bg-slate-300" />
              <div className="h-3 w-full rounded bg-slate-200" />
              <div className="h-3 w-5/6 rounded bg-slate-200" />
              <div className="h-9 w-40 rounded bg-slate-300 mt-2" />
            </div>
          ) : (
            <>
              <div key="content" className={`flex-1 min-w-0 flex flex-col gap-2.5 ${level === 1 ? fresh : ''}`}>
                {red && (
                  <span className="inline-flex items-center self-start px-2.5 py-0.5 rounded-full text-xs font-black tracking-widest uppercase bg-amber-200/15 text-amber-200 border border-amber-200/30">
                    GALA CHARYTATYWNA · GRAND HOTEL
                  </span>
                )}
                <h3
                  className={`text-lg sm:text-xl font-black leading-tight tracking-wide ${
                    red ? 'text-amber-50' : 'text-slate-900'
                  }`}
                >
                  {preview.heading}
                </h3>
                <p className={`text-sm font-bold ${red ? 'text-amber-200/90' : 'text-slate-600'}`}>{preview.subtitle}</p>
                <p className={`text-xs sm:text-sm leading-relaxed ${red ? 'text-rose-100/90' : 'text-slate-700'}`}>
                  {preview.body}
                </p>
                <div className="pt-1.5 flex flex-col items-start gap-2">
                  <span
                    data-testid="donate-button"
                    className={`px-6 py-2.5 rounded-lg text-sm font-black tracking-wider shadow-lg ${
                      red
                        ? 'bg-gradient-to-r from-amber-200 to-amber-100 text-[#5c0a24] border border-amber-100'
                        : 'bg-slate-800 text-white'
                    }`}
                  >
                    {preview.donateButton}
                  </span>
                  {level >= 3 && (
                    <div
                      key="account"
                      data-testid="donate-account"
                      className={`px-3 py-1.5 rounded-md border flex flex-wrap items-center gap-x-2 text-xs ${fresh} ${
                        red ? 'border-amber-200/35 bg-black/30 text-amber-50' : 'border-slate-300 bg-white'
                      }`}
                    >
                      <span className="font-bold opacity-80">{preview.accountLabel}</span>
                      <span className="font-mono font-black tracking-wider">{preview.accountMasked}</span>
                    </div>
                  )}
                </div>
              </div>
              {red && (
                <div
                  key="image"
                  data-testid="donate-image"
                  className={`shrink-0 w-36 h-48 sm:w-40 sm:h-52 rounded-xl overflow-hidden border-2 border-amber-200/40 shadow-2xl bg-[#2a0511] ${fresh}`}
                >
                  {hasImageFile ? (
                    <ImageSlot asset={preview.image} label={preview.imageLabel} fit="cover" />
                  ) : (
                    <WineHeartDrawing label={preview.imageLabel} />
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

type Busy = { kind: 'step'; index: number } | { kind: 'save' } | null;

interface DonateBuilderProps {
  cfg: DonateCfg;
  accent: string;
  /** Liczba zrobionych kroków (stan w rodzicu, bo od niej zależy ZADANIE w nagłówku). */
  done: number;
  setDone: (n: number) => void;
  /** Projekt zapisany (po ładowaniu) — rodzic pokazuje ekran `savedTitle`. */
  onSaved: () => void;
}

/** Bieżące ZADANIE etapu 4 dla liczby zrobionych kroków. */
export const donateTask = (cfg: DonateCfg, done: number): string =>
  done < cfg.steps.length ? cfg.steps[done].task : cfg.saveTask;

export const DonateBuilder: React.FC<DonateBuilderProps> = ({
  cfg,
  accent,
  onSaved,
  done,
  setDone
}) => {
  const [busy, setBusy] = useState<Busy>(null);
  const [imageSelected, setImageSelected] = useState(false);
  const total = cfg.steps.length;
  const current = done < total ? cfg.steps[done] : null;
  const dragStep = !busy && current?.drag ? current.drag : null;
  const hasImageFile = !!resolveAsset(cfg.preview.image.group, cfg.preview.image.name);

  const startStep = () => {
    setImageSelected(false);
    setBusy({ kind: 'step', index: done });
  };

  // Krok z `drag`: grafikę przeciąga się na podgląd strony (albo klik grafiki, potem klik podglądu).
  const drag = usePointerDrag<'image'>({
    canDrag: () => !!dragStep,
    onDrop: () => {
      sounds.playSuccess();
      startStep();
    },
    onTap: () => {
      sounds.playClick();
      setImageSelected((v) => !v);
    }
  });

  return (
    <div className="flex-1 min-h-0 grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-3">
      <DonatePreview
        preview={cfg.preview}
        level={done}
        label={cfg.previewLabel}
        accent={accent}
        drop={
          dragStep
            ? {
                ref: drag.zoneRef('page'),
                active: imageSelected || drag.isDropTarget('page'),
                over: drag.isOver('page'),
                label: dragStep.dropLabel,
                onClick: () => {
                  if (!imageSelected) return;
                  sounds.playSuccess();
                  startStep();
                }
              }
            : undefined
        }
      />

      <section className="min-h-0 flex flex-col gap-2">
        {cfg.steps.slice(0, done).map((step) => (
          <div
            key={step.button}
            data-testid="donate-step-done"
            className="shrink-0 px-3 py-1.5 rounded-lg border border-gray-800 bg-[#08101a] flex items-center gap-2 text-xs font-bold text-gray-400"
          >
            <Check size={14} style={{ color: accent }} className="shrink-0" />
            <span className="truncate">{step.button}</span>
          </div>
        ))}

        <div
          className="flex-1 min-h-0 rounded-xl border-2 bg-[#08101a] p-3 flex flex-col justify-center gap-3"
          style={{ borderColor: `${accent}66` }}
        >
          {busy ? (
            <div className="h-36">
              <ModuleLoader
                accent={accent}
                label={busy.kind === 'step' ? cfg.steps[busy.index].loadingLabel : cfg.savingLabel}
                durationMs={busy.kind === 'step' ? LOADER_MS : LOADER_LONG_MS}
                onDone={() => {
                  if (busy.kind === 'step') {
                    setDone(busy.index + 1);
                    setBusy(null);
                  } else {
                    onSaved();
                  }
                }}
              />
            </div>
          ) : current && dragStep ? (
            <>
              <p className="text-sm font-bold text-white leading-snug">{current.text}</p>
              <div className="flex justify-center">
                <div
                  data-testid="donate-image-drag"
                  role="button"
                  tabIndex={0}
                  aria-label={dragStep.itemLabel}
                  aria-pressed={imageSelected}
                  {...drag.getDragProps('image')}
                  className={`w-36 rounded-xl border-2 p-2.5 flex flex-col items-center gap-2 cursor-grab transition-all ${
                    drag.draggedId === 'image' ? 'opacity-40' : ''
                  }`}
                  style={{
                    ...drag.getDragProps('image').style,
                    background: 'linear-gradient(145deg, #4a081e 0%, #290510 100%)',
                    borderColor: imageSelected ? accent : '#e8c589',
                    boxShadow: imageSelected ? `0 0 0 3px ${accent}, 0 0 24px ${accent}88` : `0 10px 24px -8px ${accent}66`
                  }}
                >
                  <div className="w-28 h-36 rounded-lg overflow-hidden border border-amber-200/35 pointer-events-none bg-[#20040d]">
                    {hasImageFile ? (
                      <ImageSlot asset={cfg.preview.image} label={cfg.preview.imageLabel} fit="cover" />
                    ) : (
                      <WineHeartDrawing label={cfg.preview.imageLabel} />
                    )}
                  </div>
                  <span className="text-xs font-black tracking-wider text-amber-100 text-center leading-tight">
                    {dragStep.itemLabel}
                  </span>
                </div>
              </div>
            </>
          ) : current ? (
            <>
              <p className="text-sm font-bold text-white leading-snug">{current.text}</p>
              <ConfirmButton
                accent={accent}
                label={current.button}
                onClick={() => {
                  sounds.playClick();
                  startStep();
                }}
              />
            </>
          ) : (
            <ConfirmButton
              accent={accent}
              label={cfg.saveLabel}
              onClick={() => {
                sounds.playClick();
                setBusy({ kind: 'save' });
              }}
            />
          )}
        </div>
      </section>
      <DragGhost dragging={drag.dragging}>{dragStep?.itemLabel}</DragGhost>
    </div>
  );
};
