// Etap 4 — //EDYTOR PDF (Misja 8, bez oceny, 2 podetapy: `pdf_fields` → `pdf_account`):
//   1. Gracz klika dwa przyciski ZAKTUALIZUJ (data 25.04.2026 → 28.05.2026, numer FV/24/04/26/02412 → FV/23/05/26/02412)
//   2. Gdy oba zaktualizowane, etap `pdf_fields` kończy się (`closeActiveApp: false`) i gra rozmowa z BYTE_MASTEREM o numer konta
//   3. Po odblokowaniu `pdf_account` (i zakończeniu mostka) na prawym monitorze pojawia się numer konta od BM
//   4. Gracz przenosi numer konta w pole NUMER KONTA i klika ZATWIERDŹ DOKUMENT → wynik „FAKTURA ZATWIERDZONA”
//   5. DALEJ → onComplete() (wynik czeka na gracza, bez automatycznego zamknięcia)

import React, { useEffect, useRef, useState } from 'react';
import { Check, FileText, RefreshCw } from 'lucide-react';
import { AppHeader } from '../../../engine/components/AppHeader';
import { ConfirmButton } from '../../../engine/components/ConfirmButton';
import { SideMonitor } from '../../../engine/components/SideMonitor';
import { SidePanel } from '../../../engine/components/SidePanel';
import {
  TransferGhost,
  TransferSource,
  TransferTarget,
  useFieldTransfer
} from '../../../engine/components/TransferField';
import { sounds } from '../../../engine/audio/soundEffects';
import { useStageStatus } from '../../../engine/hooks/useStageStatus';
import { useMissionStore } from '../../../engine/store/useMissionStore';
import type { BlockProps } from '../../../engine/types/mission';
import type { PdfEditorConfig } from './types';

const IBAN_FIELD_ID = 'account_iban' as const;

