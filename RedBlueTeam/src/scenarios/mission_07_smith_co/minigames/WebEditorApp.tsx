// //EDYTOR STRON WWW (Misja 7, etap web_project, D1): szablon systemu multipłatniczego z 6 polami BANK.
// Gracz przeciąga logotypy z puli do pól (silnik: useSlotBoard), zapisuje projekt; ocena D1 zależy od składu
// szablonu (6 banków z listy POODLE = ideal). Lista banków z zapisu trafia do `customState` (czyta ją //SCAM).
// Teksty wyłącznie z configu (stages.ts → webEditorConfig). Punktów nie liczy (silnik, poziom opcji).

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, FilePlus2, LayoutTemplate } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import { DragGhost } from '../../../engine/components/usePointerDrag';
import { sounds } from '../../../engine/audio/soundEffects';
import { submitDecision } from '../../../engine/core/report';
import { useShuffled } from '../../../engine/core/shuffle';
import { useSlotBoard } from '../../../engine/hooks/useSlotBoard';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import { BankLogoView } from './bankLogo';
import type { BankLogo, WebEditorConfig } from './types';

/** Ile ms widać ekran `PROJEKT ZAPISANY` przed zaliczeniem etapu. */
/** Ładowanie zapisu (ms). */
export const SAVE_LOAD_MS = 1500;

type Screen = 'menu' | 'menu_loading' | 'template' | 'saving' | 'saved';

