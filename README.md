# sugerpuf — Dessert Recipe Ebook Storefront

A playful pastel patisserie multi-page storefront built with plain HTML, CSS, and vanilla JavaScript, ready for **Payhip** payment processing.

## Folder Structure
- `index.html` — Home page (launch countdown bar, hero, featured ebooks, complete bundle spotlight, free recipes teaser, testimonials carousel, FAQ preview)
- `ebooks.html` — Full catalog of 5 demo ebooks with category filters, "Peek Inside" chapter modal, Complete Bundle card, and placeholder slot for future launches
- `product.html` — Dedicated dynamic product page (`product.html?id=<ebook-id>`) automatically generated for every ebook in `js/data.js` (and future additions)
- `recipes.html` — 3 demo free recipes with interactive full-recipe reader modal
- `faq.html` — Expandable FAQ accordion grouped by Purchasing & Payhip, Downloads & Formats, and Recipes
- `css/styles.css` — Pastel design system (`Cormorant Garamond` + `Inter`, blush pink & buttercream yellow palette)
- `js/data.js` — **Single file to update** your store settings, Payhip IDs, ebooks, bundle, free recipes, testimonials, and FAQs
- `js/app.js` — Direct Payhip checkout triggers, countdown timer, carousel, FAQ accordion, modals, and toast messages
- `assets/images/` — Stock pastel dessert imagery (swap files here with your own photos anytime)

## Going Live with Payhip
1. Upload each ebook PDF to your Payhip dashboard and copy its product ID / link (e.g., `https://payhip.com/b/YOURID`).
2. Open `js/data.js` and:
   - Set `demoMode: false` inside `STORE_CONFIG`.
   - Replace each `payhipProductId` and `payhipUrl` in `BUNDLE_PRODUCT` and `EBOOKS`.
   - Replace demo titles, prices, recipe counts, and descriptions.
   - To add a fixed launch deadline for the countdown bar, set `endDate` (e.g., `'2026-12-31T23:59:59Z'`).
3. To add **more ebooks in the future**, simply append a new object to the `EBOOKS` array in `js/data.js` — the storefront grid, category filters, dedicated product pages, and preview modals update automatically.
