// Etap 2a — //ŁAMACZ HASEŁ (Misja 8, bez oceny):
//   adres MARKETING@VINCIPR.CLOUD na prawym monitorze (SideMonitor + TransferSource)
//   → przeniesienie w pole ADRES MAILOWY: (TransferTarget) → URUCHOM ŁAMANIE HASŁA
//   → animacja logów brute-force → SUKCES! ZŁAMANE HASŁO: VINCIPR123 (zapis do customState) → DALEJ → onComplete()

import React, { useEffect, useRef, useState } from 'react';
import { Check, Key, Loader2, Terminal } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import {
  TransferGhost,
  TransferSource,
  TransferTarget,
  useFieldTransfer
} from '../../../engine/components/TransferField';
import { sounds } from '../../../engine/audio/soundEffects';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { PasswordCrackerConfig } from './types';

const FIELD_ID = 'target_email' as const;
/** Czas między kolejnymi liniami logu brute-force (ms). */
export const CRACK_STEP_MS = 380;

export const PasswordCrackerApp: React.FC<BlockProps<PasswordCrackerConfig>> = ({
  config: cfg,
  onComplete,
  stage
}) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#ef4444';
  const setCustomState = useMissionStore((s) => s.setCustomState);
  const alreadyDone = !!stage?.completed;

  const [cracking, setCracking] = useState(false);
  const [logCount, setLogCount] = useState(alreadyDone ? cfg.logs.length : 0);
  const [cracked, setCracked] = useState(alreadyDone);
  const completedRef = useRef(false);

  const transfer = useFieldTransfer<typeof FIELD_ID>({
    active: alreadyDone || cracking || cracked ? [] : [FIELD_ID]
  });

  const emailPlaced = alreadyDone || transfer.isFilled(FIELD_ID);

  const logging = cracking && logCount < cfg.logs.length;
  useEffect(() => {
    if (!logging) return;
    const id = setInterval(() => {
      sounds.playKeypress();
      setLogCount((n) => Math.min(cfg.logs.length, n + 1));
    }, CRACK_STEP_MS);
    return () => clearInterval(id);
  }, [logging, cfg.logs.length]);

  useEffect(() => {
    if (!cracking || logCount < cfg.logs.length) return;
    sounds.playSuccess();
    setCracking(false);
    setCracked(true);
    setCustomState(cfg.crackedStateKey, cfg.crackedPassword);
  }, [cracking, logCount, cfg.logs.length, cfg.crackedStateKey, cfg.crackedPassword, setCustomState]);

  const startCrack = () => {
    if (!emailPlaced || cracking || cracked) return;
    sounds.playClick();
    setLogCount(0);
    setCracking(true);
  };

  const handleNext = () => {
    sounds.playClick();
    if (!completedRef.current) {
      completedRef.current = true;
    }
    onComplete();
  };

  const task = cracked
    ? cfg.tasks.done
    : cracking
      ? cfg.tasks.cracking
      : emailPlaced
        ? cfg.tasks.readyToCrack
        : cfg.tasks.dropEmail;

  const showSideSource = !emailPlaced && !cracking && !cracked;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={Key} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      <div className="flex-1 min-h-0 flex flex-col justify-center gap-3 max-w-3xl w-full mx-auto">
        <div className="rounded-xl border border-gray-800 bg-[#08101a] p-4 space-y-3 shrink-0">
          <TransferTarget
            transfer={transfer}
            id={FIELD_ID}
            label={cfg.targetField.label}
            value={cfg.targetEmail}
            placeholder={cfg.targetField.placeholder}
            interactive={!emailPlaced}
            testId="cracker-email-target"
          />

          {transfer.warning && (
            <div className="text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-400/40 rounded-lg px-3 py-2">
              {transfer.warning}
            </div>
          )}

          <div className="flex items-center justify-end">
            <ConfirmButton
              accent={accent}
              label={cfg.startLabel}
              enabled={emailPlaced && !cracking && !cracked}
              onClick={startCrack}
              icon={cracking ? <Loader2 size={15} className="animate-spin" /> : undefined}
              className="w-auto px-6"
            />
          </div>
        </div>

        <div
          data-testid="cracker-console"
          className="flex-1 min-h-0 rounded-xl border border-gray-800 bg-black/80 p-4 flex flex-col gap-2 overflow-hidden"
        >
          <div className="flex items-center gap-2 text-xs font-black tracking-widest text-gray-400 border-b border-gray-800 pb-2 shrink-0">
            <Terminal size={14} style={{ color: accent }} />
            <span>{cfg.subtitle}</span>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 text-xs sm:text-sm font-mono">
            {cfg.logs.slice(0, logCount).map((line, i) => (
              <div
                key={i}
                className={
                  i === cfg.logs.length - 1 && cracked
                    ? 'font-bold text-emerald-400'
                    : 'text-gray-300'
                }
              >
                {line}
              </div>
            ))}
          </div>

          {cracked && (
            <div
              data-testid="cracker-success"
              className="shrink-0 rounded-lg border border-emerald-500/50 bg-emerald-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3 animate-in fade-in duration-200"
            >
              <div className="flex items-center gap-2 text-emerald-400 font-black tracking-widest text-sm">
                <Check size={18} />
                <span>{cfg.successHeading}</span>
              </div>
              <div className="text-sm font-bold text-white">
                <span className="text-gray-400 mr-2">{cfg.passwordLabel}</span>
                <span data-testid="cracker-password" className="font-mono text-emerald-300 tracking-wider">
                  {cfg.crackedPassword}
                </span>
              </div>
            </div>
          )}
        </div>

        {cracked && (
          <div className="flex justify-end shrink-0">
            <ConfirmButton accent={accent} label={cfg.nextLabel} onClick={handleNext} className="w-auto px-8" />
          </div>
        )}
      </div>

      {showSideSource && (
        <SideMonitor>
          <SidePanel accent={accent} heading={cfg.sourcePanel.heading} sub={cfg.sourcePanel.sub}>
            <TransferSource
              transfer={transfer}
              id={FIELD_ID}
              label={cfg.sourcePanel.label}
              value={cfg.targetEmail}
              testId="cracker-email-source"
              accent="#fbbf24"
            />
          </SidePanel>
        </SideMonitor>
      )}

      <TransferGhost transfer={transfer} valueOf={() => cfg.targetEmail} />
    </div>
  );
};
