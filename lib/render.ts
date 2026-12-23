import type { Brand, Copy, Lang, Layout } from "./types";

export const SIZES = {
  square: { w: 1080, h: 1080, label: "Square 1:1" },
  feed: { w: 1080, h: 1350, label: "Feed 4:5" },
  story: { w: 1080, h: 1920, label: "Story 9:16" },
  wide: { w: 1200, h: 628, label: "Google wide" },
} as const;
export type Size = keyof typeof SIZES;

const SCRIPT: Partial<Record<Lang, string>> = {
  Tamil: "Baloo Thambi 2", Telugu: "Baloo Tammudu 2", Kannada: "Baloo Tamma 2",
  Malayalam: "Baloo Chettan 2", Bengali: "Baloo Da 2", Gujarati: "Baloo Bhai 2",
};
const family = (lang: Lang) => `${SCRIPT[lang] ? `"${SCRIPT[lang]}", ` : ""}"Baloo 2", sans-serif`;

/** Black or white, whichever reads better on the colour. */
export function inkOn(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return 1.05 / (l + 0.05) > (l + 0.05) / 0.062 ? "#ffffff" : "#15161a";
}

type Box = { x: number; y: number; w: number; h: number };
const cache = new Map<string, Promise<HTMLImageElement>>();
function load(src: string) {
  let p = cache.get(src);
  if (!p) {
    p = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("The picture could not be read.")); i.src = src; });
    cache.set(src, p);
    if (cache.size > 40) cache.delete(cache.keys().next().value!);
  }
  return p;
}

/** Fills a box with the picture. focus 1 keeps the bottom, where the product sits. */
function cover(c: CanvasRenderingContext2D, img: HTMLImageElement, b: Box, focus = 0.85) {
  const s = Math.max(b.w / img.width, b.h / img.height);
  const w = b.w / s, h = b.h / s;
  c.drawImage(img, (img.width - w) / 2, (img.height - h) * focus, w, h, b.x, b.y, b.w, b.h);
}

function wrap(c: CanvasRenderingContext2D, text: string, w: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && c.measureText(next).width > w) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

type Block = { text: string; size: number; weight: 600 | 800; color: string; gap: number; pill?: string };
/** Shrinks a stack of text until it fits its box, then draws it. */
function stack(c: CanvasRenderingContext2D, fam: string, blocks: Block[], b: Box, align: "top" | "middle" | "bottom") {
  const items = blocks.filter((k) => k.text.trim());
  for (let s = 1; s > 0.3; s -= 0.04) {
    let h = 0, wide = false;
    const laid = items.map((k, i) => {
      const size = k.size * s, pad = k.pill ? size * 0.75 : 0;
      c.font = `${k.weight} ${size}px ${fam}`;
      const lines = wrap(c, k.text, b.w - pad * 2);
      if (lines.some((l) => c.measureText(l).width > b.w - pad * 2 + 1)) wide = true;
      const lh = size * (k.weight === 800 ? 1.16 : 1.32), bh = lines.length * lh + (k.pill ? size * 0.7 : 0);
      const top = h + (i ? k.gap * s : 0);
      h = top + bh;
      return { k, size, pad, lines, lh, bh, top };
    });
    if ((h > b.h || wide) && s > 0.35) continue;
    const y0 = b.y + (align === "top" ? 0 : (b.h - h) / (align === "middle" ? 2 : 1));
    c.textBaseline = "middle"; c.textAlign = "left";
    for (const { k, size, pad, lines, lh, bh, top } of laid) {
      c.font = `${k.weight} ${size}px ${fam}`;
      if (k.pill) {
        c.fillStyle = k.pill;
        c.beginPath(); c.roundRect(b.x, y0 + top, Math.max(...lines.map((l) => c.measureText(l).width)) + pad * 2, bh, size * 0.3); c.fill();
      }
      c.fillStyle = k.color;
      // Baloo sits high in its line, so nudge it down to look centred.
      lines.forEach((l, i) => c.fillText(l, b.x + pad, y0 + top + (k.pill ? size * 0.35 : 0) + lh * (i + 0.5) + size * 0.06));
    }
    return;
  }
}

