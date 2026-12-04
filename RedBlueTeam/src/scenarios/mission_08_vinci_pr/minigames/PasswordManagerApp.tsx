// Etap 3a — //MENEDŻER HASEŁ (Misja 8, bez oceny):
//   Ekran 1: WPROWADŹ HASŁO, ABY OTRZYMAĆ DOSTĘP DO MENEDŻERA HASEŁ (klik w pole → wpisuje ***************) → ZALOGUJ → ModuleLoader
//   Ekran 2: lista 3 kont (HACKER123@CLOUD.COM, T.ANDERSON@VINCI-PR.CLOUD z przyciskiem UZUPEŁNIJ, K.A.MOSS@VPR.CLOUD)
//   → UZUPEŁNIJ (zapisuje customState) → DALEJ → onComplete()

import React, { useEffect, useState } from 'react';
import { Check, KeyRound, Lock, Mail } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import { sounds } from '../../../engine/audio/soundEffects';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { PasswordManagerConfig } from './types';

type Screen = 'master' | 'loading' | 'accounts';

export const PasswordManagerApp: React.FC<BlockProps<PasswordManagerConfig>> = ({
  config: cfg,
  onComplete,
  stage
}) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#f59e0b';
  const setCustomState = useMissionStore((s) => s.setCustomState);
  const alreadyDone = !!stage?.completed;

  const [screen, setScreen] = useState<Screen>(alreadyDone ? 'accounts' : 'master');
  const [typedLen, setTypedLen] = useState(alreadyDone ? cfg.masterMaskedValue.length : 0);
  const [typingMaster, setTypingMaster] = useState(false);
  const [filledAccount, setFilledAccount] = useState<string | null>(
    alreadyDone ? (cfg.accounts.find((a) => a.selectable)?.login ?? null) : null
  );

  const masterTyped = typedLen >= cfg.masterMaskedValue.length;

  useEffect(() => {
    if (!typingMaster || masterTyped) return;
    const id = setInterval(() => {
      sounds.playKeypress();
      setTypedLen((n) => {
        const next = Math.min(cfg.masterMaskedValue.length, n + 2);
        if (next >= cfg.masterMaskedValue.length) clearInterval(id);
        return next;
      });
    }, 45);
    return () => clearInterval(id);
  }, [typingMaster, masterTyped, cfg.masterMaskedValue.length]);

  const startMasterTyping = () => {
    if (typingMaster || masterTyped) return;
    sounds.playClick();
    setTypingMaster(true);
  };

  const handleMasterLogin = () => {
    if (!masterTyped) return;
    sounds.playSuccess();
    setScreen('loading');
  };

  const handleAutofill = (login: string) => {
    if (filledAccount) return;
    sounds.playSuccess();
    setFilledAccount(login);
    setCustomState(cfg.autofillStateKey, login);
  };

  const handleNext = () => {
    sounds.playClick();
    onComplete();
  };

  const task =
    screen === 'master'
      ? cfg.tasks.master
      : filledAccount
        ? cfg.tasks.done
        : cfg.tasks.accounts;

  if (screen === 'loading') {
    return (
      <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
        <AppHeader icon={Lock} accent={accent} title={cfg.title} subtitle={cfg.subtitle} />
        <div className="flex-1 min-h-0">
          <ModuleLoader
            accent={accent}
            label={cfg.loaderLabel}
            durationMs={LOADER_MS}
            onDone={() => setScreen('accounts')}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={Lock} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      {screen === 'master' ? (
        <div className="flex-1 min-h-0 flex flex-col justify-center max-w-xl w-full mx-auto">
          <div className="rounded-xl border border-gray-800 bg-[#08101a] p-6 space-y-5">
            <div className="flex items-center gap-3 text-white font-bold text-sm sm:text-base">
              <KeyRound size={22} style={{ color: accent }} className="shrink-0" />
              <span>{cfg.masterPrompt}</span>
            </div>

            <div
              role="button"
              tabIndex={0}
              data-testid="passmgr-master-field"
              onClick={startMasterTyping}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  startMasterTyping();
                }
              }}
              className="rounded-lg border-2 px-4 py-3 bg-[#060c14] cursor-pointer transition-colors"
              style={{ borderColor: masterTyped ? accent : `${accent}66` }}
            >
              <div className="text-xs font-black tracking-widest mb-1" style={{ color: accent }}>
                {cfg.masterPasswordLabel}
              </div>
              <div className="text-base font-mono font-bold text-white min-h-[1.5rem] flex items-center">
                {typedLen > 0 ? (
                  <span>{cfg.masterMaskedValue.slice(0, typedLen)}</span>
                ) : (
                  <span className="text-gray-400 text-sm">{cfg.masterPasswordPlaceholder}</span>
                )}
              </div>
            </div>

            <ConfirmButton
              accent={accent}
              label={cfg.loginButtonLabel}
              enabled={masterTyped}
              onClick={handleMasterLogin}
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-4 max-w-3xl w-full mx-auto">
          <div className="text-xs font-black tracking-widest uppercase text-gray-400">
            {cfg.accountsHeading}
          </div>

          <div className="flex flex-col gap-3">
            {cfg.accounts.map((acc) => {
              const isFilled = filledAccount === acc.login;
              return (
                <div
                  key={acc.id}
                  data-testid={`passmgr-account-${acc.id}`}
                  className="rounded-xl border-2 px-4 py-3.5 bg-[#08101a] flex flex-wrap items-center justify-between gap-3 transition-all"
                  style={{
                    borderColor: isFilled ? '#00ff66' : acc.selectable ? `${accent}88` : '#1f2937',
                    opacity: acc.selectable ? 1 : 0.72
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="p-2 rounded-lg border shrink-0"
                      style={{
                        borderColor: acc.selectable ? `${accent}55` : '#374151',
                        backgroundColor: '#0b1724',
                        color: acc.selectable ? accent : '#9ca3af'
                      }}
                    >
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-black tracking-widest text-gray-400">
                        {acc.service}
                      </div>
                      <div className="text-sm sm:text-base font-black text-white break-all">
                        <span className="text-gray-400 mr-1.5">{cfg.loginPrefix}</span>
                        {acc.login}
                      </div>
                      {acc.maskedPassword && (
                        <div className="text-xs font-bold text-gray-300">
                          <span className="text-gray-400 mr-1.5">{cfg.passwordPrefix}</span>
                          {acc.maskedPassword}
                        </div>
                      )}
                    </div>
                  </div>

                  {acc.selectable && (
                    <button
                      type="button"
                      data-testid={`passmgr-fill-${acc.id}`}
                      disabled={!!filledAccount}
                      onClick={() => handleAutofill(acc.login)}
                      className="px-4 py-2 rounded-lg font-black text-xs tracking-widest text-[#05090f] flex items-center gap-2 cursor-pointer disabled:cursor-default transition-all"
                      style={{
                        backgroundColor: isFilled ? '#00ff66' : accent,
                        opacity: filledAccount && !isFilled ? 0.5 : 1
                      }}
                    >
                      {isFilled && <Check size={14} />}
                      <span>{isFilled ? cfg.filledBadgeLabel : cfg.fillButtonLabel}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {filledAccount && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div
                data-testid="passmgr-filled-notice"
                className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-300"
              >
                <Check size={16} />
                <span>{cfg.filledNotice}</span>
              </div>
              <ConfirmButton accent={accent} label={cfg.nextLabel} onClick={handleNext} className="w-auto px-8" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
