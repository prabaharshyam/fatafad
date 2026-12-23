import { z } from "zod";
import { route, UserError } from "@/lib/openai";

type Row = { ad_creative_id: string; advertiser?: string; format?: string; image?: string; first_shown?: number; last_shown?: number; total_days_shown?: number; details_link?: string };
const iso = (t?: number) => (t ? new Date(t * 1000).toISOString().slice(0, 10) : undefined);

export const GET = async () => Response.json({ ready: !!process.env.SERPAPI_KEY });

export const POST = route(z.object({ query: z.string().trim().min(2).max(120) }), async ({ query }) => {
  const key = process.env.SERPAPI_KEY;
  if (!key) throw new UserError("Google lookup needs SERPAPI_KEY on the server. You can still add screenshots.", 503);
  const q = new URLSearchParams({ engine: "google_ads_transparency_center", region: "2356", num: "40", api_key: key });
  q.set(/^AR\d+$/.test(query) ? "advertiser_id" : "text", query);
  const res = await fetch(`https://serpapi.com/search.json?${q}`, { signal: AbortSignal.timeout(60_000) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || (body.error && !/hasn't returned any results/i.test(body.error))) throw new UserError(`Google lookup failed: ${body.error ?? res.status}`, 502);
  const now = Date.now() / 1000;
  return { ads: ((body.ad_creatives ?? []) as Row[]).map((r) => ({
    id: `g-${r.ad_creative_id}`, advertiser: r.advertiser ?? query, platform: "google", headline: "", text: "", language: "",
    format: r.format === "video" || r.format === "text" ? r.format : "image",
    firstSeen: iso(r.first_shown), lastSeen: iso(r.last_shown), daysShown: r.total_days_shown,
    active: r.last_shown ? now - r.last_shown < 3 * 86400 : undefined,
    thumb: r.image, link: r.details_link, picked: false,
  })) };
});
