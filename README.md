# CalQuick — Multi-Page Kerala Tour Package Calculator & Brochure Suite

## Folder Structure
- `index.html` — **Main Tour Package Calculator**: Build custom or randomized routes, set rooms/extra persons/pax, choose cab tariffs, add margin, and copy WhatsApp-ready quotes.
- `prices.html` — **Manual Price & Tariff Sheet**: Edit every destination's nightly rate, default hotel/houseboat name, star category, room type, Swift & Ertiga route slab prices, extra-person rate, and default margin. Changes save automatically to `localStorage` and sync across all pages.
- `brochure.html` — **Editable A4 PDF Brochure**: Inline-editable multi-page client brochure with custom cover/day photo upload and direct browser Print / Save as PDF support.
- `shared.css` — Shared Kerala Kasavu gold, emerald, and Kettuvallam teal theme styles (Light & Dark modes + A4 `@media print`).
- `shared.js` — Shared pricing tariff store, destination image mapping, trip state persistence, and calculation engine.
- `images/` — Kerala cover banner and destination photos (`kochi.jpg`, `munnar.jpg`, `thekkady.jpg`, `alleppey.jpg`, `varkala.jpg`, `kollam.jpg`, `trivandrum.jpg`, `kerala-banner.jpg`) integrated across the Brochure, Calculator, and Price Sheet.

## How to Use
Open `index.html` in any web browser (or host the `calquick` folder on any static web server). Use the top navigation bar to switch seamlessly between **Calculator**, **Manual Price Sheet**, and **PDF Brochure**.
