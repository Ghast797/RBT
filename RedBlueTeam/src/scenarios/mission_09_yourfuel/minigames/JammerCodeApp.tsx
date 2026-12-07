// //ZAKŁÓCACZ: SUN-03 (Misja 9, etap jammer_code):
// Przeciągnięcie (lub kliknięcie) niebiesko-czerwonej obudowy dysku na zakłócacz SUN-03
// wyświetla kod autodestrukcji `473 849` i wywołuje `onComplete()`, otwierając wybór D3 na czacie.
// Okno zostaje otwarte w trakcie mostka (`closeActiveApp: 'after_bridge'`), więc kod `473 849` jest widoczny obok czatu.

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Radio } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { DragGhost, usePointerDrag } from '../../../engine/components/usePointerDrag';
import { sounds } from '../../../engine/audio/soundEffects';
import { useDecisionChoice, useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import { resolveAsset } from './siteAssets';
import { DiskEnclosureArt } from './ui';
import type { JammerCodeConfig } from './types';

type Phase = 'ready' | 'scanning' | 'shown';

const SCAN_MS = 850;

export const JammerCodeApp: React.FC<BlockProps<JammerCodeConfig>> = ({ config: cfg, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#f59e0b';
  const appAccent = '#f59e0b';
  const wasCompleted = !!stage?.completed;
  const codeDecision = useDecisionChoice(cfg.decisionNum);

  const [phase, setPhase] = useState<Phase>(wasCompleted ? 'shown' : 'ready');
  const completedRef = useRef(wasCompleted);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const placeEnclosure = () => {
    if (phase !== 'ready') return;
    sounds.playSuccess();
    setPhase('scanning');
  };

  useEffect(() => {
    if (phase !== 'scanning') return;
    const t = setTimeout(() => {
      sounds.playNotification();
      setPhase('shown');
    }, SCAN_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'shown' || completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  }, [phase]);

  const drag = usePointerDrag<string>({
    onDrop: placeEnclosure,
    onTap: placeEnclosure,
    canDrag: () => phase === 'ready'
  });

  const deviceImgUrl = resolveAsset(cfg.deviceImage.group, cfg.deviceImage.name);
  const isOver = drag.isOver('sun03');
  const isTarget = drag.isDropTarget('sun03');
  const task = phase !== 'shown' ? cfg.tasks.place : codeDecision ? cfg.tasks.codeSent : cfg.tasks.sendCode;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={Radio} accent={appAccent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Lewa strona: Zakłócacz SUN-03 (strefa upuszczenia + wyświetlacz kodu) */}
        <div
          ref={drag.zoneRef('sun03')}
          data-testid="sun03-drop-zone"
          onClick={() => {
            if (phase === 'ready') placeEnclosure();
          }}
          style={{
            borderColor: phase === 'shown' ? accent : isOver ? appAccent : isTarget ? `${appAccent}aa` : '#334155',
            backgroundColor: isOver ? `${appAccent}18` : '#08101a',
            boxShadow: phase === 'shown' ? `0 0 24px ${accent}33` : isOver ? `0 0 24px ${appAccent}44` : undefined
          }}
          className={`h-full max-h-[24rem] rounded-2xl border-2 p-5 flex flex-col items-center justify-between gap-4 transition-all ${
            phase === 'ready' ? 'cursor-pointer' : ''
          }`}
        >
          <div className="flex items-center justify-between w-full text-xs">
            <span className="font-black tracking-widest text-amber-400">{cfg.deviceLabel}</span>
            <span className="px-2 py-0.5 rounded bg-black/50 border border-gray-700 text-[0.6875rem] text-gray-300">
              {phase === 'shown' ? 'ODCZYT AKTYWNY' : phase === 'scanning' ? 'ODCZYT…' : 'GOTOWY'}
            </span>
          </div>

          {deviceImgUrl && (
            <img src={deviceImgUrl} alt={cfg.deviceLabel} draggable={false} className="w-28 h-20 object-contain opacity-90" />
          )}

          {/* Wyświetlacz LED zakłócacza */}
          <div
            data-testid="sun03-display"
            className="w-full rounded-xl border-4 border-black bg-[#03130b] px-4 py-6 flex flex-col items-center justify-center gap-2 text-center shadow-[inset_0_0_24px_rgba(0,255,102,0.22)]"
          >
            {phase === 'ready' && (
              <span className="text-xs sm:text-sm font-bold text-gray-300 tracking-wider">{cfg.deviceHint}</span>
            )}
            {phase === 'scanning' && (
              <span className="text-sm font-black text-amber-300 tracking-widest animate-pulse">{cfg.readingLabel}</span>
            )}
            {phase === 'shown' && (
              <>
                <span className="text-[0.6875rem] font-bold tracking-widest text-emerald-300 uppercase">
                  {cfg.codeCaption}
                </span>
                <span className="text-3xl sm:text-4xl font-black tracking-[0.22em] text-[#00ff66] tabular-nums">
                  {cfg.code}
                </span>
              </>
            )}
          </div>

          <div className="text-xs text-gray-400 text-center">
            {phase === 'shown' ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
                <CheckCircle2 size={14} />
                OBUDOWA NA TABLECIE — SPRAWDŹ CZAT PO PRAWEJ
              </span>
            ) : (
              'STREFA POŁOŻENIA OBUDOWY'
            )}
          </div>
        </div>

        {/* Prawa strona: Obudowa dysku do przeciągnięcia */}
        <div className="h-full max-h-[24rem] rounded-2xl border-2 border-gray-800 bg-[#070d16] p-5 flex flex-col items-center justify-center gap-4">
          {phase === 'ready' ? (
            <div
              {...drag.getDragProps('enclosure')}
              data-testid="disk-enclosure-drag"
              className={`w-full max-w-xs cursor-grab active:cursor-grabbing transition-all hover:-translate-y-0.5 ${
                drag.draggedId === 'enclosure' ? 'opacity-40' : ''
              }`}
            >
              <DiskEnclosureArt
                asset={cfg.diskImage}
                title={cfg.diskLabel}
                subtitle={cfg.diskHint}
                accent={appAccent}
              />
            </div>
          ) : (
            <div className="text-center space-y-2 text-gray-400">
              <CheckCircle2 size={28} className="mx-auto text-emerald-400" />
              <div className="text-sm font-bold text-white">{cfg.diskLabel}</div>
              <div className="text-xs text-gray-400">Obudowa została położona na zakłócaczu SUN-03.</div>
            </div>
          )}
        </div>
      </div>

      <DragGhost dragging={drag.dragging}>
        <DiskEnclosureArt asset={cfg.diskImage} title={cfg.diskLabel} accent={appAccent} compact />
      </DragGhost>
    </div>
  );
};
