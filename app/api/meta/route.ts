import { z } from "zod";
import { dataImage, route, UserError } from "@/lib/openai";
export const maxDuration = 120;

const GRAPH = process.env.META_GRAPH_URL ?? "https://graph.facebook.com/v27.0";
const token = z.string().min(20).max(1000);
const account = z.string().regex(/^act_\d+$/);

async function graph(path: string, tok: string, params?: Record<string, unknown>) {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: params ? "POST" : "GET",
    headers: { authorization: `Bearer ${tok}`, ...(params ? { "content-type": "application/json" } : {}) },
    body: params && JSON.stringify(params), signal: AbortSignal.timeout(60_000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new UserError(`Meta said: ${body.error?.error_user_msg ?? body.error?.message ?? res.status}`, 502);
  return body;
}

const Input = z.discriminatedUnion("action", [
  z.object({ action: z.literal("connect"), token }),
  z.object({ action: z.literal("upload"), token, account, image: dataImage }),
  z.object({
    action: z.literal("create"), token, account, page: z.string().regex(/^\d+$/),
    pixel: z.string().regex(/^\d*$/), url: z.url({ protocol: /^https$/ }), name: z.string().min(1).max(120),
    dailyBudget: z.number().min(100).max(100_000),
    ads: z.array(z.object({ name: z.string().max(200), hash: z.string().max(100), text: z.string().max(2000), headline: z.string().max(255), description: z.string().max(255) })).min(1).max(20),
  }),
]);

export const POST = route(Input, async (i) => {
  if (i.action === "connect") {
    const [accounts, pages] = await Promise.all([
      graph("me/adaccounts?fields=id,name,currency&limit=100", i.token), graph("me/accounts?fields=id,name&limit=100", i.token)]);
    return { accounts: accounts.data, pages: pages.data.map((p: { id: string; name: string }) => ({ id: p.id, name: p.name })) };
  }
  if (i.action === "upload") {
    const r = await graph(`${i.account}/adimages`, i.token, { bytes: i.image.split(",")[1] });
    const first = Object.values(r.images ?? {})[0] as { hash: string } | undefined;
    if (!first) throw new UserError("Meta accepted the picture but sent back no reference for it.", 502);
    return { hash: first.hash };
  }
  // The budget is sent in paise, so refuse accounts billed in anything else.
  const acct = await graph(`${i.account}?fields=currency`, i.token);
  if (acct.currency !== "INR") throw new UserError(`This ad account bills in ${acct.currency}. Only INR accounts are supported.`);

  // Everything is created PAUSED. Nothing here can spend money until a person turns it on in Ads Manager.
  const made: string[] = [];
  try {
    const campaign = await graph(`${i.account}/campaigns`, i.token, {
      name: i.name, objective: i.pixel ? "OUTCOME_SALES" : "OUTCOME_TRAFFIC", status: "PAUSED",
      special_ad_categories: [], is_adset_budget_sharing_enabled: false });
    made.push(`campaign ${campaign.id}`);
    const adset = await graph(`${i.account}/adsets`, i.token, {
      name: `${i.name} | India`, campaign_id: campaign.id, status: "PAUSED",
      daily_budget: Math.round(i.dailyBudget * 100), billing_event: "IMPRESSIONS", bid_strategy: "LOWEST_COST_WITHOUT_CAP",
      optimization_goal: i.pixel ? "OFFSITE_CONVERSIONS" : "LINK_CLICKS",
      ...(i.pixel ? { promoted_object: { pixel_id: i.pixel, custom_event_type: "PURCHASE" } } : {}),
      targeting: { geo_locations: { countries: ["IN"] }, age_min: 18, targeting_automation: { advantage_audience: 1 } } });
    made.push(`ad set ${adset.id}`);
    for (const ad of i.ads) {
      const creative = await graph(`${i.account}/adcreatives`, i.token, { name: ad.name, object_story_spec: {
        page_id: i.page, link_data: { link: i.url, message: ad.text, name: ad.headline, description: ad.description, image_hash: ad.hash,
          call_to_action: { type: "SHOP_NOW", value: { link: i.url } } } } });
      const r = await graph(`${i.account}/ads`, i.token, { name: ad.name, adset_id: adset.id, creative: { creative_id: creative.id }, status: "PAUSED" });
      made.push(`ad ${r.id}`);
    }
    return { campaign: campaign.id, ads: i.ads.length, link: `https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=${i.account.slice(4)}` };
  } catch (e) {
    const note = made.length ? `. Already created, all paused: ${made.join(", ")}. Delete these in Ads Manager before trying again.` : "";
    if (e instanceof UserError) throw new UserError(e.message + note, e.status);
    throw new UserError("Lost contact with Meta part way through." + note, 502);
  }
});
