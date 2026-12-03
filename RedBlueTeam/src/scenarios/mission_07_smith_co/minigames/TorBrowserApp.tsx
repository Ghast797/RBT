// //TOR: PRZEGLĄDARKA (Misja 7, etap tor_search, bez oceny): wyszukiwarka POODLE.COM.
// Klik SZUKAJ BANKÓW -> zapytanie wpisuje się znak po znaku -> krótkie ładowanie -> lista banków.
// Po pokazaniu wyników zalicza etap (raz). Teksty wyłącznie z configu (stages.ts → torBrowserConfig).

import React, { useEffect, useRef, useState } from 'react';
import { Globe, Search } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { sounds } from '../../../engine/audio/soundEffects';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { TorBrowserConfig } from './types';

/** Czas pisania jednego znaku zapytania (ms). */
export const TYPE_MS = 70;
/** Czas ładowania wyników (ms). */
export const SEARCH_LOAD_MS = 1500;

type Screen = 'home' | 'typing' | 'loading' | 'results';

export const TorBrowserApp: React.FC<BlockProps<TorBrowserConfig>> = ({ config: cfg, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const wasCompleted = !!stage?.completed;
  const [screen, setScreen] = useState<Screen>(wasCompleted ? 'results' : 'home');
  const [typed, setTyped] = useState(0);

  const completedRef = useRef(wasCompleted);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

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

  // Wyniki widoczne -> zaliczenie etapu (raz).
  useEffect(() => {
    if (screen !== 'results' || completedRef.current) return;
    completedRef.current = true;
    sounds.playSuccess();
    onCompleteRef.current();
  }, [screen]);

  const startSearch = () => {
    if (screen !== 'home') return;
    sounds.playClick();
    setTyped(0);
    setScreen('typing');
  };

  const query = screen === 'home' ? '' : screen === 'typing' ? cfg.query.slice(0, typed) : cfg.query;
  // ZADANIE na każdym ekranie (mission-standard.md, „Skala M1”); przy wynikach — co dalej.
  const task = screen === 'results' ? cfg.results.task : cfg.home.task;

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
          {screen !== 'results' ? (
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
          ) : (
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
        </div>
      </section>
    </div>
  );
};
