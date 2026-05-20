import { parsePrice } from "./parsePrice";
import type { Category, Product } from "./types";

const RAW_ITEMS: { name: string; price: string; category: Category }[] = [
  { name: "Cue", price: "1.20", category: "Salad" },
  { name: "Baby Cue", price: "3 for 2.50", category: "Salad" },
  { name: "Aub", price: "2.00", category: "Salad" },
  { name: "Fennel", price: "2.50", category: "Salad" },
  { name: "Garlic", price: "1.00", category: "Salad" },
  { name: "Wet Garlic", price: "1.50", category: "Salad" },
  { name: "Avo", price: "3 for 2.50", category: "Salad" },
  { name: "Corn", price: "1.50", category: "Salad" },
  { name: "Peppers", price: "2.20/lb", category: "Salad" },
  { name: "Sh Onions", price: "1.00", category: "Salad" },
  { name: "Little Gem", price: "2.20", category: "Salad" },
  { name: "Trio Lettuce", price: "2.50", category: "Salad" },
  { name: "Padron", price: "7.00/lb", category: "Salad" },
  { name: "Punnet Cherry Tom", price: "2.00", category: "Salad" },
  { name: "Ginger", price: "4.50/lb", category: "Salad" },
  { name: "Rads", price: "2.50", category: "Salad" },
  { name: "Pak Choi", price: "2.50", category: "Salad" },
  { name: "White Mush", price: "2.50/lb", category: "Veg" },
  { name: "Chestnut", price: "3.50/lb", category: "Veg" },
  { name: "Field", price: "3.50/lb", category: "Veg" },
  { name: "Vine", price: "2.00/lb", category: "Veg" },
  { name: "C Vine", price: "4.50/lb", category: "Veg" },
  { name: "Watercress", price: "2.50", category: "Veg" },
  { name: "Asparagus", price: "4.50", category: "Veg" },
  { name: "Pkt Bean", price: "2.00", category: "Veg" },
  { name: "Tenderstem", price: "6.50/lb", category: "Veg" },
  { name: "Y Jet", price: "2.50/lb", category: "Veg" },
  { name: "G Jet", price: "2.00/lb", category: "Veg" },
  { name: "New Tates", price: "2.80/lb", category: "Veg" },
  { name: "Old Tate", price: "5lb for 2.00", category: "Veg" },
  { name: "Red + White Onions", price: "90p/lb", category: "Veg" },
  { name: "Spanish Onion", price: "1.00/lb", category: "Veg" },
  { name: "L Carrot", price: "99p/lb", category: "Veg" },
  { name: "Cauli", price: "2.00", category: "Veg" },
  { name: "Cabbage", price: "2.00", category: "Veg" },
  { name: "Leek", price: "1.50/lb", category: "Veg" },
  { name: "Parsnip", price: "1.50/lb", category: "Veg" },
  { name: "Bunch Carrot", price: "2.50", category: "Veg" },
  { name: "Broc", price: "1.50/lb", category: "Veg" },
  { name: "B Beet", price: "2.80", category: "Veg" },
  { name: "Jkts", price: "3 for 2.00", category: "Veg" },
  { name: "Straws", price: "3.00", category: "Fruit" },
  { name: "Blue", price: "2.00", category: "Fruit" },
  { name: "Rasp", price: "2.50", category: "Fruit" },
  { name: "Blacks", price: "1.50", category: "Fruit" },
  { name: "G Grape", price: "3.00/lb", category: "Fruit" },
  { name: "R Grape", price: "3.50/lb", category: "Fruit" },
  { name: "Apricot", price: "2.80/lb", category: "Fruit" },
  { name: "Banana", price: "80p/lb", category: "Fruit" },
  { name: "Clems", price: "4 for 2.50", category: "Fruit" },
  { name: "Oranges", price: "1.00", category: "Fruit" },
  { name: "Lemons", price: "60p", category: "Fruit" },
  { name: "Limes", price: "60p", category: "Fruit" },
  { name: "Pink Lady", price: "4 for 2.50", category: "Fruit" },
  { name: "Gala", price: "4 for 2.50", category: "Fruit" },
  { name: "Cox", price: "2.00/lb", category: "Fruit" },
  { name: "Satsumas", price: "5 for 2.50", category: "Fruit" },
  { name: "Bananas", price: "80p/lb", category: "Fruit" },
  { name: "Conference Pear", price: "1.50/lb", category: "Fruit" },
  { name: "Pineapple", price: "3.50", category: "Fruit" },
  { name: "Plum", price: "1.50/lb", category: "Fruit" },
  { name: "Cherries", price: "8.00/lb", category: "Fruit" },
  { name: "Nectarine", price: "4 for 2.50", category: "Fruit" },
];

function slugify(name: string, category: Category): string {
  return `${category}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function buildSeedProducts(): Product[] {
  const seen = new Set<string>();
  const products: Product[] = [];

  for (const item of RAW_ITEMS) {
    const key = `${item.category}:${item.name}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const parsed = parsePrice(item.price);
    products.push({
      id: slugify(item.name, item.category),
      name: item.name,
      category: item.category,
      ...parsed,
    });
  }

  return products.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
  });
}

export const SEED_PRODUCTS = buildSeedProducts();
