import { z } from "zod";
import { FORMATS } from "@/lib/formats";
import { adIn, askJson, brandIn, route, RULES } from "@/lib/openai";
export const maxDuration = 180;

const Out = z.object({
  summary: z.string(),
  patterns: z.array(z.object({ name: z.string(), detail: z.string(), evidence: z.array(z.string()) })),
  gaps: z.array(z.string()),
  concepts: z.array(z.object({ title: z.string(), angle: z.string(), hook: z.string(), audience: z.string(), format: z.string(), imageDirection: z.string(), basedOn: z.array(z.string()), why: z.string() })),
});

export const POST = route(z.object({ brand: brandIn, ads: z.array(adIn).min(1).max(40) }), async ({ brand, ads }) => {
  const out = await askJson(Out, `You are a senior creative strategist for Indian consumer brands. Find what rival ads that kept running have in common, then plan ads for our brand.
${RULES}
- summary: two plain sentences.
- patterns: 2 to 4. Each cites the ids of the ads that show it. Compare ads that lasted with ads that were cut when both exist. Long running time suggests an ad works; it does not prove it. Say so when evidence is thin (one or two ads). Do not mention spend, clicks or ROAS: we do not have them.
- gaps: 2 or 3 angles rivals are not using that our brand can honestly claim.
- concepts: exactly 4, clearly different from each other. At least one must come from a gap (basedOn may then be empty). title is 2 to 5 words. format is the name of one idea format from <formats> that suits the idea, a different one each time. imageDirection describes one photograph with no text in it, staged to fit that format.
- Some ads carry an xray: a reading of what each ad does. Use it to compare hooks and offers. Its strengths are opinions, not results.
Refer to ads by advertiser name in prose; put ids only in the evidence and basedOn lists. Write plain English, short sentences.`,
    [{ type: "input_text", text: `<formats>${FORMATS.map((f) => `${f.name}: ${f.idea}`).join("\n")}</formats>\n<brand>${JSON.stringify(brand)}</brand>\n<ads>${JSON.stringify(ads)}</ads>` }]);
  const ids = new Set(ads.map((a) => a.id));
  return { ...out,
    patterns: out.patterns.map((p) => ({ ...p, evidence: p.evidence.filter((i) => ids.has(i)) })),
    concepts: out.concepts.map((c) => ({ ...c, id: crypto.randomUUID(), basedOn: c.basedOn.filter((i) => ids.has(i)) })) };
});
