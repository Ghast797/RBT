// //MAIL (Misja 8, 6 etapów w jednej aplikacji: `mail_login` → `mail_agency` (D1) → `mail_2fa` → `mail_signal` → `mail_compose` → `mail_dispute`):
//   mail_login:   przeniesienie MARKETING@VINCIPR.CLOUD z prawego monitora + złamane hasło z //ŁAMACZ HASEŁ → ZALOGUJ
//   mail_agency:  skrzynka agencji, USTAWIENIA → FILTRY → D1 (wybór adresu przekierowania), pobranie faktury z 25.04 → SESJA WYGASŁA
//   mail_2fa:     logowanie na T.ANDERSON@VINCI-PR.CLOUD: ikona klucza → menedżer haseł → UZUPEŁNIJ (login i hasło wpisują się same),
//                 kod 2FA przeniesiony z tabletu na prawym monitorze (bez oceny) → ZALOGUJ Z KODEM → BRAK MAILI → przeskok czasu
//   mail_signal:  ODEBRANO NOWE MAILE → odczytanie sygnału o wysyłce faktury → DALEJ
//   mail_compose: NOWY MAIL (zablokowane OD/DO, klikane TEMAT/TREŚĆ pisane znak po znaku, ZAŁĄCZ FAKTURĘ, WYŚLIJ) → przeskok czasu
//   mail_dispute: ODEBRANO NOWE MAILE → odczytanie przelewu z banku oraz sporu Greeder i Vinci PR → DALEJ
// Teksty wyłącznie z configu (`stages.ts`). Stan w zwykłym useState (pamięć stanu z AppHost).

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  Check,
  FileText,
  Filter,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  Paperclip,
  Send,
  Settings,
  Tablet
} from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ChoiceCardGrid } from '../../../engine/components/ChoiceZone';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { LOADER_MS, ModuleLoader } from '../../../engine/components/ModuleLoader';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import {
  TransferGhost,
  TransferSource,
  TransferTarget,
  useFieldTransfer
} from '../../../engine/components/TransferField';
import { sounds } from '../../../engine/audio/soundEffects';
import { submitDecision } from '../../../engine/core/report';
import { useShuffled } from '../../../engine/core/shuffle';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps, StageStatus } from '../../../engine/types/mission';
import { disputeProgress, hasReadSignalEmail, mailSection } from './mailLogic';
import type { EmailMessage, MailConfig } from './types';

const LOGIN_FIELD_ID = 'agency_login_email' as const;
const CODE_FIELD_ID = 'two_fa_code' as const;

type AgencyView = 'inbox' | 'settings' | 'filters' | 'forward_choice' | 'filter_done' | 'expired';

