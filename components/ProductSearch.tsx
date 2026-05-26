"use client";

import { useMemo, useRef, useState } from "react";
import { searchProducts } from "@/lib/search";
import { CATEGORY_STYLES, type Product } from "@/lib/types";

interface ProductSearchProps {
  products: Product[];
  onSelect: (product: Product) => void;
}

export function ProductSearch({ products, onSelect }: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchProducts(products, query),
    [products, query]
  );

  const showResults = open && query.trim().length > 0;

  const handleSelect = (product: Product) => {
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
    onSelect(product);
  };

  return (
    <div className="relative mt-3">
      <label className="sr-only" htmlFor="product-search">
        Search products
      </label>
      <div className="relative">
        <span
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
          aria-hidden
        >
          ⌕
        </span>
        <input
          id="product-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            window.setTimeout(() => setOpen(false), 150);
          }}
          placeholder="Search… e.g. carrot, straw"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="search"
          className="w-full rounded-2xl border border-stone-200 bg-stone-50 py-3.5 pl-11 pr-10 text-base text-stone-900 outline-none ring-emerald-500 placeholder:text-stone-400 focus:bg-white focus:ring-2"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-medium text-stone-500 active:bg-stone-200"
          >
            ✕
          </button>
        )}
      </div>

      {showResults && (
        <ul
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-64 overflow-y-auto rounded-2xl border border-stone-200 bg-white py-1 shadow-lg"
          role="listbox"
        >
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-stone-500">No matches</li>
          ) : (
            results.map((product) => {
              const styles = CATEGORY_STYLES[product.category];
              return (
                <li key={product.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelect(product)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left active:bg-stone-50"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-stone-900">
                        {product.name}
                      </span>
                      <span className="text-sm text-stone-500">
                        {product.priceLabel}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-lg px-2 py-0.5 text-xs font-bold ${styles.card} ${styles.accent}`}
                    >
                      {product.category}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
