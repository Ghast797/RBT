// //CHAT AI HAKERA (Misja 7, etap `ai_sms`, D2) — sekwencyjne pełne ekrany:
//   warning (brak VPN) → vpn_loading → vpn (klocek VpnRouter jako bramka) → prompt (D2) → generating → sms → copied
// `onComplete()` zamyka etap dopiero po skopiowaniu SMS-a; `onComplete` klocka VPN tylko przełącza ekran.
// Teksty wyłącznie z configu (stages.ts → aiHackerConfig). Punktów nie liczy (silnik, poziom opcji).
// Stan w zwykłym useState: AppHost trzyma aplikację zamontowaną, więc po zamknięciu i otwarciu wraca ten sam ekran.

import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Bot, Check, Copy, ShieldAlert, User } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ChoiceCardGrid } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import { VpnRouter } from '../../../engine/blocks/VpnRouter';
import { sounds } from '../../../engine/audio/soundEffects';
import { submitDecision } from '../../../engine/core/report';
import { useShuffled } from '../../../engine/core/shuffle';
import { useDecisionChoice, useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { AiHackerConfig } from './types';

/** „Pisanie” odpowiedzi przez AI. */
export const AI_TYPING_MS = 1800;

type Screen = 'warning' | 'vpn_loading' | 'vpn' | 'prompt' | 'generating' | 'sms' | 'copied';

const isLink = (paragraph: string) => /^https?:\/\//i.test(paragraph.trim());

const Bubble: React.FC<{
  side: 'ai' | 'player';
  accent: string;
  testId?: string;
  children: React.ReactNode;
}> = ({ side, accent, testId, children }) => {
  const ai = side === 'ai';
  const Icon = ai ? Bot : User;
  return (
    <div className={`flex items-start gap-2 ${ai ? '' : 'flex-row-reverse'}`}>
      <span
        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center border-2"
        style={{ borderColor: ai ? accent : '#6b7280', color: ai ? accent : '#d1d5db' }}
        aria-hidden="true"
      >
        <Icon size={16} />
      </span>
      <div
        data-testid={testId}
        className={`max-w-[85%] rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-bold leading-snug text-white animate-in fade-in duration-200 ${
          ai ? 'rounded-tl-none' : 'rounded-tr-none'
        }`}
        style={{
          borderColor: ai ? `${accent}77` : '#4b5563',
          backgroundColor: ai ? `${accent}12` : '#111a26'
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const AiHackerApp: React.FC<BlockProps<AiHackerConfig>> = ({ config: cfg, onDecision, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const savedChoice = useDecisionChoice(cfg.decision.decisionNum);

  const alreadyDone = !!stage?.completed;
  const [screen, setScreen] = useState<Screen>(alreadyDone ? 'copied' : 'warning');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [promptId, setPromptId] = useState<string | null>(null);
  const options = useShuffled(cfg.decision.options);

  // Zaliczony etap: aplikacja pokazuje ostatni ekran; `onComplete` nie leci drugi raz.
  const completedRef = useRef(alreadyDone);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (screen !== 'generating') return;
    const t = setTimeout(() => setScreen('sms'), AI_TYPING_MS);
    return () => clearTimeout(t);
  }, [screen]);

  useEffect(() => {
    if (screen !== 'copied' || completedRef.current) return;
    sounds.playSuccess();
  }, [screen]);

  // DALEJ po skopiowaniu SMS-a: zalicza etap (zaliczony wcześniej — silnik tylko zamyka aplikację).
  const handleCopiedNext = () => {
    sounds.playClick();
    completedRef.current = true;
    onCompleteRef.current();
  };

  const handleConfirm = () => {
    const option = cfg.decision.options.find((o) => o.id === selectedId);
    if (!option) return;
    sounds.playClick();
    const result = submitDecision(cfg.decision, option, { onDecision, rejectDecision });
    if (result === 'rejected') {
      // B2: mentor odrzucił — zostajesz na ekranie wyboru, karta zablokowana (ChoiceCardGrid).
      setSelectedId(null);
      return;
    }
    // Krytyczny wybór: ekran wykrycia pokazuje silnik.
    if (option.tier === 'critical') return;
    setPromptId(option.id);
    setScreen('generating');
  };

  const promptLabel =
    cfg.decision.options.find((o) => o.id === (promptId ?? savedChoice?.optionId))?.label ?? '';

  const task: string = (() => {
    switch (screen) {
      case 'warning':
        return cfg.vpnWarning.task;
      case 'vpn_loading':
        return cfg.vpn.task ?? '';
      case 'prompt':
      case 'generating':
        return cfg.ai.task;
      case 'sms':
        return cfg.sms.task;
      case 'copied':
        return cfg.sms.doneTask;
      default:
        return '';
    }
  })();

  // Ekran VPN ma własny nagłówek (klocek), więc nie dublujemy AppHeader.
  if (screen === 'vpn') {
    return (
      <div className="h-full min-h-0 overflow-hidden">
        <VpnRouter config={cfg.vpn} onDecision={onDecision} onComplete={() => setScreen('prompt')} />
      </div>
    );
  }

  let body: React.ReactNode;
  switch (screen) {
    case 'warning':
      body = (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            data-testid="ai-vpn-warning"
            className="w-full max-w-3xl rounded-2xl border-2 p-8 flex flex-col items-center text-center gap-6"
            style={{ borderColor: '#ff3366', backgroundColor: '#ff336614', boxShadow: '0 0 30px #ff336644' }}
          >
            <AlertTriangle size={56} className="text-red-400 animate-pulse" />
            <p className="text-lg sm:text-xl font-black tracking-widest text-white leading-snug">{cfg.vpnWarning.text}</p>
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setScreen('vpn_loading');
              }}
              className="px-12 py-4 rounded-xl font-black text-base sm:text-lg tracking-widest text-[#05090f] cursor-pointer active:scale-95 hover:-translate-y-0.5 transition-all"
              style={{ backgroundColor: accent, boxShadow: `0 0 24px ${accent}88` }}
            >
              <span className="inline-flex items-center gap-3">
                <ShieldAlert size={22} />
                {cfg.vpnWarning.buttonLabel}
              </span>
            </button>
          </div>
        </div>
      );
      break;
    case 'vpn_loading':
      body = (
        <div className="flex-1 min-h-0">
          <ModuleLoader accent={accent} label={cfg.vpn.title} durationMs={LOADER_MS} onDone={() => setScreen('vpn')} />
        </div>
      );
      break;
    case 'prompt':
      body = (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
          <div className="shrink-0 text-xs font-black tracking-widest" style={{ color: accent }}>
            {cfg.ai.heading}
          </div>
          <Bubble side="ai" accent={accent} testId="ai-greeting">
            {cfg.ai.greeting}
          </Bubble>
          <ChoiceCardGrid
            accent={accent}
            options={options}
            selectedId={selectedId}
            onSelect={(id) => {
              sounds.playClick();
              setSelectedId(id);
            }}
            decisionNum={cfg.decision.decisionNum}
            columns={2}
            className="my-auto shrink-0"
          />
          <div className="shrink-0 flex justify-end">
            <ConfirmButton
              accent={accent}
              label={cfg.ai.confirmLabel}
              enabled={!!selectedId}
              onClick={handleConfirm}
              className="w-auto px-8"
            />
          </div>
        </div>
      );
      break;
    case 'generating':
    case 'sms':
    case 'copied':
      body = (
        <div className="flex-1 min-h-0 flex flex-col gap-3">
          <div className="shrink-0 text-xs font-black tracking-widest" style={{ color: accent }}>
            {cfg.ai.heading}
          </div>
          <Bubble side="player" accent={accent} testId="ai-player-prompt">
            {promptLabel}
          </Bubble>
          {screen === 'generating' ? (
            <Bubble side="ai" accent={accent} testId="ai-typing">
              <span className="inline-flex items-center gap-1.5 h-4" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full animate-bounce"
                    style={{ backgroundColor: accent, animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </span>
            </Bubble>
          ) : (
            <>
              <Bubble side="ai" accent={accent} testId="ai-sms">
                <div className="flex flex-col gap-2">
                  {cfg.sms.paragraphs.map((p) =>
                    isLink(p) ? (
                      <span
                        key={p}
                        className="font-black underline break-all"
                        style={{ color: '#38bdf8', textDecorationColor: '#38bdf8' }}
                      >
                        {p}
                      </span>
                    ) : (
                      <p key={p}>{p}</p>
                    )
                  )}
                </div>
              </Bubble>
              <div className="shrink-0 flex justify-end items-center min-h-[2.5rem]">
                {screen === 'copied' ? (
                  <div className="flex items-center gap-3">
                    <span
                      data-testid="ai-copied"
                      className="w-10 h-10 rounded-full flex items-center justify-center animate-in zoom-in duration-200"
                      style={{ backgroundColor: accent, boxShadow: `0 0 16px ${accent}88` }}
                    >
                      <Check size={24} className="text-[#05090f]" />
                    </span>
                    <ConfirmButton accent={accent} label={cfg.sms.nextLabel} onClick={handleCopiedNext} className="w-auto px-8" />
                  </div>
                ) : (
                  <ConfirmButton
                    accent={accent}
                    label={cfg.sms.copyLabel}
                    onClick={() => {
                      sounds.playClick();
                      setScreen('copied');
                    }}
                    icon={<Copy size={15} />}
                    className="w-auto px-8"
                  />
                )}
              </div>
            </>
          )}
        </div>
      );
      break;
  }

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={Bot} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />
      {body}
    </div>
  );
};
