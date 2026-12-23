import { z } from "zod";

const text = (n: number) => z.string().trim().max(n);
const Lead = z.object({ name: text(80).min(1), brand: text(200).min(1), contact: text(120).min(5), kind: text(60), spend: text(40), rivals: text(400), note: text(1000), plan: text(40), site: text(200) });

/** Sends website enquiries to LEADS_WEBHOOK_URL. Without it nothing can be kept, so we say so rather than pretend. */
export async function POST(req: Request) {
  const parsed = Lead.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Fill in your name, brand, and a phone number or email." }, { status: 400 });
  const { site, ...lead } = parsed.data;
  if (site) return Response.json({ ok: true }); // hidden field: only bots fill it in
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return Response.json({ error: "We can’t take requests through this form yet. Please try again soon." }, { status: 503 });
  try {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...lead, at: new Date().toISOString() }), signal: AbortSignal.timeout(10_000) });
    if (!r.ok) throw new Error(`webhook ${r.status}`);
  } catch (e) {
    console.error("lead", e instanceof Error ? e.message : e);
    return Response.json({ error: "We couldn’t save that. Please try again in a minute." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
