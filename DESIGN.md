# Fatafad design

The site follows the layout, colour, spacing and motion of the best current ad-tool sites. The words, pictures, code and example ads are our own. Never add another company's text, images, customer logos or reviews.

- **Type:** Geist for interface text, Hanken Grotesk 500 with tight tracking for headings, Lora 400 for the opening line, page titles, prices and the timeline. Homemade Apple only for handwriting, IBM Plex Mono only for receipts. Anek covers the Indian scripts.
- **Colour:** white page, ink `#111`, soft text `#585858`, hot red `#ff004d` for one highlight at a time, pink `#f06aa8` for in-scene buttons, black for main buttons, `#141414` footer.
- **Light:** `public/scene/light.webp` (openings) and `glow.webp` (frames, featured cards) are our own artwork. Nothing else gets a gradient background.
- **Shape:** pills for buttons, 16px for the main tile button, 18 to 28px for cards and frames, soft violet-grey shadows.
- **Example ads:** `public/ads`, listed in `lib/ads.ts`. All brands are made up. Prices and claims in them must stay ordinary.
- **Motion:** `components/site/motion.tsx` writes `--p`, `--s` and `data-step` on `[data-scene]`; CSS does the rest. `html.motion` is missing when someone prefers less motion, so every scene must read well without it.
- **Homepage scenes:** `components/home/*` with `app/(site)/home.css`. Shared pieces are in `skin.css`, inner pages in `site.css`, the app in `app/(tool)/tool.css`.
- **Truth:** we have no customers to quote, so there are no reviews, client logos or usage numbers. Features that aren't built are called that.
