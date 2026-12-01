// //ZAKŁÓCACZ: SUN-03 — jedna aplikacja, cztery etapy (scenario.md, etapy 1, 2, 7, 8):
//   jammer_pair  (bez oceny): start → włączenie SUN-03 na prawym monitorze (przytrzymanie ekranu) → wyszukanie
//                 i parowanie przyciskiem na urządzeniu → kostka zakłóceń w pole → onComplete()
//   jammer_wifi  (D1): zapowiedź → wybór nazwy sieci (karty, odrzucenie mentora B2) → onComplete()
//   jammer_freq  (bez oceny): 6 kostek częstotliwości w pola 2×3 → AKTYWUJ WIFI → panel sieci → onComplete()
//   jammer_alert (bez oceny): panel po przeskoku czasu (liczniki wg D1/D3) → alarm → onComplete(); liczniki rosną dalej
// Bieżący etap przychodzi w propie `stage` (silnik, docs/scenario-engine.md sekcja 5). Teksty wyłącznie z configu.
// Stan w zwykłym useState: AppHost trzyma aplikację zamontowaną, więc po zamknięciu i otwarciu wraca to samo miejsce.

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Power, RadioTower, Siren, Wifi } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ChoiceCardGrid } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { ModuleLoader } from '../../../engine/components/ModuleLoader';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import { DragGhost, usePointerDrag } from '../../../engine/components/usePointerDrag';
import { sounds } from '../../../engine/audio/soundEffects';
import { useStageStatus } from '../../../engine/hooks/useStageStatus';
import { useShuffled } from '../../../engine/core/shuffle';
import { beatContextFrom } from '../../../engine/core/beatCondition';
import { submitDecision } from '../../../engine/core/report';
import { useDecisionChoice, useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps, DecisionReport, StageStatus } from '../../../engine/types/mission';
import type { JammerConfig } from './types';
import {
  countAt,
  cubeFitsSlot,
  formatAmount,
  groupThousands,
  jammerSection,
  networkNameFor,
  pickCounters
} from './jammerLogic';
import { resolveAsset } from './siteAssets';
import { ImageSlot } from './ui';

/** Ładowanie po kliknięciu startu / zapowiedzi. */
const OPEN_LOADER_MS = 1200;
/** Wyszukiwanie urządzeń (krok 2 parowania). */
const SEARCH_MS = 1500;
/** Aktywacja Wi-Fi. */
const ACTIVATE_MS = 1500;
/** Komunikat sukcesu przed przejściem dalej / onComplete(). */
const SUCCESS_MS = 1200;
/** Pauza po ostatniej kostce częstotliwości. */
const ALL_PLACED_MS = 900;
/** Odstęp między kolejnymi podłączonymi użytkownikami po aktywacji. */
const USER_STEP_MS = 1000;
/** Jak długo widać odbicie złej kostki. */
const BOUNCE_MS = 1100;
/** Takt pasków (przytrzymanie, wzrost liczników). */
const TICK_MS = 50;
/** Od alarmu do onComplete() (mostek: rozmowa z mentorem). */
const ALERT_COMPLETE_MS = 1200;

type SectionProps = { config: JammerConfig; accent: string; onComplete: () => void };

/** Woła `fn` raz, `ms` po tym, jak `active` stało się prawdą. */
function useAfter(active: boolean, ms: number, fn: () => void) {
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => fnRef.current(), ms);
    return () => clearTimeout(t);
  }, [active, ms]);
}

/** onComplete() najwyżej raz na sekcję. */
function useOnce(fn: () => void): () => void {
  const fnRef = useRef(fn);
  fnRef.current = fn;
  const done = useRef(false);
  return () => {
    if (done.current) return;
    done.current = true;
    fnRef.current();
  };
}

const keyActivate = (fn: () => void) => (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn();
  }
};

// ---------------------------------------------------------------------------
// WSPÓLNE ELEMENTY
// ---------------------------------------------------------------------------

const Shell: React.FC<{ config: JammerConfig; accent: string; task: string; children: React.ReactNode }> = ({
  config,
  accent,
  task,
  children
}) => (
  <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
    <AppHeader icon={RadioTower} accent={accent} title={config.title} subtitle={config.subtitle} task={task} />
    <div className="flex-1 min-h-0 flex flex-col">{children}</div>
  </div>
);

/** Karta z treścią kroku (informacja, nie wybór: bez ramki przerywanej i bez hovera). */
const StepCard: React.FC<{ accent: string; heading?: string; className?: string; children: React.ReactNode }> = ({
  accent,
  heading,
  className = '',
  children
}) => (
  <div
    className={`w-full max-w-3xl mx-auto rounded-xl border-2 bg-[#08101a] p-5 sm:p-6 flex flex-col gap-4 ${className}`}
    style={{ borderColor: `${accent}55` }}
  >
    {heading && (
      <h3 className="text-base sm:text-lg font-black tracking-widest" style={{ color: accent }}>
        {heading}
      </h3>
    )}
    {children}
  </div>
);

