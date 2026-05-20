"use client";

import { useEffect, useRef, useState } from "react";
import { formatMoney } from "@/lib/format";

interface AdhocModalProps {
  open: boolean;
  onConfirm: (name: string, price: number) => void;
  onClose: () => void;
}

export function AdhocModal({ open, onConfirm, onClose }: AdhocModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />
      <AdhocForm key="open" onConfirm={onConfirm} onClose={onClose} />
    </div>
  );
}

function AdhocForm({
  onConfirm,
  onClose,
}: {
  onConfirm: (name: string, price: number) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => nameRef.current?.focus());
  }, []);

  const parsedPrice = parseFloat(price);
  const valid =
    name.trim().length > 0 &&
    Number.isFinite(parsedPrice) &&
    parsedPrice > 0;

  return (
    <div className="relative w-full max-w-md rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl">
      <p className="text-lg font-semibold text-stone-900">Ad-hoc item</p>
      <p className="mt-1 text-sm text-stone-500">
        One-off item with a custom price
      </p>

      <label className="mt-4 block text-sm font-medium text-stone-700">
        Item name
        <input
          ref={nameRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Mixed box"
          className="mt-2 w-full rounded-2xl border border-stone-200 px-4 py-3 text-lg text-stone-900 outline-none ring-emerald-500 focus:ring-2"
        />
      </label>

      <label className="mt-3 block text-sm font-medium text-stone-700">
        Price (£)
        <input
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0.00"
          className="mt-2 w-full rounded-2xl border border-stone-200 px-4 py-4 text-2xl font-semibold text-stone-900 outline-none ring-emerald-500 focus:ring-2"
        />
      </label>

      {valid && (
        <p className="mt-3 text-center text-xl font-bold text-emerald-700">
          {formatMoney(parsedPrice)}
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
          disabled={!valid}
          onClick={() => onConfirm(name.trim(), parsedPrice)}
          className="flex-1 rounded-2xl bg-emerald-600 py-4 text-base font-semibold text-white disabled:opacity-40"
        >
          Add
        </button>
      </div>
    </div>
  );
}
