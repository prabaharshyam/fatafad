import JSZip from "jszip";
import { SIZES, toJpeg, type Size } from "./render";
import type { Brand, Creative } from "./types";

// A leading = + - @ would run as a formula in Excel, so it is escaped.
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`;
export const csv = (rows: string[][]) => "\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "ad";

export async function buildZip(brand: Brand, list: Creative[], onStep: (done: number) => void) {
  const zip = new JSZip();
  const meta = [["Folder", "Concept", "Language", "Primary text", "Headline", "Description", "Button", "Link"]];
  const google = [["Campaign", "Ad group", "Ad type", "Final URL", ...Array.from({ length: 8 }, (_, i) => `Headline ${i + 1}`), ...Array.from({ length: 4 }, (_, i) => `Description ${i + 1}`)]];
  for (const [i, c] of list.entries()) {
    const name = `${String(i + 1).padStart(2, "0")}-${slug(c.title)}-${c.lang.toLowerCase()}`;
    const dir = zip.folder(name)!;
    for (const size of Object.keys(SIZES) as Size[]) dir.file(`${size}-${SIZES[size].w}x${SIZES[size].h}.jpg`, await toJpeg({ size, layout: c.layout, image: c.image, copy: c.copy, lang: c.lang, brand }));
    dir.file("photo-without-text.jpg", c.image.split(",")[1], { base64: true });
    dir.file("copy.txt", [`On the picture\n${c.copy.headline}\n${c.copy.subline}\n${c.copy.tag}\n${c.copy.cta}`, `Meta caption\n${c.copy.primaryText}`, `Meta headline\n${c.copy.metaHeadline}`, `Meta description\n${c.copy.metaDescription}`,
      c.copy.english && `In English\n${c.copy.english}`, c.copy.claims.length && `Prove before running\n${c.copy.claims.map((x) => `- ${x}`).join("\n")}`].filter(Boolean).join("\n\n"));
    meta.push([name, c.title, c.lang, c.copy.primaryText, c.copy.metaHeadline, c.copy.metaDescription, c.copy.cta, brand.url]);
    const pad = (a: string[], n: number) => Array.from({ length: n }, (_, k) => a[k] ?? "");
    google.push([brand.name, `${c.title} ${c.lang}`, "Responsive search ad", brand.url, ...pad(c.copy.googleHeadlines, 8), ...pad(c.copy.googleDescriptions, 4)]);
    onStep(i + 1);
  }
  zip.file("meta-ads.csv", csv(meta));
  zip.file("google-ads-editor.csv", csv(google));
  return zip.generateAsync({ type: "blob" });
}
