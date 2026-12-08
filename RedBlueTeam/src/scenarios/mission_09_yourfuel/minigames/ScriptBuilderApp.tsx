// //BAZA_WIRUSÓW (Misja 9, etap virus_script):
// 1. Wybór rodzaju pliku (D2: NIESTANDARDOWY vs MALWARE -> critical z failText).
// 2. Składanie skryptu niszczącego z 5 bloków (`CodeAssembler` z silnika), odsłaniające kod klasy DESTROYER 1:1 z VR.
// 3. Zabezpieczenie skryptu hasłem (pole zamaskowane kropkami, bez jawnego hasła).
// 4. Potwierdzenie + przycisk DALEJ -> onComplete().

import React, { useRef, useState } from 'react';
import { Bug, CheckCircle2, KeyRound, Save } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ChoiceCardGrid } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { ModuleLoader, LOADER_MS } from '../../../engine/components/ModuleLoader';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { CodeAssembler } from '../../../engine/blocks/CodeAssembler';
import { sounds } from '../../../engine/audio/soundEffects';
import { useShuffled } from '../../../engine/core/shuffle';
import { submitDecision } from '../../../engine/core/report';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { ScriptBuilderConfig } from './types';

type Screen = 'choose_type' | 'assemble' | 'saving' | 'password' | 'protecting' | 'done';

