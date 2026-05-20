import type { PricingType } from "./types";

export interface ParsedPrice {
  pricingType: PricingType;
  priceLabel: string;
  priceEach?: number;
  pricePerLb?: number;
  dealQuantity?: number;
  dealPrice?: number;
  dealWeightLb?: number;
}

export function parsePrice(priceStr: string): ParsedPrice {
  const priceLabel = priceStr.trim();
  const raw = priceLabel.toLowerCase().replace(/£/g, "");

  let match = raw.match(/^(\d+(?:\.\d+)?)\s*lb\s+for\s+(\d+(?:\.\d+)?)$/);
  if (match) {
    return {
      pricingType: "multibuy_lb",
      priceLabel,
      dealWeightLb: parseFloat(match[1]),
      dealPrice: parseFloat(match[2]),
    };
  }

  match = raw.match(/^(\d+)\s+for\s+(\d+(?:\.\d+)?)$/);
  if (match) {
    return {
      pricingType: "multibuy",
      priceLabel,
      dealQuantity: parseInt(match[1], 10),
      dealPrice: parseFloat(match[2]),
    };
  }

  match = raw.match(/^(\d+(?:\.\d+)?)(p)?\/lb$/);
  if (match) {
    const value = parseFloat(match[1]);
    return {
      pricingType: "per_lb",
      priceLabel,
      pricePerLb: match[2] === "p" ? value / 100 : value,
    };
  }

  match = raw.match(/^(\d+(?:\.\d+)?)p$/);
  if (match) {
    return {
      pricingType: "each",
      priceLabel,
      priceEach: parseFloat(match[1]) / 100,
    };
  }

  match = raw.match(/^(\d+(?:\.\d+)?)$/);
  if (match) {
    return {
      pricingType: "each",
      priceLabel,
      priceEach: parseFloat(match[1]),
    };
  }

  throw new Error(`Could not parse price: ${priceStr}`);
}
