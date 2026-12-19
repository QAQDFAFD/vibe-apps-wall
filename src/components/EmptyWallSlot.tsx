import { Plus } from '@phosphor-icons/react';

interface EmptyWallSlotProps {
  index: number;
  visibilityClass: string;
}

export function EmptyWallSlot({ index, visibilityClass }: EmptyWallSlotProps) {
  const label = String(index + 1).padStart(2, '0');

  return (
    <div
      aria-hidden="true"
      className={`${visibilityClass} min-h-[156px] select-none flex-col justify-between rounded-2xl border border-dashed border-white/[0.06] bg-[#090B10]/45 p-4`}
    >
      <div className="flex justify-end">
        <span className="font-mono text-[10px] tabular-nums text-zinc-800">{label}</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <Plus size={16} weight="regular" className="text-zinc-800/80" />
      </div>
      <div className="h-[22px]" />
    </div>
  );
}