export async function draw(canvas: HTMLCanvasElement, o: { size: Size; layout: Layout; image: string; copy: Copy; lang: Lang; brand: Pick<Brand, "name" | "panel" | "accent"> }) {
  const { w, h } = SIZES[o.size], fam = family(o.lang), { panel, accent } = o.brand;
  const all = [o.copy.headline, o.copy.subline, o.copy.cta, o.copy.tag, o.brand.name].join(" ");
  const [img] = await Promise.all([load(o.image), ...[600, 800].map((f) => document.fonts.load(`${f} 40px ${fam}`, all + " ₹"))]);
  canvas.width = w; canvas.height = h;
  const c = canvas.getContext("2d")!;
  const m = 68, on = inkOn(panel), onAccent = inkOn(accent);
  const brand = (color: string): Block => ({ text: o.brand.name, size: 34, weight: 800, color, gap: 0 });
  const head = (color: string, size: number): Block => ({ text: o.copy.headline, size, weight: 800, color, gap: 14 });
  const sub = (color: string): Block => ({ text: o.copy.subline, size: 40, weight: 600, color, gap: 14 });
  const cta: Block = { text: o.copy.cta, size: 36, weight: 800, color: onAccent, gap: 30, pill: accent };
  // Story text stays out of the strips Instagram covers with its own buttons.
  const top = o.size === "story" ? 270 : m, foot = o.size === "story" ? 370 : m;
  let tagAt: { x: number; y: number };

  if (o.size === "wide") {
    const split = 640;
    c.fillStyle = panel; c.fillRect(0, 0, w, h);
    cover(c, img, { x: split, y: 0, w: w - split, h }, 0.8);
    stack(c, fam, [brand(on), head(on, 82), sub(on), cta], { x: 56, y: 48, w: split - 104, h: h - 96 }, "middle");
    tagAt = { x: w - 36, y: h - 36 - 78 };
  } else if (o.layout === "panel") {
    const ph = Math.round(h * (o.size === "story" ? 0.48 : 0.43));
    c.fillStyle = panel; c.fillRect(0, 0, w, ph);
    cover(c, img, { x: 0, y: ph, w, h: h - ph });
    stack(c, fam, [brand(on), head(on, 112), sub(on), cta], { x: m, y: top, w: w - m * 2, h: ph - top - 44 }, "middle");
    tagAt = { x: w - m, y: ph + 40 };
  } else if (o.layout === "poster") {
    // Photos are framed with a calm top, so keep the top and put the words there.
    cover(c, img, { x: 0, y: 0, w, h }, 0);
    const g = c.createLinearGradient(0, 0, 0, h * 0.5);
    g.addColorStop(0, "rgba(12,13,18,.82)"); g.addColorStop(0.6, "rgba(12,13,18,.6)"); g.addColorStop(1, "rgba(12,13,18,0)");
    c.fillStyle = g; c.fillRect(0, 0, w, h * 0.5);
    stack(c, fam, [brand("#fff"), head("#fff", 124), sub("#fff")], { x: m, y: top, w: w - m * 2, h: h * 0.4 - top }, "top");
    stack(c, fam, [cta], { x: m, y: h - foot - 90, w: w - m * 2, h: 90 }, "bottom");
    tagAt = { x: w - m, y: h - foot - 74 };
  } else {
    const story = o.size === "story";
    const ch = Math.round(h * (story ? 0.24 : o.size === "square" ? 0.42 : 0.34));
    // On a story the card sits up in the calm part of the photo, clear of the product.
    const y = story ? top : h - m + 24 - ch;
    if (story) cover(c, img, { x: 0, y: 0, w, h }, 0.5);
    else {
      cover(c, img, { x: 0, y: 0, w, h: y + 60 }, 0.9);
      c.fillStyle = panel; c.fillRect(0, y + 60, w, h - y - 60);
    }
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(44, y, w - 88, ch, 28); c.fill();
    stack(c, fam, [brand("#5a5d68"), head("#15161a", 88), sub("#3a3d47"), cta], { x: 88, y: y + 30, w: w - 176, h: ch - 60 }, "middle");
    tagAt = { x: w - m, y: story ? h - foot - 78 : m };
  }

  if (o.copy.tag.trim()) {
    let size = 46; c.font = `800 ${size}px ${fam}`;
    const max = w * 0.44;
    let tw = c.measureText(o.copy.tag).width;
    if (tw > max) { size *= max / tw; c.font = `800 ${size}px ${fam}`; tw = max; }
    const bw = tw + 48, bh = size + 32, x = tagAt.x - bw;
    c.fillStyle = "#e4312b"; c.beginPath(); c.roundRect(x, tagAt.y, bw, bh, 10); c.fill();
    c.fillStyle = "#fff"; c.textAlign = "left"; c.textBaseline = "middle";
    c.fillText(o.copy.tag, x + 24, tagAt.y + bh / 2 + size * 0.06);
  }
}

export async function toJpeg(o: Parameters<typeof draw>[1]): Promise<Blob> {
  const cv = document.createElement("canvas");
  await draw(cv, o);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error("The picture could not be saved."))), "image/jpeg", 0.92));
}
