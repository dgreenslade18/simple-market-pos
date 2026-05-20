"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { parsePrice } from "@/lib/parsePrice";
import { resetProducts, saveProducts } from "@/lib/storage";
import { useProducts } from "@/lib/useProducts";
import {
  CATEGORIES,
  CATEGORY_STYLES,
  type Category,
  type Product,
} from "@/lib/types";

const EMPTY_FORM = {
  name: "",
  price: "",
  category: "Salad" as Category,
};

function slugify(name: string, category: Category): string {
  return `${category}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function AdminApp() {
  const products = useProducts();
  const [filter, setFilter] = useState<Category | "All">("All");
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const visible = useMemo(() => {
    const list =
      filter === "All"
        ? [...products]
        : products.filter((p) => p.category === filter);
    return list.sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
    );
  }, [products, filter]);

  const persist = (next: Product[]) => {
    saveProducts(next);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: product.priceLabel,
      category: product.category,
    });
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
  };

  const handleSave = () => {
    const name = form.name.trim();
    if (!name) {
      setError("Please enter an item name.");
      return;
    }

    let parsed;
    try {
      parsed = parsePrice(form.price.trim());
    } catch {
      setError(
        "Price not recognised. Examples: 2.50 · 90p · 2.20/lb · 3 for 2.50 · 5lb for 2.00"
      );
      return;
    }

    const duplicate = products.some(
      (p) =>
        p.name.toLowerCase() === name.toLowerCase() &&
        p.category === form.category &&
        p.id !== editingId
    );
    if (duplicate) {
      setError("An item with this name already exists in that category.");
      return;
    }

    const product: Product = {
      id: editingId ?? slugify(name, form.category),
      name,
      category: form.category,
      ...parsed,
    };

    if (editingId) {
      persist(products.map((p) => (p.id === editingId ? product : p)));
    } else {
      persist([...products, product]);
    }

    clearForm();
  };

  const handleDelete = (product: Product) => {
    if (!confirm(`Delete "${product.name}"?`)) return;
    persist(products.filter((p) => p.id !== product.id));
    if (editingId === product.id) clearForm();
  };

  const handleReset = () => {
    if (
      !confirm(
        "Reset all items to the original price list? Your edits will be lost."
      )
    ) {
      return;
    }
    resetProducts();
    clearForm();
  };

  return (
    <div className="min-h-dvh bg-stone-100">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-stone-900">Admin</h1>
            <p className="text-sm text-stone-500">Edit prices & items</p>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white active:bg-emerald-700"
          >
            Back to till
          </Link>
        </div>
        {saved && (
          <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">
            Saved
          </p>
        )}
      </header>

      <main className="space-y-4 px-4 py-4 pb-8">
        <section className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-bold text-stone-900">
            {editingId ? "Edit item" : "Add new item"}
          </h2>

          <label className="mt-3 block text-sm font-medium text-stone-700">
            Name
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-3 text-base"
              placeholder="e.g. Strawberries"
            />
          </label>

          <label className="mt-3 block text-sm font-medium text-stone-700">
            Price
            <input
              value={form.price}
              onChange={(e) =>
                setForm((f) => ({ ...f, price: e.target.value }))
              }
              className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-3 text-base"
              placeholder="e.g. 3.00 or 2.20/lb or 4 for 2.50"
            />
          </label>

          <p className="mt-2 text-xs text-stone-500">
            Use 2.50 for each, 2.20/lb for weight, 3 for 2.50 for multibuy, 5lb
            for 2.00 for bulk weight deals.
          </p>

          <p className="mt-3 text-sm font-medium text-stone-700">Category</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setForm((f) => ({ ...f, category: cat }))}
                className={`min-h-[44px] rounded-xl text-sm font-bold ${
                  form.category === cat
                    ? CATEGORY_STYLES[cat].tab
                    : "bg-stone-100 text-stone-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {error && (
            <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[48px] rounded-2xl bg-emerald-600 font-semibold text-white"
            >
              {editingId ? "Update item" : "Add item"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={clearForm}
                className="min-h-[48px] rounded-2xl border border-stone-200 font-semibold text-stone-700"
              >
                Cancel edit
              </button>
            )}
          </div>
        </section>

        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-bold text-stone-900">All items</h2>
            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-medium text-red-600"
            >
              Reset list
            </button>
          </div>

          <div className="mb-3 flex gap-2 overflow-x-auto">
            {(["All", ...CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                  filter === cat
                    ? "bg-stone-900 text-white"
                    : "bg-white text-stone-600 ring-1 ring-stone-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <ul className="space-y-2">
            {visible.map((product) => {
              const styles = CATEGORY_STYLES[product.category];
              return (
                <li
                  key={product.id}
                  className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-stone-900">{product.name}</p>
                    <p className="text-sm text-stone-500">
                      <span
                        className={`mr-2 rounded-md px-1.5 py-0.5 text-xs font-bold ${styles.card} ${styles.accent}`}
                      >
                        {product.category}
                      </span>
                      {product.priceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startEdit(product)}
                    className="shrink-0 rounded-xl bg-stone-100 px-3 py-2 text-sm font-semibold text-stone-800"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(product)}
                    className="shrink-0 rounded-xl px-3 py-2 text-sm font-semibold text-red-600"
                  >
                    Del
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
