// //SMS (Misja 7, etapy `sms_paste` → `sms_queue`, bez oceny) — dwa etapy w jednej aplikacji:
//   sms_paste: pole TREŚĆ puste → WKLEJ WIADOMOŚĆ (animacja) → komunikat po wklejeniu → onComplete()
//   sms_queue: plik z numerami na prawym monitorze → przeciągnięcie (albo klik pliku, klik pola) na pole odbiorców
//              → licznik → ZAKOLEJKUJ WYSYŁANIE: 3 partie po kolei → onComplete()
// Bieżący etap przychodzi w `stage` (pierwszy niezaliczony; `ready` = odblokowany mostkiem). Teksty wyłącznie z configu.
// Stan w zwykłym useState: AppHost trzyma aplikację zamontowaną, więc po zamknięciu i otwarciu wraca to samo miejsce.

import React, { useEffect, useRef, useState } from 'react';
import { Check, ClipboardPaste, FileText, Loader2, MessageSquareText, Users } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import { DragGhost, usePointerDrag } from '../../../engine/components/usePointerDrag';
import { sounds } from '../../../engine/audio/soundEffects';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { SmsConfig } from './types';

/** Animacja wklejania treści. */
export const SMS_PASTE_MS = 1200;
/** Od końca wklejania do `onComplete()` etapu 3a (czas na przeczytanie komunikatu). */
export const SMS_PASTED_HOLD_MS = 1500;
/** Ładowanie numerów z licznikiem. */
export const SMS_LOAD_MS = 1800;
/** Wyświetlenie `DODANO …` przed ekranem kolejki. */
export const SMS_ADDED_HOLD_MS = 1200;
/** Spinner jednej partii. */
export const SMS_BATCH_MS = 1000;

const TICK_MS = 40;
const FILE_ID = 'recipients_file';
const ZONE_ID = 'recipients_zone';

type Screen = 'compose' | 'queue';
type BatchState = 'idle' | 'sending' | 'done';

const RecipientsFile: React.FC<{ cfg: SmsConfig['recipients']; accent: string }> = ({ cfg, accent }) => (
  <div className="flex items-center gap-3">
    <FileText size={34} style={{ color: accent }} className="shrink-0" />
    <div className="min-w-0">
      <div className="text-xs font-black tracking-wider text-white leading-snug">{cfg.fileName}</div>
      <div className="text-xs font-bold text-gray-300">{cfg.count}</div>
    </div>
  </div>
);