export const ScriptBuilderApp: React.FC<BlockProps<ScriptBuilderConfig>> = ({
  config: cfg,
  onDecision,
  onComplete,
  stage
}) => {
  const accent = '#ec4899';
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const wasCompleted = !!stage?.completed;

  const [screen, setScreen] = useState<Screen>(wasCompleted ? 'done' : 'choose_type');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [enabledIds, setEnabledIds] = useState<string[]>([]);
  const [passwordValue, setPasswordValue] = useState<string>(cfg.passwordStep.value);
  const [locked, setLocked] = useState(false);

  const options = useShuffled(cfg.fileChoice.options);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const selectedOption = cfg.fileChoice.options.find((o) => o.id === selectedId);

  const handleConfirmType = () => {
    if (!selectedOption || locked) return;
    if (submitDecision(cfg.fileChoice, selectedOption, { onDecision, rejectDecision }) === 'rejected') {
      setSelectedId(null);
      return;
    }
    sounds.playSuccess();
    if (selectedOption.tier === 'critical') {
      setLocked(true);
      return;
    }
    setScreen('assemble');
  };

  const handleAddBlock = (id: string) => {
    sounds.playKeypress();
    setEnabledIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleSaveScript = () => {
    sounds.playClick();
    setScreen('saving');
  };

  const handleProtect = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!passwordValue.trim()) return;
    sounds.playSuccess();
    setScreen('protecting');
  };

  const task =
    screen === 'choose_type'
      ? cfg.tasks.chooseType
      : screen === 'assemble'
      ? cfg.tasks.assemble
      : screen === 'password' || screen === 'saving' || screen === 'protecting'
      ? cfg.tasks.protect
      : cfg.tasks.done;

  const revealedCount = enabledIds.length;
  const revealedSegments = cfg.assembler.codeSegments.slice(0, revealedCount);

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      {(screen === 'saving' || screen === 'protecting') && (
        <SideMonitor>
          <div className="h-full" />
        </SideMonitor>
      )}

      <AppHeader icon={Bug} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      {screen === 'choose_type' && (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
          <div className="flex-1 min-h-0 flex flex-col justify-center gap-3">
            <h3 className="text-base sm:text-lg font-black tracking-wider text-white text-center">
              {cfg.fileChoice.heading}
            </h3>
            <ChoiceCardGrid
              accent={accent}
              columns={2}
              size="lg"
              label={cfg.fileChoice.question}
              options={options}
              selectedId={selectedId}
              onSelect={setSelectedId}
              decisionNum={cfg.fileChoice.decisionNum}
            />
          </div>
          <div className="flex justify-end shrink-0">
            <ConfirmButton
              accent={accent}
              label="DALEJ"
              enabled={!!selectedOption && !locked}
              onClick={handleConfirmType}
              className="w-auto px-8"
            />
          </div>
        </div>
      )}

      {screen === 'assemble' && (
        <div className="flex-1 min-h-0 flex flex-col">
          <CodeAssembler
            accent={accent}
            panelHeading={cfg.assembler.panelHeading}
            panelSub={cfg.assembler.panelSub}
            zoneLabel={cfg.assembler.zoneLabel}
            actionLabel={cfg.assembler.actionLabel}
            actionIcon={<Save size={15} />}
            editorHeading={cfg.assembler.editorHeading}
            counterLabel={cfg.assembler.counterLabel}
            blocks={cfg.assembler.blocks}
            enabledIds={enabledIds}
            onAddBlock={handleAddBlock}
            onAction={handleSaveScript}
            renderCode={(_, isDragging) => (
              <pre className="m-0 font-mono text-xs leading-relaxed whitespace-pre-wrap text-emerald-300">
                {revealedSegments.length > 0 ? (
                  revealedSegments.join('\n')
                ) : (
                  <span className="text-gray-500 italic">
                    {isDragging
                      ? '// Upuść część skryptu tutaj...'
                      : '// Przeciągnij kolejne części skryptu z prawego monitora, aby złożyć klasę DESTROYER...'}
                  </span>
                )}
              </pre>
            )}
          />
        </div>
      )}

      {(screen === 'saving' || screen === 'protecting') && (
        <div className="flex-1 min-h-0">
          <ModuleLoader
            accent={accent}
            label={screen === 'saving' ? cfg.passwordStep.loadingSave : cfg.passwordStep.loadingProtect}
            durationMs={LOADER_MS}
            onDone={() => setScreen(screen === 'saving' ? 'password' : 'done')}
          />
        </div>
      )}

      {screen === 'password' && (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <form
            onSubmit={handleProtect}
            className="w-full max-w-lg rounded-xl border-2 bg-[#08101a] p-6 space-y-5"
            style={{ borderColor: `${accent}66` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                style={{ borderColor: accent, backgroundColor: `${accent}20`, color: accent }}
              >
                <KeyRound size={20} />
              </div>
              <h3 className="text-base font-black tracking-wider text-white">{cfg.passwordStep.heading}</h3>
            </div>

            <div className="space-y-2">
              <label htmlFor="m9-script-pass" className="block text-xs font-bold tracking-wider text-gray-300">
                {cfg.passwordStep.label}
              </label>
              <input
                id="m9-script-pass"
                type="text"
                spellCheck={false}
                autoComplete="off"
                value={passwordValue}
                onChange={(e) => setPasswordValue(e.target.value)}
                placeholder={cfg.passwordStep.placeholder}
                className="w-full px-4 py-3 rounded-lg bg-black/70 border-2 border-gray-700 focus:border-[#ec4899] focus:outline-none text-base font-mono text-white tracking-widest"
              />
            </div>

            <ConfirmButton
              accent={accent}
              label={cfg.passwordStep.confirmLabel}
              enabled={passwordValue.trim().length > 0}
              onClick={() => handleProtect()}
              icon={<KeyRound size={16} />}
            />
          </form>
        </div>
      )}

      {screen === 'done' && (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-5 text-center animate-in fade-in duration-200">
          <div
            className="w-full max-w-2xl rounded-xl border-2 bg-[#08101a] p-6 flex flex-col items-center gap-4"
            style={{ borderColor: accent, boxShadow: `0 0 24px ${accent}33` }}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: `${accent}24`, color: accent }}>
              <CheckCircle2 size={32} />
            </div>
            <p className="text-base sm:text-lg font-black tracking-wider text-white leading-snug">{cfg.done.message}</p>
            <ConfirmButton
              accent={accent}
              label={cfg.done.nextLabel}
              onClick={() => {
                sounds.playClick();
                onCompleteRef.current();
              }}
              className="w-auto px-10"
            />
          </div>
        </div>
      )}
    </div>
  );
};
