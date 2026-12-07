// Klocek „POODLE.COM” (M7 //TOR: PRZEGLĄDARKA, M9 //TOR: PRZEGLĄDARKA):
// Tryb listy (M7): start -> pisanie zapytania -> ładowanie -> lista banków (auto onComplete).
// Tryb zakupu (M9): start -> pisanie zapytania -> ładowanie -> karty z „KUP ZA ₿” (D1) -> potwierdzenie -> DALEJ.
// Obsługuje też powrót po błędnym zakupie (`rebuy`): pokazuje wyniki od razu z „KUPIONO” przy pierwszej karcie i bez ponownej oceny.

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Globe, Search, ShoppingCart } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { ConfirmButton } from '../components/ConfirmButton';
import { ChoiceZone } from '../components/ChoiceZone';
import { sounds } from '../audio/soundEffects';
import { useShuffled } from '../core/shuffle';
import { submitDecision, type ReportableDecision, type ReportableOption } from '../core/report';
import { useDecisionChoice, useMissionStore } from '../store/useMissionStore';
import type { BlockProps } from '../types/mission';

/** Czas pisania jednego znaku zapytania (ms). */
export const TYPE_MS = 70;
/** Czas ładowania wyników (ms). */
export const SEARCH_LOAD_MS = 1500;

export interface PoodleListBank {
  bankId: string;
  name: string;
}

export interface PoodlePurchaseOption extends ReportableOption {
  desc?: string;
}

export interface PoodleBrowserConfig {
  title: string;
  subtitle: string;
  stageId: string;
  home: {
    brand: string;
    prompt: string;
    searchLabel: string;
    task: string;
  };
  query: string;
  results: {
    task: string;
    brand: string;
    heading: string;
    /** Tryb listy (M7): tylko podgląd pozycji. */
    banks?: PoodleListBank[];
    /** Tryb zakupu (M9): tasowane karty z decyzją. */
    buyLabel?: string;
    decision?: ReportableDecision & { options: PoodlePurchaseOption[] };
  };
  /** Ekran po zakupie (tylko tryb zakupu). */
  purchased?: {
    title: string;
    task: string;
    nextLabel: string;
  };
  /** Drugi etap przeglądarki (powrót po błędnym zakupie, bez ponownej oceny). */
  rebuy?: {
    stageId: string;
    task: string;
    boughtLabel: string;
    /** ZADANIE na ekranie po dokupieniu (np. powrót do innej aplikacji niż czat). Domyślnie `purchased.task`. */
    purchasedTask?: string;
  };
}

type Screen = 'home' | 'typing' | 'loading' | 'results' | 'purchased';

