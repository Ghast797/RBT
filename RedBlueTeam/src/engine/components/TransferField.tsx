// Przenoszenie danych między dwiema stronami (z M5, drugi użytkownik: M7 //SCAM).
// Lewa strona: wartości przechwycone (`TransferSource`, bursztynowe), prawa: pola formularza
// (`TransferTarget`, niebieskie przerywane, po wypełnieniu zielone z ptaszkiem). Gotową wartość
// przeciąga się albo klika (zaznaczenie) i klika pole. Złe pole = odbicie + ostrzeżenie, bez kary;
// klik pustego pola bez zaznaczenia = podpowiedź. Czysta logika: `core/fieldTransfer.ts`.
// Pola po obu stronach mają tę samą minimalną wysokość i brak zewnętrznych marginesów,
// żeby login ↔ login, kod ↔ kod stały na jednej wysokości (mission-standard.md).
// Zob. docs/scenario-engine.md, sekcja 6.

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, GripVertical } from 'lucide-react';
import { sounds } from '../audio/soundEffects';
import {
  canTransfer,
  fillField,
  isFieldActive,
  transferOutcome,
  type FieldTransferContext,
  type FilledFields,
  type TransferOutcome
} from '../core/fieldTransfer';
import { DragGhost, usePointerDrag, type PointerDragApi } from './usePointerDrag';

/** Domyślne ostrzeżenie przy złym polu (M5). */
export const TRANSFER_MISMATCH_WARNING = 'TE DANE NIE PASUJĄ DO TEGO POLA — DOPASUJ WŁAŚCIWE POLE.';
/** Domyślna podpowiedź przy kliku pustego pola bez zaznaczonej wartości (M5). */
export const TRANSFER_SELECT_FIRST_WARNING = 'NAJPIERW KLIKNIJ PRZECHWYCONĄ WARTOŚĆ PO LEWEJ (LUB PRZECIĄGNIJ JĄ TUTAJ).';
/** Czas odbicia złego pola (M5). */
export const TRANSFER_BOUNCE_MS = 1000;

/** Kolory domyślne: źródło bursztynowe, cel niebieski, wypełnione zielone. */
const SOURCE_ACCENT = '#fbbf24';
const TARGET_ACCENT = '#38bdf8';
const DONE = '#00ff66';

export interface UseFieldTransferOptions<F extends string = string> {
  /** Pola w grze w tym kroku (źródła i cele). Pusta lista = nic nie da się przenieść. */
  active: readonly F[];
  /** Czy wartość źródła jest gotowa (np. `typer.isTyped`). Domyślnie tak. */
  ready?: (id: F) => boolean;
  /** Czy źródło pasuje do celu. Domyślnie: to samo id. */
  matches?: (sourceId: F, targetId: F) => boolean;
  /** Czas odbicia w ms (domyślnie `TRANSFER_BOUNCE_MS`). */
  bounceMs?: number;
  /** Ostrzeżenie przy złym polu (domyślnie `TRANSFER_MISMATCH_WARNING`). */
  mismatchWarning?: string;
  /** Podpowiedź przy kliku pustego pola bez zaznaczenia (domyślnie `TRANSFER_SELECT_FIRST_WARNING`). */
  selectFirstWarning?: string;
  /** Po wstawieniu wartości do pola. */
  onPlaced?: (id: F) => void;
}

export interface FieldTransferApi<F extends string = string> {
  /** Wypełnione pola docelowe. */
  filled: FilledFields<F>;
  /** Czy pole docelowe jest wypełnione. */
  isFilled: (id: F) => boolean;
  /** Czy pole jest w grze w tym kroku. */
  isActive: (id: F) => boolean;
  /** Zaznaczona (klikiem) wartość albo `null`. */
  selectedId: F | null;
  /** Pole, które właśnie odbiło wartość, albo `null`. */
  bounceId: F | null;
  /** Bieżące ostrzeżenie / podpowiedź albo `null`. */
  warning: string | null;
  /** Przeciąganie: `getDragProps` na źródłach, `zoneRef` na celach, `dragging` dla ducha. */
  drag: PointerDragApi<F>;
  /** Czy wartość można teraz przenieść (w grze, gotowa, nie przeniesiona). */
  canUse: (id: F) => boolean;
  /** Próba przeniesienia (z dźwiękiem, odbiciem i ostrzeżeniem). */
  attempt: (sourceId: F, targetId: F) => TransferOutcome;
  /** Klik / Enter na wartości: zaznacz albo odznacz. */
  toggleSelect: (id: F) => void;
  /** Klik pola docelowego: z zaznaczeniem = próba, bez = podpowiedź. */
  targetClick: (id: F) => void;
  /** Czyści zaznaczenie i ostrzeżenie (np. po ZALOGUJ). */
  clearSelection: () => void;
  /** Od zera (np. kolejna ofiara). */
  reset: () => void;
}

/**
 * Stan przenoszenia danych między dwiema stronami. Zwykły stan Reacta w komponencie aplikacji
 * (pamięć stanu aplikacji). Rysowanie: `TransferSource`, `TransferTarget`, `TransferGhost`.
 */
