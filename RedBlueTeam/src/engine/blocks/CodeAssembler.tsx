// Klocek „składanie skryptu / kodu” (M2 //BAZA_WIRUSÓW, M9 //BAZA_WIRUSÓW):
// Bloki kodu na prawym monitorze (`SideMonitor` + `SidePanel`), strefa upuszczenia po lewej (`usePointerDrag` + `DragGhost`).
// Działa zarówno przeciągnięcie na podgląd kodu, jak i klik/tap bloku.

import React from 'react';
import { CheckCircle2, GripVertical, Terminal } from 'lucide-react';
import { ChoiceZone } from '../components/ChoiceZone';
import { ConfirmButton } from '../components/ConfirmButton';
import { SideMonitor } from '../components/SideMonitor';
import { SidePanel } from '../components/SidePanel';
import { DragGhost, usePointerDrag } from '../components/usePointerDrag';

export interface CodeBlockItem {
  id: string;
  code: string;
  desc?: string;
}

export interface CodeAssemblerProps {
  accent: string;
  panelHeading: string;
  panelSub: string;
  zoneLabel: string;
  actionLabel: string;
  actionIcon?: React.ReactNode;
  editorHeading: string;
  counterLabel: string;
  blocks: CodeBlockItem[];
  enabledIds: string[];
  onAddBlock: (id: string) => void;
  onAction: () => void;
  renderCode: (enabledIds: string[], isDragging: boolean) => React.ReactNode;
  usedBadgeLabel?: string;
  editorClassName?: string;
}

export const CodeAssembler: React.FC<CodeAssemblerProps> = ({
  accent,
  panelHeading,
  panelSub,
  zoneLabel,
  actionLabel,
  actionIcon,
  editorHeading,
  counterLabel,
  blocks,
  enabledIds,
  onAddBlock,
  onAction,
  renderCode,
  usedBadgeLabel = 'UŻYTY',
  editorClassName = ''
}) => {
  const allReady = enabledIds.length >= blocks.length;

  const drag = usePointerDrag<string>({
    onDrop: ({ itemId }) => onAddBlock(itemId),
    onTap: (itemId) => onAddBlock(itemId),
    canDrag: (itemId) => !enabledIds.includes(itemId)
  });

  const isOver = drag.isOver('code_editor');
  const isDragging = drag.dragging !== null;

  const codePanel = (
    <SidePanel
      accent={accent}
      heading={panelHeading}
      sub={panelSub}
      footer={
        <div className="shrink-0">
          <ConfirmButton
            accent={accent}
            label={actionLabel}
            enabled={allReady}
            onClick={onAction}
            icon={actionIcon}
          />
        </div>
      }
    >
      <ChoiceZone accent={accent} label={zoneLabel}>
        <div className="flex flex-col gap-2.5">
          {blocks.map((inst) => {
            const used = enabledIds.includes(inst.id);
            const isDragged = drag.draggedId === inst.id;
            return (
              <div
                key={inst.id}
                {...drag.getDragProps(inst.id)}
                data-testid={`code-block-${inst.id}`}
                style={{
                  ...drag.getDragProps(inst.id).style,
                  borderColor: used ? '#4b5563' : `${accent}99`,
                  backgroundColor: used ? '#0b1724' : `${accent}14`
                }}
                className={`relative p-3 pr-9 rounded-xl border-2 flex items-start gap-2 transition-opacity ${
                  used
                    ? 'opacity-50 cursor-default'
                    : 'cursor-grab active:cursor-grabbing hover:-translate-y-0.5 transition-transform'
                } ${isDragged ? 'opacity-40' : ''}`}
              >
                <GripVertical size={14} className="mt-0.5 shrink-0 text-gray-500" />
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-mono font-bold text-white break-all">{inst.code}</div>
                  {inst.desc && <div className="text-xs text-gray-300 leading-snug">{inst.desc}</div>}
                </div>
                {used && (
                  <span className="absolute top-2 right-2 flex items-center gap-1 text-[0.6875rem] font-black text-emerald-400">
                    <CheckCircle2 size={12} />
                    {usedBadgeLabel}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </ChoiceZone>
    </SidePanel>
  );

  return (
    <>
      <SideMonitor>{codePanel}</SideMonitor>
      <div
        ref={drag.zoneRef('code_editor')}
        data-testid="code-drop-zone"
        className={`relative flex-1 min-h-0 p-4 rounded-xl border-2 bg-black/70 flex flex-col font-mono transition-all ${editorClassName}`}
        style={{
          borderStyle: isDragging ? 'dashed' : 'solid',
          borderColor: isDragging ? (isOver ? accent : `${accent}99`) : '#1f2937',
          backgroundColor: isOver ? `${accent}1f` : undefined,
          boxShadow: isOver ? `0 0 24px ${accent}66` : undefined
        }}
      >
        <div className="flex items-center space-x-2 text-gray-300 border-b border-gray-800 pb-2 shrink-0">
          <Terminal size={15} />
          <span className="text-xs uppercase tracking-widest">{editorHeading}</span>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto pt-3 text-xs text-gray-200">
          {renderCode(enabledIds, isDragging)}
        </div>
        <div className="pt-3 border-t border-gray-800 flex items-center justify-between text-xs shrink-0">
          <span className="text-gray-300">{counterLabel}</span>
          <span className="font-bold text-white font-mono">
            {enabledIds.length} / {blocks.length}
          </span>
        </div>
      </div>
      <DragGhost dragging={drag.dragging}>
        {blocks.find((b) => b.id === drag.draggedId)?.code}
      </DragGhost>
    </>
  );
};