export const SmsApp: React.FC<BlockProps<SmsConfig>> = ({ config: cfg, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';

  const onQueueStage = stage?.id === cfg.stageIds.queue;
  const queueReady = onQueueStage && (stage?.ready ?? true);
  const queueDone = onQueueStage && !!stage?.completed;
  const total = cfg.message.join('\n').length;

  const [screen, setScreen] = useState<Screen>(queueDone ? 'queue' : 'compose');
  // Pole TREŚĆ: ile znaków już wklejono (null = puste), po animacji pełna treść.
  const [typed, setTyped] = useState<number | null>(onQueueStage ? total : null);
  const [pasted, setPasted] = useState(onQueueStage);
  // Pole odbiorców: puste → ładowanie z licznikiem → dodane.
  const [recipients, setRecipients] = useState<'empty' | 'loading' | 'added'>(queueDone ? 'added' : 'empty');
  const [counter, setCounter] = useState(0);
  const [fileSelected, setFileSelected] = useState(false);
  const [batches, setBatches] = useState<BatchState[]>(() => cfg.queue.batches.map(() => (queueDone ? 'done' : 'idle')));

  const completedPaste = useRef(onQueueStage);
  const completedQueue = useRef(queueDone);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Wklejanie: znaki pojawiają się w polu, potem komunikat i onComplete() etapu 3a.
  const pasting = typed !== null && typed < total;
  useEffect(() => {
    if (!pasting) return;
    const step = Math.ceil(total / (SMS_PASTE_MS / TICK_MS));
    const id = setInterval(() => setTyped((n) => Math.min(total, (n ?? 0) + step)), TICK_MS);
    return () => clearInterval(id);
  }, [pasting, total]);

  useEffect(() => {
    if (typed === null || typed < total || pasted) return;
    sounds.playSuccess();
    setPasted(true);
  }, [typed, total, pasted]);

  useEffect(() => {
    if (!pasted || completedPaste.current) return;
    const t = setTimeout(() => {
      if (completedPaste.current) return;
      completedPaste.current = true;
      onCompleteRef.current();
    }, SMS_PASTED_HOLD_MS);
    return () => clearTimeout(t);
  }, [pasted]);

  // Licznik numerów, potem ekran kolejki.
  const counting = recipients === 'loading' && counter < cfg.recipients.count;
  useEffect(() => {
    if (!counting) return;
    const step = Math.ceil(cfg.recipients.count / (SMS_LOAD_MS / TICK_MS));
    const id = setInterval(() => setCounter((c) => Math.min(cfg.recipients.count, c + step)), TICK_MS);
    return () => clearInterval(id);
  }, [counting, cfg.recipients.count]);

  useEffect(() => {
    if (recipients !== 'loading' || counter < cfg.recipients.count) return;
    sounds.playSuccess();
    setRecipients('added');
  }, [recipients, counter, cfg.recipients.count]);

  useEffect(() => {
    if (recipients !== 'added' || screen !== 'compose') return;
    const t = setTimeout(() => setScreen('queue'), SMS_ADDED_HOLD_MS);
    return () => clearTimeout(t);
  }, [recipients, screen]);

  // Trzecia partia → DALEJ → onComplete() etapu 3b (zaliczony wcześniej — silnik tylko zamyka aplikację).
  const allQueued = batches.every((b) => b === 'done');
  const handleQueueNext = () => {
    sounds.playClick();
    completedQueue.current = true;
    onCompleteRef.current();
  };

  const canAddRecipients = queueReady && pasted && recipients === 'empty';

  const addRecipients = () => {
    if (!canAddRecipients) return;
    sounds.playClick();
    setFileSelected(false);
    setCounter(0);
    setRecipients('loading');
  };

  const drag = usePointerDrag<string>({
    onDrop: () => addRecipients(),
    onTap: () => {
      if (!canAddRecipients) return;
      sounds.playClick();
      setFileSelected((v) => !v);
    },
    canDrag: () => canAddRecipients,
    accepts: (_item, zone) => zone === ZONE_ID && canAddRecipients
  });

  const pasteNow = () => {
    if (typed !== null) return;
    sounds.playClick();
    setTyped(0);
  };

  const sendBatch = (index: number) => {
    sounds.playClick();
    setBatches((prev) => prev.map((b, i) => (i === index ? 'sending' : b)));
    setTimeout(() => {
      setBatches((prev) => prev.map((b, i) => (i === index ? 'done' : b)));
      sounds.playSuccess();
    }, SMS_BATCH_MS);
  };

  const task: string = (() => {
    if (screen === 'queue') return allQueued ? cfg.queue.doneTask : cfg.queue.task;
    if (!pasted) return cfg.pasteTask;
    if (!queueReady) return cfg.afterPaste.task;
    return recipients === 'empty' ? cfg.recipients.dropTask : cfg.queue.task;
  })();

  const showFilePanel = screen === 'compose' && queueReady && pasted && recipients === 'empty';
  const fieldActive = canAddRecipients;
  const fieldHighlight = drag.isOver(ZONE_ID) || (fieldActive && (fileSelected || drag.isDropTarget(ZONE_ID)));

  let body: React.ReactNode;
  if (screen === 'compose') {
    const shown = typed === null ? '' : cfg.message.join('\n').slice(0, typed);
    const shownParagraphs = shown === '' ? [] : shown.split('\n');
    body = (
      <div className="flex-1 min-h-0 flex flex-col gap-3 max-w-4xl w-full mx-auto">
        <section className="flex-1 min-h-0 flex flex-col rounded-xl border-2 bg-[#08101a] overflow-hidden" style={{ borderColor: `${accent}55` }}>
          <div className="shrink-0 px-4 py-2 flex items-center gap-3 border-b" style={{ borderColor: `${accent}33` }}>
            <span className="text-xs sm:text-sm font-black tracking-widest" style={{ color: accent }}>
              {cfg.contentLabel}
            </span>
            <button
              type="button"
              data-testid="sms-paste"
              disabled={typed !== null}
              onClick={pasteNow}
              className="ml-auto px-5 py-2 rounded-lg font-black text-xs tracking-widest text-[#05090f] flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-default active:scale-95 transition-all"
              style={{ backgroundColor: accent }}
            >
              <ClipboardPaste size={15} />
              {cfg.pasteLabel}
            </button>
          </div>
          <div
            data-testid="sms-content"
            className="flex-1 min-h-0 px-4 py-3 text-xs sm:text-sm font-bold text-white leading-snug flex flex-col gap-2 overflow-hidden"
          >
            {shownParagraphs.map((p, i) => (
              <p key={i} className={/^https?:\/\//i.test(p.trim()) ? 'underline break-all text-sky-400' : ''}>
                {p}
              </p>
            ))}
          </div>
          {pasted && (
            <div
              data-testid="sms-pasted"
              className="shrink-0 px-4 py-2 text-xs sm:text-sm font-black tracking-wider flex items-center gap-2 animate-in fade-in duration-200"
              style={{ color: accent, backgroundColor: `${accent}12` }}
            >
              <Check size={16} />
              {cfg.afterPaste.text}
            </div>
          )}
        </section>

        <div
          ref={drag.zoneRef(ZONE_ID)}
          data-testid="sms-recipients"
          data-state={recipients}
          role="button"
          aria-disabled={!fieldActive}
          tabIndex={fieldActive ? 0 : -1}
          onClick={() => fileSelected && addRecipients()}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && fileSelected) {
              e.preventDefault();
              addRecipients();
            }
          }}
          className={`shrink-0 rounded-xl border-2 border-dashed px-4 py-4 flex items-center gap-3 transition-all ${
            fieldActive ? 'cursor-pointer' : 'cursor-default opacity-60'
          } ${fieldHighlight ? 'bg-white/5' : ''}`}
          style={{ borderColor: fieldHighlight ? accent : fieldActive ? `${accent}99` : '#374151' }}
        >
          <Users size={22} style={{ color: fieldActive ? accent : '#6b7280' }} className="shrink-0" />
          {recipients === 'loading' && (
            <div className="flex-1 flex items-center gap-3">
              <Loader2 size={20} className="animate-spin" style={{ color: accent }} />
              <span data-testid="sms-counter" className="text-lg font-black tracking-widest text-white">
                {counter}
              </span>
              <div className="flex-1 h-2 rounded bg-black/60 border border-gray-700 overflow-hidden">
                <div className="h-full" style={{ width: `${(counter / cfg.recipients.count) * 100}%`, backgroundColor: accent }} />
              </div>
            </div>
          )}
          {recipients === 'added' && (
            <span data-testid="sms-added" className="text-sm font-black tracking-wider" style={{ color: accent }}>
              {cfg.recipients.addedLabel}
            </span>
          )}
        </div>
      </div>
    );
  } else {
    body = (
      <div className="flex-1 min-h-0 flex flex-col justify-center gap-4 max-w-3xl w-full mx-auto">
        <h3 className="text-base sm:text-lg font-black tracking-widest text-center" style={{ color: accent }}>
          {cfg.queue.label}
        </h3>
        <div className="flex flex-col gap-3">
          {cfg.queue.batches.map((batch, i) => {
            const state = batches[i];
            const enabled = state === 'idle' && batches.slice(0, i).every((b) => b === 'done');
            return (
              <button
                key={batch.label}
                type="button"
                data-testid={`sms-batch-${i}`}
                data-state={state}
                disabled={!enabled}
                onClick={() => sendBatch(i)}
                className="w-full rounded-xl border-2 px-5 py-4 flex items-center gap-4 text-left transition-all enabled:cursor-pointer enabled:hover:-translate-y-0.5 disabled:cursor-default"
                style={
                  enabled
                    ? { borderColor: accent, backgroundColor: `${accent}14`, boxShadow: `0 0 18px ${accent}40` }
                    : { borderColor: state === 'idle' ? '#374151' : `${accent}88`, opacity: state === 'idle' ? 0.5 : 1 }
                }
              >
                <MessageSquareText size={24} style={{ color: state === 'idle' && !enabled ? '#6b7280' : accent }} className="shrink-0" />
                <span className="text-sm sm:text-base font-black tracking-widest text-white">
                  {batch.label} {batch.title}
                </span>
                <span className="ml-auto flex items-center gap-2 text-xs sm:text-sm font-black tracking-wider" style={{ color: accent }}>
                  {state === 'sending' && <Loader2 size={18} className="animate-spin" />}
                  {state === 'done' && (
                    <>
                      <Check size={18} />
                      {batch.status}
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        {allQueued && (
          <ConfirmButton accent={accent} label={cfg.queue.nextLabel} onClick={handleQueueNext} className="self-center px-10" />
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={MessageSquareText} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />
      {body}

      {showFilePanel && (
        <SideMonitor>
          <SidePanel accent={accent} heading={cfg.recipients.fileName}>
            <div
              data-testid="sms-file"
              role="button"
              tabIndex={0}
              aria-pressed={fileSelected}
              aria-label={cfg.recipients.fileName}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFileSelected((v) => !v);
                }
              }}
              {...drag.getDragProps(FILE_ID)}
              className={`rounded-xl border-2 bg-[#0b1724] p-4 cursor-grab hover:-translate-y-0.5 transition-all ${
                drag.draggedId === FILE_ID ? 'opacity-40' : ''
              }`}
              style={{
                ...drag.getDragProps(FILE_ID).style,
                borderColor: fileSelected ? accent : `${accent}66`,
                boxShadow: fileSelected ? `0 0 0 1px ${accent}, 0 0 16px ${accent}66` : undefined
              }}
            >
              <RecipientsFile cfg={cfg.recipients} accent={accent} />
            </div>
          </SidePanel>
        </SideMonitor>
      )}

      <DragGhost dragging={drag.dragging}>
        <div className="bg-[#0b1724] border-2 rounded-xl p-4" style={{ borderColor: accent }}>
          <RecipientsFile cfg={cfg.recipients} accent={accent} />
        </div>
      </DragGhost>
    </div>
  );
};
