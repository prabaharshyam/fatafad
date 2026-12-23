import type { Ad, Copy } from "./types";

export type Flag = { level: "stop" | "check"; text: string };

const RISKY: [RegExp, string][] = [
  [/\b(cures?|heals?|treats?|prevents? (cancer|diabetes))\b|इलाज|ठीक कर/i, "Reads like a medical cure claim. Remove it unless a lawyer has cleared it."],
  [/\b(guaranteed?|100\s?%|no side effects?)\b|गारंटी|शत-प्रतिशत/i, "Absolute promise. You need proof on file, or softer wording."],
  [/(\bno\.?\s?1\b|#1|\bnumber one\b|\bbest in india\b|\bindia'?s best\b|नंबर\s?(1|१|वन))/i, "Superlative claim. ASCI expects evidence for it."],
  [/\b(clinically|doctor|dermatologist)s?[ -](proven|tested|recommended|approved)\b/i, "Expert or clinical claim. Keep the study or endorsement on file."],
  [/\b(fair(er|ness)|skin whitening|gora|gori)\b|गोरा|गोरी/i, "Skin-colour messaging. ASCI bars ads that put down darker skin."],
  [/\bfree\b|मुफ़?्त|फ्री/i, "Uses “free”. State any condition next to it."],
];

const words = (s: string) => s.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);

/** Longest run of consecutive words shared by two texts. */
export function sharedRun(a: string, b: string): string[] {
  const x = words(a), y = words(b);
  let best = 0, end = 0;
  let prev = new Array(y.length + 1).fill(0);
  for (let i = 1; i <= x.length; i++) {
    const cur = new Array(y.length + 1).fill(0);
    for (let j = 1; j <= y.length; j++)
      if (x[i - 1] === y[j - 1] && (cur[j] = prev[j - 1] + 1) > best) { best = cur[j]; end = i; }
    prev = cur;
  }
  return x.slice(end - best, end);
}

export const visibleLength = (s: string) => [...s].length;

export function checkCopy(copy: Copy, rivals: Ad[]): Flag[] {
  const flags: Flag[] = [];
  const all = [copy.headline, copy.subline, copy.tag, copy.primaryText, copy.metaHeadline, copy.metaDescription, ...copy.googleHeadlines, ...copy.googleDescriptions].join(" \n ");
  for (const [re, text] of RISKY) if (re.test(all)) flags.push({ level: "check", text });
  for (const ad of rivals) {
    const run = sharedRun(all, `${ad.headline} ${ad.text}`);
    if (run.length >= 5) flags.push({ level: "stop", text: `Shares “${run.join(" ")}” with ${ad.advertiser}. Reword it.` });
    const names = words(ad.advertiser), text = words(all);
    if (names.length && text.some((_, i) => names.every((n, k) => text[i + k] === n)))
      flags.push({ level: "stop", text: `Names a rival, ${ad.advertiser}. Remove it.` });
  }
  const h = copy.googleHeadlines.filter((s) => visibleLength(s) > 30).length;
  const d = copy.googleDescriptions.filter((s) => visibleLength(s) > 90).length;
  if (h) flags.push({ level: "check", text: `${h} Google headline${h > 1 ? "s are" : " is"} over 30 characters.` });
  if (d) flags.push({ level: "check", text: `${d} Google description${d > 1 ? "s are" : " is"} over 90 characters.` });
  for (const c of copy.claims) flags.push({ level: "check", text: `Prove this before running: ${c}` });
  return flags.filter((f, i) => flags.findIndex((g) => g.text === f.text) === i);
}
