"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { AdhocModal } from "@/components/AdhocModal";
import { AmountModal } from "@/components/AmountModal";
import { OrderPanel } from "@/components/OrderPanel";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductSearch } from "@/components/ProductSearch";
import { calculateLineTotal, orderLineDetail } from "@/lib/pricing";
import { useProducts } from "@/lib/useProducts";
import {
  CATEGORIES,
  CATEGORY_STYLES,
  type Category,
  type OrderLine,
  type Product,
} from "@/lib/types";

function lineId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function needsAmountPrompt(product: Product): boolean {
  return (
    product.pricingType === "per_lb" ||
    product.pricingType === "multibuy_lb" ||
    product.pricingType === "multibuy"
  );
}

export function PosApp() {
  const products = useProducts();
  const [category, setCategory] = useState<Category>("Salad");
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [orderExpanded, setOrderExpanded] = useState(false);
  const [amountProduct, setAmountProduct] = useState<Product | null>(null);
  const [adhocOpen, setAdhocOpen] = useState(false);

  const sortedProducts = useMemo(
    () =>
      [...products].sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
      ),
    [products]
  );

  const categoryProducts = useMemo(
    () => sortedProducts.filter((p) => p.category === category),
    [sortedProducts, category]
  );

  const total = useMemo(
    () =>
      Math.round(lines.reduce((sum, line) => sum + line.lineTotal, 0) * 100) /
      100,
    [lines]
  );

  const addLine = useCallback(
    (name: string, detail: string, lineTotal: number) => {
      setLines((prev) => [
        ...prev,
        { id: lineId(), name, detail, lineTotal },
      ]);
    },
    []
  );

  const handleProductSelect = (product: Product) => {
    if (needsAmountPrompt(product)) {
      setAmountProduct(product);
      return;
    }

    const lineTotal = calculateLineTotal(product, 1);
    addLine(product.name, orderLineDetail(product, 1), lineTotal);
  };

  const handleAmountConfirm = (amount: number, lineTotal: number) => {
    if (!amountProduct) return;
    addLine(
      amountProduct.name,
      orderLineDetail(amountProduct, amount),
      lineTotal
    );
    setAmountProduct(null);
  };

  const handleAdhocConfirm = (name: string, price: number) => {
    addLine(name, "ad-hoc", Math.round(price * 100) / 100);
    setAdhocOpen(false);
  };

  const handleNewOrder = () => {
    if (lines.length > 0 && !confirm("Clear this order and start fresh?")) {
      return;
    }
    setLines([]);
    setOrderExpanded(false);
  };

  const orderPanelHeight = orderExpanded && lines.length > 0 ? 280 : 140;

  return (
    <div className="flex min-h-dvh flex-col bg-stone-100">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-stone-900">Market POS</h1>
            <p className="text-sm text-stone-500">Tap to add · quick till</p>
          </div>
          <Link
            href="/admin"
            className="rounded-xl bg-stone-100 px-4 py-2.5 text-sm font-semibold text-stone-700 active:bg-stone-200"
          >
            Admin
          </Link>
        </div>

        <ProductSearch
          products={sortedProducts}
          onSelect={handleProductSelect}
        />

        <div className="mt-3 grid grid-cols-3 gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            const styles = CATEGORY_STYLES[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] rounded-2xl text-sm font-bold transition-colors ${
                  active
                    ? styles.tab
                    : "bg-stone-100 text-stone-600 active:bg-stone-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      <main
        className="flex-1 px-3 pt-3"
        style={{ paddingBottom: orderPanelHeight + 16 }}
      >
        <div className="mb-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAdhocOpen(true)}
            className="col-span-2 min-h-[52px] rounded-2xl border-2 border-dashed border-stone-300 bg-white text-base font-semibold text-stone-700 active:bg-stone-50"
          >
            + Ad-hoc item
          </button>
        </div>

        <ProductGrid
          products={categoryProducts}
          onSelect={handleProductSelect}
        />
      </main>

      <OrderPanel
        lines={lines}
        total={total}
        expanded={orderExpanded}
        onToggle={() => setOrderExpanded((v) => !v)}
        onNewOrder={handleNewOrder}
        onRemoveLine={(id) =>
          setLines((prev) => prev.filter((line) => line.id !== id))
        }
      />

      <AmountModal
        product={amountProduct}
        onConfirm={handleAmountConfirm}
        onClose={() => setAmountProduct(null)}
      />

      <AdhocModal
        open={adhocOpen}
        onConfirm={handleAdhocConfirm}
        onClose={() => setAdhocOpen(false)}
      />
    </div>
  );
}
