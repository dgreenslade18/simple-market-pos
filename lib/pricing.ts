import type { Product } from "./types";
import { formatWeight } from "./weight";

export function calculateLineTotal(
  product: Product,
  amount: number
): number {
  switch (product.pricingType) {
    case "each":
      return roundMoney((product.priceEach ?? 0) * amount);
    case "per_lb":
      return roundMoney((product.pricePerLb ?? 0) * amount);
    case "multibuy":
      return roundMoney(
        ((product.dealPrice ?? 0) / (product.dealQuantity ?? 1)) * amount
      );
    case "multibuy_lb":
      return roundMoney(
        ((product.dealPrice ?? 0) / (product.dealWeightLb ?? 1)) * amount
      );
    default:
      return 0;
  }
}

export function orderLineDetail(
  product: Product,
  amount: number
): string {
  switch (product.pricingType) {
    case "each":
      return amount === 1 ? "×1" : `×${amount}`;
    case "per_lb":
    case "multibuy_lb":
      return formatWeight(amount);
    case "multibuy":
      return `${amount} items`;
    default:
      return "";
  }
}

export function isQuantityPrompt(product: Product): boolean {
  return product.pricingType === "multibuy";
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}
