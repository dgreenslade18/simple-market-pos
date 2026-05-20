"use client";

import { CATEGORY_STYLES } from "@/lib/types";
import type { Product } from "@/lib/types";

interface ProductGridProps {
  products: Product[];
  onSelect: (product: Product) => void;
}

export function ProductGrid({ products, onSelect }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <p className="col-span-2 py-8 text-center text-stone-500">
        No items in this category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {products.map((product) => {
        const styles = CATEGORY_STYLES[product.category];
        return (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelect(product)}
            className={`flex min-h-[88px] flex-col justify-between rounded-2xl border p-3 text-left shadow-sm transition-transform active:scale-[0.98] ${styles.card}`}
          >
            <span className={`text-base font-semibold leading-tight ${styles.accent}`}>
              {product.name}
            </span>
            <span className="mt-2 text-sm font-medium text-stone-600">
              {product.priceLabel}
            </span>
          </button>
        );
      })}
    </div>
  );
}
