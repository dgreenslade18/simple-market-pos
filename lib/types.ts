export type Category = "Salad" | "Fruit" | "Veg";

export type PricingType = "each" | "per_lb" | "multibuy" | "multibuy_lb";

export interface Product {
  id: string;
  name: string;
  category: Category;
  priceLabel: string;
  pricingType: PricingType;
  priceEach?: number;
  pricePerLb?: number;
  dealQuantity?: number;
  dealPrice?: number;
  dealWeightLb?: number;
}

export interface OrderLine {
  id: string;
  name: string;
  detail: string;
  lineTotal: number;
}

export const CATEGORIES: Category[] = ["Salad", "Fruit", "Veg"];

export const CATEGORY_STYLES: Record<
  Category,
  { tab: string; card: string; accent: string }
> = {
  Salad: {
    tab: "bg-emerald-600 text-white",
    card: "bg-emerald-50 border-emerald-200 active:bg-emerald-100",
    accent: "text-emerald-800",
  },
  Fruit: {
    tab: "bg-amber-500 text-white",
    card: "bg-amber-50 border-amber-200 active:bg-amber-100",
    accent: "text-amber-900",
  },
  Veg: {
    tab: "bg-lime-600 text-white",
    card: "bg-lime-50 border-lime-200 active:bg-lime-100",
    accent: "text-lime-900",
  },
};