/** Komunikat sukcesu (krok zrobiony, ekran czekania na kolejny etap). */
const SuccessCard: React.FC<{ accent: string; text: string; testId?: string }> = ({ accent, text, testId }) => (
  <div className="flex-1 min-h-0 flex items-center justify-center">
    <div
      data-testid={testId}
      className="w-full max-w-3xl px-6 py-8 rounded-xl border-2 flex flex-col items-center gap-4 text-center animate-in fade-in zoom-in duration-200"
      style={{ borderColor: accent, backgroundColor: `${accent}14`, boxShadow: `0 0 24px ${accent}33` }}
    >
      <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: accent }}>
        <Check size={32} className="text-[#05090f]" />
      </div>
      <p className="text-base sm:text-lg font-black tracking-widest text-white leading-snug">{text}</p>
    </div>
  </div>
);

/** Ładowanie wypełniające obszar ekranu. */
const LoaderArea: React.FC<{ accent: string; label: string; ms: number; onDone: () => void }> = ({
  accent,
  label,
  ms,
  onDone
}) => (
  <div className="flex-1 min-h-0">
    <ModuleLoader accent={accent} label={label} durationMs={ms} onDone={onDone} />
  </div>
);

// ---------------------------------------------------------------------------
// URZĄDZENIE SUN-03 NA PRAWYM MONITORZE
// ---------------------------------------------------------------------------

type DeviceState = 'off' | 'on' | 'pairable' | 'paired';

