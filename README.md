# Maison Meridian — E-Commerce Storefront

A premium fashion storefront covering the full shopping journey: discovery,
filtering, product detail, cart, a four-step checkout, order tracking and a
customer account area. Thirty screens, all interactive, all against realistic
catalogue data.

> **Live demo:** _add the deployment URL here_

![Homepage](./Portfolio-Screenshots/01-homepage-desktop.png)

## Features

**Discovery**
- Homepage with hero banner, featured products, collections and category entries.
- Shop grid with eight working filters — category, brand, colour, size, minimum
  rating, availability, maximum price and sort order — plus grid/list view
  toggle and pagination.
- Search across the catalogue with a dedicated results screen.
- Collection and category landing pages.

**Product**
- Detail page with an image gallery, thumbnail navigation and hover zoom.
- Colour and size selection, quantity stepper, stock state and specifications.
- Star ratings with review counts; compare-at pricing on discounted items.

**Cart and checkout**
- Slide-in cart drawer plus a full cart page with order summary.
- Save-for-later, quantity editing and coupon application.
- Four-step checkout — shipping, delivery, payment, review — with per-step
  validation, then an order confirmation screen.
- Order tracking screen driven by order ID.

**Account**
- Dashboard, profile, order history, order detail, saved addresses, saved
  payment methods and notifications.
- Login, register, forgot-password and reset-password screens.

**Support pages**
- Contact, About, FAQ, Shipping & Returns, Privacy, Terms and a 404 screen.

**Interaction detail**
- Add-to-cart micro-animation and toast confirmation.
- Image zoom on product-card hover; cart drawer slides in.
- Loading, empty and error states throughout.
- Responsive across mobile, tablet, laptop and desktop.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind-style utility CSS in `app/globals.css` |
| Icons | lucide-react |
| Imagery | Unsplash (free licence) |
| Screenshots | Playwright script in `scripts/` |

## Catalogue

Eighteen products across outerwear, knitwear, dresses, footwear, bags and
accessories — each with a real name, description, specifications, colour and
size options, stock level, rating and review count. Product photography is
served from Unsplash. There is no lorem-ipsum anywhere in the project.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

Regenerate the portfolio screenshots (requires the dev server running):

```bash
node scripts/capture-portfolio-screenshots.js
```

## Architecture Note

The storefront is implemented as a single client-side router in `app/page.tsx`,
switching on a `RouteState` union rather than using file-system routes. That
keeps all cart, wishlist and checkout state in one place without a state
library, at the cost of a large single module. Splitting each screen into its
own route under `app/` would be the natural next step if this grew further.

## Related Project

This is the fashion storefront. See **Ecommerce** for the second commerce
project, which takes a different vertical and visual identity and adds a
seller-side surface, so the two read as distinct pieces of work.
