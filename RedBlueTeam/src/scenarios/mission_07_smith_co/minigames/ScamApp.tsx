// //SCAM (Misja 7, etap `scam`, D3): obsługa 5 przejętych logowań w 3 seriach SMS.
// Układ jak faza 2 w M5: lewa strona = karta ofiary (przechwycone dane), prawa = strona banku z ikonami banków;
// odpowiadające pola (LOGIN ↔ LOGIN, PASSWORD ↔ PASSWORD, KOD SMS ↔ KOD SMS) stoją na tej samej wysokości.
// Przenoszenie: silnik `useFieldTransfer` (drag-and-drop + klik–klik) oraz `useTypewriterFields` dla kodu SMS.
// Prawy monitor (`SideMonitor` / `SidePanel`): kolejka ofiar w podziale na serie 1–3.
// Skutek odroczony D1: gdy w `customState[cfg.banksStateKey]` brakuje banku ofiary, przelew przepada automatycznie.
// Teksty wyłącznie z configu (`stages.ts` → `scamConfig`). Punktów nie liczy (silnik, poziom z `resolveScamOutcome`).

import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  Landmark,
  Lock,
  MessageSquare,
  Radio,
  ShieldAlert,
  XCircle
} from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { ModuleLoader } from '../../../engine/components/ModuleLoader';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import {
  TransferGhost,
  TransferSource,
  TransferTarget,
  useFieldTransfer
} from '../../../engine/components/TransferField';
import { sounds } from '../../../engine/audio/soundEffects';
import { buildReport } from '../../../engine/core/report';
import { useTypewriterFields } from '../../../engine/hooks/useTypewriterFields';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import { BANK_LOGOS } from '../stages';
import { bankLogoIcons } from './bankLogo';
import { BankLoginPage } from './BankLoginPage';
import { formatScamAmount, formatSmsAmount, isBankOnFakeSite, resolveScamResult, scamReach } from './scamLogic';
import type { ScamAmount, ScamBankPage, ScamConfig, ScamVictim } from './types';

/** Ładowanie logowania na stronie banku (ms). */
export const SCAM_LOGIN_MS = 1100;
/** Oczekiwanie na kod SMS od ofiary (ms). */
export const SCAM_WAIT_CODE_MS = 1400;
// Wyniki (zatwierdzenie / odmowa / brak banku), baner serii i podsumowanie czekają na DALEJ —
// nic nie przełącza się samo (uwaga właściciela z ręcznego QA, 03.12.2026).

const SMS_TYPEWRITER_TIMINGS = {
  charMs: 90,
  firstFieldPauseMs: 350,
  nextFieldPauseMs: 350
};

type TokenId = 'login' | 'password' | 'sms';
type Phase = 'overview' | 'series_banner' | 'victim' | 'done';
type VictimStep = 'bank_missing' | 'login' | 'logging_in' | 'amount' | 'waiting_code' | 'sms_code' | 'confirmed' | 'refused';
type VictimOutcome = 'pending' | 'confirmed' | 'refused' | 'bank_missing';

interface VictimRecord {
  status: VictimOutcome;
  amount?: number;
}

const CREDS_SEQ: readonly TokenId[] = ['login', 'password'];
const SMS_SEQ: readonly TokenId[] = ['sms'];
const EMPTY_SEQ: readonly TokenId[] = [];

const FALLBACK_BANK_COLOR = '#38bdf8';

function getBankVisual(bankId: string) {
  const logo = BANK_LOGOS.find((l) => l.bankId === bankId);
  const Icon = (logo?.icon && bankLogoIcons[logo.icon]) || Landmark;
  return {
    color: logo?.color ?? FALLBACK_BANK_COLOR,
    Icon,
    name: logo?.name ?? bankId
  };
}

