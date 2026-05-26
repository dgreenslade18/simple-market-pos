/** Convert separate lb + oz (as shown on scales) to decimal pounds for pricing. */
export function lbsOzToPounds(lbs: number, oz: number): number {
  const safeLbs = Number.isFinite(lbs) ? Math.max(0, Math.floor(lbs)) : 0;
  const safeOz = Number.isFinite(oz) ? Math.max(0, Math.floor(oz)) : 0;
  return (safeLbs * 16 + safeOz) / 16;
}

/** Format decimal pounds for order lines (e.g. 2lb 8oz, 14oz, 1lb). */
export function formatWeight(totalPounds: number): string {
  if (!Number.isFinite(totalPounds) || totalPounds <= 0) return "";

  const totalOz = Math.round(totalPounds * 16);
  const lbs = Math.floor(totalOz / 16);
  const oz = totalOz % 16;

  if (lbs === 0) return `${oz}oz`;
  if (oz === 0) return `${lbs}lb`;
  return `${lbs}lb ${oz}oz`;
}

export function productUsesWeight(product: {
  pricingType: string;
}): boolean {
  return product.pricingType === "per_lb" || product.pricingType === "multibuy_lb";
}
