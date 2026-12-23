# Fatafad design

**The idea:** follow one ad. Most ads stop within weeks, a few last. The homepage takes a lasting ad apart, rebuilds it for another brand, watches sixty ads drop to four, and ends on a blank one with the visitor's name on it.

- **Look:** a photo studio. Cool grey backdrop (`--studio`), white, ink `#131416`, real shadows, and one orange from the logo (`#db330c` where text sits on it, `#f23c13` for marks). Colour comes from the ads. No glass, no pastel gradients, no pink.
- **Type:** Mona Sans for everything, wide (108 to 115%) and tight for headings. Anek covers the Indian scripts.
- **Shape:** ads are prints, so 4px corners. Buttons 9 to 10px. Panels 12 to 14px.
- **Tone:** plain international English. A small Indian touch is enough: some faces, one or two scripts, prices in ₹, the meaning of the name.
- **Example ads:** `public/ads`, listed in `lib/ads.ts`. All brands are made up. Prices and claims must stay ordinary.
- **Motion:** `components/site/motion.tsx` writes `--p`, `--s` and `data-step` on `[data-scene]`; CSS does the rest. `html.motion` is missing when someone prefers less motion, so every scene must read well without it.
- **Files:** scenes in `components/home/*` with `app/(site)/home.css`. Shared pieces in `skin.css`, inner pages in `site.css`, the app in `app/(tool)/tool.css`.
- **Truth:** no customers to quote yet, so no reviews, client logos or usage numbers. Features that aren't built are called that. Example data is labelled.
- Never use another company's text, images, customer logos or page layouts.
