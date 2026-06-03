# OwnSilent

Premium automotive carbon-parts storefront for **Own Silent International Limited** — a modern, fully responsive, animated single-page site built with **React + Vite + Tailwind CSS**.

## ✨ Features

- **Hero banner slider** — autoplay, swipe, keyboard nav, Ken Burns + staggered text animations
- **Featured Categories carousel** — image crossfade across product categories
- **E-commerce sections** — Shop by Category, promo banners, Best Deals product grid (ratings, prices, sale badges), live Mega Sale countdown, Add-to-Cart + wishlist
- **Trust band**, animated stats with count-up, process steps, testimonials, demo-video lightbox, blog, newsroom, reels, brand strip
- **Custom SVG part illustrations** (`public/parts/`) — reliable, on-brand, always render
- **Brand assets** — logo + favicons generated via `npm run gen:images`
- Scroll-reveal animations, `prefers-reduced-motion` support, mobile-first responsive design

## 🚀 Getting started

```bash
npm install        # install dependencies
npm run dev        # start dev server (http://localhost:3000)
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run gen:images # regenerate logo + favicon PNGs from the SVGs
```

## 🗂️ Structure

```
src/
  components/   UI sections (Navbar, BannerSlider, Hero, ShopDeals, ...)
  hooks/        useReveal, useCountUp
  data.js       all editable content (slides, products, categories, ...)
public/
  parts/        SVG part illustrations
  logo.* favicon.*
```

All copy, products and images are editable in [`src/data.js`](src/data.js).
