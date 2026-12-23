import type { Ad } from "./types";

const DAY = 86_400_000;

/** Days an ad has run. Undefined when we have no date to work from. */
export function daysRun(ad: Ad, now = Date.now()): number | undefined {
  if (ad.daysShown != null) return ad.daysShown;
  const start = ad.firstSeen ? Date.parse(ad.firstSeen) : NaN;
  if (Number.isNaN(start)) return undefined;
  const last = ad.lastSeen ? Date.parse(ad.lastSeen) : NaN;
  const end = ad.active === false ? last : now;
  if (Number.isNaN(end)) return undefined;
  return Math.max(1, Math.round((end - start) / DAY));
}

/**
 * Staying power, 0-100. A proxy: advertisers rarely keep paying for an ad that loses money.
 * 70 points for days run (log scale, full marks at 90 days), 20 for copies in rotation
 * (full marks at 8), 10 for still running. It is not ROAS; no ad library publishes that.
 */
export function stayingPower(ad: Ad, now = Date.now()): number | undefined {
  const d = daysRun(ad, now);
  if (d == null) return undefined;
  const run = Math.min(1, Math.log1p(d) / Math.log1p(90)) * 70;
  const copies = Math.min(1, Math.log(Math.max(1, ad.variants ?? 1)) / Math.log(8)) * 20;
  return Math.round(run + copies + (ad.active ? 10 : 0));
}

export function verdict(ad: Ad, now = Date.now()): "Long-runner" | "Holding" | "Too new" | "Cut early" | "Ended" | "No dates" {
  const d = daysRun(ad, now);
  if (d == null) return "No dates";
  if (ad.active === false) return d < 14 ? "Cut early" : d >= 45 ? "Long-runner" : "Ended";
  return d >= 45 ? "Long-runner" : d >= 14 ? "Holding" : "Too new";
}
