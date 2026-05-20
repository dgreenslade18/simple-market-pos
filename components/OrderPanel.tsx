"use client";

import { formatMoney } from "@/lib/format";
import type { OrderLine } from "@/lib/types";

interface OrderPanelProps {
  lines: OrderLine[];
  total: number;
  expanded: boolean;
  onToggle: () => void;
  onNewOrder: () => void;
  onRemoveLine: (id: string) => void;
}

export function OrderPanel({
  lines,
  total,
  expanded,
  onToggle,
  onNewOrder,
  onRemoveLine,
}: OrderPanelProps) {
  const count = lines.length;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-4 py-3"
      >
        <div className="text-left">
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
            Current order
          </p>
          <p className="text-sm text-stone-600">
            {count === 0 ? "Tap items to build order" : `${count} line${count === 1 ? "" : "s"}`}
          </p>
        </div>
        <p className="text-3xl font-bold text-stone-900">{formatMoney(total)}</p>
      </button>

      {expanded && count > 0 && (
        <div className="max-h-52 overflow-y-auto border-t border-stone-100 px-4 py-2">
          <ul className="space-y-2">
            {lines.map((line) => (
              <li
                key={line.id}
                className="flex items-start justify-between gap-3 rounded-xl bg-stone-50 px-3 py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-stone-900">{line.name}</p>
                  <p className="text-sm text-stone-500">{line.detail}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-semibold text-stone-900">
                    {formatMoney(line.lineTotal)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveLine(line.id)}
                    className="rounded-lg px-2 py-1 text-sm font-medium text-red-600 active:bg-red-50"
                    aria-label={`Remove ${line.name}`}
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 px-4 pb-3 pt-1">
        <button
          type="button"
          onClick={onNewOrder}
          className="min-h-[52px] rounded-2xl border-2 border-stone-200 bg-white text-base font-semibold text-stone-800 active:bg-stone-50"
        >
          New order
        </button>
        <button
          type="button"
          onClick={onToggle}
          className="min-h-[52px] rounded-2xl bg-stone-900 text-base font-semibold text-white active:bg-stone-800"
        >
          {expanded ? "Hide list" : "View list"}
        </button>
      </div>
    </div>
  );
}