/** Wspólna dwukolumnowa skrzynka pocztowa (lista wiadomości + podgląd, bez przewijania okna aplikacji). */
const EmailPane: React.FC<{
  emails: EmailMessage[];
  selectedId: string | null;
  readIds: ReadonlySet<string>;
  accent: string;
  emptyPreviewLabel: string;
  onSelect: (email: EmailMessage) => void;
  renderAttachment?: (email: EmailMessage) => React.ReactNode;
}> = ({ emails, selectedId, readIds, accent, emptyPreviewLabel, onSelect, renderAttachment }) => {
  const selected = emails.find((e) => e.id === selectedId) ?? null;
  return (
    <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-3">
      <div className="min-h-0 rounded-xl border border-gray-800 bg-[#08101a] overflow-y-auto divide-y divide-gray-800/80">
        {emails.map((email) => {
          const isSelected = email.id === selectedId;
          const isRead = readIds.has(email.id);
          return (
            <button
              key={email.id}
              type="button"
              data-testid={`mail-row-${email.id}`}
              onClick={() => onSelect(email)}
              className={`w-full text-left px-3 py-2 transition-colors cursor-pointer flex items-center gap-2.5 text-xs ${
                isSelected ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
              style={isSelected ? { borderLeft: `3px solid ${accent}` } : undefined}
            >
              {/* Jeden wiersz na mail (jak w kliencie poczty): nadawca | temat + podgląd | data — lista mieści się bez przewijania przy 1366×768. */}
              <span className={`w-[42%] shrink-0 font-black truncate ${isRead ? 'text-gray-300' : 'text-white'}`}>
                {email.from}
              </span>
              <span className="flex-1 min-w-0 flex items-center gap-1.5">
                <span className="shrink-0 max-w-full truncate font-bold" style={{ color: accent }}>
                  {email.subject}
                </span>
                {email.attachment && <Paperclip size={12} className="shrink-0" style={{ color: accent }} />}
                <span className="min-w-0 truncate text-gray-400 font-sans">{email.preview}</span>
              </span>
              <span className="text-gray-400 shrink-0 font-bold">{email.date}</span>
            </button>
          );
        })}
      </div>

      <div
        data-testid="mail-preview"
        className="min-h-0 rounded-xl border border-gray-800 bg-[#08101a] p-4 flex flex-col gap-3 overflow-y-auto"
      >
        {!selected ? (
          <div className="flex-1 flex items-center justify-center text-xs sm:text-sm text-gray-400 text-center">
            {emptyPreviewLabel}
          </div>
        ) : (
          <>
            <div className="border-b border-gray-800 pb-2.5 space-y-1 shrink-0">
              <div className="flex items-center justify-between gap-2 text-xs text-gray-400">
                <span className="font-black text-white break-all">{selected.from}</span>
                <span className="shrink-0 font-bold">{selected.date}</span>
              </div>
              <div className="text-sm sm:text-base font-black" style={{ color: accent }}>
                {selected.subject}
              </div>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
              {selected.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {renderAttachment?.(selected)}
          </>
        )}
      </div>
    </div>
  );
};

export const MailApp: React.FC<BlockProps<MailConfig>> = ({
  config: cfg,
  onDecision,
  onComplete,
  stage
}) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#38bdf8';
  const crackedPassword = useMissionStore((s) => s.customState[cfg.crackedStateKey] as string | undefined);
  const rejectDecision = useMissionStore((s) => s.rejectDecision);
  const timeJump = useMissionStore((s) => s.timeJump);
  const pendingBridge = useMissionStore((s) => s.pendingBridge);

  const currentStage: StageStatus = stage ?? { id: cfg.stageIds.login, ready: true, completed: false };
  const section = mailSection(cfg.stageIds, currentStage, Boolean(timeJump || pendingBridge));

  // --- Etap 2: logowanie agencji ---
  const loginTransfer = useFieldTransfer<typeof LOGIN_FIELD_ID>({
    active: section === 'agency_login' ? [LOGIN_FIELD_ID] : []
  });
  const loginEmailPlaced = loginTransfer.isFilled(LOGIN_FIELD_ID);

  // --- Etap 2: skrzynka agencji i D1 ---
  const [agencyView, setAgencyView] = useState<AgencyView>('inbox');
  const [selectedAgencyId, setSelectedAgencyId] = useState<string | null>(null);
  const [readAgencyIds, setReadAgencyIds] = useState<Set<string>>(() => new Set());
  const [filterCreateStep, setFilterCreateStep] = useState(false);
  const [d1SelectedId, setD1SelectedId] = useState<string | null>(null);
  const [d1Locked, setD1Locked] = useState(false);
  const [filterSavedAddress, setFilterSavedAddress] = useState<string | null>(null);
  const [filterWarning, setFilterWarning] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const d1Options = useShuffled(cfg.agencyInbox.decision.options);

  // --- Etap 3: logowanie przez menedżer haseł + kod 2FA z tabletu, skrzynka hakera z sygnałem ---
  const [passMgrOpen, setPassMgrOpen] = useState(false);
  /** Ile znaków (login, potem hasło) wpisał już menedżer haseł; `null` = jeszcze nie użyto UZUPEŁNIJ. */
  const [autofillTyped, setAutofillTyped] = useState<number | null>(null);
  const [twoFaLoggedIn, setTwoFaLoggedIn] = useState(false);
  const [selectedSignalId, setSelectedSignalId] = useState<string | null>(null);
  const [readSignalIds, setReadSignalIds] = useState<Set<string>>(() => new Set());
  const twoFaDoneRef = useRef(false);

  const autofillLoginTotal = cfg.hackerEmail.length;
  const autofillTotal = autofillLoginTotal + cfg.twoFa.maskedPassword.length;
  const autofillStarted = autofillTyped !== null;
  const credentialsFilled = autofillTyped !== null && autofillTyped >= autofillTotal;

  const codeTransfer = useFieldTransfer<typeof CODE_FIELD_ID>({
    active: section === 'two_fa' && credentialsFilled && !twoFaLoggedIn ? [CODE_FIELD_ID] : []
  });
  const codePlaced = codeTransfer.isFilled(CODE_FIELD_ID);

  // --- Etap 5: NOWY MAIL i spór ---
  const [subjectTyped, setSubjectTyped] = useState<number | null>(null);
  const [bodyTyped, setBodyTyped] = useState<number | null>(null);
  const [invoiceAttached, setInvoiceAttached] = useState(false);
  const [sendingMail, setSendingMail] = useState(false);
  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(null);
  const [readDisputeIds, setReadDisputeIds] = useState<Set<string>>(() => new Set());

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Krótkie pobranie załącznika w etapie 2 → SESJA WYGASŁA
  useEffect(() => {
    if (!downloading) return;
    const t = setTimeout(() => {
      sounds.playAlarm();
      setDownloading(false);
      setAgencyView('expired');
    }, 1100);
    return () => clearTimeout(t);
  }, [downloading]);

  // Menedżer haseł wpisuje login, a potem hasło znak po znaku (animacja autouzupełniania)
  const autofillTyping = autofillStarted && !credentialsFilled;
  useEffect(() => {
    if (!autofillTyping) return;
    const id = setInterval(() => {
      sounds.playKeypress();
      setAutofillTyped((n) => Math.min(autofillTotal, (n ?? 0) + 1));
    }, 45);
    return () => clearInterval(id);
  }, [autofillTyping, autofillTotal]);

  // Krótka pauza na ekranie `BRAK MAILI` po zalogowaniu z kodem 2FA → przeskok czasu
  useEffect(() => {
    if (!twoFaLoggedIn || twoFaDoneRef.current) return;
    const t = setTimeout(() => {
      if (twoFaDoneRef.current) return;
      twoFaDoneRef.current = true;
      onCompleteRef.current();
    }, 1000);
    return () => clearTimeout(t);
  }, [twoFaLoggedIn]);

  // Wpisywanie znak po znaku tematu w NOWYM MAILU
  const subjectTotal = cfg.compose.subjectText.length;
  const subjectTyping = subjectTyped !== null && subjectTyped < subjectTotal;
  useEffect(() => {
    if (!subjectTyping) return;
    const id = setInterval(() => {
      setSubjectTyped((n) => Math.min(subjectTotal, (n ?? 0) + 1));
    }, 22);
    return () => clearInterval(id);
  }, [subjectTyping, subjectTotal]);

  // Wpisywanie znak po znaku treści w NOWYM MAILU
  const composeBodyText = cfg.compose.bodyLines.join('\n');
  const bodyTotal = composeBodyText.length;
  const bodyTyping = bodyTyped !== null && bodyTyped < bodyTotal;
  useEffect(() => {
    if (!bodyTyping) return;
    const id = setInterval(() => {
      setBodyTyped((n) => Math.min(bodyTotal, (n ?? 0) + 2));
    }, 16);
    return () => clearInterval(id);
  }, [bodyTyping, bodyTotal]);

  // ---------------------------------------------------------------------------
  // AKCJE
  // ---------------------------------------------------------------------------

  const handleAgencyLogin = () => {
    if (!loginEmailPlaced || !crackedPassword) return;
    sounds.playSuccess();
    onComplete();
  };

  const handleSelectAgencyEmail = (email: EmailMessage) => {
    sounds.playClick();
    setSelectedAgencyId(email.id);
    setFilterWarning(false);
    setReadAgencyIds((prev) => new Set(prev).add(email.id));
  };

  const handleDownloadAttachment = () => {
    if (!filterSavedAddress) {
      sounds.playError();
      setFilterWarning(true);
      return;
    }
    if (downloading) return;
    sounds.playClick();
    setDownloading(true);
  };

  const handleConfirmD1 = () => {
    const opt = d1Options.find((o) => o.id === d1SelectedId);
    if (!opt || d1Locked) return;
    sounds.playClick();
    if (submitDecision(cfg.agencyInbox.decision, opt, { onDecision, rejectDecision }) === 'rejected') {
      setD1SelectedId(null);
      return;
    }
    if (opt.tier === 'critical') {
      setD1Locked(true);
      return;
    }
    sounds.playSuccess();
    setFilterSavedAddress(opt.label);
    setAgencyView('filter_done');
  };

  const handleAutofill = () => {
    if (autofillStarted) return;
    sounds.playClick();
    setPassMgrOpen(false);
    setAutofillTyped(0);
  };

  const handleTwoFaLogin = () => {
    if (!codePlaced || twoFaLoggedIn) return;
    sounds.playSuccess();
    setTwoFaLoggedIn(true);
  };

  const handleSelectSignalEmail = (email: EmailMessage) => {
    sounds.playClick();
    setSelectedSignalId(email.id);
    setReadSignalIds((prev) => new Set(prev).add(email.id));
  };

  const handleSelectDisputeEmail = (email: EmailMessage) => {
    sounds.playClick();
    setSelectedDisputeId(email.id);
    setReadDisputeIds((prev) => new Set(prev).add(email.id));
  };

  // ---------------------------------------------------------------------------
  // ZADANIE W NAGŁÓWKU
  // ---------------------------------------------------------------------------

  const task: string | undefined = (() => {
    switch (section) {
      case 'agency_login':
        return crackedPassword ? cfg.agencyLogin.tasks.readyToLogin : cfg.agencyLogin.tasks.needCrack;
      case 'agency_inbox':
        if (agencyView === 'forward_choice') return cfg.agencyInbox.tasks.chooseForwardAddress;
        if (agencyView === 'expired') return cfg.agencyInbox.tasks.sessionExpired;
        if (filterSavedAddress) return cfg.agencyInbox.tasks.downloadAttachment;
        return cfg.agencyInbox.tasks.openSettings;
      case 'agency_expired':
        return cfg.agencyInbox.tasks.sessionExpired;
      case 'two_fa':
        if (twoFaLoggedIn) return cfg.twoFa.tasks.emptyInbox;
        return credentialsFilled ? cfg.twoFa.tasks.enterCode : cfg.twoFa.tasks.autofill;
      case 'waiting_jump':
        return undefined;
      case 'signal_inbox':
        return cfg.signalInbox.task;
      case 'compose':
        return cfg.compose.task;
      case 'dispute_inbox':
        return cfg.disputeInbox.task;
    }
  })();

  // ---------------------------------------------------------------------------
  // WIDOKI
  // ---------------------------------------------------------------------------

  let body: React.ReactNode;

  if (section === 'agency_login') {
    const showLoginSource = !loginEmailPlaced;
    body = (
      <>
        <div className="flex-1 min-h-0 flex flex-col justify-center max-w-xl w-full mx-auto">
          <div className="rounded-xl border border-gray-800 bg-[#08101a] p-6 space-y-4">
            <div className="text-sm sm:text-base font-black tracking-widest text-white border-b border-gray-800 pb-2.5">
              {cfg.agencyLogin.heading}
            </div>

            <TransferTarget
              transfer={loginTransfer}
              id={LOGIN_FIELD_ID}
              label={cfg.agencyLogin.loginLabel}
              value={cfg.agencyEmail}
              placeholder={cfg.agencyLogin.loginPlaceholder}
              interactive={!loginEmailPlaced}
              testId="mail-login-target"
            />

            {loginTransfer.warning && (
              <div className="text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-400/40 rounded-lg px-3 py-2">
                {loginTransfer.warning}
              </div>
            )}

            <div className="min-h-[3.5rem] rounded-lg border-2 border-gray-700 bg-[#060c14] px-3 py-2 flex flex-col justify-center">
              <div className="text-xs font-black tracking-widest text-gray-400">
                {cfg.agencyLogin.passwordLabel}
              </div>
              <div
                data-testid="mail-login-password"
                className={`text-sm font-mono ${crackedPassword ? 'font-black text-emerald-300' : 'text-gray-400'}`}
              >
                {crackedPassword || cfg.agencyLogin.passwordLockedHint}
              </div>
            </div>

            <ConfirmButton
              accent={accent}
              label={cfg.agencyLogin.submitLabel}
              enabled={loginEmailPlaced && Boolean(crackedPassword)}
              onClick={handleAgencyLogin}
            />
          </div>
        </div>

        {showLoginSource && (
          <SideMonitor>
            <SidePanel accent={accent} heading={cfg.agencyLogin.sourcePanel.heading} sub={cfg.agencyLogin.sourcePanel.sub}>
              <TransferSource
                transfer={loginTransfer}
                id={LOGIN_FIELD_ID}
                label={cfg.agencyLogin.sourcePanel.label}
                value={cfg.agencyEmail}
                testId="mail-login-source"
                accent="#fbbf24"
              />
            </SidePanel>
          </SideMonitor>
        )}
        <TransferGhost transfer={loginTransfer} valueOf={() => cfg.agencyEmail} />
      </>
    );
  } else if (section === 'agency_inbox') {
    if (agencyView === 'expired') {
      body = (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center max-w-lg w-full mx-auto text-center gap-4">
          <div className="rounded-xl border-2 border-amber-500/60 bg-amber-950/20 p-6 space-y-3 w-full">
            <AlertTriangle size={34} className="text-amber-400 mx-auto" />
            <div data-testid="mail-session-expired" className="text-base sm:text-lg font-black tracking-widest text-amber-300">
              {cfg.agencyInbox.sessionExpiredTitle}
            </div>
            <p className="text-xs sm:text-sm text-gray-200 font-sans leading-relaxed">
              {cfg.agencyInbox.sessionExpiredText}
            </p>
            <ConfirmButton
              accent={accent}
              label={cfg.agencyInbox.sessionExpiredNextLabel}
              onClick={() => {
                sounds.playClick();
                onComplete();
              }}
            />
          </div>
        </div>
      );
    } else if (agencyView === 'settings') {
      body = (
        <div className="flex-1 min-h-0 flex flex-col gap-3 max-w-3xl w-full mx-auto justify-center">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-black tracking-widest text-white">
              {cfg.agencyInbox.settingsHeading}
            </h3>
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setAgencyView('inbox');
              }}
              className="px-3 py-1.5 rounded-lg border border-gray-700 text-xs font-bold text-gray-300 hover:border-gray-500 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>{cfg.agencyInbox.backToInboxLabel}</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {cfg.agencyInbox.settingsTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                data-testid={`mail-settings-${tile.id}`}
                disabled={!tile.enabled}
                onClick={() => {
                  if (!tile.enabled) return;
                  sounds.playClick();
                  setAgencyView('filters');
                }}
                className="rounded-xl border-2 p-5 text-center font-black text-sm tracking-widest transition-all disabled:opacity-40 disabled:cursor-default enabled:cursor-pointer enabled:hover:-translate-y-0.5"
                style={{
                  borderColor: tile.enabled ? accent : '#374151',
                  backgroundColor: tile.enabled ? `${accent}14` : '#08101a',
                  color: tile.enabled ? '#fff' : '#9ca3af'
                }}
              >
                {tile.label}
              </button>
            ))}
          </div>
        </div>
      );
    } else if (agencyView === 'filters') {
      body = (
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-4 max-w-2xl w-full mx-auto">
          <div className="rounded-xl border border-gray-800 bg-[#08101a] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2.5">
              <div className="flex items-center gap-2 text-sm font-black tracking-widest text-white">
                <Filter size={16} style={{ color: accent }} />
                <span>{cfg.agencyInbox.filtersHeading}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setAgencyView('settings');
                }}
                className="text-xs font-bold text-gray-400 hover:text-white cursor-pointer"
              >
                {cfg.agencyInbox.backToInboxLabel}
              </button>
            </div>

            <div className="text-sm text-gray-300 font-bold">{cfg.agencyInbox.noFiltersText}</div>

            {!filterCreateStep ? (
              <ConfirmButton
                accent={accent}
                label={cfg.agencyInbox.createFilterLabel}
                onClick={() => {
                  sounds.playClick();
                  setFilterCreateStep(true);
                }}
              />
            ) : (
              <ConfirmButton
                accent={accent}
                label={cfg.agencyInbox.addForwardLabel}
                onClick={() => {
                  sounds.playClick();
                  setAgencyView('forward_choice');
                }}
              />
            )}
          </div>
        </div>
      );
    } else if (agencyView === 'forward_choice') {
      body = (
        <div className="flex-1 min-h-0 flex flex-col justify-center gap-3 max-w-4xl w-full mx-auto">
          <div className="text-sm sm:text-base font-black text-white text-center">
            {cfg.agencyInbox.decision.question}
          </div>
          <ChoiceCardGrid
            accent={accent}
            label={cfg.agencyInbox.decision.choiceLabel}
            mono
            options={d1Options}
            decisionNum={cfg.agencyInbox.decision.decisionNum}
            selectedId={d1SelectedId}
            onSelect={(id) => {
              sounds.playClick();
              setD1SelectedId(id);
            }}
          />
          <div className="flex justify-end">
            <ConfirmButton
              accent={accent}
              label={cfg.agencyInbox.forwardConfirmLabel}
              enabled={Boolean(d1SelectedId) && !d1Locked}
              onClick={handleConfirmD1}
              className="w-auto px-8"
            />
          </div>
        </div>
      );
    } else if (agencyView === 'filter_done') {
      body = (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center max-w-xl w-full mx-auto">
          <div className="rounded-xl border-2 border-emerald-500/60 bg-emerald-950/20 p-6 space-y-4 w-full text-center">
            <Check size={32} className="text-emerald-400 mx-auto" />
            <div data-testid="mail-filter-saved" className="text-sm sm:text-base font-black tracking-wider text-emerald-300">
              {cfg.agencyInbox.filterSavedPrefix}{' '}
              {/* Adres w całości w jednej linii — myślnik w VINCI-PR nie może trafić na granicę łamania. */}
              <span className="inline-block whitespace-nowrap">{filterSavedAddress}</span>
            </div>
            <ConfirmButton
              accent={accent}
              label={cfg.agencyInbox.backToInboxLabel}
              onClick={() => {
                sounds.playClick();
                setAgencyView('inbox');
              }}
            />
          </div>
        </div>
      );
    } else {
      body = (
        <div className="flex-1 min-h-0 flex flex-col gap-2.5">
          <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-black tracking-wider text-white">
              <Inbox size={16} style={{ color: accent }} />
              <span>{cfg.agencyInbox.heading}</span>
            </div>
            <div className="flex items-center gap-2">
              {filterSavedAddress && (
                <span className="px-2.5 py-1 rounded border border-emerald-500/50 bg-emerald-950/30 text-xs font-bold text-emerald-300">
                  {cfg.agencyInbox.filterSavedPrefix} {filterSavedAddress}
                </span>
              )}
              <button
                type="button"
                data-testid="mail-open-settings"
                disabled={Boolean(filterSavedAddress)}
                onClick={() => {
                  sounds.playClick();
                  setAgencyView('settings');
                }}
                className="px-3.5 py-1.5 rounded-lg font-black text-xs tracking-widest flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-default transition-all"
                style={{ backgroundColor: accent, color: '#05090f' }}
              >
                <Settings size={14} />
                <span>{cfg.agencyInbox.settingsButtonLabel}</span>
              </button>
            </div>
          </div>

          <EmailPane
            emails={cfg.agencyInbox.emails}
            selectedId={selectedAgencyId}
            readIds={readAgencyIds}
            accent={accent}
            emptyPreviewLabel={cfg.agencyInbox.emptyPreviewLabel}
            onSelect={handleSelectAgencyEmail}
            renderAttachment={(email) =>
              email.attachment ? (
                <div className="mt-2 pt-3 border-t border-gray-800 space-y-2 shrink-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-700 bg-[#0b1724] px-3 py-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <Paperclip size={15} style={{ color: accent }} />
                      <span>{email.attachment.name}</span>
                      <span className="text-gray-400">{email.attachment.sizeLabel}</span>
                    </div>
                    <button
                      type="button"
                      data-testid="mail-download-attachment"
                      disabled={downloading}
                      onClick={handleDownloadAttachment}
                      className="px-3 py-1.5 rounded font-black text-xs tracking-wider text-[#05090f] flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      style={{ backgroundColor: accent }}
                    >
                      {downloading && <Loader2 size={13} className="animate-spin" />}
                      <span>{downloading ? cfg.agencyInbox.downloadingLabel : cfg.agencyInbox.downloadLabel}</span>
                    </button>
                  </div>
                  {filterWarning && (
                    <div data-testid="mail-filter-required" className="text-xs font-bold text-amber-300">
                      {cfg.agencyInbox.filterRequiredNotice}
                    </div>
                  )}
                </div>
              ) : null
            }
          />
        </div>
      );
    }
  } else if (section === 'agency_expired') {
    body = (
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center max-w-lg w-full mx-auto text-center">
        <div className="rounded-xl border-2 border-amber-500/60 bg-amber-950/20 p-6 space-y-3 w-full">
          <AlertTriangle size={34} className="text-amber-400 mx-auto" />
          <div className="text-base sm:text-lg font-black tracking-widest text-amber-300">
            {cfg.agencyInbox.sessionExpiredTitle}
          </div>
          <p className="text-xs sm:text-sm text-gray-200 font-sans">{cfg.agencyInbox.sessionExpiredText}</p>
          <ConfirmButton accent={accent} label={cfg.agencyInbox.sessionExpiredNextLabel} onClick={onComplete} />
        </div>
      </div>
    );
  } else if (section === 'two_fa') {
    if (twoFaLoggedIn) {
      body = (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center max-w-md w-full mx-auto text-center gap-3">
          <div data-testid="mail-empty-inbox" className="rounded-xl border border-gray-800 bg-[#08101a] p-8 space-y-2 w-full">
            <Inbox size={36} style={{ color: accent }} className="mx-auto opacity-80" />
            <div className="text-lg font-black tracking-widest text-white">{cfg.twoFa.emptyInboxTitle}</div>
            <div className="text-xs text-gray-400">{cfg.twoFa.emptyInboxSubtitle}</div>
          </div>
        </div>
      );
    } else {
      const pm = cfg.twoFa.passwordManager;
      const typed = autofillTyped ?? 0;
      const loginShown = cfg.hackerEmail.slice(0, typed);
      const passwordShown = cfg.twoFa.maskedPassword.slice(0, Math.max(0, typed - autofillLoginTotal));
      body = (
        <>
          <div className="flex-1 min-h-0 flex flex-col justify-center max-w-xl w-full mx-auto">
            <div className="rounded-xl border border-gray-800 bg-[#08101a] p-6 space-y-4">
              <div className="text-sm sm:text-base font-black tracking-widest text-white border-b border-gray-800 pb-2.5">
                {cfg.twoFa.heading}
              </div>

              {/* LOGIN z ikoną menedżera haseł (jak rozszerzenie przeglądarki) */}
              <div className="relative">
                <div
                  className="min-h-[3.5rem] rounded-lg border-2 bg-[#060c14] px-3 py-2 flex items-center gap-3 transition-colors"
                  style={{ borderColor: credentialsFilled ? accent : autofillStarted ? `${accent}99` : '#374151' }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-black tracking-widest text-gray-400">{cfg.twoFa.loginLabel}</div>
                    <div
                      data-testid="mail-2fa-login"
                      className="text-sm font-mono font-black text-white break-all min-h-[1.25rem]"
                    >
                      {autofillStarted ? (
                        loginShown
                      ) : (
                        <span className="text-gray-400 font-bold">{cfg.twoFa.loginPlaceholder}</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid="mail-2fa-passmgr"
                    disabled={autofillStarted}
                    aria-expanded={passMgrOpen}
                    onClick={() => {
                      sounds.playClick();
                      setPassMgrOpen((v) => !v);
                    }}
                    className={`shrink-0 px-3 py-2 rounded-lg border-2 flex items-center gap-2 text-xs font-black tracking-widest transition-all cursor-pointer disabled:cursor-default disabled:opacity-60 ${
                      !autofillStarted && !passMgrOpen ? 'animate-pulse' : ''
                    }`}
                    style={{
                      borderColor: accent,
                      color: accent,
                      backgroundColor: passMgrOpen ? `${accent}22` : 'transparent'
                    }}
                  >
                    <KeyRound size={16} />
                    <span>{pm.buttonLabel}</span>
                  </button>
                </div>

                {passMgrOpen && !autofillStarted && (
                  <div
                    data-testid="mail-2fa-passmgr-popup"
                    className="absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl border-2 bg-[#0b1724] shadow-2xl shadow-black/60 p-3 space-y-2"
                    style={{ borderColor: accent }}
                  >
                    <div
                      className="flex items-center gap-2 text-xs font-black tracking-widest pb-1"
                      style={{ color: accent }}
                    >
                      <Lock size={14} />
                      <span>{pm.heading}</span>
                    </div>
                    {pm.accounts.map((acc) => (
                      <div
                        key={acc.id}
                        data-testid={`mail-2fa-account-${acc.id}`}
                        className="rounded-lg border px-3 py-2 flex items-center justify-between gap-3"
                        style={{
                          borderColor: acc.selectable ? `${accent}88` : '#1f2937',
                          opacity: acc.selectable ? 1 : 0.6
                        }}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-black text-white break-all">{acc.login}</div>
                          {acc.maskedPassword && (
                            <div className="text-xs font-bold text-gray-300">{acc.maskedPassword}</div>
                          )}
                        </div>
                        {acc.selectable && (
                          <button
                            type="button"
                            data-testid={`mail-2fa-fill-${acc.id}`}
                            onClick={handleAutofill}
                            className="shrink-0 px-4 py-2 rounded-lg font-black text-xs tracking-widest text-[#05090f] cursor-pointer"
                            style={{ backgroundColor: accent }}
                          >
                            {pm.fillLabel}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="min-h-[3.5rem] rounded-lg border-2 bg-[#060c14] px-3 py-2 flex flex-col justify-center transition-colors"
                style={{ borderColor: credentialsFilled ? accent : '#374151' }}
              >
                <div className="text-xs font-black tracking-widest text-gray-400">{cfg.twoFa.passwordLabel}</div>
                <div data-testid="mail-2fa-password" className="text-sm font-mono font-black text-white min-h-[1.25rem]">
                  {passwordShown || <span className="text-gray-400 font-bold">{cfg.twoFa.passwordPlaceholder}</span>}
                </div>
              </div>

              {autofillStarted && (
                <div
                  data-testid="mail-2fa-autofill-status"
                  className={`flex items-center gap-2 text-xs font-bold ${
                    credentialsFilled ? 'text-emerald-300' : 'text-gray-300'
                  }`}
                >
                  {credentialsFilled ? (
                    <Check size={15} />
                  ) : (
                    <Loader2 size={15} className="animate-spin" style={{ color: accent }} />
                  )}
                  <span>{credentialsFilled ? pm.filledLabel : pm.fillingLabel}</span>
                </div>
              )}

              {credentialsFilled && (
                <>
                  <TransferTarget
                    transfer={codeTransfer}
                    id={CODE_FIELD_ID}
                    label={cfg.twoFa.codeLabel}
                    value={cfg.twoFa.tabletPanel.code}
                    placeholder={cfg.twoFa.codePlaceholder}
                    interactive={!codePlaced}
                    testId="mail-2fa-code-target"
                  />
                  {codeTransfer.warning && (
                    <div className="text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-400/40 rounded-lg px-3 py-2">
                      {codeTransfer.warning}
                    </div>
                  )}
                  <ConfirmButton
                    accent={accent}
                    label={cfg.twoFa.confirmLabel}
                    enabled={codePlaced}
                    onClick={handleTwoFaLogin}
                  />
                </>
              )}
            </div>
          </div>

          <SideMonitor>
            <SidePanel accent={accent} heading={cfg.twoFa.tabletPanel.heading} sub={cfg.twoFa.tabletPanel.sub}>
              <div data-testid="mail-tablet-panel" className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-black tracking-widest text-gray-400 pb-1">
                  <Tablet size={15} style={{ color: accent }} />
                  <span>{cfg.twoFa.tabletPanel.heading}</span>
                </div>
                <div data-testid="tablet-notif" className="rounded-lg border border-gray-700 bg-[#0b1724] p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[0.6875rem]">
                    <span className="font-black text-gray-200 flex items-center gap-1.5 min-w-0">
                      <Bell size={12} style={{ color: accent }} className="shrink-0" />
                      <span className="break-all">{cfg.twoFa.tabletPanel.appName}</span>
                    </span>
                    <span className="text-gray-400 shrink-0">{cfg.twoFa.tabletPanel.timeLabel}</span>
                  </div>
                  <TransferSource
                    transfer={codeTransfer}
                    id={CODE_FIELD_ID}
                    label={cfg.twoFa.tabletPanel.codeLabel}
                    value={cfg.twoFa.tabletPanel.code}
                    testId="mail-2fa-code-source"
                    accent="#fbbf24"
                  />
                </div>
              </div>
            </SidePanel>
          </SideMonitor>
          <TransferGhost transfer={codeTransfer} valueOf={() => cfg.twoFa.tabletPanel.code} />
        </>
      );
    }
  } else if (section === 'waiting_jump') {
    body = (
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-3">
        <Loader2 size={30} className="animate-spin" style={{ color: accent }} />
        <div className="text-sm font-black tracking-widest text-gray-300">{cfg.twoFa.waitingTitle}</div>
      </div>
    );
  } else if (section === 'signal_inbox') {
    const canFinish = hasReadSignalEmail(cfg.signalInbox.emails, readSignalIds);
    body = (
      <div className="flex-1 min-h-0 flex flex-col gap-2.5">
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black tracking-wider text-white">
            <Inbox size={16} style={{ color: accent }} />
            <span>{cfg.signalInbox.heading}</span>
          </div>
          <span
            data-testid="mail-new-badge"
            className="px-2.5 py-1 rounded text-xs font-black tracking-widest text-[#05090f]"
            style={{ backgroundColor: accent }}
          >
            {cfg.signalInbox.badgeLabel}
          </span>
        </div>

        <EmailPane
          emails={cfg.signalInbox.emails}
          selectedId={selectedSignalId}
          readIds={readSignalIds}
          accent={accent}
          emptyPreviewLabel={cfg.agencyInbox.emptyPreviewLabel}
          onSelect={handleSelectSignalEmail}
        />

        <div className="flex justify-end shrink-0">
          <ConfirmButton
            accent={accent}
            label={cfg.signalInbox.nextLabel}
            enabled={canFinish}
            onClick={() => {
              sounds.playSuccess();
              onComplete();
            }}
            className="w-auto px-8"
          />
        </div>
      </div>
    );
  } else if (section === 'compose') {
    if (sendingMail) {
      body = (
        <ModuleLoader
          accent={accent}
          label={cfg.compose.sendingLoaderLabel}
          durationMs={LOADER_MS}
          onDone={() => onCompleteRef.current()}
        />
      );
    } else {
      const subjectDone = subjectTyped !== null && subjectTyped >= subjectTotal;
      const bodyDone = bodyTyped !== null && bodyTyped >= bodyTotal;
      const canSend = subjectDone && bodyDone && invoiceAttached;

      body = (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5 max-w-3xl w-full mx-auto">
          <div className="flex-1 min-h-0 rounded-xl border border-gray-800 bg-[#08101a] p-4 flex flex-col gap-2.5 overflow-hidden">
            <div className="text-sm font-black tracking-widest text-white border-b border-gray-800 pb-2 shrink-0">
              {cfg.compose.heading}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 shrink-0">
              <div className="rounded-lg border border-gray-800 bg-[#060c14] px-3 py-2 text-xs">
                <span className="font-black text-gray-400 mr-2">{cfg.compose.fromLabel}</span>
                <span data-testid="compose-from" className="font-bold text-gray-200">{cfg.hackerEmail}</span>
              </div>
              <div className="rounded-lg border border-gray-800 bg-[#060c14] px-3 py-2 text-xs">
                <span className="font-black text-gray-400 mr-2">{cfg.compose.toLabel}</span>
                <span data-testid="compose-to" className="font-bold text-gray-200">{cfg.greederEmail}</span>
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              data-testid="compose-subject"
              onClick={() => {
                if (subjectTyped !== null) return;
                sounds.playClick();
                setSubjectTyped(0);
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && subjectTyped === null) {
                  e.preventDefault();
                  sounds.playClick();
                  setSubjectTyped(0);
                }
              }}
              className="rounded-lg border-2 px-3 py-2 bg-[#060c14] cursor-pointer shrink-0 transition-colors"
              style={{ borderColor: subjectDone ? '#00ff66' : `${accent}88` }}
            >
              <div className="text-xs font-black tracking-widest text-gray-400">{cfg.compose.subjectLabel}</div>
              <div className="text-sm font-bold text-white min-h-[1.25rem]">
                {subjectTyped === null ? (
                  <span className="text-gray-400 font-normal">{cfg.compose.subjectPlaceholder}</span>
                ) : (
                  cfg.compose.subjectText.slice(0, subjectTyped)
                )}
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              data-testid="compose-body"
              onClick={() => {
                if (bodyTyped !== null) return;
                sounds.playClick();
                setBodyTyped(0);
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && bodyTyped === null) {
                  e.preventDefault();
                  sounds.playClick();
                  setBodyTyped(0);
                }
              }}
              className="flex-1 min-h-0 rounded-lg border-2 px-3 py-2.5 bg-[#060c14] cursor-pointer overflow-y-auto transition-colors"
              style={{ borderColor: bodyDone ? '#00ff66' : `${accent}88` }}
            >
              <div className="text-xs font-black tracking-widest text-gray-400 mb-1">{cfg.compose.bodyLabel}</div>
              <div className="text-xs sm:text-sm font-sans text-white whitespace-pre-line leading-relaxed">
                {bodyTyped === null ? (
                  <span className="text-gray-400">{cfg.compose.bodyPlaceholder}</span>
                ) : (
                  composeBodyText.slice(0, bodyTyped)
                )}
              </div>
            </div>

            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                data-testid="compose-attach"
                disabled={invoiceAttached}
                onClick={() => {
                  sounds.playSuccess();
                  setInvoiceAttached(true);
                }}
                className="px-4 py-2 rounded-lg border-2 text-xs font-black tracking-wider flex items-center gap-2 cursor-pointer disabled:cursor-default transition-all"
                style={{
                  borderColor: invoiceAttached ? '#00ff66' : accent,
                  backgroundColor: invoiceAttached ? '#10b98122' : '#0b1724',
                  color: invoiceAttached ? '#34d399' : '#fff'
                }}
              >
                {invoiceAttached ? <FileText size={15} /> : <Paperclip size={15} />}
                <span>{invoiceAttached ? cfg.compose.attachedFileName : cfg.compose.attachLabel}</span>
                {invoiceAttached && <Check size={14} />}
              </button>

              <ConfirmButton
                accent={accent}
                label={cfg.compose.sendLabel}
                enabled={canSend}
                icon={<Send size={15} />}
                onClick={() => {
                  if (!canSend) return;
                  sounds.playClick();
                  setSendingMail(true);
                }}
                className="w-auto px-8"
              />
            </div>
          </div>
        </div>
      );
    }
  } else {
    // section === 'dispute_inbox'
    const progress = disputeProgress(cfg.disputeInbox.emails, readDisputeIds);
    const pills = [
      { label: cfg.disputeInbox.checklistLabels.bank, done: progress.bankRead },
      { label: cfg.disputeInbox.checklistLabels.greeder, done: progress.greederRead },
      { label: cfg.disputeInbox.checklistLabels.vinci, done: progress.vinciRead }
    ];
    body = (
      <div className="flex-1 min-h-0 flex flex-col gap-2.5">
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black tracking-wider text-white">
            <Inbox size={16} style={{ color: accent }} />
            <span>{cfg.disputeInbox.heading}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {pills.map((p) => (
              <span
                key={p.label}
                className={`px-2 py-0.5 rounded border text-xs font-bold flex items-center gap-1 ${
                  p.done
                    ? 'border-emerald-500/60 bg-emerald-950/30 text-emerald-300'
                    : 'border-gray-700 bg-[#08101a] text-gray-400'
                }`}
              >
                {p.done && <Check size={12} />}
                <span>{p.label}</span>
              </span>
            ))}
            <span
              data-testid="mail-dispute-badge"
              className="px-2.5 py-1 rounded text-xs font-black tracking-widest text-[#05090f]"
              style={{ backgroundColor: accent }}
            >
              {cfg.disputeInbox.badgeLabel}
            </span>
          </div>
        </div>

        <EmailPane
          emails={cfg.disputeInbox.emails}
          selectedId={selectedDisputeId}
          readIds={readDisputeIds}
          accent={accent}
          emptyPreviewLabel={cfg.agencyInbox.emptyPreviewLabel}
          onSelect={handleSelectDisputeEmail}
        />

        <div className="flex justify-end shrink-0">
          <ConfirmButton
            accent={accent}
            label={cfg.disputeInbox.nextLabel}
            enabled={progress.complete}
            onClick={() => {
              sounds.playSuccess();
              onComplete();
            }}
            className="w-auto px-8"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-3">
      <AppHeader icon={Mail} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />
      {body}
    </div>
  );
};