export const WebEditorApp: React.FC<BlockProps<WebEditorConfig>> = ({ config: cfg, onDecision, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const rejectDecision = useMissionStore((s) => s.rejectDecision);

  const wasCompleted = !!stage?.completed;
  const [screen, setScreen] = useState<Screen>(wasCompleted ? 'saved' : 'menu');
  const [locked, setLocked] = useState(wasCompleted);

  const slotIds = useMemo(() => Array.from({ length: cfg.template.slotCount }, (_, i) => `slot_${i}`), [cfg.template.slotCount]);
  const pool = useShuffled(cfg.logos);
  const board = useSlotBoard<string>({ slotIds, locked });
  const { placement, selectedId, complete, drag, toggleSelect, handleSlotClick } = board;
  const logoById = (id: string | undefined): BankLogo | undefined => cfg.logos.find((l) => l.id === id);

  // Ekran PROJEKT ZAPISANY: po chwili zalicza etap (raz; zaliczony etap tylko pokazuje ten ekran).
  const completedRef = useRef(wasCompleted);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  useEffect(() => {
    if (screen !== 'saved' || completedRef.current) return;
    sounds.playSuccess();
  }, [screen]);

  // DALEJ na ekranie PROJEKT ZAPISANY: zalicza etap (zaliczony wcześniej — silnik tylko zamyka aplikację).
  const handleSavedNext = () => {
    sounds.playClick();
    completedRef.current = true;
    onCompleteRef.current();
  };

  const handleSave = () => {
    if (!complete || locked) return;
    const placed = slotIds.map((id) => logoById(placement[id])).filter((l): l is BankLogo => !!l);
    const match = placed.every((l) => l.popular) ? 'all_popular' : 'has_unpopular';
    const option = cfg.decision.options.find((o) => o.match === match);
    if (!option) return;
    sounds.playClick();
    const result = submitDecision(cfg.decision, option, { onDecision, rejectDecision });
    if (result === 'rejected') return;
    useMissionStore.getState().setCustomState(
      cfg.banksStateKey,
      placed.map((l) => l.bankId)
    );
    setLocked(true);
    setScreen('saving');
  };

  const task: string = (() => {
    switch (screen) {
      case 'menu':
      case 'menu_loading':
        return cfg.menu.task;
      case 'template':
      case 'saving':
        return cfg.template.task;
      case 'saved':
        return cfg.saved.task;
    }
  })();

  const draggedLogo = logoById(drag.draggedId ?? undefined);

  let body: React.ReactNode;
  switch (screen) {
    case 'menu': {
      const main = cfg.menu.items.find((i) => i.enabled);
      const others = cfg.menu.items.filter((i) => !i.enabled);
      body = (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5">
          <span className="text-sm font-black tracking-widest" style={{ color: accent }}>
            {cfg.menu.heading}
          </span>
          {main && (
            <button
              type="button"
              data-testid="web-editor-project"
              onClick={() => {
                sounds.playClick();
                setScreen('menu_loading');
              }}
              className="px-12 py-7 rounded-2xl border-2 flex flex-col items-center gap-3 font-black text-base sm:text-lg tracking-widest transition-all cursor-pointer hover:-translate-y-0.5"
              style={{ borderColor: accent, color: accent, backgroundColor: `${accent}14`, boxShadow: `0 0 24px ${accent}40` }}
            >
              <FilePlus2 size={40} />
              <span>{main.label}</span>
            </button>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            {others.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled
                className="px-5 py-2 rounded-lg border border-gray-700 text-xs sm:text-sm font-black tracking-widest text-gray-400 opacity-40 cursor-not-allowed"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      );
      break;
    }
    case 'menu_loading':
      body = (
        <div className="flex-1 min-h-0">
          <ModuleLoader accent={accent} label={cfg.menu.loadingLabel} durationMs={LOADER_MS} onDone={() => setScreen('template')} />
        </div>
      );
      break;
    case 'template':
      body = (
        <div className="flex-1 min-h-0 flex gap-3">
          {/* Makieta strony: 6 pól BANK (siatka 3×2) */}
          <section
            aria-label={cfg.template.heading}
            className="flex-1 min-w-0 min-h-0 flex flex-col rounded-xl border overflow-hidden"
            style={{ borderColor: `${accent}66` }}
          >
            <div className="shrink-0 px-3 py-1.5 bg-[#0d1624] border-b border-gray-800 flex items-center gap-2">
              <span className="flex gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-red-500/70" />
                <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                <span className="w-2 h-2 rounded-full bg-green-500/70" />
              </span>
              <span className="text-xs font-black tracking-wider text-gray-300">{cfg.template.heading}</span>
              <span className="ml-auto text-xs font-bold" style={{ color: accent }}>
                {`${board.onBoard.length}/${slotIds.length}`}
              </span>
            </div>
            <div className="flex-1 min-h-0 bg-slate-200 p-3 flex flex-col">
              <div className="flex-1 min-h-0 bg-white rounded-lg shadow-lg p-4 flex flex-col gap-3">
                <h3 className="shrink-0 text-center font-sans font-black text-base sm:text-xl tracking-widest text-slate-900">
                  {cfg.template.heading}
                </h3>
                <div className="flex-1 min-h-0 grid grid-cols-3 grid-rows-2 gap-3">
                  {slotIds.map((slotId) => {
                    const logo = logoById(placement[slotId]);
                    const isOver = drag.isOver(slotId);
                    const isTarget = !locked && (drag.isDropTarget(slotId) || !!selectedId);
                    return (
                      <div
                        key={slotId}
                        ref={drag.zoneRef(slotId)}
                        data-testid={`bank-slot-${slotId}`}
                        data-logo-id={logo?.id ?? ''}
                        role="button"
                        tabIndex={locked ? -1 : 0}
                        aria-label={logo ? `${cfg.template.slotLabel}: ${logo.name}` : cfg.template.slotLabel}
                        onClick={() => handleSlotClick(slotId)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSlotClick(slotId);
                          }
                        }}
                        className={`min-h-0 rounded-lg flex items-center justify-center transition-all ${
                          locked ? 'cursor-default' : 'cursor-pointer'
                        } ${
                          logo
                            ? `p-0.5 border-2 ${isOver ? 'border-emerald-500 bg-emerald-50' : isTarget ? 'border-dashed border-sky-400' : 'border-transparent hover:border-slate-300'}`
                            : `border-2 border-dashed text-sm font-black tracking-widest ${
                                isOver
                                  ? 'border-emerald-500 bg-emerald-50 text-slate-700'
                                  : isTarget
                                    ? 'border-sky-400 bg-sky-50 text-sky-700'
                                    : 'border-slate-300 bg-slate-50 text-slate-400'
                              }`
                        }`}
                      >
                        {logo ? <BankLogoView logo={logo} /> : <span>{cfg.template.slotLabel}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Panel edytora: instrukcja, pula logotypów, zapis */}
          <aside
            className="w-[19rem] sm:w-[22rem] shrink-0 min-h-0 flex flex-col gap-2 rounded-xl border p-3 bg-[#0a121d]"
            style={{ borderColor: `${accent}66` }}
          >
            <div className="shrink-0 space-y-1">
              <div className="text-xs font-black tracking-widest" style={{ color: accent }}>
                {cfg.panel.heading}
              </div>
              <p className="text-xs sm:text-sm font-bold text-white leading-snug">{cfg.panel.stepText}</p>
            </div>
            <div data-testid="bank-pool" className="flex-1 min-h-0 grid grid-cols-2 grid-rows-4 gap-2">
              {pool.map((logo) => {
                const isPlaced = board.isOnBoard(logo.id);
                const isSelected = selectedId === logo.id;
                if (isPlaced) {
                  return (
                    <div
                      key={logo.id}
                      data-testid={`bank-pool-${logo.id}`}
                      data-placed="true"
                      aria-hidden="true"
                      className="min-h-0 rounded-lg border-2 border-dashed border-gray-700"
                    />
                  );
                }
                const dragProps = drag.getDragProps(logo.id);
                return (
                  <div
                    key={logo.id}
                    data-testid={`bank-pool-${logo.id}`}
                    role="button"
                    tabIndex={locked ? -1 : 0}
                    aria-label={logo.name}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleSelect(logo.id);
                      }
                    }}
                    {...dragProps}
                    className={`min-h-0 rounded-lg border-2 p-0.5 bg-slate-100 transition-all ${
                      locked ? 'cursor-default opacity-60' : 'cursor-grab hover:-translate-y-0.5'
                    } ${drag.draggedId === logo.id ? 'opacity-40' : ''}`}
                    style={{
                      ...dragProps.style,
                      borderColor: isSelected ? accent : 'transparent',
                      boxShadow: isSelected ? `0 0 0 1px ${accent}, 0 0 16px ${accent}66` : undefined
                    }}
                  >
                    <BankLogoView logo={logo} />
                  </div>
                );
              })}
            </div>
            <ConfirmButton
              accent={accent}
              label={cfg.template.saveLabel}
              enabled={complete && !locked}
              onClick={handleSave}
              className="shrink-0 w-full"
            />
          </aside>

          <DragGhost dragging={drag.dragging}>
            {draggedLogo ? (
              <div className="w-40 h-14">
                <BankLogoView logo={draggedLogo} />
              </div>
            ) : null}
          </DragGhost>
        </div>
      );
      break;
    case 'saving':
      body = (
        <div className="flex-1 min-h-0">
          <ModuleLoader accent={accent} label={cfg.template.saveLabel} durationMs={SAVE_LOAD_MS} onDone={() => setScreen('saved')} />
        </div>
      );
      break;
    case 'saved':
      body = (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            data-testid="project-saved"
            className="max-w-2xl w-full rounded-2xl border-2 p-6 flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in-95 duration-300"
            style={{ borderColor: accent, backgroundColor: `${accent}12`, boxShadow: `0 0 30px ${accent}33` }}
          >
            <CheckCircle2 size={44} style={{ color: accent }} />
            <h3 className="text-xl font-black tracking-widest" style={{ color: accent }}>
              {cfg.saved.title}
            </h3>
            <p className="text-sm sm:text-base font-bold text-white leading-snug">{cfg.saved.text}</p>
            <ConfirmButton accent={accent} label={cfg.saved.nextLabel} onClick={handleSavedNext} className="mt-1 px-10" />
          </div>
        </div>
      );
      break;
  }

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={LayoutTemplate} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />
      {body}
    </div>
  );
};
