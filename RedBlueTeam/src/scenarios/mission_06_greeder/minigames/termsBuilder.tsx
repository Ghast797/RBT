// Etap 3, krok 1 (D2): układanka strony regulaminu sieci Wi-Fi w //EDYTOR STRON WWW.
// Makieta (4 pola od góry) na dużym ekranie, pula 6 elementów (losowa kolejność) na prawym monitorze
// (`SideMonitor`), żeby długa treść regulaminu mieściła się bez przewijania przy 1366×768.
// Przeciąganie (usePointerDrag) albo klik elementu, potem klik pola. Zła kategoria = odbicie bez kary.
// Ocena (D2) zapada w WebEditorApp przy ZAPISZ — tu tylko ułożenie.

import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Wifi } from 'lucide-react';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import { DragGhost, usePointerDrag } from '../../../engine/components/usePointerDrag';
import { sounds } from '../../../engine/audio/soundEffects';
import { useShuffled } from '../../../engine/core/shuffle';
import {
  clearSlot,
  isPlacementComplete,
  placeElement,
  placedIds,
  type TermsPlacement
} from './termsLogic';
import type { TermsElement, TermsSlotId, WebEditorConfig } from './types';

const BOUNCE_MS = 1100;

/** Kolor elementów „strony” (przyciski, ikony) — neutralny niebieski typowej strony logowania do Wi-Fi. */
const PAGE_BLUE = '#2563eb';

/** Minimalna wysokość pustego pola makiety (pole ma wysokość elementu, który do niego pasuje). */
const SLOT_MIN_H: Record<TermsSlotId, string> = {
  icon: 'min-h-[4rem]',
  title: 'min-h-[2.75rem]',
  body: 'min-h-[6.5rem]',
  button: 'min-h-[3rem]'
};