export const ScamApp: React.FC<BlockProps<ScamConfig>> = ({ config: cfg, onDecision, onComplete, stage }) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#00ff66';
  const savedBanks = useMissionStore((s) => s.customState[cfg.banksStateKey]);
  // D3 liczy tylko ofiary, które mogły się zalogować (bank na stronie z //EDYTORA).
  const reach = useMemo(() => scamReach(cfg.victims, savedBanks), [cfg.victims, savedBanks]);

  const wasCompleted = !!stage?.completed;

  const [phase, setPhase] = useState<Phase>(wasCompleted ? 'done' : 'overview');
  const [bannerSeries, setBannerSeries] = useState<1 | 2 | 3>(1);
  const [victimIndex, setVictimIndex] = useState(0);
  const [victimStep, setVictimStep] = useState<VictimStep>('login');
  const [selectedBankId, setSelectedBankId] = useState<string>(() => cfg.banks[0]?.bankId ?? '');
  const [wrongBankError, setWrongBankError] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<ScamAmount | null>(null);
  // Ś9: kwota zaznaczona (podgląd SMS-a), zatwierdzana dopiero przyciskiem „WYŚLIJ ZLECENIE”.
  const [pendingAmount, setPendingAmount] = useState<ScamAmount | null>(null);
  const [records, setRecords] = useState<Record<string, VictimRecord>>(() =>
    Object.fromEntries(cfg.victims.map((v) => [v.id, { status: 'pending' as VictimOutcome }]))
  );
  const [finalTransfers, setFinalTransfers] = useState<number | null>(null);
  // Seria ofiar widoczna w kolejce dopiero po jej komunikacie „WYKRYTO…” (QA R1-UI-01).
  const [revealedSeries, setRevealedSeries] = useState<number>(() =>
    wasCompleted ? Math.max(1, ...cfg.victims.map((v) => v.series)) : 1
  );
  // 0/5 (critical): bez ekranu „wróć do rozmowy” pod modalem porażki (QA R1-UI-02).
  const [failed, setFailed] = useState(false);
  // Wynik ofiary na ekranie: rekordy do przekazania dalej po kliknięciu DALEJ.
  const [resultRecords, setResultRecords] = useState<Record<string, VictimRecord> | null>(null);
  // Baner serii: od której ofiary ruszyć po kliknięciu DALEJ.
  const [bannerNext, setBannerNext] = useState<{ idx: number; records: Record<string, VictimRecord> } | null>(null);

  const completedRef = useRef(wasCompleted);
  const decisionReportedRef = useRef(wasCompleted);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onDecisionRef = useRef(onDecision);
  onDecisionRef.current = onDecision;

  const victim: ScamVictim | undefined = cfg.victims[victimIndex];
  const selectedBank: ScamBankPage | undefined = cfg.banks.find((b) => b.bankId === selectedBankId) ?? cfg.banks[0];

  const tokenValues: Record<TokenId, string> = useMemo(
    () => ({
      login: victim?.login ?? '',
      password: victim?.password ?? '',
      sms: victim?.smsCode ?? ''
    }),
    [victim]
  );

  const smsTypingSeq = phase === 'victim' && victimStep === 'sms_code' ? SMS_SEQ : EMPTY_SEQ;
  const transferActiveSeq =
    phase !== 'victim'
      ? EMPTY_SEQ
      : victimStep === 'login'
        ? CREDS_SEQ
        : victimStep === 'sms_code'
          ? SMS_SEQ
          : EMPTY_SEQ;

  const typer = useTypewriterFields(tokenValues, smsTypingSeq, SMS_TYPEWRITER_TIMINGS);
  const transfer = useFieldTransfer<TokenId>({
    active: transferActiveSeq,
    ready: (id) => (id === 'sms' ? typer.isTyped('sms') : true)
  });

  // Referencje do stabilnych resetów (unikamy zależności od obiektu `transfer`/`typer` w efektach).
  const resetTransferRef = useRef(transfer.reset);
  resetTransferRef.current = transfer.reset;
  const resetTyperRef = useRef(typer.reset);
  resetTyperRef.current = typer.reset;

  const finishMissionStage = useCallback(
    (finalRecords: Record<string, VictimRecord>) => {
      const transfers = cfg.victims.filter((v) => finalRecords[v.id]?.status === 'confirmed').length;
      setFinalTransfers(transfers);
      setPhase('done');

      if (!decisionReportedRef.current) {
        decisionReportedRef.current = true;
        const { outcome, answer } = resolveScamResult(cfg.decision, transfers, reach);
        onDecisionRef.current(buildReport(cfg.decision, { ...outcome, label: answer }));
        if (outcome.tier === 'critical') {
          // Silnik uruchomi modal porażki (OPERACJA NIEUDANA); nie wywołujemy onComplete.
          setFailed(true);
          completedRef.current = true;
          return;
        }
      }

    },
    [cfg.decision, cfg.victims, reach]
  );

  // DALEJ na podsumowaniu: zalicza etap (silnik zamyka aplikację i startuje rozmowę).
  const handleDoneNext = () => {
    sounds.playClick();
    completedRef.current = true;
    onCompleteRef.current();
  };

  const advanceFromVictimRef = useRef<(idx: number, updated: Record<string, VictimRecord>) => void>(() => {});

  const startVictim = useCallback(
    (idx: number, nextRecords: Record<string, VictimRecord>) => {
      const nextVictim = cfg.victims[idx];
      if (!nextVictim) {
        finishMissionStage(nextRecords);
        return;
      }
      resetTransferRef.current();
      resetTyperRef.current();
      setResultRecords(null);
      setBannerNext(null);
      setVictimIndex(idx);
      setWrongBankError(false);
      setSelectedAmount(null);
      setPhase('victim');

      if (!isBankOnFakeSite(savedBanks, nextVictim.bankId)) {
        sounds.playError();
        setVictimStep('bank_missing');
        const updated: Record<string, VictimRecord> = {
          ...nextRecords,
          [nextVictim.id]: { status: 'bank_missing' }
        };
        setRecords(updated);
        setResultRecords(updated);
        return;
      }

      // Prawa strona startuje na innym banku niż bank ofiary — gracz musi znaleźć stronę wyglądającą jak lewa.
      setSelectedBankId(cfg.banks.find((b) => b.bankId !== nextVictim.bankId)?.bankId ?? cfg.banks[0]?.bankId ?? '');
      setVictimStep('login');
    },
    [cfg.victims, cfg.banks, savedBanks, finishMissionStage]
  );

  const advanceFromVictim = useCallback(
    (currentIdx: number, updatedRecords: Record<string, VictimRecord>) => {
      const nextIdx = currentIdx + 1;
      const currentVictim = cfg.victims[currentIdx];
      const nextVictim = cfg.victims[nextIdx];
      if (!nextVictim) {
        finishMissionStage(updatedRecords);
        return;
      }
      if (currentVictim && nextVictim.series !== currentVictim.series) {
        sounds.playNotification();
        setBannerSeries(nextVictim.series);
        setRevealedSeries((s) => Math.max(s, nextVictim.series));
        setBannerNext({ idx: nextIdx, records: updatedRecords });
        setPhase('series_banner');
      } else {
        startVictim(nextIdx, updatedRecords);
      }
    },
    [cfg.victims, finishMissionStage, startVictim]
  );
  advanceFromVictimRef.current = advanceFromVictim;

  // DALEJ po wyniku ofiary (zatwierdzenie / odmowa / brak banku).
  const handleResultNext = () => {
    if (!resultRecords) return;
    sounds.playClick();
    const updated = resultRecords;
    setResultRecords(null);
    advanceFromVictimRef.current(victimIndex, updated);
  };

  // DALEJ na banerze kolejnej serii SMS.
  const handleBannerNext = () => {
    if (!bannerNext) return;
    sounds.playClick();
    startVictim(bannerNext.idx, bannerNext.records);
  };

  const handleShowData = () => {
    if (phase !== 'overview') return;
    sounds.playClick();
    startVictim(0, records);
  };

  const handleSelectBank = (bankId: string) => {
    if (victimStep !== 'login') return;
    sounds.playClick();
    setSelectedBankId(bankId);
    setWrongBankError(false);
  };

  const handleLoginSubmit = () => {
    if (!victim || victimStep !== 'login') return;
    if (!transfer.isFilled('login') || !transfer.isFilled('password')) return;
    if (selectedBankId !== victim.bankId) {
      sounds.playError();
      setWrongBankError(true);
      return;
    }
    sounds.playClick();
    setWrongBankError(false);
    transfer.clearSelection();
    setVictimStep('logging_in');
  };

  const handleLoginLoaded = useCallback(() => {
    sounds.playSuccess();
    setPendingAmount(null);
    setVictimStep('amount');
  }, []);

  const handleChooseAmount = (amount: ScamAmount) => {
    if (!victim || victimStep !== 'amount') return;
    sounds.playClick();
    setSelectedAmount(amount);
    setVictimStep('waiting_code');
  };

  const handleCodeWaitDone = useCallback(() => {
    if (!victim || !selectedAmount) return;
    if (selectedAmount.accepted && victim.smsCode) {
      sounds.playNotification();
      resetTyperRef.current();
      setVictimStep('sms_code');
    } else {
      sounds.playError();
      setVictimStep('refused');
      const updated: Record<string, VictimRecord> = {
        ...records,
        [victim.id]: { status: 'refused' }
      };
      setRecords(updated);
      setResultRecords(updated);
    }
  }, [victim, selectedAmount, records]);

  const handleConfirmTransfer = () => {
    if (!victim || victimStep !== 'sms_code' || !transfer.isFilled('sms')) return;
    sounds.playSuccess();
    transfer.clearSelection();
    setVictimStep('confirmed');
    const updated: Record<string, VictimRecord> = {
      ...records,
      [victim.id]: { status: 'confirmed', amount: selectedAmount?.value }
    };
    setRecords(updated);
    setResultRecords(updated);
  };

  // ZADANIE w nagłówku (jedno zdanie, tryb rozkazujący, z configu).
  const task: string | undefined = (() => {
    if (phase === 'overview') return cfg.tasks.start;
    if (phase === 'done') return failed ? undefined : cfg.tasks.done;
    if (phase === 'series_banner') return cfg.tasks.nextSeries;
    switch (victimStep) {
      case 'login':
      case 'logging_in':
        return cfg.tasks.login;
      case 'amount':
      case 'waiting_code':
        return cfg.tasks.amount;
      case 'sms_code':
        return cfg.tasks.smsCode;
      case 'bank_missing':
      case 'refused':
      case 'confirmed':
        return cfg.tasks.next;
    }
  })();

  const seriesGroups = useMemo(() => {
    const groups: { series: 1 | 2 | 3; victims: ScamVictim[] }[] = [];
    for (const s of [1, 2, 3] as const) {
      const list = cfg.victims.filter((v) => v.series === s);
      if (list.length > 0) groups.push({ series: s, victims: list });
    }
    return groups;
  }, [cfg.victims]);
  const seriesCount = seriesGroups.length;

  const series1Messages = cfg.systemMessages.find((m) => m.series === 1)?.messages ?? [];
  const bannerMessages = cfg.systemMessages.find((m) => m.series === bannerSeries)?.messages ?? [];

  const confirmedCount = cfg.victims.filter((v) => records[v.id]?.status === 'confirmed').length;
  const shownTransfers = finalTransfers ?? confirmedCount;

  const doneColor = failed ? '#ef4444' : accent;

  const victimBankVisual = victim ? getBankVisual(victim.bankId) : null;
  // Strona banku ofiary (wygląd jak prawdziwy bank); zapas na wypadek banku spoza zakładek.
  const victimBankPage: ScamBankPage | undefined = victim
    ? cfg.banks.find((b) => b.bankId === victim.bankId) ?? cfg.banks[0]
    : undefined;
  const selectedBankVisual = selectedBank ? getBankVisual(selectedBank.bankId) : null;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={CreditCard} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      {/* PRAWY MONITOR: KOLEJKA OFIAR (SERIE 1–3) */}
      <SideMonitor>
        <SidePanel
          heading={cfg.labels.queueHeading}
          accent={accent}
          sub={`${cfg.labels.transferConfirmed}: ${confirmedCount}/${reach.reachable}`}
        >
          <div data-testid="scam-queue" className="flex flex-col gap-2.5">
            {seriesGroups.filter((group) => group.series <= revealedSeries).map((group) => (
              <div key={group.series} className="space-y-1">
                <div className="text-[11px] font-black tracking-widest text-gray-400">
                  {`${cfg.labels.series} ${group.series}`}
                </div>
                <div className="space-y-1.5">
                  {group.victims.map((v) => {
                    const rec = records[v.id] ?? { status: 'pending' as VictimOutcome };
                    const isCurrent = phase === 'victim' && victim?.id === v.id;
                    const vis = getBankVisual(v.bankId);
                    return (
                      <div
                        key={v.id}
                        data-testid={`queue-item-${v.id}`}
                        data-status={rec.status}
                        className={`rounded-lg border px-2.5 py-2 transition-all ${
                          isCurrent
                            ? 'bg-[#0e1b2c]'
                            : rec.status === 'confirmed'
                              ? 'border-[#00ff66]/40 bg-[#00ff66]/10'
                              : rec.status === 'refused' || rec.status === 'bank_missing'
                                ? 'border-red-500/40 bg-red-950/25'
                                : 'border-gray-800 bg-[#070e17] opacity-70'
                        }`}
                        style={isCurrent ? { borderColor: accent, boxShadow: `0 0 12px ${accent}33` } : undefined}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-white truncate">{v.login}</span>
                          {rec.status === 'confirmed' && <Check size={14} className="shrink-0 text-[#00ff66]" />}
                          {(rec.status === 'refused' || rec.status === 'bank_missing') && (
                            <XCircle size={14} className="shrink-0 text-red-400" />
                          )}
                          {rec.status === 'pending' && isCurrent && (
                            <span
                              className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                              style={{ backgroundColor: accent }}
                            />
                          )}
                          {rec.status === 'pending' && !isCurrent && (
                            <Clock size={13} className="shrink-0 text-gray-500" />
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-2 mt-0.5 text-[11px]">
                          <span className="font-bold truncate" style={{ color: vis.color }}>
                            {vis.name}
                          </span>
                          {rec.status === 'confirmed' && rec.amount !== undefined && (
                            <span className="font-black text-[#00ff66] shrink-0">
                              {`+${formatScamAmount(rec.amount, cfg.currency)}`}
                            </span>
                          )}
                          {rec.status === 'refused' && (
                            <span className="font-bold text-red-300 shrink-0">{cfg.labels.queueRefused}</span>
                          )}
                          {rec.status === 'bank_missing' && (
                            <span className="font-bold text-red-300 shrink-0">{cfg.labels.queueBankMissing}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </SidePanel>
      </SideMonitor>

      {/* EKRAN 1: POWIADOMIENIE SERII 1 + PODGLĄD SYSTEMU MULTIPŁATNICZEGO */}
      {phase === 'overview' && (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4">
          <div className="w-full max-w-2xl space-y-1.5">
            {series1Messages.map((msg, i) => (
              <div
                key={i}
                className="px-3.5 py-2 rounded-lg border bg-[#09131f] text-xs sm:text-sm font-black tracking-wider flex items-center gap-2.5"
                style={{ borderColor: `${accent}55`, color: i === 0 ? accent : '#e5e7eb' }}
              >
                <Radio size={15} style={{ color: accent }} className="shrink-0" />
                <span>{msg}</span>
              </div>
            ))}
          </div>

          <div
            data-testid="scam-overview-card"
            className="w-full max-w-2xl rounded-2xl border-2 bg-[#08101a] p-6 flex flex-col items-center gap-4 shadow-xl"
            style={{ borderColor: `${accent}80`, boxShadow: `0 0 28px ${accent}22` }}
          >
            <div className="text-xs font-black tracking-widest text-gray-400">{cfg.overview.heading}</div>
            <div className="flex items-center gap-3">
              <span
                className="w-12 h-12 rounded-xl border-2 flex items-center justify-center text-2xl font-black"
                style={{ borderColor: accent, color: accent, backgroundColor: `${accent}18` }}
              >
                {cfg.victims.length}
              </span>
              <div className="text-left">
                <div className="text-sm sm:text-base font-black text-white">{cfg.subtitle}</div>
                <div className="text-xs font-bold text-gray-400">
                  {`${cfg.labels.overviewSeries}: 1–${seriesCount} • ${cfg.labels.overviewLogins}: ${cfg.victims.length}`}
                </div>
              </div>
            </div>
            <button
              type="button"
              data-testid="scam-show-data"
              onClick={handleShowData}
              className="mt-1 px-8 py-3.5 rounded-xl font-black text-sm sm:text-base tracking-widest text-[#05090f] flex items-center gap-2.5 cursor-pointer transition-transform active:scale-95"
              style={{ backgroundColor: accent, boxShadow: `0 0 20px ${accent}55` }}
            >
              <Eye size={18} />
              <span>{cfg.overview.showLabel}</span>
            </button>
          </div>
        </div>
      )}

      {/* BANER KOLEJNEJ SERII SMS (SERIA 2 / SERIA 3) */}
      {phase === 'series_banner' && (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            data-testid={`series-banner-${bannerSeries}`}
            className="max-w-xl w-full rounded-2xl border-2 bg-[#08101a] p-6 flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in-95 duration-200"
            style={{ borderColor: accent, boxShadow: `0 0 28px ${accent}33` }}
          >
            <Radio size={36} style={{ color: accent }} className="animate-pulse" />
            {bannerMessages.map((msg, i) => (
              <div key={i} className="text-base sm:text-lg font-black tracking-widest" style={{ color: accent }}>
                {msg}
              </div>
            ))}
            <ConfirmButton
              accent={accent}
              label={cfg.labels.next}
              onClick={handleBannerNext}
              className="mt-2 px-10"
            />
          </div>
        </div>
      )}

      {/* EKRAN GŁÓWNY: KARTA OFIARY (LEWA) ↔ STRONA BANKU (PRAWA) */}
      {phase === 'victim' && victim && selectedBank && victimBankPage && victimBankVisual && selectedBankVisual && (
        <div className="flex-1 min-h-0 flex flex-col gap-2">
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* LEWY PANEL: PRZECHWYCONE DANE OFIARY */}
            <section
              aria-label={cfg.labels.victimPanelAria}
              data-testid="scam-victim-panel"
              className="flex flex-col min-h-0 rounded-xl border border-amber-400/50 bg-[#08101a] overflow-hidden shadow-xl"
            >
              {/* Górny pasek — ta sama wysokość co pasek zakładek banków po prawej */}
              <div className="h-11 px-3 bg-[#0d1624] border-b border-gray-800 flex items-center justify-between shrink-0">
                <span className="text-xs font-black tracking-wider text-amber-300">
                  {`${cfg.labels.victim} ${victimIndex + 1}/${cfg.victims.length}`}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {`${cfg.labels.series} ${victim.series}/${seriesCount}`}
                </span>
              </div>

              {/* Pasek informacyjny — ta sama wysokość co pasek URL po prawej */}
              <div className="h-9 px-3 bg-[#060c14] border-b border-gray-800 flex items-center gap-2 shrink-0">
                <Radio size={13} className="text-amber-400 shrink-0" />
                <span className="text-xs font-bold text-gray-300 truncate">{`${cfg.overview.heading} • ${cfg.labels.victimCardNote}`}</span>
              </div>

              {/* Zawartość: przy braku banku — karta ofiary z komunikatem; inaczej strona banku, na której ofiara się zalogowała */}
              {victimStep === 'bank_missing' ? (
                <div className="flex-1 min-h-0 p-3 flex flex-col justify-start gap-2.5">
                  <div className="h-14 flex items-center gap-3 px-3 rounded-lg bg-[#0d192b] border border-amber-500/30 shrink-0">
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: victimBankVisual.color }}
                    >
                      <victimBankVisual.Icon size={18} strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <span data-testid="victim-bank-name" className="text-sm font-black tracking-wider text-white block truncate">
                        {victimBankVisual.name}
                      </span>
                      <span className="text-xs text-amber-300/80 block">{cfg.labels.victimCardNoBank}</span>
                    </div>
                  </div>
                  <div
                    data-testid="scam-bank-missing"
                    role="alert"
                    className="rounded-xl border-2 border-red-500/70 bg-red-950/35 p-4 flex flex-col items-center text-center gap-2"
                  >
                    <ShieldAlert size={28} className="text-red-400" />
                    <div className="text-xs sm:text-sm font-black text-red-200 leading-snug">
                      {cfg.messages.bankMissing}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 min-h-0 p-3 flex flex-col">
                  <BankLoginPage
                    bank={victimBankPage}
                    visual={victimBankVisual}
                    title={victimStep === 'login' || victimStep === 'logging_in' ? cfg.labels.bankPageNote : undefined}
                    links={victimStep === 'login' || victimStep === 'logging_in' ? cfg.labels.loginPageLinks : undefined}
                    testId="victim-bank-page"
                  >
                    {(victimStep === 'login' || victimStep === 'logging_in') && (
                      <div className="space-y-2">
                        <TransferSource
                          transfer={transfer}
                          id="login"
                          label={cfg.labels.login}
                          value={victim.login}
                          testId="source-login"
                        />
                        <TransferSource
                          transfer={transfer}
                          id="password"
                          label={cfg.labels.password}
                          value={victim.password}
                          testId="source-password"
                        />
                      </div>
                    )}

                    {(victimStep === 'amount' || victimStep === 'waiting_code') && (
                      <div className="space-y-2">
                        <div className="min-h-[3.5rem] rounded-lg border-2 border-[#00ff66]/40 bg-[#00ff66]/10 px-3 py-2 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-black tracking-widest text-[#00ff66]">{cfg.labels.login}</div>
                            <div className="text-sm font-black text-white truncate">{victim.login}</div>
                          </div>
                          <Check size={16} className="text-[#00ff66] shrink-0" />
                        </div>
                        <div className="min-h-[3.5rem] rounded-lg border-2 border-[#00ff66]/40 bg-[#00ff66]/10 px-3 py-2 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-black tracking-widest text-[#00ff66]">{cfg.labels.password}</div>
                            <div className="text-sm font-black text-white truncate">{victim.password}</div>
                          </div>
                          <Check size={16} className="text-[#00ff66] shrink-0" />
                        </div>
                        {victimStep === 'waiting_code' && (
                          <div className="rounded-lg border border-amber-400/40 bg-amber-950/20 px-3 py-2 text-xs font-bold text-amber-200">
                            {cfg.labels.waitingForCode}
                          </div>
                        )}
                        {victimStep === 'amount' && (
                          <div data-testid="scam-sms-preview" className="rounded-lg border border-amber-400/40 bg-[#060c14] px-2.5 py-2 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-xs font-black tracking-wider text-amber-300">
                              <MessageSquare size={13} className="shrink-0" />
                              <span>{cfg.smsPreview.heading}</span>
                            </div>
                            <div className="text-xs font-bold text-gray-300">{cfg.smsPreview.expected}</div>
                            <div
                              data-testid="scam-sms-preview-text"
                              className="rounded-2xl rounded-tl-sm bg-[#1f2937] border border-gray-600 px-3 py-1.5 text-xs font-bold text-white leading-snug"
                            >
                              {pendingAmount ? (
                                (() => {
                                  const [before, after] = cfg.smsPreview.template
                                    .replace('{bank}', victimBankVisual.name.toUpperCase())
                                    .split('{amount}');
                                  return (
                                    <>
                                      {before}
                                      <span className="text-amber-300 font-black">{formatSmsAmount(pendingAmount.value, cfg.currency)}</span>
                                      {after}
                                    </>
                                  );
                                })()
                              ) : (
                                <span className="text-gray-400">{cfg.smsPreview.placeholder}</span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {(victimStep === 'sms_code' || victimStep === 'confirmed') && (
                      <div className="space-y-2">
                        <div className="min-h-[2.25rem] flex items-center text-xs font-black tracking-wider text-amber-300">
                          {cfg.labels.smsCode}
                        </div>
                        <TransferSource
                          transfer={transfer}
                          id="sms"
                          label={cfg.labels.smsCode}
                          value={typer.shown('sms')}
                          typing={!typer.isTyped('sms')}
                          testId="source-sms"
                        />
                      </div>
                    )}

                    {victimStep === 'refused' && (
                      <div
                        data-testid="scam-refused-banner"
                        role="alert"
                        className="rounded-xl border-2 border-red-500/70 bg-red-950/35 p-4 flex flex-col items-center text-center gap-2"
                      >
                        <XCircle size={28} className="text-red-400" />
                        <div className="text-sm font-black tracking-wider text-red-200">{victim.refusalMessage ?? cfg.messages.refused}</div>
                      </div>
                    )}
                  </BankLoginPage>
                </div>
              )}
            </section>

            {/* PRAWY PANEL: STRONA BANKU Z PRZEŁĄCZNIKIEM IKON */}
            <section
              aria-label={cfg.labels.bankPanelAria}
              data-testid="scam-bank-panel"
              className="flex flex-col min-h-0 rounded-xl border border-sky-500/50 bg-[#08101a] overflow-hidden shadow-xl"
            >
              {/* Górny pasek z ikonami banków (h-11, identyczna wysokość jak po lewej) */}
              <div className="h-11 px-1.5 bg-[#0d1624] border-b border-gray-800 flex items-center gap-1 shrink-0">
                {cfg.banks.map((bank) => {
                  const vis = getBankVisual(bank.bankId);
                  const active = bank.bankId === selectedBank.bankId;
                  const canSwitch = victimStep === 'login';
                  return (
                    <button
                      key={bank.bankId}
                      type="button"
                      title={bank.name}
                      data-testid={`bank-tab-${bank.bankId}`}
                      aria-pressed={active}
                      disabled={!canSwitch && !active}
                      onClick={() => handleSelectBank(bank.bankId)}
                      className={`flex-1 min-w-0 h-8 px-1.5 rounded-md border text-[11px] font-black flex items-center justify-center gap-1 transition-all ${
                        canSwitch ? 'cursor-pointer' : 'cursor-default'
                      } ${
                        active
                          ? 'bg-[#102033] text-white'
                          : canSwitch
                            ? 'border-gray-700 bg-[#070e17] text-gray-400 hover:border-gray-500 hover:text-white'
                            : 'border-gray-800 bg-[#060b12] text-gray-600 opacity-50'
                      }`}
                      style={active ? { borderColor: vis.color, boxShadow: `0 0 10px ${vis.color}44` } : undefined}
                    >
                      <span
                        className="w-4 h-4 rounded-full flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: vis.color }}
                      >
                        <vis.Icon size={10} strokeWidth={2.5} />
                      </span>
                      <span className="truncate">{bank.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Pasek URL banku (h-9, identyczna wysokość jak po lewej) */}
              <div className="h-9 px-3 bg-[#060c14] border-b border-gray-800 flex items-center gap-2 shrink-0">
                <Lock size={13} className="text-sky-400 shrink-0" />
                <span data-testid="bank-url" className="text-xs font-bold text-white truncate">
                  {selectedBank.url}
                </span>
              </div>

              {/* Zawartość: strona wybranego banku (ten sam wygląd co po lewej, gdy bank się zgadza) */}
              {victimStep === 'bank_missing' ? (
                <div className="flex-1 min-h-0 p-3 flex flex-col items-center justify-center gap-4">
                  <div className="text-xs font-bold text-gray-500 text-center px-4">{cfg.messages.bankMissing}</div>
                  <ConfirmButton accent={accent} label={cfg.labels.next} onClick={handleResultNext} className="px-10" />
                </div>
              ) : (
              <div className="flex-1 min-h-0 p-3 flex flex-col">
                <BankLoginPage
                  bank={selectedBank}
                  visual={selectedBankVisual}
                  title={victimStep === 'login' ? cfg.labels.bankPageNote : undefined}
                  links={victimStep === 'login' ? cfg.labels.loginPageLinks : undefined}
                  testId="bank-page"
                >
                {victimStep === 'login' && (
                  <div className="space-y-2">
                    <TransferTarget
                      transfer={transfer}
                      id="login"
                      label={cfg.labels.login}
                      value={victim.login}
                      placeholder={cfg.labels.placeholders.login}
                      testId="target-login"
                    />
                    <TransferTarget
                      transfer={transfer}
                      id="password"
                      label={cfg.labels.password}
                      value={victim.password}
                      placeholder={cfg.labels.placeholders.password}
                      testId="target-password"
                    />
                    {wrongBankError && (
                      <div
                        data-testid="wrong-bank-error"
                        role="alert"
                        className="px-3 py-2 rounded-lg border border-red-500/70 bg-red-950/40 text-xs font-bold text-red-200 flex items-center gap-2"
                      >
                        <AlertTriangle size={14} className="shrink-0 text-red-400" />
                        <span>{cfg.messages.wrongBank}</span>
                      </div>
                    )}
                    <ConfirmButton
                      accent={accent}
                      label={cfg.labels.loginButton}
                      enabled={transfer.isFilled('login') && transfer.isFilled('password')}
                      onClick={handleLoginSubmit}
                    />
                  </div>
                )}
                {victimStep === 'logging_in' && (
                  <div data-testid="scam-login-loader" className="rounded-lg border border-sky-500/40 overflow-hidden h-40">
                    <ModuleLoader
                      accent="#38bdf8"
                      label={cfg.labels.loginButton}
                      durationMs={SCAM_LOGIN_MS}
                      onDone={handleLoginLoaded}
                    />
                  </div>
                )}

                {victimStep === 'amount' && (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-sky-500/40 bg-[#060c14] px-3.5 py-2.5 flex items-center justify-between">
                      <span className="text-xs font-black tracking-wider text-sky-300">{cfg.labels.balance}</span>
                      <span data-testid="victim-balance" className="text-base sm:text-lg font-black text-white">
                        {formatScamAmount(victim.balance, cfg.currency)}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-black tracking-wider text-gray-300">{cfg.labels.amountHeading}</div>
                      {/* Ś9: kwoty w jednym rzędzie, żeby podgląd SMS-a i WYŚLIJ ZLECENIE mieściły się na 1366×768 */}
                      <div className="grid grid-cols-3 gap-2">
                        {victim.amounts.map((amt, i) => (
                          <button
                            key={amt.value}
                            type="button"
                            data-testid={`amount-btn-${i}`}
                            aria-pressed={pendingAmount?.value === amt.value}
                            onClick={() => {
                              sounds.playClick();
                              setPendingAmount(amt);
                            }}
                            className={`w-full py-2.5 px-2 rounded-lg border-2 text-sm sm:text-base font-black text-white tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-[0.99] ${
                              pendingAmount?.value === amt.value
                                ? 'border-[#00ff66] bg-[#0e2234]'
                                : 'border-sky-500/50 bg-[#0b1726] hover:border-[#00ff66] hover:bg-[#0e2234]'
                            }`}
                          >
                            {pendingAmount?.value === amt.value && <Check size={14} className="text-[#00ff66] shrink-0" />}
                            <span className="whitespace-nowrap">{formatScamAmount(amt.value, cfg.currency)}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div data-testid="scam-send-order">
                      <ConfirmButton
                        accent={accent}
                        label={cfg.labels.sendOrder}
                        enabled={!!pendingAmount}
                        onClick={() => pendingAmount && handleChooseAmount(pendingAmount)}
                      />
                    </div>
                  </div>
                )}

                {victimStep === 'waiting_code' && (
                  <div data-testid="scam-wait-code-loader" className="rounded-lg border border-amber-400/40 overflow-hidden h-40">
                    <ModuleLoader
                      accent="#fbbf24"
                      label={cfg.labels.waitingForCode}
                      durationMs={SCAM_WAIT_CODE_MS}
                      onDone={handleCodeWaitDone}
                    />
                  </div>
                )}

                {victimStep === 'sms_code' && (
                  <div className="space-y-2">
                    <div className="min-h-[2.25rem] flex items-center justify-between text-xs font-black tracking-wider text-sky-200">
                      <span>{cfg.labels.smsCode}</span>
                      {selectedAmount && (
                        <span className="text-[#00ff66]">{formatScamAmount(selectedAmount.value, cfg.currency)}</span>
                      )}
                    </div>
                    <TransferTarget
                      transfer={transfer}
                      id="sms"
                      label={cfg.labels.smsCode}
                      value={victim.smsCode}
                      placeholder={cfg.labels.placeholders.smsCode}
                      testId="target-sms"
                    />
                    <ConfirmButton
                      accent={accent}
                      label={cfg.labels.confirmButton}
                      enabled={transfer.isFilled('sms')}
                      onClick={handleConfirmTransfer}
                    />
                  </div>
                )}

                {victimStep === 'confirmed' && (
                  <div
                    data-testid="scam-confirmed-banner"
                    className="rounded-xl border-2 border-[#00ff66] bg-[#00ff66]/15 p-4 flex flex-col items-center text-center gap-2 animate-in fade-in duration-200"
                  >
                    <CheckCircle2 size={32} className="text-[#00ff66]" />
                    <div className="text-sm sm:text-base font-black tracking-widest text-[#00ff66]">
                      {cfg.labels.transferConfirmed}
                    </div>
                    {selectedAmount && (
                      <div className="text-xs font-bold text-white">
                        {formatScamAmount(selectedAmount.value, cfg.currency)}
                      </div>
                    )}
                  </div>
                )}

                {victimStep === 'refused' && (
                  <div className="rounded-xl border border-red-500/50 bg-red-950/25 p-4 text-center text-xs font-bold text-red-200">
                    {victim.refusalMessage ?? cfg.messages.refused}
                  </div>
                )}
                {resultRecords && (victimStep === 'confirmed' || victimStep === 'refused') && (
                  <ConfirmButton accent={accent} label={cfg.labels.next} onClick={handleResultNext} />
                )}
                </BankLoginPage>
              </div>
              )}
            </section>
          </div>

          {transfer.warning && (
            <div
              role="alert"
              className="shrink-0 px-3 py-1.5 rounded-lg border border-red-500/60 bg-red-950/40 text-xs font-bold text-red-200 flex items-center justify-center gap-2"
            >
              <AlertCircle size={14} className="shrink-0 text-red-400" />
              <span>{transfer.warning}</span>
            </div>
          )}
        </div>
      )}

      {/* EKRAN KOŃCOWY */}
      {phase === 'done' && (
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <div
            data-testid="scam-done-summary"
            className="max-w-xl w-full rounded-2xl border-2 p-6 flex flex-col items-center text-center gap-3 animate-in fade-in zoom-in-95 duration-300"
            style={{ borderColor: doneColor, backgroundColor: `${doneColor}12`, boxShadow: `0 0 28px ${doneColor}33` }}
          >
            {failed ? (
              <XCircle size={44} style={{ color: doneColor }} />
            ) : (
              <CheckCircle2 size={44} style={{ color: doneColor }} />
            )}
            <h3 className="text-xl font-black tracking-widest" style={{ color: doneColor }}>
              {`${cfg.labels.transferConfirmed}: ${shownTransfers}/${reach.reachable}`}
            </h3>
            {!failed && <p className="text-sm font-bold text-white leading-snug">{cfg.tasks.done}</p>}
            {!failed && (
              <ConfirmButton accent={accent} label={cfg.labels.next} onClick={handleDoneNext} className="mt-1 px-10" />
            )}
          </div>
        </div>
      )}

      <TransferGhost transfer={transfer} valueOf={(id) => tokenValues[id]} />
    </div>
  );
};
