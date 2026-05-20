import type { Product } from "./types";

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
      return `${amount}lb`;
    case "multibuy":
      return `${amount} items`;
    case "multibuy_lb":
      return `${amount}lb`;
    default:
      return "";
  }
}

export function amountPrompt(product: Product): {
  title: string;
  label: string;
  inputMode: "decimal" | "numeric";
  step: string;
} {
  switch (product.pricingType) {
    case "per_lb":
    case "multibuy_lb":
      return {
        title: product.name,
        label: "Weight (lbs)",
        inputMode: "decimal",
        step: "0.01",
      };
    case "multibuy":
      return {
        title: product.name,
        label: "How many items?",
        inputMode: "numeric",
        step: "1",
      };
    default:
      return {
        title: product.name,
        label: "Quantity",
        inputMode: "numeric",
        step: "1",
      };
  }
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}