export function useFieldTransfer<F extends string = string>(options: UseFieldTransferOptions<F>): FieldTransferApi<F> {
  const optionsRef = useRef(options);
  optionsRef.current = options;
  const [filled, setFilled] = useState<FilledFields<F>>({});
  const [selectedId, setSelectedId] = useState<F | null>(null);
  const [bounceId, setBounceId] = useState<F | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const bounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (bounceTimer.current) clearTimeout(bounceTimer.current);
    },
    []
  );

  const ctx: FieldTransferContext<F> = {
    active: options.active,
    filled,
    ready: options.ready,
    matches: options.matches
  };
  const canUse = (id: F) => canTransfer(id, ctx);
  const isActive = (id: F) => isFieldActive(id, options.active);

  const bounce = (targetId: F) => {
    sounds.playError();
    setBounceId(targetId);
    setWarning(options.mismatchWarning ?? TRANSFER_MISMATCH_WARNING);
    if (bounceTimer.current) clearTimeout(bounceTimer.current);
    bounceTimer.current = setTimeout(() => {
      setBounceId(null);
      setWarning(null);
    }, options.bounceMs ?? TRANSFER_BOUNCE_MS);
  };

  const attempt = (sourceId: F, targetId: F): TransferOutcome => {
    const outcome = transferOutcome(sourceId, targetId, ctx);
    if (outcome === 'mismatch') bounce(targetId);
    else if (outcome === 'placed') {
      sounds.playSuccess();
      setFilled((prev) => fillField(prev, targetId));
      setSelectedId(null);
      setBounceId(null);
      setWarning(null);
      optionsRef.current.onPlaced?.(targetId);
    }
    return outcome;
  };

  const toggleSelect = (id: F) => {
    if (!canUse(id)) return;
    sounds.playClick();
    setWarning(null);
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const drag = usePointerDrag<F>({
    onDrop: ({ itemId, zoneId }) => {
      attempt(itemId, zoneId as F);
    },
    onTap: toggleSelect,
    canDrag: canUse
  });

  const targetClick = (id: F) => {
    if (filled[id] || !isActive(id)) return;
    if (!selectedId) {
      sounds.playClick();
      setWarning(options.selectFirstWarning ?? TRANSFER_SELECT_FIRST_WARNING);
      return;
    }
    attempt(selectedId, id);
  };

  const clearSelection = useCallback(() => {
    setSelectedId(null);
    setWarning(null);
  }, []);

  const reset = useCallback(() => {
    if (bounceTimer.current) clearTimeout(bounceTimer.current);
    bounceTimer.current = null;
    setFilled({});
    setSelectedId(null);
    setBounceId(null);
    setWarning(null);
  }, []);

  return {
    filled,
    isFilled: (id: F) => !!filled[id],
    isActive,
    selectedId,
    bounceId,
    warning,
    drag,
    canUse,
    attempt,
    toggleSelect,
    targetClick,
    clearSelection,
    reset
  };
}

/** Wspólna ramka pola: ta sama minimalna wysokość po obu stronach, bez zewnętrznych marginesów. */
const FIELD_BOX = 'min-h-[3.5rem] rounded-lg border-2 px-3 py-2 flex items-center justify-between gap-2 transition-all';

export interface TransferSourceProps<F extends string = string> {
  transfer: FieldTransferApi<F>;
  /** Id wartości (to samo co id pasującego pola docelowego). */
  id: F;
  /** Podpis nad wartością (np. `LOGIN`). */
  label: string;
  /** Widoczna wartość (przy pisaniu: dotychczas wpisana część, np. `typer.shown(id)`). */
  value: string;
  /** Wartość jeszcze się pisze (migający kursor). */
  typing?: boolean;
  testId?: string;
  /** Kolor źródła (domyślnie bursztynowy). */
  accent?: string;
  /** Nazwa dostępna przenoszalnej wartości (domyślnie `Przenieś: <label>`). */
  ariaLabel?: string;
}

