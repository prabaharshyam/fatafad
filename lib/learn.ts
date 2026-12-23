import { daysRun, stayingPower } from "./score.ts";
import type { Ad, Project } from "./types.ts";

/** An ad that has run this long is worth learning from. */
export const LASTED = 45;
export const WEEK = 7 * 86400_000;
export const templateId = (ad: Pick<Ad, "id">) => `learn-${ad.id}`;

/** Long-running ads we haven't learned from, or been told to forget. Strongest first. */
export function toLearn(p: Pick<Project, "ads" | "learned" | "passed">, now: number) {
  const known = new Set([...(p.learned ?? []).map((t) => t.id), ...(p.passed ?? [])]);
  return p.ads.filter((a) => (a.text || a.headline || a.thumb) && (daysRun(a, now) ?? 0) >= LASTED && !known.has(templateId(a)))
    .sort((a, b) => (stayingPower(b, now) ?? 0) - (stayingPower(a, now) ?? 0));
}

const words = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
/** Seeing the same ad again updates its dates and copies. It doesn't add it twice. */
export function mergeAds(old: Ad[], found: Ad[]) {
  const same = (a: Ad, b: Ad) => a.id === b.id || (a.platform === b.platform && words(a.advertiser) === words(b.advertiser) && words(a.headline + a.text).length > 12 && words(a.headline + a.text) === words(b.headline + b.text));
  const out = [...old], fresh: Ad[] = [];
  for (const f of found) {
    const i = out.findIndex((o) => same(o, f));
    if (i < 0) { if (!fresh.some((x) => same(x, f))) fresh.push(f); continue; }
    const o = out[i];
    out[i] = { ...o, firstSeen: o.firstSeen ?? f.firstSeen, lastSeen: f.lastSeen ?? o.lastSeen, daysShown: f.daysShown ?? o.daysShown, active: f.active ?? o.active, variants: f.variants ?? o.variants, thumb: o.thumb ?? f.thumb };
  }
  return { ads: [...fresh, ...out], added: fresh.length, seen: found.length - fresh.length };
}

/** A learned template keeps the age of the ad it came from, so an ad that is still running counts for more each week. */
export function refreshLearned(p: Project, now: number): Project {
  let changed = false;
  const learned = p.learned?.map((t) => {
    const ad = p.ads.find((a) => templateId(a) === t.id), days = ad && daysRun(ad, now), ended = ad?.active === false;
    if (!ad || !t.learned || ((days ?? t.learned.days) === t.learned.days && ended === !!t.learned.ended)) return t;
    changed = true;
    return { ...t, learned: { ...t.learned, days: days ?? t.learned.days, ended } };
  });
  return changed ? { ...p, learned } : p;
}

export const due = (checked: string | undefined, now: number) => !checked || now - Date.parse(checked) >= WEEK;
