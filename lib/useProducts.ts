"use client";

import { useSyncExternalStore } from "react";
import { SEED_PRODUCTS } from "./seedProducts";
import { loadProducts } from "./storage";

const PRODUCTS_EVENT = "brandons-pos-products-updated";

export function notifyProductsUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PRODUCTS_EVENT));
  }
}

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener(PRODUCTS_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(PRODUCTS_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function useProducts() {
  return useSyncExternalStore(subscribe, () => loadProducts(), () => SEED_PRODUCTS);
}
