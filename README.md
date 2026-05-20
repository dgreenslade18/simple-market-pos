# Market POS

A mobile-first point-of-sale for a fruit & veg market stall. Built with Next.js and Tailwind CSS.

## Features

- **Salad / Fruit / Veg** categories with items sorted A–Z
- Tap **per-item** products to add instantly
- Tap **per-lb** or **multibuy** products to enter weight or quantity
- Running order with total, line list, and **New order**
- **Ad-hoc** items for one-off sales
- **Admin** area to add, edit, or delete items and reset to the default price list

Prices are stored in the browser (`localStorage`) so edits persist on your phone.

## Run locally

```bash
npm install
npm run dev
```

Open on your phone (same Wi‑Fi) or use the dev URL. Best experience: add to Home Screen on iPhone.

## Deploy to Vercel

1. Push this folder to GitHub
2. Import the repo at [vercel.com](https://vercel.com)
3. Deploy (default Next.js settings work)

## Price formats (admin)

| Format | Example |
|--------|---------|
| Each | `2.50`, `60p` |
| Per lb | `2.20/lb`, `90p/lb` |
| Multibuy | `3 for 2.50`, `4 for 2.50` |
| Weight deal | `5lb for 2.00` |
