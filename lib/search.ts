import type { Product } from "./types";

export function searchProducts(products: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return products
    .filter((p) => p.name.toLowerCase().includes(q))
    .sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      const aStarts = aName.startsWith(q) ? 0 : 1;
      const bStarts = bName.startsWith(q) ? 0 : 1;
      if (aStarts !== bStarts) return aStarts - bStarts;
      const aWord = aName.split(/\s+/).some((w) => w.startsWith(q)) ? 0 : 1;
      const bWord = bName.split(/\s+/).some((w) => w.startsWith(q)) ? 0 : 1;
      if (aWord !== bWord) return aWord - bWord;
      return aName.localeCompare(bName, undefined, { sensitivity: "base" });
    })
    .slice(0, 10);
}