/** Wartość przechwycona po lewej stronie: przeciągana albo klikana, po przeniesieniu zielona z ptaszkiem. */
export function TransferSource<F extends string>({
  transfer,
  id,
  label,
  value,
  typing = false,
  testId,
  accent = SOURCE_ACCENT,
  ariaLabel
}: TransferSourceProps<F>): React.ReactElement {
  const used = transfer.isFilled(id);
  const draggable = transfer.canUse(id);
  const isSelected = transfer.selectedId === id;
  const dragProps = transfer.drag.getDragProps(id);
  const showCaret = typing && !used;

  const frame: React.CSSProperties = used
    ? { borderColor: `${DONE}66`, backgroundColor: `${DONE}1a` }
    : draggable && isSelected
      ? { borderColor: DONE, backgroundColor: `${DONE}26`, boxShadow: `0 0 12px ${DONE}59` }
      : {};

  return (
    <div
      data-testid={testId}
      role={draggable ? 'button' : undefined}
      aria-label={draggable ? (ariaLabel ?? `Przenieś: ${label}`) : undefined}
      tabIndex={draggable ? 0 : undefined}
      onKeyDown={
        draggable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                transfer.toggleSelect(id);
              }
            }
          : undefined
      }
      {...(draggable ? dragProps : {})}
      style={{
        ...(draggable ? dragProps.style : {}),
        ...frame,
        ['--src-idle' as string]: `${accent}b3`,
        ['--src-hover' as string]: accent
      }}
      className={`${FIELD_BOX} ${
        used
          ? 'opacity-60 cursor-default'
          : draggable
            ? `cursor-grab ${isSelected ? '' : 'border-[var(--src-idle)] bg-[#0b1522] hover:border-[var(--src-hover)]'}`
            : 'border-gray-700 bg-[#0b1522] opacity-60'
      } ${transfer.drag.draggedId === id ? 'opacity-40' : ''}`}
    >
      <div className="min-w-0">
        <div className="text-xs font-black tracking-widest" style={{ color: `${accent}e6` }}>
          {label}
        </div>
        <div className="text-sm font-black font-mono text-white truncate min-h-[1.25rem]">
          {value || ' '}
          {showCaret && (
            <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle animate-pulse" style={{ backgroundColor: accent }} />
          )}
        </div>
      </div>
      {used ? (
        <Check size={16} className="shrink-0" style={{ color: DONE }} />
      ) : (
        draggable && <GripVertical size={16} className="shrink-0" style={{ color: accent }} />
      )}
    </div>
  );
}

export interface TransferTargetProps<F extends string = string> {
  transfer: FieldTransferApi<F>;
  /** Id pola (przyjmuje wartość o tym samym id, chyba że `matches` mówi inaczej). */
  id: F;
  /** Podpis nad polem (np. `HASŁO`). */
  label: string;
  /** Wartość pokazywana po wypełnieniu. */
  value: string;
  /** Tekst pustego pola (np. `PRZECIĄGNIJ LUB WSTAW LOGIN`). */
  placeholder: string;
  /** Pole klikalne / przyjmuje wartość. Domyślnie: gdy jest w grze (`transfer.isActive(id)`). */
  interactive?: boolean;
  testId?: string;
  /** Kolor pola (domyślnie niebieski). */
  accent?: string;
}

/** Pole formularza po prawej stronie: przerywane, podświetla się przy przeciąganiu, po wypełnieniu zielone z ptaszkiem. */
export function TransferTarget<F extends string>({
  transfer,
  id,
  label,
  value,
  placeholder,
  interactive,
  testId,
  accent = TARGET_ACCENT
}: TransferTargetProps<F>): React.ReactElement {
  const filled = transfer.isFilled(id);
  const live = (interactive ?? transfer.isActive(id)) && !filled;
  const isBouncing = transfer.bounceId === id;
  const isHovered = transfer.drag.isOver(id);
  const isTarget = transfer.drag.isDropTarget(id);

  const frame: React.CSSProperties = filled
    ? { borderColor: DONE, backgroundColor: `${DONE}1a` }
    : live
      ? isBouncing
        ? {}
        : isHovered
          ? { borderColor: DONE, backgroundColor: `${DONE}33` }
          : transfer.selectedId || isTarget
            ? { borderColor: accent, backgroundColor: `${accent}1a` }
            : {}
      : {};

  return (
    <div
      ref={transfer.drag.zoneRef(id)}
      data-testid={testId}
      role={live ? 'button' : undefined}
      tabIndex={live ? 0 : undefined}
      onClick={() => {
        if (live) transfer.targetClick(id);
      }}
      onKeyDown={
        live
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                transfer.targetClick(id);
              }
            }
          : undefined
      }
      style={{ ...frame, ['--tgt-acc' as string]: `${accent}b3` }}
      className={`${FIELD_BOX} ${
        filled
          ? ''
          : live
            ? isBouncing
              ? 'border-red-500 bg-red-500/20 animate-pulse cursor-pointer'
              : isHovered
                ? 'cursor-pointer'
                : `border-dashed cursor-pointer ${
                    transfer.selectedId || isTarget ? '' : 'border-gray-600 bg-[#060c14] hover:border-[var(--tgt-acc)]'
                  }`
            : 'border-dashed border-gray-700 bg-[#060c14] opacity-70'
      }`}
    >
      <div className="min-w-0">
        <div className="text-xs font-black tracking-widest" style={{ color: `${accent}e6` }}>
          {label}
        </div>
        <div className={`text-sm font-mono truncate min-h-[1.25rem] ${filled ? 'font-black text-white' : 'text-gray-400'}`}>
          {filled ? value : placeholder}
        </div>
      </div>
      {filled && <Check size={16} className="shrink-0" style={{ color: DONE }} />}
    </div>
  );
}

/** „Duch” przeciąganej wartości (kopia źródła; zapasowo sam tekst `valueOf(id)`). */
export function TransferGhost<F extends string>({
  transfer,
  valueOf
}: {
  transfer: FieldTransferApi<F>;
  valueOf: (id: F) => string;
}): React.ReactElement {
  const id = transfer.drag.draggedId;
  return <DragGhost dragging={transfer.drag.dragging}>{id ? valueOf(id) : null}</DragGhost>;
}
