"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SEED_PRODUCTS } from "./seedProducts";
import { loadProducts } from "./storage";
import type { Product } from "./types";

const PRODUCTS_EVENT = "brandons-pos-products-updated"; // must match storage.ts

let cachedSnapshot: Product[] = SEED_PRODUCTS;
let cachedStorageKey = "";

function readSnapshot(): Product[] {
  if (typeof window === "undefined") return SEED_PRODUCTS;

  const storageKey = localStorage.getItem("brandons-pos-products") ?? "";
  if (storageKey === cachedStorageKey) {
    return cachedSnapshot;
  }

  cachedStorageKey = storageKey;
  cachedSnapshot = loadProducts();
  return cachedSnapshot;
}

function invalidateSnapshotCache(): void {
  cachedStorageKey = "";
}

export function notifyProductsUpdated(): void {
  if (typeof window !== "undefined") {
    invalidateSnapshotCache();
    window.dispatchEvent(new Event(PRODUCTS_EVENT));
  }
}

function subscribe(onStoreChange: () => void): () => void {
  const handleChange = () => {
    invalidateSnapshotCache();
    onStoreChange();
  };

  window.addEventListener(PRODUCTS_EVENT, handleChange);
  window.addEventListener("storage", handleChange);
  return () => {
    window.removeEventListener(PRODUCTS_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

export function useProducts(): Product[] {
  const getSnapshot = useCallback(() => readSnapshot(), []);
  return useSyncExternalStore(subscribe, getSnapshot, () => SEED_PRODUCTS);
}