const Device: React.FC<{
  device: JammerConfig['device'];
  accent: string;
  state: DeviceState;
  onPowerOn: () => void;
  onPair: () => void;
}> = ({ device, accent, state, onPowerOn, onPair }) => {
  const [hold, setHold] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const onPowerOnRef = useRef(onPowerOn);
  onPowerOnRef.current = onPowerOn;

  const stopHold = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setHold(0);
  };

  const startHold = () => {
    if (state !== 'off' || timer.current) return;
    let elapsed = 0;
    setHold(0);
    timer.current = setInterval(() => {
      elapsed += TICK_MS;
      if (elapsed >= device.holdMs) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setHold(1);
        onPowerOnRef.current();
        return;
      }
      setHold(elapsed / device.holdMs);
    }, TICK_MS);
  };

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    []
  );

  const imageUrl = resolveAsset(device.image.group, device.image.name);
  const lit = state !== 'off';

  const screen = (
    <div
      data-testid="device-screen"
      role={state === 'off' ? 'button' : undefined}
      tabIndex={state === 'off' ? 0 : undefined}
      aria-label={state === 'off' ? device.offHint : undefined}
      onPointerDown={
        state === 'off'
          ? (e) => {
              if (e.pointerType === 'mouse' && e.button !== 0) return;
              e.preventDefault();
              startHold();
            }
          : undefined
      }
      onPointerUp={state === 'off' ? stopHold : undefined}
      onPointerLeave={state === 'off' ? stopHold : undefined}
      onPointerCancel={state === 'off' ? stopHold : undefined}
      onKeyDown={
        state === 'off'
          ? (e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                e.preventDefault();
                startHold();
              }
            }
          : undefined
      }
      onKeyUp={state === 'off' ? (e) => (e.key === 'Enter' || e.key === ' ') && stopHold() : undefined}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative w-full min-h-[9rem] rounded-lg border-4 border-black flex flex-col items-center justify-center gap-3 p-3 text-center transition-all ${
        state === 'off' ? 'cursor-pointer bg-[#05080a] hover:bg-[#0a1210]' : 'bg-[#03130b]'
      }`}
      style={{
        touchAction: 'none',
        boxShadow: lit ? `inset 0 0 24px ${accent}55, 0 0 18px ${accent}44` : 'inset 0 0 12px #000',
        outline: state === 'off' ? `2px dashed ${accent}88` : undefined,
        outlineOffset: 3
      }}
    >
      {state === 'off' && (
        <>
          <Power size={28} className="text-gray-400" />
          <span className="text-xs font-bold tracking-wider text-gray-200 leading-snug">{device.offHint}</span>
          <div className="w-full h-2 rounded bg-black/70 border border-gray-700 overflow-hidden">
            <div
              data-testid="device-hold-bar"
              className="h-full"
              style={{ width: `${Math.round(hold * 100)}%`, backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }}
            />
          </div>
        </>
      )}
      {state === 'on' && (
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
          <span className="text-base font-black tracking-widest" style={{ color: accent }}>
            {device.name}
          </span>
        </div>
      )}
      {state === 'pairable' && (
        <button
          type="button"
          data-testid="device-pair"
          onClick={onPair}
          className="w-full px-3 py-3 rounded font-black text-sm tracking-widest text-[#05090f] animate-pulse hover:animate-none active:scale-95 transition-transform"
          style={{ backgroundColor: accent, boxShadow: `0 0 16px ${accent}88` }}
        >
          {device.pairLabel}
        </button>
      )}
      {state === 'paired' && (
        <>
          <Check size={28} style={{ color: accent }} />
          <span className="text-xs font-black tracking-wider leading-snug" style={{ color: accent }}>
            {device.pairedLabel}
          </span>
        </>
      )}
    </div>
  );

  if (imageUrl) {
    // Zdjęcie urządzenia od właściciela; interaktywny ekran nałożony na środek.
    return (
      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/40">
        <div className="absolute inset-0">
          <ImageSlot asset={device.image} label={device.imageLabel} fit="contain" />
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62%]">{screen}</div>
      </div>
    );
  }

  // Rysunek zastępczy: korpus z antenami i ekranem.
  return (
    <div className="relative w-full pt-10" role="img" aria-label={device.imageLabel}>
      <div className="absolute top-0 left-0 right-0 flex justify-around px-8" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="block w-2 h-10 rounded-t-full bg-gradient-to-b from-gray-500 to-gray-700" />
        ))}
      </div>
      <div className="relative rounded-2xl border-2 border-gray-600 bg-gradient-to-b from-[#2b3138] to-[#14181d] p-4 shadow-xl">
        {screen}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-black tracking-widest text-gray-300">{device.name}</span>
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: lit ? accent : '#3f1a1a', boxShadow: lit ? `0 0 8px ${accent}` : undefined }}
          />
        </div>
        <div className="mt-2 grid grid-cols-6 gap-1" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="h-1 rounded bg-black/50" />
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// ETAP 1: PAROWANIE I USTAWIANIE ZAKŁÓCEŃ
// ---------------------------------------------------------------------------

// Krok 2 jak przy Bluetooth: gracz sam wyszukuje (scan), wybiera SUN-03 z listy (found), potwierdza na urządzeniu (confirm).
type PairScreen = 'start' | 'loading' | 'power' | 'scan' | 'search' | 'found' | 'confirm' | 'paired' | 'jam' | 'done';

const STEP2_SCREENS: PairScreen[] = ['scan', 'search', 'found', 'confirm', 'paired'];

const DEVICE_STATE: Partial<Record<PairScreen, DeviceState>> = {
  power: 'off',
  scan: 'on',
  search: 'on',
  found: 'on',
  confirm: 'pairable',
  paired: 'paired'
};

const PairSection: React.FC<SectionProps> = ({ config, accent, onComplete }) => {
  const { pair, device } = config;
  const [screen, setScreen] = useState<PairScreen>('start');
  const [cubeSelected, setCubeSelected] = useState(false);
  const complete = useOnce(onComplete);

  useAfter(screen === 'paired', SUCCESS_MS, () => setScreen('jam'));
  useAfter(screen === 'done', SUCCESS_MS, complete);

  const placeCube = () => {
    if (screen !== 'jam') return;
    sounds.playSuccess();
    setCubeSelected(false);
    setScreen('done');
  };

  const drag = usePointerDrag<'cube'>({
    onDrop: () => placeCube(),
    onTap: () => {
      if (screen !== 'jam') return;
      sounds.playClick();
      setCubeSelected((s) => !s);
    },
    canDrag: () => screen === 'jam'
  });

  const task =
    screen === 'start' || screen === 'loading'
      ? pair.startTask
      : screen === 'power'
        ? pair.step1Task
        : screen === 'scan' || screen === 'search'
          ? pair.searchTask
          : screen === 'found'
            ? pair.selectTask
            : screen === 'confirm' || screen === 'paired'
              ? pair.step2Task
              : screen === 'jam'
                ? pair.jamTask
                : config.waitTask;

  const deviceState = DEVICE_STATE[screen];

  return (
    <Shell config={config} accent={accent} task={task}>
      {deviceState && (
        <SideMonitor>
          <SidePanel accent={accent} heading={device.imageLabel}>
            <div className="flex items-center justify-center h-full px-2">
              <div className="w-full max-w-xs">
                <Device
                  device={device}
                  accent={accent}
                  state={deviceState}
                  onPowerOn={() => {
                    sounds.playSuccess();
                    setScreen('scan');
                  }}
                  onPair={() => {
                    if (screen !== 'confirm') return;
                    sounds.playSuccess();
                    setScreen('paired');
                  }}
                />
              </div>
            </div>
          </SidePanel>
        </SideMonitor>
      )}

      {screen === 'start' && (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <button
            type="button"
            data-testid="jammer-start"
            onClick={() => {
              sounds.playClick();
              setScreen('loading');
            }}
            className="px-10 py-6 rounded-xl border-2 font-black text-lg sm:text-xl tracking-widest text-white flex items-center gap-4 transition-all hover:-translate-y-0.5 active:scale-95"
            style={{ borderColor: accent, backgroundColor: `${accent}1f`, boxShadow: `0 0 24px ${accent}55` }}
          >
            <RadioTower size={30} style={{ color: accent }} />
            <span>{pair.startLabel}</span>
          </button>
        </div>
      )}

      {screen === 'loading' && (
        <LoaderArea accent={accent} label={pair.heading} ms={OPEN_LOADER_MS} onDone={() => setScreen('power')} />
      )}

      {(screen === 'power' || STEP2_SCREENS.includes(screen)) && (
        <div className="flex-1 min-h-0 flex items-center">
          <StepCard accent={accent} heading={pair.heading}>
            {screen === 'power' ? (
              <div className="flex items-center gap-4">
                <p className="flex-1 text-sm sm:text-base font-bold text-white leading-relaxed">{pair.step1Text}</p>
                <ArrowRight size={40} className="shrink-0 animate-pulse" style={{ color: accent }} />
              </div>
            ) : (
              <>
                <p className="text-sm sm:text-base font-bold text-white leading-relaxed">{pair.step2Text}</p>
                {screen === 'scan' && (
                  <ConfirmButton
                    accent={accent}
                    label={pair.searchLabel}
                    onClick={() => {
                      sounds.playClick();
                      setScreen('search');
                    }}
                  />
                )}
                {screen === 'search' && (
                  <div className="h-32">
                    <ModuleLoader
                      accent={accent}
                      label={pair.searchingLabel}
                      durationMs={SEARCH_MS}
                      onDone={() => setScreen('found')}
                    />
                  </div>
                )}
                {screen === 'found' && (
                  <div className="space-y-2">
                    <p className="text-sm sm:text-base font-black tracking-wider" style={{ color: accent }}>
                      {pair.foundText}
                    </p>
                    <div
                      className="rounded-lg border px-4 py-3 flex items-center gap-4"
                      style={{ borderColor: `${accent}66`, backgroundColor: `${accent}0f` }}
                    >
                      <RadioTower size={24} className="shrink-0" style={{ color: accent }} />
                      <span className="flex-1 text-base font-black tracking-widest text-white">{device.name}</span>
                      <button
                        type="button"
                        data-testid="pair-connect"
                        onClick={() => {
                          sounds.playClick();
                          setScreen('confirm');
                        }}
                        className="px-5 py-2 rounded-md border-2 font-black text-sm tracking-widest text-white transition-all hover:-translate-y-0.5 active:scale-95"
                        style={{ borderColor: accent, backgroundColor: `${accent}26` }}
                      >
                        {pair.connectLabel}
                      </button>
                    </div>
                  </div>
                )}
                {screen === 'confirm' && (
                  <div
                    className="rounded-lg border px-4 py-3 flex items-center gap-4"
                    style={{ borderColor: `${accent}66`, backgroundColor: `${accent}0f` }}
                  >
                    <p className="flex-1 text-sm sm:text-base text-gray-200 font-bold leading-snug">{pair.confirmHint}</p>
                    <ArrowRight size={36} className="shrink-0 animate-pulse" style={{ color: accent }} />
                  </div>
                )}
                {screen === 'paired' && (
                  <div
                    className="rounded-lg border-2 px-4 py-3 flex items-center gap-3 animate-in fade-in duration-200"
                    style={{ borderColor: accent, backgroundColor: `${accent}1a` }}
                  >
                    <Check size={22} style={{ color: accent }} />
                    <p className="text-sm sm:text-base font-black tracking-wider text-white">{pair.pairedText}</p>
                  </div>
                )}
              </>
            )}
          </StepCard>
        </div>
      )}

      {screen === 'jam' && (
        <div className="flex-1 min-h-0 flex items-center">
          <StepCard accent={accent} heading={pair.jamHeading}>
            <p className="text-sm sm:text-base font-bold text-white leading-relaxed">{pair.jamText}</p>
            <div className="flex items-center justify-center gap-6 sm:gap-10 py-2">
              <div
                data-testid="jam-cube"
                role="button"
                tabIndex={0}
                aria-label={pair.cubeLabel}
                aria-pressed={cubeSelected}
                onKeyDown={keyActivate(() => {
                  sounds.playClick();
                  setCubeSelected((s) => !s);
                })}
                {...drag.getDragProps('cube')}
                className={`w-28 h-28 rounded-xl border-2 flex flex-col items-center justify-center gap-1 cursor-grab font-black text-base tracking-widest text-white transition-all ${
                  drag.draggedId === 'cube' ? 'opacity-40' : ''
                }`}
                style={{
                  ...drag.getDragProps('cube').style,
                  borderColor: accent,
                  background: `linear-gradient(145deg, ${accent}40, ${accent}12)`,
                  boxShadow: cubeSelected ? `0 0 0 3px ${accent}, 0 0 24px ${accent}88` : `0 8px 20px -8px ${accent}`
                }}
              >
                <RadioTower size={26} style={{ color: accent }} />
                <span>{pair.cubeLabel}</span>
              </div>
              <ArrowRight size={36} className="shrink-0 text-gray-500" />
              <div
                ref={drag.zoneRef('slot')}
                data-testid="jam-slot"
                role="button"
                tabIndex={0}
                aria-label={pair.slotLabel}
                onClick={() => cubeSelected && placeCube()}
                onKeyDown={keyActivate(() => cubeSelected && placeCube())}
                className="w-36 h-36 rounded-xl border-2 border-dashed flex items-center justify-center text-center p-3 text-xs font-black tracking-wider transition-all cursor-pointer"
                style={{
                  borderColor: drag.isOver('slot') ? accent : cubeSelected || drag.isDropTarget('slot') ? `${accent}cc` : '#4b5563',
                  backgroundColor: drag.isOver('slot') ? `${accent}33` : cubeSelected || drag.isDropTarget('slot') ? `${accent}12` : '#0b1220',
                  color: cubeSelected || drag.isDropTarget('slot') ? '#fff' : '#9ca3af'
                }}
              >
                {pair.slotLabel}
              </div>
            </div>
          </StepCard>
        </div>
      )}

      {screen === 'done' && <SuccessCard accent={accent} text={pair.jamDone} testId="jam-done" />}

      <DragGhost dragging={drag.dragging}>{pair.cubeLabel}</DragGhost>
    </Shell>
  );
};

// ---------------------------------------------------------------------------
// ETAP 2: KONFIGURACJA SIECI WIFI (D1)
// ---------------------------------------------------------------------------

type WifiScreen = 'intro' | 'loading' | 'choose' | 'done';

const WifiSection: React.FC<SectionProps & { onDecision: (r: DecisionReport) => void; completed: boolean }> = ({
  config,
  accent,
  onComplete,
  onDecision,
  completed
}) => {
  const { wifi } = config;
  const { decision } = wifi;
  const [screen, setScreen] = useState<WifiScreen>(completed ? 'done' : 'intro');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const rejected = useMissionStore((s) => s.rejectedAttempts[decision.decisionNum]);
  const shuffled = useShuffled(decision.options);
  const cards = shuffled.map((o) => ({ id: o.id, label: o.label }));
  const complete = useOnce(onComplete);

  useAfter(screen === 'done' && !completed, SUCCESS_MS, complete);

  const isLocked = (id: string) => (rejected ?? []).some((a) => a.optionId === id);

  const confirm = () => {
    const option = decision.options.find((o) => o.id === selectedId);
    if (!option || confirmed) return;
    const result = submitDecision(decision, option, { onDecision, rejectDecision });
    if (result === 'rejected') {
      setSelectedId(null);
      return;
    }
    setConfirmed(true);
    if (option.tier === 'critical') return; // silnik pokazuje ekran wykrycia
    sounds.playSuccess();
    setScreen('done');
  };

  return (
    <Shell config={config} accent={accent} task={screen === 'done' ? config.waitTask : wifi.task}>
      {screen === 'intro' && (
        <div className="flex-1 min-h-0 flex items-center">
          <StepCard accent={accent} heading={wifi.heading} className="items-center text-center">
            <Wifi size={40} className="mx-auto" style={{ color: accent }} />
            <p className="text-sm sm:text-base font-bold text-white leading-relaxed">{wifi.introText}</p>
            <div className="flex justify-center">
              <ConfirmButton
                accent={accent}
                label={wifi.introButton}
                onClick={() => {
                  sounds.playClick();
                  setScreen('loading');
                }}
                className="w-auto px-10 py-3 text-sm"
              />
            </div>
          </StepCard>
        </div>
      )}

      {screen === 'loading' && (
        <LoaderArea accent={accent} label={wifi.heading} ms={OPEN_LOADER_MS} onDone={() => setScreen('choose')} />
      )}

      {screen === 'choose' && (
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-4">
          <ChoiceCardGrid
            accent={accent}
            options={cards}
            selectedId={selectedId}
            onSelect={(id) => {
              if (confirmed || isLocked(id)) return;
              sounds.playClick();
              setSelectedId(id);
            }}
            label={decision.question}
            columns={cards.length >= 3 ? 3 : 2}
            decisionNum={decision.decisionNum}
          />
          <div className="flex justify-end">
            <ConfirmButton
              accent={accent}
              label={wifi.confirmLabel}
              enabled={Boolean(selectedId) && !confirmed}
              onClick={confirm}
              className="w-auto px-8"
            />
          </div>
        </div>
      )}

      {screen === 'done' && <SuccessCard accent={accent} text={wifi.done} testId="wifi-done" />}
    </Shell>
  );
};

// ---------------------------------------------------------------------------
// PANEL SIECI (etapy 7 i 8)
// ---------------------------------------------------------------------------

const NetworkPanel: React.FC<{
  config: JammerConfig;
  accent: string;
  users: number;
  sum: number;
  alarm?: boolean;
  /** Podpowiedź pod nagłówkiem alarmu (pojawia się po chwili). */
  hint?: string;
}> = ({ config, accent, users, sum, alarm = false, hint }) => {
  const { panel, alert } = config;
  const name = networkNameFor(config, useDecisionChoice(config.wifi.decision.decisionNum)?.optionId);
  return (
    <div className="flex-1 min-h-0 flex flex-col justify-center gap-4 w-full max-w-4xl mx-auto">
      {alarm && (
        <div
          role="alert"
          data-testid="jammer-alarm"
          className="shrink-0 rounded-xl border-2 border-[#ff3366] bg-[#2a0610] px-5 py-4 flex items-center gap-4 animate-in fade-in zoom-in duration-200"
          style={{ boxShadow: '0 0 28px #ff336688, inset 0 0 24px #ff336633' }}
        >
          <Siren size={40} className="shrink-0 text-[#ff3366] animate-pulse" />
          <div className="space-y-1">
            <p className="text-lg sm:text-xl font-black tracking-widest text-[#ff3366]">{alert.title}</p>
            <p className="text-sm sm:text-base font-bold tracking-wider text-red-100">{alert.text}</p>
            {hint && (
              <p
                data-testid="jammer-alarm-hint"
                className="pt-1 text-sm sm:text-base font-black tracking-wider text-white animate-in fade-in duration-500"
              >
                {hint}
              </p>
            )}
          </div>
        </div>
      )}

      <div
        data-testid="network-panel"
        className="rounded-xl border-2 bg-[#08101a] p-5 flex flex-col gap-4"
        style={{ borderColor: alarm ? '#ff336688' : `${accent}88`, boxShadow: alarm ? undefined : `0 0 20px ${accent}22` }}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Wifi size={28} style={{ color: accent }} />
          <span className="text-sm font-black tracking-widest text-gray-300">{panel.networkLabel}</span>
          <span data-testid="network-name" className="text-base sm:text-lg font-black tracking-wider text-white break-all">
            {name}
          </span>
          <span
            className="ml-auto flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-black tracking-widest"
            style={{ borderColor: accent, color: accent, backgroundColor: `${accent}1a` }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
            {panel.activeLabel}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-gray-700 bg-black/40 px-4 py-4 space-y-2">
            <span className="block text-xs sm:text-sm font-black tracking-widest text-gray-300">{panel.usersLabel}</span>
            <span data-testid="network-users" className="block text-3xl sm:text-4xl font-black text-white tabular-nums">
              {groupThousands(users)}
            </span>
          </div>
          <div className="rounded-lg border border-gray-700 bg-black/40 px-4 py-4 space-y-2">
            <span className="block text-xs sm:text-sm font-black tracking-widest text-gray-300">{panel.sumLabel}</span>
            <span
              data-testid="network-sum"
              className="block text-3xl sm:text-4xl font-black tabular-nums whitespace-nowrap"
              style={{ color: accent }}
            >
              {formatAmount(sum, panel.currency)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// ETAP 7: CZĘSTOTLIWOŚCI I URUCHOMIENIE WIFI
// ---------------------------------------------------------------------------

type FreqScreen = 'grid' | 'jammed' | 'activating' | 'panel';

const FreqSection: React.FC<SectionProps & { completed: boolean }> = ({ config, accent, onComplete, completed }) => {
  const { freq, panel } = config;
  const lastUserIdx = Math.max(0, panel.initialUsers.length - 1);
  const [screen, setScreen] = useState<FreqScreen>(completed ? 'panel' : 'grid');
  const [placed, setPlaced] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [bounce, setBounce] = useState<string | null>(null);
  const [userIdx, setUserIdx] = useState(completed ? lastUserIdx : 0);
  const cubes = useShuffled(freq.slots);
  const bounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const complete = useOnce(onComplete);

  const placedCount = freq.slots.filter((s) => placed[s]).length;
  const allPlaced = placedCount === freq.slots.length;

  useEffect(
    () => () => {
      if (bounceTimer.current) clearTimeout(bounceTimer.current);
    },
    []
  );

  useAfter(screen === 'grid' && allPlaced, ALL_PLACED_MS, () => setScreen('jammed'));

  // Panel po aktywacji: kolejni użytkownicy co ~1 s, po ostatnim — koniec etapu.
  useEffect(() => {
    if (screen !== 'panel' || completed) return;
    const t = setTimeout(() => {
      if (userIdx < lastUserIdx) {
        sounds.playClick(1000, 0.05);
        setUserIdx((i) => i + 1);
      } else {
        complete();
      }
    }, USER_STEP_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, userIdx, completed]);

  const tryPlace = (cube: string, slot: string) => {
    if (screen !== 'grid' || placed[slot] || placed[cube]) return;
    setSelected(null);
    if (!cubeFitsSlot(cube, slot)) {
      sounds.playError();
      setBounce(slot);
      if (bounceTimer.current) clearTimeout(bounceTimer.current);
      bounceTimer.current = setTimeout(() => setBounce(null), BOUNCE_MS);
      return;
    }
    if (placedCount + 1 === freq.slots.length) sounds.playSuccess();
    else sounds.playClick();
    setBounce(null);
    setPlaced((p) => ({ ...p, [slot]: true }));
  };

  const drag = usePointerDrag<string>({
    onDrop: ({ itemId, zoneId }) => tryPlace(itemId, zoneId),
    onTap: (cube) => {
      if (screen !== 'grid' || placed[cube]) return;
      sounds.playClick();
      setSelected((s) => (s === cube ? null : cube));
    },
    canDrag: (cube) => screen === 'grid' && !placed[cube],
    accepts: (_cube, slot) => !placed[slot]
  });

  const task =
    screen === 'grid' ? freq.task : screen === 'jammed' || screen === 'activating' ? freq.activateTask : panel.task;

  return (
    <Shell config={config} accent={accent} task={task}>
      {screen === 'grid' && (
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-4 w-full max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm sm:text-base font-bold text-white">{freq.text}</p>
            <span className="text-xs font-black tracking-widest shrink-0" style={{ color: accent }}>
              {`${placedCount}/${freq.slots.length}`}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {freq.slots.map((slot) => {
              const isPlaced = placed[slot];
              const isBounce = bounce === slot;
              const over = drag.isOver(slot);
              const target = !isPlaced && (Boolean(selected) || drag.isDropTarget(slot));
              return (
                <div
                  key={slot}
                  ref={drag.zoneRef(slot)}
                  data-testid={`freq-slot-${slot}`}
                  role="button"
                  tabIndex={isPlaced ? -1 : 0}
                  aria-label={slot}
                  onClick={() => selected && tryPlace(selected, slot)}
                  onKeyDown={keyActivate(() => selected && tryPlace(selected, slot))}
                  className={`h-20 sm:h-24 rounded-xl border-2 flex items-center justify-center text-base sm:text-lg font-black tracking-widest transition-all ${
                    isPlaced ? '' : 'border-dashed cursor-pointer'
                  } ${isBounce ? 'animate-pulse' : ''}`}
                  style={
                    isPlaced
                      ? { borderColor: accent, background: `linear-gradient(145deg, ${accent}40, ${accent}12)`, color: '#fff' }
                      : isBounce
                        ? { borderColor: '#ff3366', backgroundColor: '#ff336633', color: '#fecdd3' }
                        : over
                          ? { borderColor: accent, backgroundColor: `${accent}33`, color: '#fff' }
                          : target
                            ? { borderColor: `${accent}aa`, backgroundColor: `${accent}0f`, color: '#e5e7eb' }
                            : { borderColor: '#4b5563', backgroundColor: '#0b1220', color: '#9ca3af' }
                  }
                >
                  {isPlaced && <Check size={18} className="mr-2" style={{ color: accent }} />}
                  {slot}
                </div>
              );
            })}
          </div>

          <div className="h-8 flex items-center justify-center">
            {bounce && (
              <div
                role="status"
                className="px-3 py-1.5 rounded-lg border border-red-500/60 bg-red-950/40 text-xs font-bold text-red-200"
              >
                {freq.wrongDropHint}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3 min-h-[4.5rem]">
            {cubes
              .filter((c) => !placed[c])
              .map((cube) => {
                const dragProps = drag.getDragProps(cube);
                const isSel = selected === cube;
                return (
                  <div
                    key={cube}
                    data-testid={`freq-cube-${cube}`}
                    role="button"
                    tabIndex={0}
                    aria-label={cube}
                    aria-pressed={isSel}
                    onKeyDown={keyActivate(() => {
                      sounds.playClick();
                      setSelected((s) => (s === cube ? null : cube));
                    })}
                    {...dragProps}
                    className={`w-32 h-16 rounded-lg border-2 flex items-center justify-center text-sm sm:text-base font-black tracking-widest text-white cursor-grab transition-all ${
                      drag.draggedId === cube ? 'opacity-40' : ''
                    }`}
                    style={{
                      ...dragProps.style,
                      borderColor: accent,
                      background: `linear-gradient(145deg, ${accent}40, ${accent}12)`,
                      boxShadow: isSel ? `0 0 0 3px ${accent}, 0 0 20px ${accent}88` : `0 6px 16px -8px ${accent}`
                    }}
                  >
                    {cube}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {screen === 'jammed' && (
        <div className="flex-1 min-h-0 flex items-center">
          <StepCard accent={accent} heading={freq.jammedTitle} className="items-center text-center">
            <Wifi size={44} className="mx-auto" style={{ color: accent }} />
            <p className="text-base sm:text-lg font-black tracking-wider text-white">{freq.jammedText}</p>
            <div className="flex justify-center">
              <ConfirmButton
                accent={accent}
                label={freq.activateLabel}
                onClick={() => {
                  sounds.playClick();
                  setScreen('activating');
                }}
                icon={<Wifi size={16} />}
                className="w-auto px-10 py-3 text-sm"
              />
            </div>
          </StepCard>
        </div>
      )}

      {screen === 'activating' && (
        <LoaderArea accent={accent} label={freq.jammedTitle} ms={ACTIVATE_MS} onDone={() => setScreen('panel')} />
      )}

      {screen === 'panel' && (
        <NetworkPanel config={config} accent={accent} users={panel.initialUsers[userIdx] ?? 0} sum={0} />
      )}

      <DragGhost dragging={drag.dragging}>{drag.draggedId}</DragGhost>
    </Shell>
  );
};

/** Panel sieci w trakcie przeskoku czasu (etap 7 zaliczony, alarm jeszcze nieodblokowany). */
const FreqWaitSection: React.FC<SectionProps> = ({ config, accent }) => {
  const timeJump = useMissionStore((s) => s.timeJump);
  const [counters] = useState(() => pickCounters(config.alert.counters, beatContextFrom(useMissionStore.getState())));
  const seenJump = useRef(false);
  const [jumped, setJumped] = useState(false);

  useEffect(() => {
    if (timeJump) seenJump.current = true;
    else if (seenJump.current) setJumped(true);
  }, [timeJump]);

  // Po przeskoku czasu panel pokazuje już stan z 22:36 (start liczników alarmu), przed nim — stan tuż po aktywacji.
  const users = jumped ? counters.users.from : config.panel.initialUsers[config.panel.initialUsers.length - 1] ?? 0;
  const sum = jumped ? counters.sum.from : 0;

  return (
    <Shell config={config} accent={accent} task={config.panel.task}>
      <NetworkPanel config={config} accent={accent} users={users} sum={sum} />
    </Shell>
  );
};

// ---------------------------------------------------------------------------
// ETAP 8a: PANEL PO PRZESKOKU CZASU I ALARM
// ---------------------------------------------------------------------------

const AlertSection: React.FC<SectionProps & { completed: boolean }> = ({ config, accent, onComplete, completed }) => {
  const { alert } = config;
  const [counters] = useState(() => pickCounters(alert.counters, beatContextFrom(useMissionStore.getState())));
  const [alarm, setAlarm] = useState(completed);
  const [progress, setProgress] = useState(completed ? 1 : 0);
  const complete = useOnce(onComplete);
  const escapeReady = useStageStatus(alert.escapeStageId).ready;

  useAfter(!alarm, alert.alertAfterMs, () => {
    sounds.playAlarm();
    setAlarm(true);
  });

  useAfter(alarm && !completed, ALERT_COMPLETE_MS, complete);

  // Po chwili od alarmu podpowiedź, jak wyjść z zakłócacza (gracz nie wiedział, co dalej — QA R3-06).
  const [showHint, setShowHint] = useState(completed);
  useAfter(alarm && !showHint, alert.hintAfterMs, () => setShowHint(true));

  // Liczniki rosną od alarmu przez `countUpMs` (także po onComplete — aplikacja zostaje otwarta).
  useEffect(() => {
    if (!alarm || progress >= 1) return;
    const step = alert.countUpMs > 0 ? TICK_MS / alert.countUpMs : 1;
    const id = setInterval(() => setProgress((p) => Math.min(1, p + step)), TICK_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alarm, progress >= 1]);

  return (
    <Shell config={config} accent={accent} task={!alarm ? config.panel.task : escapeReady ? alert.escapeTask : alert.task}>
      <NetworkPanel
        config={config}
        accent={accent}
        users={countAt(counters.users, progress)}
        sum={countAt(counters.sum, progress)}
        alarm={alarm}
        hint={alarm && showHint ? (escapeReady ? alert.escapeHint : alert.hint) : undefined}
      />
    </Shell>
  );
};

// ---------------------------------------------------------------------------
// APLIKACJA
// ---------------------------------------------------------------------------

export const JammerApp: React.FC<BlockProps<JammerConfig>> = ({ config, onDecision, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission?.mission?.accentColor) || '#00ff66';
  const current: StageStatus = stage ?? { id: config.stageIds.pair, ready: true, completed: false };
  const section = jammerSection(config.stageIds, current);
  const props: SectionProps = { config, accent, onComplete };

  switch (section) {
    case 'pair':
      return <PairSection key="pair" {...props} />;
    case 'pair_wait':
      return (
        <Shell key="pair_wait" config={config} accent={accent} task={config.waitTask}>
          <SuccessCard accent={accent} text={config.pair.jamDone} testId="jam-done" />
        </Shell>
      );
    case 'wifi':
      return <WifiSection key="wifi" {...props} onDecision={onDecision} completed={current.completed} />;
    case 'wifi_wait':
      return (
        <Shell key="wifi_wait" config={config} accent={accent} task={config.waitTask}>
          <SuccessCard accent={accent} text={config.wifi.done} testId="wifi-done" />
        </Shell>
      );
    case 'freq':
      return <FreqSection key="freq" {...props} completed={current.completed} />;
    case 'freq_wait':
      return <FreqWaitSection key="freq_wait" {...props} />;
    case 'alert':
      return <AlertSection key="alert" {...props} completed={current.completed} />;
  }
};
