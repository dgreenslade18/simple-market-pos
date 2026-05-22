import { SEED_PRODUCTS } from "./seedProducts";
import type { Product } from "./types";

const PRODUCTS_KEY = "brandons-pos-products";

export function loadProducts(): Product[] {
  if (typeof window === "undefined") return SEED_PRODUCTS;

  try {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (!stored) return SEED_PRODUCTS;
    const parsed = JSON.parse(stored) as Product[];
    return parsed.length > 0 ? parsed : SEED_PRODUCTS;
  } catch {
    return SEED_PRODUCTS;
  }
}

const PRODUCTS_UPDATED_EVENT = "brandons-pos-products-updated";

export function saveProducts(products: Product[]): void {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PRODUCTS_UPDATED_EVENT));
  }
}

export function resetProducts(): Product[] {
  localStorage.removeItem(PRODUCTS_KEY);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PRODUCTS_UPDATED_EVENT));
  }
  return SEED_PRODUCTS;
}
