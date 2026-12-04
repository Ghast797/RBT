import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, CheckCircle2, Cpu } from 'lucide-react';
import { useShuffled } from '../../../engine/core/shuffle';
import { sounds } from '../../../engine/audio/soundEffects';
import { ModuleLoader } from '../../../engine/components/ModuleLoader';
import { AppHeader } from '../../../engine/components/AppHeader';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { CodeAssembler } from '../../../engine/blocks/CodeAssembler';
import type { BlockProps } from '../../../engine/types/mission';
import { submitDecision } from '../../../engine/core/report';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { WormBuilderConfig } from './types';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { InfoCard, NameCards } from './ui';

type Screen = 'virus_select' | 'code_edit' | 'compiling' | 'ready';

/** Jak długo gracz widzi komunikat o gotowym wirusie, zanim etap zakończy się sam. */
const READY_MS = 1400;

export const WormBuilderApp: React.FC<BlockProps<WormBuilderConfig>> = ({
  config,
  onDecision,
  onComplete
}) => {
  // Akcent = kolor kafelka //BAZA_WIRUSÓW na pulpicie (jak w Misji 1).
  const accent = '#ec4899';

  const [screen, setScreen] = useState<Screen>('virus_select');
  const [selectedVirusId, setSelectedVirusId] = useState<string | null>(null);
  const [enabledInstructions, setEnabledInstructions] = useState<string[]>([]);

  const virusOptions = useShuffled(config.virus.options);
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const selectedVirus = config.virus.options.find((o) => o.id === selectedVirusId);

  // Krok bez decyzji: po komunikacie o gotowym wirusie etap kończy się sam (jeden raz).
  useEffect(() => {
    if (screen !== 'ready') return;
    const id = setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, READY_MS);
    return () => clearTimeout(id);
  }, [screen]);

  const handleVirusConfirm = () => {
    if (!selectedVirus) return;
    // B2: mentor odrzuca wybór (np. KEYLOGGER) — zostajemy na ekranie wyboru, opcja się blokuje.
    if (submitDecision(config.virus, selectedVirus, { onDecision, rejectDecision }) === 'rejected') {
      setSelectedVirusId(null);
      return;
    }
    sounds.playSuccess();
    if (selectedVirus.tier !== 'critical') {
      setScreen('code_edit');
    }
  };

  const handleAddBlock = (id: string) => {
    sounds.playKeypress();
    setEnabledInstructions((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleCompile = () => {
    sounds.playClick();
    setScreen('compiling');
  };

  const header = (subtitle: string, task: string, step: string) => (
    <AppHeader icon={ShieldAlert} accent={accent} title="//BAZA_WIRUSÓW" subtitle={subtitle} task={task} step={step} />
  );

  return (
    <div className="flex flex-col h-full bg-[#05090f] text-gray-200 font-mono select-none overflow-y-auto p-4 space-y-4">
      {/* Podczas kompilacji prawy monitor zostaje zajęty (bez migania czatu), ale pusty. */}
      {screen === 'compiling' && (
        <SideMonitor><div className="h-full" /></SideMonitor>
      )}

      {screen === 'virus_select' && (
        <div className="flex flex-col h-full space-y-4 animate-in fade-in duration-200">
          {header(
            'DOBÓR ŁADUNKU ZŁOŚLIWEGO OPROGRAMOWANIA',
            'Wybierz rodzaj wirusa, który posłuży w operacji przeciwko CarbonFlow Inc.',
            'KROK 1/2'
          )}
          <NameCards accent={accent} options={virusOptions} selectedId={selectedVirusId} onSelect={setSelectedVirusId} decisionNum={config.virus.decisionNum} />
          <div className="flex justify-end">
            <ConfirmButton
              accent={accent}
              label="ZATWIERDŹ WYBÓR WIRUSA"
              enabled={!!selectedVirus}
              onClick={handleVirusConfirm}
              className="w-auto px-6"
            />
          </div>
        </div>
      )}

      {screen === 'code_edit' && (
        <div className="flex flex-col h-full space-y-4 animate-in fade-in duration-200">
          {header(
            'MODYFIKACJA KODU ROBAKA 0-DAY',
            'Przeciągnij z prawego monitora wszystkie segmenty kodu na ekran z podglądem kodu, a potem skompiluj ładunek.',
            'KROK 2/2'
          )}

          <CodeAssembler
            accent={accent}
            panelHeading="//BAZA_WIRUSÓW: SEGMENTY KODU"
            panelSub="Przeciągnij segmenty na ekran z podglądem kodu po lewej."
            zoneLabel="PRZECIĄGNIJ SEGMENTY"
            actionLabel="KOMPILUJ ŁADUNEK 0-DAY"
            actionIcon={<Cpu size={15} />}
            editorHeading="Podgląd assemblera / payload.asm"
            counterLabel="Dodane procedury:"
            blocks={config.instructions}
            enabledIds={enabledInstructions}
            onAddBlock={handleAddBlock}
            onAction={handleCompile}
            renderCode={(ids, isDragging) => (
              <div className="space-y-1">
                <div className="text-gray-400">; --- WORM 0-DAY PAYLOAD ENTRYPOINT ---</div>
                <div>BITS 64</div>
                <div>SECTION .text</div>
                <div>global _start</div>
                <div>_start:</div>
                {ids.map((id) => {
                  const inst = config.instructions.find((i) => i.id === id);
                  return inst ? (
                    <div key={id} className="pl-4 animate-in fade-in" style={{ color: accent }}>
                      call {inst.code}
                    </div>
                  ) : null;
                })}
                {ids.length === 0 && (
                  <div className="text-gray-500 italic pl-4">
                    {isDragging ? '; upuść segment tutaj' : '; przeciągnij tu segmenty z prawego monitora...'}
                  </div>
                )}
                <div>ret</div>
              </div>
            )}
          />
        </div>
      )}

      {screen === 'compiling' && (
        <ModuleLoader
          label="Kompilacja i zaciemnianie kodu (obfuscation + bypass AV)..."
          durationMs={1200}
          accent={accent}
          onDone={() => setScreen('ready')}
        />
      )}

      {screen === 'ready' && (
        <div className="flex flex-col h-full space-y-4 animate-in fade-in duration-200">
          {header('WIRUS GOTOWY', 'Wirus jest gotowy. Za chwilę wrócisz na pulpit.', 'FINALIZACJA')}
          <InfoCard accent={accent} className="text-center my-auto">
            <div
              className="w-12 h-12 rounded-full border mx-auto flex items-center justify-center"
              style={{ borderColor: accent, backgroundColor: `${accent}26`, color: accent }}
            >
              <CheckCircle2 size={28} />
            </div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              WIRUS GOTOWY!
            </h3>
            <p className="text-xs text-gray-300 max-w-lg mx-auto leading-relaxed">
              AKTYWUJE SIĘ, GDY OFIARA GO OTWORZY
            </p>
          </InfoCard>
        </div>
      )}
    </div>
  );
};
