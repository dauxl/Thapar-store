# Thapar Campus Store

The official merchandise store for Thapar Institute — apparel, stationery, drinkware and
accessories, with cart, checkout and order tracking (demo, browser-local).

Built with **Next.js (App Router)**, React 19, Tailwind CSS v4 and shadcn/ui.

## Development

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
npm test
```

## Routes

| URL              | File                                    |
| ---------------- | --------------------------------------- |
| `/`              | `src/app/page.tsx`                      |
| `/shop`          | `src/app/shop/page.tsx` (`?category=`)  |
| `/product/:slug` | `src/app/product/[slug]/page.tsx`       |
| `/cart`          | `src/app/cart/page.tsx`                 |
| `/checkout`      | `src/app/checkout/page.tsx`             |
| `/track-order`   | `src/app/track-order/page.tsx` (`?id=`) |