export const PdfEditorApp: React.FC<BlockProps<PdfEditorConfig>> = ({
  config: cfg,
  onComplete,
  stage
}) => {
  const accent = useMissionStore((s) => s.activeMission.mission?.accentColor) || '#ec4899';
  const pendingBridge = useMissionStore((s) => s.pendingBridge);
  const accountStatus = useStageStatus(cfg.stageIds.account);
  const fieldsStatus = useStageStatus(cfg.stageIds.fields);

  const onAccountStage = stage?.id === cfg.stageIds.account;
  const accountDone = accountStatus.completed;
  const accountReady = onAccountStage && accountStatus.ready && !pendingBridge;

  const [dateUpdated, setDateUpdated] = useState(fieldsStatus.completed || accountDone);
  const [invoiceUpdated, setInvoiceUpdated] = useState(fieldsStatus.completed || accountDone);

  const fieldsCompletedRef = useRef(fieldsStatus.completed || accountDone);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const transfer = useFieldTransfer<typeof IBAN_FIELD_ID>({
    active: accountReady && !accountDone ? [IBAN_FIELD_ID] : []
  });

  const accountPlaced = accountDone || transfer.isFilled(IBAN_FIELD_ID);
  const [confirmed, setConfirmed] = useState(accountDone);

  useEffect(() => {
    if (dateUpdated && invoiceUpdated && !fieldsCompletedRef.current) {
      fieldsCompletedRef.current = true;
      onCompleteRef.current();
    }
  }, [dateUpdated, invoiceUpdated]);

  const handleUpdateDate = () => {
    if (dateUpdated) return;
    sounds.playSuccess();
    setDateUpdated(true);
  };

  const handleUpdateInvoice = () => {
    if (invoiceUpdated) return;
    sounds.playSuccess();
    setInvoiceUpdated(true);
  };

  const handleConfirm = () => {
    if (!dateUpdated || !invoiceUpdated || !accountPlaced || confirmed) return;
    sounds.playSuccess();
    setConfirmed(true);
  };

  const handleNext = () => {
    if (accountDone) return;
    sounds.playClick();
    onComplete();
  };

  const task = accountDone || confirmed
    ? cfg.tasks.done
    : accountReady || accountPlaced
      ? cfg.tasks.dropAccount
      : dateUpdated && invoiceUpdated
        ? cfg.tasks.waitingForChat
        : cfg.tasks.updateFields;

  const showSideSource = accountReady && !accountPlaced;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-[#05090f] text-gray-200 font-mono select-none p-4 gap-2.5">
      <AppHeader icon={FileText} accent={accent} title={cfg.title} subtitle={cfg.subtitle} task={task} />

      <div className="flex-1 min-h-0 flex flex-col justify-between gap-2.5 max-w-4xl w-full mx-auto">
        <div className="flex-1 min-h-0 rounded-xl border border-gray-700 bg-[#0b131e] px-5 py-3.5 flex flex-col justify-between gap-2.5 overflow-hidden">
          {/* Pasek pliku i logo sprzedawcy */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-2 shrink-0">
            <div className="flex items-center gap-2.5">
              <span
                className="px-2.5 py-1 rounded text-xs font-black tracking-widest border"
                style={{ borderColor: `${accent}66`, backgroundColor: `${accent}1a`, color: accent }}
              >
                {cfg.vendorValue}
              </span>
              <span className="text-xs font-bold text-gray-400">{cfg.fileName}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-black tracking-widest text-gray-400">{cfg.dateLabel}</span>
              <span
                data-testid="pdf-date-value"
                className={`text-sm font-black ${dateUpdated ? 'text-emerald-300' : 'text-white'}`}
              >
                {dateUpdated ? cfg.newDate : cfg.oldDate}
              </span>
              <button
                type="button"
                data-testid="pdf-update-date"
                disabled={dateUpdated}
                onClick={handleUpdateDate}
                className="px-2.5 py-1 rounded text-xs font-black tracking-wider flex items-center gap-1 cursor-pointer disabled:cursor-default transition-all"
                style={{
                  backgroundColor: dateUpdated ? '#10b98122' : accent,
                  color: dateUpdated ? '#34d399' : '#05090f',
                  border: dateUpdated ? '1px solid #10b98155' : 'none'
                }}
              >
                {dateUpdated ? <Check size={12} /> : <RefreshCw size={12} />}
                <span>{dateUpdated ? cfg.updatedBadgeLabel : cfg.updateButtonLabel}</span>
              </button>
            </div>
          </div>

          {/* Sprzedawca, nabywca i numer faktury */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 shrink-0">
            <div className="rounded-lg border border-gray-800 bg-[#070d15] px-3.5 py-2 space-y-1">
              <div className="text-xs text-gray-300">
                <span className="font-black text-gray-400 mr-2">{cfg.vendorLabel}</span>
                <span className="font-bold text-white">{cfg.vendorValue}</span>
              </div>
              <div className="text-xs text-gray-300">
                <span className="font-black text-gray-400 mr-2">{cfg.buyerLabel}</span>
                <span className="font-bold text-white">{cfg.buyerValue}</span>
              </div>
            </div>

            <div className="rounded-lg border border-gray-800 bg-[#070d15] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-black tracking-widest text-gray-400">{cfg.invoiceLabel}</div>
                <div
                  data-testid="pdf-invoice-value"
                  className={`text-sm font-black ${invoiceUpdated ? 'text-emerald-300' : 'text-white'}`}
                >
                  {invoiceUpdated ? cfg.newInvoice : cfg.oldInvoice}
                </div>
              </div>
              <button
                type="button"
                data-testid="pdf-update-invoice"
                disabled={invoiceUpdated}
                onClick={handleUpdateInvoice}
                className="px-2.5 py-1 rounded text-xs font-black tracking-wider flex items-center gap-1 cursor-pointer disabled:cursor-default transition-all shrink-0"
                style={{
                  backgroundColor: invoiceUpdated ? '#10b98122' : accent,
                  color: invoiceUpdated ? '#34d399' : '#05090f',
                  border: invoiceUpdated ? '1px solid #10b98155' : 'none'
                }}
              >
                {invoiceUpdated ? <Check size={12} /> : <RefreshCw size={12} />}
                <span>{invoiceUpdated ? cfg.updatedBadgeLabel : cfg.updateButtonLabel}</span>
              </button>
            </div>
          </div>

          {/* Pozycja faktury */}
          <div className="rounded-lg border border-gray-800 bg-[#070d15] overflow-hidden shrink-0">
            <div className="grid grid-cols-[1fr_80px_140px] px-3.5 py-1.5 bg-[#0e1926] border-b border-gray-800 text-xs font-black tracking-widest text-gray-400">
              <span>{cfg.serviceHeader}</span>
              <span className="text-center">{cfg.qtyHeader}</span>
              <span className="text-right">{cfg.valueHeader}</span>
            </div>
            <div className="grid grid-cols-[1fr_80px_140px] px-3.5 py-2 text-xs sm:text-sm font-bold text-white items-center">
              <span>{cfg.serviceName}</span>
              <span className="text-center">{cfg.qtyValue}</span>
              <span className="text-right">{cfg.amountValue}</span>
            </div>
            <div className="px-3.5 py-1.5 border-t border-gray-800 flex justify-end items-center gap-3 text-xs sm:text-sm">
              <span className="font-black tracking-widest text-gray-400">{cfg.totalDueLabel}</span>
              <span className="font-black text-white">{cfg.amountValue}</span>
            </div>
          </div>

          {/* Numer konta (TransferTarget po rozmowie z BM) */}
          <div className="shrink-0 space-y-1.5">
            {accountReady && !accountDone ? (
              <TransferTarget
                transfer={transfer}
                id={IBAN_FIELD_ID}
                label={cfg.accountLabel}
                value={cfg.newAccount}
                placeholder={cfg.oldAccount}
                interactive={!accountPlaced}
                testId="pdf-account-target"
              />
            ) : (
              <div
                data-testid="pdf-account-static"
                className="min-h-[3.5rem] rounded-lg border-2 px-3 py-2 flex items-center justify-between gap-2 bg-[#060c14]"
                style={{ borderColor: accountPlaced ? '#00ff66' : '#374151' }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-black tracking-widest text-gray-400">{cfg.accountLabel}</div>
                  <div className="text-sm font-mono font-black text-white">
                    {accountPlaced ? cfg.newAccount : cfg.oldAccount}
                  </div>
                </div>
                {accountPlaced && <Check size={16} className="shrink-0 text-[#00ff66]" />}
              </div>
            )}
            {transfer.warning && (
              <div className="text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-400/40 rounded-lg px-3 py-1.5">
                {transfer.warning}
              </div>
            )}
          </div>

          {/* Podpisy */}
          <div className="grid grid-cols-2 gap-4 pt-1 border-t border-gray-800 shrink-0">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-black tracking-widest text-gray-400">{cfg.signatureLabel}</span>
              <span className="italic font-serif text-base text-gray-200">{cfg.signatureLeft}</span>
            </div>
            <div className="flex items-center justify-end gap-2 text-xs">
              <span className="font-black tracking-widest text-gray-400">{cfg.signatureRightPlaceholder}</span>
              <span className="inline-block w-28 border-b border-dashed border-gray-600 h-4" />
            </div>
          </div>
        </div>

        {confirmed ? (
          <div
            data-testid="pdf-confirmed"
            className="shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-emerald-500/60 bg-emerald-950/20 px-4 py-2.5"
          >
            <div className="flex items-center gap-2 text-sm sm:text-base font-black tracking-wider text-emerald-300">
              <Check size={20} className="text-emerald-400 shrink-0" />
              <span>{cfg.confirmedLabel}</span>
            </div>
            {!accountDone && (
              <ConfirmButton accent={accent} label={cfg.nextLabel} onClick={handleNext} className="w-auto px-8" />
            )}
          </div>
        ) : (
          <div className="flex justify-end shrink-0">
            <ConfirmButton
              accent={accent}
              label={cfg.confirmLabel}
              enabled={dateUpdated && invoiceUpdated && accountPlaced}
              onClick={handleConfirm}
              className="w-auto px-8"
            />
          </div>
        )}
      </div>

      {showSideSource && (
        <SideMonitor>
          <SidePanel accent={accent} heading={cfg.accountSourcePanel.heading} sub={cfg.accountSourcePanel.sub}>
            <TransferSource
              transfer={transfer}
              id={IBAN_FIELD_ID}
              label={cfg.accountSourcePanel.label}
              value={cfg.newAccount}
              testId="pdf-account-source"
              accent="#fbbf24"
            />
          </SidePanel>
        </SideMonitor>
      )}

      <TransferGhost transfer={transfer} valueOf={() => cfg.newAccount} />
    </div>
  );
};