export const PoodleBrowser: React.FC<BlockProps<PoodleBrowserConfig>> = ({ config: cfg, onDecision, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const decisionNum = cfg.results.decision?.decisionNum;
  const previousChoice = useDecisionChoice(decisionNum ?? -1);

  const isPurchaseMode = !!cfg.results.decision;
  const isRebuyStage = !!cfg.rebuy && stage?.id === cfg.rebuy.stageId;
  const isRebuyReady = isRebuyStage && !!stage?.ready && !stage?.completed;
  const wasCompleted = !!stage?.completed && (!cfg.rebuy || stage?.id === cfg.rebuy.stageId);

  const [screen, setScreen] = useState<Screen>(() => {
    if (wasCompleted) return isPurchaseMode ? 'purchased' : 'results';
    if (isRebuyReady) return 'results';
    return 'home';
  });
  const [typed, setTyped] = useState(0);

  const shuffledOptions = useShuffled(cfg.results.decision?.options ?? []);

  const listCompletedRef = useRef(!isPurchaseMode && !!stage?.completed);
  const rebuyEnteredRef = useRef(isRebuyReady);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Gdy etap powtórnego zakupu staje się gotowy po otwarciu aplikacji wcześniej — pokaż wyniki raz.
  useEffect(() => {
    if (isRebuyReady && !rebuyEnteredRef.current) {
      rebuyEnteredRef.current = true;
      setScreen('results');
    } else if (!isRebuyReady) {
      rebuyEnteredRef.current = false;
    }
  }, [isRebuyReady]);

  // Pisanie zapytania znak po znaku.
  useEffect(() => {
    if (screen !== 'typing') return;
    if (typed >= cfg.query.length) {
      const t = setTimeout(() => setScreen('loading'), 300);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    return () => clearTimeout(t);
  }, [screen, typed, cfg.query.length]);

  // Ładowanie wyników.
  useEffect(() => {
    if (screen !== 'loading') return;
    const t = setTimeout(() => setScreen('results'), SEARCH_LOAD_MS);
    return () => clearTimeout(t);
  }, [screen]);

  // Tryb listy (M7): wyniki widoczne -> zaliczenie etapu (raz).
  useEffect(() => {
    if (isPurchaseMode || screen !== 'results' || listCompletedRef.current) return;
    listCompletedRef.current = true;
    sounds.playSuccess();
    onCompleteRef.current();
  }, [isPurchaseMode, screen]);

  const startSearch = () => {
    if (screen !== 'home') return;
    sounds.playClick();
    setTyped(0);
    setScreen('typing');
  };

  const handleBuy = (option: PoodlePurchaseOption) => {
    if (!cfg.results.decision || screen !== 'results') return;
    if (isRebuyReady) {
      if (previousChoice?.optionId === option.id) return;
      sounds.playSuccess();
      setScreen('purchased');
      return;
    }
    const outcome = submitDecision(cfg.results.decision, option, { onDecision, rejectDecision });
    if (outcome === 'rejected') return;
    sounds.playSuccess();
    if (option.tier !== 'critical') {
      setScreen('purchased');
    }
  };

  const handlePurchasedNext = () => {
    sounds.playClick();
    onCompleteRef.current();
  };

  const query = screen === 'home' ? '' : screen === 'typing' ? cfg.query.slice(0, typed) : cfg.query;

  const task =
    screen === 'purchased'
      ? (isRebuyStage && cfg.rebuy?.purchasedTask) || cfg.purchased?.task || cfg.results.task
      : screen === 'results'
      ? isRebuyReady && cfg.rebuy
        ? cfg.rebuy.task
        : cfg.results.task
      : cfg.home.task;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={Globe} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      <section
        aria-label={cfg.home.brand}
        className="flex-1 min-h-0 flex flex-col rounded-xl border overflow-hidden"
        style={{ borderColor: `${accent}66` }}
      >
        <div className="shrink-0 px-3 py-2 bg-[#0d1624] border-b border-gray-800 flex items-center gap-3">
          <span className="flex gap-1" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          </span>
          <div
            data-testid="tor-address"
            className="flex-1 min-w-0 px-3 py-1 rounded-md bg-black/50 border border-gray-700 text-xs sm:text-sm font-bold tracking-wider text-gray-200 truncate"
          >
            {cfg.home.brand}
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-slate-100 text-slate-900 font-sans flex flex-col items-center px-6 py-4 overflow-hidden">
          {screen !== 'results' && screen !== 'purchased' && (
            <div className="flex-1 min-h-0 w-full max-w-2xl flex flex-col items-center justify-center gap-4">
              <h3 className="text-3xl sm:text-5xl font-black tracking-widest text-blue-600">{cfg.home.brand}</h3>
              <div
                data-testid="tor-query"
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border-2 border-slate-300 shadow-sm text-sm sm:text-base font-bold min-h-[2.75rem]"
              >
                <Search size={18} className="shrink-0 text-slate-400" />
                <span className="truncate">{query}</span>
                {screen === 'typing' && <span className="w-0.5 h-5 bg-slate-700 animate-pulse" aria-hidden="true" />}
              </div>
              {screen === 'home' && (
                <>
                  <p className="text-sm sm:text-base font-bold text-slate-700 text-center leading-snug">{cfg.home.prompt}</p>
                  <ConfirmButton
                    accent={accent}
                    label={cfg.home.searchLabel}
                    onClick={startSearch}
                    icon={<Search size={20} />}
                    className="w-auto px-12 py-4 text-base sm:text-lg"
                  />
                </>
              )}
              {screen === 'loading' && (
                <div
                  role="progressbar"
                  aria-label={cfg.home.brand}
                  className="w-full max-w-md h-2 rounded-full bg-slate-300 overflow-hidden"
                >
                  <div className="h-full w-1/3 rounded-full bg-blue-600 animate-pulse" />
                </div>
              )}
            </div>
          )}

          {screen === 'results' && !isPurchaseMode && cfg.results.banks && (
            <div className="flex-1 min-h-0 w-full max-w-3xl flex flex-col gap-3">
              <div className="shrink-0 flex items-center gap-3">
                <span className="text-lg sm:text-xl font-black tracking-widest text-blue-600">{cfg.results.brand}</span>
                <div className="flex-1 min-w-0 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-slate-300 text-xs sm:text-sm font-bold">
                  <Search size={16} className="shrink-0 text-slate-400" />
                  <span className="truncate">{cfg.query}</span>
                </div>
              </div>
              <h3 className="shrink-0 text-lg sm:text-2xl font-black tracking-wide text-slate-900">{cfg.results.heading}</h3>
              <ol data-testid="tor-results" className="flex-1 min-h-0 grid grid-rows-6 gap-1.5 list-none p-0 m-0">
                {cfg.results.banks.map((bank, i) => (
                  <li
                    key={bank.bankId}
                    data-testid={`tor-result-${bank.bankId}`}
                    className="min-h-0 flex items-center gap-4 px-4 rounded-lg bg-white border border-slate-300 shadow-sm"
                  >
                    <span className="w-8 shrink-0 text-xl sm:text-2xl font-black text-blue-600 text-right">{`${i + 1}.`}</span>
                    <span className="text-xl sm:text-3xl font-black tracking-wide text-slate-900">{bank.name}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {screen === 'results' && isPurchaseMode && cfg.results.decision && (
            <div className="flex-1 min-h-0 w-full max-w-4xl flex flex-col gap-4">
              <div className="shrink-0 flex items-center gap-3">
                <span className="text-lg sm:text-xl font-black tracking-widest text-blue-600">{cfg.results.brand}</span>
                <div className="flex-1 min-w-0 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-slate-300 text-xs sm:text-sm font-bold">
                  <Search size={16} className="shrink-0 text-slate-400" />
                  <span className="truncate">{cfg.query}</span>
                </div>
              </div>
              <h3 className="shrink-0 text-lg sm:text-xl font-black tracking-wide text-slate-900">{cfg.results.heading}</h3>
              <div className="flex-1 min-h-0 flex flex-col justify-center">
                <ChoiceZone accent="#2563eb" label={cfg.results.decision.question} className="bg-white/80">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {shuffledOptions.map((opt) => {
                      const alreadyBought = isRebuyReady && previousChoice?.optionId === opt.id;
                      return (
                        <div
                          key={opt.id}
                          data-testid={`tor-offer-${opt.id}`}
                          className={`rounded-xl border-2 bg-white p-5 flex flex-col justify-between gap-4 shadow-sm transition-all ${
                            alreadyBought ? 'border-slate-300 opacity-65' : 'border-slate-300 hover:border-blue-500 hover:shadow-md'
                          }`}
                        >
                          <div className="space-y-2 text-center">
                            <h4 className="text-base sm:text-lg font-black text-slate-900 tracking-wide">{opt.label}</h4>
                            {opt.desc && <p className="text-sm text-slate-600 leading-snug">{opt.desc}</p>}
                          </div>
                          <button
                            type="button"
                            disabled={alreadyBought}
                            onClick={() => handleBuy(opt)}
                            className={`w-full px-4 py-3 rounded-lg font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                              alreadyBought
                                ? 'bg-slate-200 text-slate-500 border border-slate-300 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow cursor-pointer'
                            }`}
                          >
                            <ShoppingCart size={16} />
                            <span>{alreadyBought ? cfg.rebuy?.boughtLabel || 'KUPIONO' : cfg.results.buyLabel || 'KUP ZA ₿'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </ChoiceZone>
              </div>
            </div>
          )}

          {screen === 'purchased' && cfg.purchased && (
            <div className="flex-1 min-h-0 w-full max-w-2xl flex flex-col items-center justify-center gap-5 text-center animate-in fade-in duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 size={34} />
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-wide text-slate-900">{cfg.purchased.title}</h3>
              <ConfirmButton
                accent={accent}
                label={cfg.purchased.nextLabel}
                onClick={handlePurchasedNext}
                className="w-auto px-10 py-3.5 text-base"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
