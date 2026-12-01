// //EDYTOR STRON WWW (Misja 6, etapy 3 i 4) — dwa etapy w jednej aplikacji:
//   web_terms  (D2 układanka regulaminu, D3 co po akceptacji) → onComplete()
//   web_donate (strona zbiórki, bez oceny)                     → onComplete()
// Bieżący etap przychodzi w `stage` (pierwszy niezaliczony; `ready` = odblokowany mostkiem).
// Teksty wyłącznie z configu (stages.ts → webEditorConfig). Punktów nie liczy (silnik, poziom opcji).

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FilePlus2, FolderPlus, LayoutTemplate } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ChoiceCardGrid } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import { sounds } from '../../../engine/audio/soundEffects';
import { submitDecision } from '../../../engine/core/report';
import { useShuffled } from '../../../engine/core/shuffle';
import { useDecisionChoice, useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import { matchLayoutOption, type TermsPlacement } from './termsLogic';
import { TermsBuilder } from './termsBuilder';
import { DonateBuilder, donateTask } from './donateBuilder';
import type { WebEditorConfig } from './types';

/** Ile ms widać ekran `PROJEKTY ZAPISANE` przed zaliczeniem etapu 4. */
export const SAVED_SCREEN_MS = 2000;

type Screen = 'menu' | 'menu_loading' | 'terms' | 'terms_saving' | 'after_accept' | 'donate' | 'donate_saved';

export const WebEditorApp: React.FC<BlockProps<WebEditorConfig>> = ({ config: cfg, onDecision, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const d3Choice = useDecisionChoice(cfg.afterAccept.decision.decisionNum);

  const current = stage ?? { id: cfg.stageIds.terms, ready: true, completed: false };
  const onDonateStage = current.id === cfg.stageIds.donate;

  const [screen, setScreen] = useState<Screen>(() => (onDonateStage && current.completed ? 'donate_saved' : 'menu'));
  const [termsFinished, setTermsFinished] = useState(false);
  const [termsLocked, setTermsLocked] = useState(false);
  const [afterSelected, setAfterSelected] = useState<string | null>(null);
  const [afterLocked, setAfterLocked] = useState(false);
  const [donateDone, setDonateDone] = useState(0);
  const afterOptions = useShuffled(cfg.afterAccept.decision.options);

  const termsDone = termsFinished || onDonateStage || (current.id === cfg.stageIds.terms && current.completed);
  const donateReady = onDonateStage && current.ready;

  // Ekran PROJEKTY ZAPISANE: po chwili zalicza etap 4 (raz; zaliczony etap tylko pokazuje ten ekran).
  const completedRef = useRef(onDonateStage && current.completed);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  useEffect(() => {
    if (screen !== 'donate_saved' || completedRef.current) return;
    sounds.playSuccess();
    const timer = setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, SAVED_SCREEN_MS);
    return () => clearTimeout(timer);
  }, [screen]);

  const handleTermsSave = (placement: TermsPlacement) => {
    const option = matchLayoutOption(cfg.terms.decision.options, placement);
    if (!option || termsLocked) return;
    sounds.playClick();
    const result = submitDecision(cfg.terms.decision, option, { onDecision, rejectDecision });
    if (result === 'rejected') return;
    setTermsLocked(true);
    // Krytyczny wybór: ekran wykrycia pokazuje silnik; układanka zostaje zablokowana.
    if (option.tier === 'critical') return;
    setScreen('terms_saving');
  };

  const handleAfterConfirm = () => {
    const option = cfg.afterAccept.decision.options.find((o) => o.id === afterSelected);
    if (!option || afterLocked) return;
    const result = submitDecision(cfg.afterAccept.decision, option, { onDecision, rejectDecision });
    if (result === 'rejected') {
      // B2: mentor odrzucił — karta zablokowana (ChoiceCardGrid), gracz wybiera dalej.
      setAfterSelected(null);
      return;
    }
    setAfterLocked(true);
    if (option.tier === 'critical') return;
    sounds.playSuccess();
    setTermsFinished(true);
    setScreen('menu');
    onComplete();
  };

  const task: string = (() => {
    switch (screen) {
      case 'menu':
        return !termsDone ? cfg.menu.task : donateReady ? cfg.menu.addTask : cfg.menu.waitingTask;
      case 'menu_loading':
        return termsDone ? cfg.menu.addTask : cfg.menu.task;
      case 'terms':
      case 'terms_saving':
        return cfg.terms.task;
      case 'after_accept':
        return cfg.afterAccept.task;
      case 'donate':
        return donateTask(cfg.donate, donateDone);
      case 'donate_saved':
        return cfg.donate.savedTask;
    }
  })();

  const savedText = (d3Choice?.optionId && cfg.donate.savedText[d3Choice.optionId]) || cfg.donate.savedFallback;

  let body: React.ReactNode;
  switch (screen) {
    case 'menu': {
      const enabled = !termsDone || donateReady;
      const Icon = termsDone ? FolderPlus : FilePlus2;
      body = (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5">
          <span className="text-sm font-black tracking-widest" style={{ color: accent }}>
            {cfg.menu.heading}
          </span>
          <button
            type="button"
            data-testid="web-editor-project"
            disabled={!enabled}
            onClick={() => {
              if (!enabled) return;
              sounds.playClick();
              setScreen('menu_loading');
            }}
            className="px-12 py-7 rounded-2xl border-2 flex flex-col items-center gap-3 font-black text-base sm:text-lg tracking-widest transition-all enabled:cursor-pointer enabled:hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:border-gray-700 disabled:text-gray-400"
            style={
              enabled
                ? { borderColor: accent, color: accent, backgroundColor: `${accent}14`, boxShadow: `0 0 24px ${accent}40` }
                : undefined
            }
          >
            <Icon size={40} />
            <span>{termsDone ? cfg.menu.addProjectLabel : cfg.menu.newProjectLabel}</span>
          </button>
        </div>
      );
      break;
    }
    case 'menu_loading':
      body = (
        <div className="flex-1 min-h-0">
          <ModuleLoader
            accent={accent}
            label={cfg.menu.loadingLabel}
            durationMs={LOADER_MS}
            onDone={() => setScreen(termsDone ? 'donate' : 'terms')}
          />
        </div>
      );
      break;
    case 'terms':
      body = <TermsBuilder cfg={cfg.terms} accent={accent} locked={termsLocked} onSave={handleTermsSave} />;
      break;
    case 'terms_saving':
      body = (
        <div className="flex-1 min-h-0">
          <ModuleLoader
            accent={accent}
            label={cfg.terms.savingLabel}
            durationMs={LOADER_MS}
            onDone={() => setScreen('after_accept')}
          />
        </div>
      );
      break;
    case 'after_accept':
      body = (
        <div className="flex-1 min-h-0 flex flex-col gap-2">
          <p className="shrink-0 text-xs sm:text-sm font-bold leading-snug">
            <span style={{ color: accent }}>{cfg.terms.heading}</span>
            <span className="text-gray-500"> — </span>
            <span className="text-white">{cfg.afterAccept.stepText}</span>
          </p>
          <ChoiceCardGrid
            accent={accent}
            options={afterOptions}
            selectedId={afterSelected}
            onSelect={(id) => {
              if (afterLocked) return;
              sounds.playClick();
              setAfterSelected(id);
            }}
            decisionNum={cfg.afterAccept.decision.decisionNum}
            columns={3}
            className="my-auto shrink-0"
          />
          <div className="shrink-0 flex justify-end">
            <ConfirmButton
              accent={accent}
              label={cfg.afterAccept.confirmLabel}
              enabled={!!afterSelected && !afterLocked}
              onClick={handleAfterConfirm}
              className="w-auto px-8"
            />
          </div>
        </div>
      );
      break;
    case 'donate':
      body = (
        <DonateBuilder
          cfg={cfg.donate}
          accent={accent}
          done={donateDone}
          setDone={setDonateDone}
          onSaved={() => setScreen('donate_saved')}
        />
      );
      break;
    case 'donate_saved':
      body = (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            data-testid="donate-saved"
            className="max-w-2xl w-full rounded-2xl border-2 p-6 flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in-95 duration-300"
            style={{ borderColor: accent, backgroundColor: `${accent}12`, boxShadow: `0 0 30px ${accent}33` }}
          >
            <CheckCircle2 size={44} style={{ color: accent }} />
            <h3 className="text-xl font-black tracking-widest" style={{ color: accent }}>
              {cfg.donate.savedTitle}
            </h3>
            <p className="text-sm sm:text-base font-bold text-white leading-snug">{savedText}</p>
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