/** Element tak, jak wygląda na stronie (makieta) albo w puli (z podpisem ikony). */
export const TermsElementView: React.FC<{ element: TermsElement; variant: 'page' | 'pool' }> = ({ element, variant }) => {
  const page = variant === 'page';
  switch (element.slot) {
    case 'icon': {
      const Icon = element.icon === 'chat' ? MessageCircle : Wifi;
      return (
        <div className="flex flex-col items-center justify-center gap-1">
          <span
            className={`rounded-full flex items-center justify-center text-white ${page ? 'w-12 h-12' : 'w-10 h-10'}`}
            style={{ backgroundColor: PAGE_BLUE }}
            role="img"
            aria-label={element.label}
          >
            <Icon size={page ? 26 : 22} strokeWidth={2.5} />
          </span>
          {!page && <span className="text-xs font-bold text-slate-600 text-center leading-tight">{element.label}</span>}
        </div>
      );
    }
    case 'title':
      return (
        <div
          className={`font-sans font-black text-slate-900 text-center leading-tight tracking-wide ${
            page ? 'text-base sm:text-lg' : 'text-sm'
          }`}
        >
          {element.label}
        </div>
      );
    case 'body':
      return (
        <ol className="font-sans text-xs text-slate-700 leading-snug space-y-1 text-left">
          {(element.lines ?? [element.label]).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
      );
    case 'button':
      return (
        <div className="flex justify-center">
          <span
            className="px-8 py-1.5 rounded-md font-sans font-black text-sm tracking-wider text-white shadow"
            style={{ backgroundColor: PAGE_BLUE }}
          >
            {element.label}
          </span>
        </div>
      );
  }
};

interface TermsBuilderProps {
  cfg: WebEditorConfig['terms'];
  accent: string;
  /** Po zapisie (decyzja zgłoszona) układanka jest zablokowana. */
  locked: boolean;
  onSave: (placement: TermsPlacement) => void;
}

export const TermsBuilder: React.FC<TermsBuilderProps> = ({ cfg, accent, locked, onSave }) => {
  const pool = useShuffled(cfg.elements);
  const [placement, setPlacement] = useState<TermsPlacement>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [bounceSlot, setBounceSlot] = useState<TermsSlotId | null>(null);
  const [warning, setWarning] = useState(false);
  const bounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (bounceTimer.current) clearTimeout(bounceTimer.current);
    },
    []
  );

  const onPage = placedIds(placement);
  const complete = isPlacementComplete(placement, cfg.slots);
  const byId = (id: string | undefined) => cfg.elements.find((e) => e.id === id);

  const bounce = (slotId: TermsSlotId) => {
    sounds.playError();
    setBounceSlot(slotId);
    setWarning(true);
    if (bounceTimer.current) clearTimeout(bounceTimer.current);
    bounceTimer.current = setTimeout(() => {
      setBounceSlot(null);
      setWarning(false);
    }, BOUNCE_MS);
  };

  const tryPlace = (elementId: string, slotId: TermsSlotId) => {
    if (locked) return;
    const result = placeElement(placement, cfg.elements, elementId, slotId);
    if (!result.ok) {
      bounce(slotId);
      return;
    }
    if (isPlacementComplete(result.placement, cfg.slots)) sounds.playSuccess();
    else sounds.playClick();
    setPlacement(result.placement);
    setSelectedId(null);
    setWarning(false);
    setBounceSlot(null);
  };

  const toggleSelect = (id: string) => {
    if (locked || onPage.includes(id)) return;
    sounds.playClick();
    setWarning(false);
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const drag = usePointerDrag<string>({
    onDrop: ({ itemId, zoneId }) => tryPlace(itemId, zoneId as TermsSlotId),
    onTap: toggleSelect,
    canDrag: (id) => !locked && !onPage.includes(id)
  });

  const handleSlotClick = (slotId: TermsSlotId) => {
    if (locked) return;
    if (selectedId) {
      tryPlace(selectedId, slotId);
      return;
    }
    // Klik w element na makiecie bez zaznaczenia: element wraca do puli.
    if (placement[slotId]) {
      sounds.playClick();
      setPlacement((prev) => clearSlot(prev, slotId));
    }
  };

  const draggedElement = byId(drag.draggedId ?? undefined);

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-2">
      <p className="shrink-0 text-xs sm:text-sm font-bold leading-snug">
        <span style={{ color: accent }}>{cfg.heading}</span>
        <span className="text-gray-500"> — </span>
        <span className="text-white">{cfg.stepText}</span>
      </p>

      <div className="flex-1 min-h-0 flex flex-col">
        {/* Makieta strony regulaminu (duży ekran) */}
        <section
          aria-label={cfg.mockupLabel}
          className="flex-1 min-h-0 flex flex-col rounded-xl border overflow-hidden"
          style={{ borderColor: `${accent}66` }}
        >
          <div className="shrink-0 px-3 py-1.5 bg-[#0d1624] border-b border-gray-800 flex items-center gap-2">
            <span className="flex gap-1" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-red-500/70" />
              <span className="w-2 h-2 rounded-full bg-amber-400/70" />
              <span className="w-2 h-2 rounded-full bg-green-500/70" />
            </span>
            <span className="text-xs font-black tracking-wider text-gray-300">{cfg.mockupLabel}</span>
            <span className="ml-auto text-xs font-bold" style={{ color: accent }}>
              {`${onPage.length}/${cfg.slots.length}`}
            </span>
          </div>
          <div className="flex-1 min-h-0 bg-slate-200 p-2 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-3 flex flex-col gap-1.5">
              {cfg.slots.map((slot) => {
                const element = byId(placement[slot.id]);
                const isBouncing = bounceSlot === slot.id;
                const isOver = drag.isOver(slot.id);
                const isTarget = !locked && (drag.isDropTarget(slot.id) || !!selectedId);
                return (
                  <div
                    key={slot.id}
                    ref={drag.zoneRef(slot.id)}
                    data-testid={`terms-slot-${slot.id}`}
                    data-element-id={element?.id ?? ''}
                    role="button"
                    tabIndex={locked ? -1 : 0}
                    aria-label={element ? `${slot.label}: ${element.label}` : slot.label}
                    onClick={() => handleSlotClick(slot.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSlotClick(slot.id);
                      }
                    }}
                    className={`${SLOT_MIN_H[slot.id]} rounded-lg flex flex-col justify-center transition-all ${
                      locked ? 'cursor-default' : 'cursor-pointer'
                    } ${
                      element
                        ? `px-2 py-1.5 border-2 ${
                            isBouncing
                              ? 'border-red-500 bg-red-50 animate-pulse'
                              : isOver
                                ? 'border-[var(--acc)] bg-emerald-50'
                                : isTarget
                                  ? 'border-dashed border-sky-400'
                                  : 'border-transparent hover:border-slate-300'
                          }`
                        : `px-3 py-2 border-2 border-dashed items-center text-center ${
                            isBouncing
                              ? 'border-red-500 bg-red-50 text-red-600 animate-pulse'
                              : isOver
                                ? 'border-[var(--acc)] bg-emerald-50 text-slate-700'
                                : isTarget
                                  ? 'border-sky-400 bg-sky-50 text-sky-700'
                                  : 'border-slate-300 bg-slate-50 text-slate-400'
                          }`
                    }`}
                    style={{ ['--acc' as string]: accent }}
                  >
                    {element ? (
                      <TermsElementView element={element} variant="page" />
                    ) : (
                      <span className="text-xs font-bold tracking-widest">{slot.label}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <div className="shrink-0 flex items-center gap-3 min-h-[2.5rem]">
        <div className="flex-1 min-w-0">
          {warning && (
            <div
              role="alert"
              className="inline-block px-3 py-1.5 rounded-lg border border-red-500/60 bg-red-950/40 text-xs font-bold text-red-200"
            >
              {cfg.wrongDropHint}
            </div>
          )}
        </div>
        <ConfirmButton
          accent={accent}
          label={cfg.saveLabel}
          enabled={complete && !locked}
          onClick={() => {
            if (!complete || locked) return;
            onSave(placement);
          }}
          className="w-auto px-8"
        />
      </div>

      {/* Pula elementów na prawym monitorze (losowa kolejność, pozycje stałe — wstawiony element zostawia puste miejsce) */}
      <SideMonitor>
        <SidePanel accent={accent} heading={cfg.poolLabel}>
          <div data-testid="terms-pool" className="grid grid-cols-2 grid-flow-row-dense auto-rows-min gap-2">
            {pool.map((element) => {
              const isPlaced = onPage.includes(element.id);
              const isSelected = selectedId === element.id;
              const span = element.slot === 'body' ? 'col-span-2' : '';
              if (isPlaced) {
                return (
                  <div
                    key={element.id}
                    data-testid={`terms-pool-${element.id}`}
                    data-placed="true"
                    aria-hidden="true"
                    className={`${span} rounded-lg border-2 border-dashed border-gray-700 p-2`}
                  >
                    <div className="invisible">
                      <TermsElementView element={element} variant="pool" />
                    </div>
                  </div>
                );
              }
              const dragProps = drag.getDragProps(element.id);
              return (
                <div
                  key={element.id}
                  data-testid={`terms-pool-${element.id}`}
                  role="button"
                  tabIndex={locked ? -1 : 0}
                  aria-label={element.label}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleSelect(element.id);
                    }
                  }}
                  {...dragProps}
                  className={`${span} rounded-lg border-2 bg-slate-100 p-2 flex flex-col justify-center transition-all ${
                    locked ? 'cursor-default opacity-60' : 'cursor-grab hover:-translate-y-0.5'
                  } ${drag.draggedId === element.id ? 'opacity-40' : ''}`}
                  style={{
                    ...dragProps.style,
                    borderColor: isSelected ? accent : 'transparent',
                    boxShadow: isSelected ? `0 0 0 1px ${accent}, 0 0 16px ${accent}66` : undefined
                  }}
                >
                  <TermsElementView element={element} variant="pool" />
                </div>
              );
            })}
          </div>
        </SidePanel>
      </SideMonitor>

      <DragGhost dragging={drag.dragging}>
        {draggedElement ? <TermsElementView element={draggedElement} variant="pool" /> : null}
      </DragGhost>
    </div>
  );
};
