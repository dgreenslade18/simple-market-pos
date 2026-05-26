"use client";

import { useEffect, useRef, useState } from "react";
import { formatMoney } from "@/lib/format";
import { calculateLineTotal, isQuantityPrompt } from "@/lib/pricing";
import { lbsOzToPounds, productUsesWeight } from "@/lib/weight";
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
  const usesWeight = productUsesWeight(product);
  const quantityMode = isQuantityPrompt(product);

  const [qtyValue, setQtyValue] = useState("");
  const [lbsValue, setLbsValue] = useState("");
  const [ozValue, setOzValue] = useState("");
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => firstRef.current?.focus());
  }, []);

  let amount = 0;
  let valid = false;

  if (usesWeight) {
    const lbs = lbsValue === "" ? 0 : parseInt(lbsValue, 10);
    const oz = ozValue === "" ? 0 : parseInt(ozValue, 10);
    const lbsOk = lbsValue === "" || (Number.isFinite(lbs) && lbs >= 0);
    const ozOk = ozValue === "" || (Number.isFinite(oz) && oz >= 0);
    amount = lbsOzToPounds(lbsOk ? lbs : 0, ozOk ? oz : 0);
    valid = lbsOk && ozOk && amount > 0 && (lbsValue !== "" || ozValue !== "");
  } else {
    amount = parseFloat(qtyValue);
    valid = Number.isFinite(amount) && amount > 0;
  }

  const preview = valid ? calculateLineTotal(product, amount) : null;

  const submit = () => {
    if (valid && preview !== null) onConfirm(amount, preview);
  };

  return (
    <div className="relative w-full max-w-md rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl">
      <p className="text-lg font-semibold text-stone-900">{product.name}</p>
      <p className="mt-1 text-sm text-stone-500">{product.priceLabel}</p>

      {usesWeight ? (
        <div className="mt-4">
          <p className="text-sm font-medium text-stone-700">
            Weight from scales
          </p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <label className="block text-sm text-stone-600">
              Pounds (lb)
              <input
                ref={firstRef}
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                enterKeyHint="next"
                value={lbsValue}
                onChange={(e) => setLbsValue(e.target.value)}
                placeholder="0"
                className="mt-1 w-full rounded-2xl border border-stone-200 bg-white px-4 py-4 text-2xl font-semibold text-stone-900 outline-none ring-emerald-500 focus:ring-2"
              />
            </label>
            <label className="block text-sm text-stone-600">
              Ounces (oz)
              <input
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                enterKeyHint="done"
                value={ozValue}
                onChange={(e) => setOzValue(e.target.value)}
                placeholder="0"
                className="mt-1 w-full rounded-2xl border border-stone-200 bg-white px-4 py-4 text-2xl font-semibold text-stone-900 outline-none ring-emerald-500 focus:ring-2"
                onKeyDown={(e) => {
                  if (e.key === "Enter") submit();
                }}
              />
            </label>
          </div>
          <p className="mt-2 text-xs text-stone-500">
            Enter lb and oz exactly as on the scale.
          </p>
        </div>
      ) : (
        <label className="mt-4 block text-sm font-medium text-stone-700">
          {quantityMode ? "How many items?" : "Quantity"}
          <input
            ref={firstRef}
            type="number"
            inputMode="numeric"
            step="1"
            min="0"
            enterKeyHint="done"
            value={qtyValue}
            onChange={(e) => setQtyValue(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-4 text-2xl font-semibold text-stone-900 outline-none ring-emerald-500 focus:ring-2"
            onKeyDown={(e) => {
              if (e.key === "Enter") submit();
            }}
          />
        </label>
      )}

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
          onClick={submit}
          className="flex-1 rounded-2xl bg-emerald-600 py-4 text-base font-semibold text-white disabled:opacity-40"
        >
          Add
        </button>
      </div>
    </div>
  );
}
