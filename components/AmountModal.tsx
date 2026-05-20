"use client";

import { useEffect, useRef, useState } from "react";
import { formatMoney } from "@/lib/format";
import { amountPrompt, calculateLineTotal } from "@/lib/pricing";
import type { Product } from "@/lib/types";

interface AmountModalProps {
  product: Product | null;
  onConfirm: (amount: number, lineTotal: number) => void;
  onClose: () => void;
}

export function AmountModal({ product, onConfirm, onClose }: AmountModalProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <AmountForm
        key={product.id}
        product={product}
        onConfirm={onConfirm}
        onClose={onClose}
      />
    </div>
  );
}

function AmountForm({
  product,
  onConfirm,
  onClose,
}: {
  product: Product;
  onConfirm: (amount: number, lineTotal: number) => void;
  onClose: () => void;
}) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const prompt = amountPrompt(product);
  const amount = parseFloat(value);
  const valid = Number.isFinite(amount) && amount > 0;
  const preview = valid ? calculateLineTotal(product, amount) : null;

  useEffect(() => {
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  return (
    <div className="relative w-full max-w-md rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl">
      <p className="text-lg font-semibold text-stone-900">{prompt.title}</p>
      <p className="mt-1 text-sm text-stone-500">{product.priceLabel}</p>

      <label className="mt-4 block text-sm font-medium text-stone-700">
        {prompt.label}
        <input
          ref={inputRef}
          type="number"
          inputMode={prompt.inputMode}
          step={prompt.step}
          min="0"
          enterKeyHint="done"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-4 text-2xl font-semibold text-stone-900 outline-none ring-emerald-500 focus:ring-2"
          onKeyDown={(e) => {
            if (e.key === "Enter" && valid && preview !== null) {
              onConfirm(amount, preview);
            }
          }}
        />
      </label>

      {preview !== null && (
        <p className="mt-3 text-center text-xl font-bold text-emerald-700">
          {formatMoney(preview)}
        </p>
      )}

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 rounded-2xl border border-stone-200 bg-white py-4 text-base font-semibold text-stone-700"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!valid || preview === null}
          onClick={() => onConfirm(amount, preview!)}
          className="flex-1 rounded-2xl bg-emerald-600 py-4 text-base font-semibold text-white disabled:opacity-40"
        >
          Add
        </button>
      </div>
    </div>
  );
}
