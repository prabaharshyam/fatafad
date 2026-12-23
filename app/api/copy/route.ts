import { z } from "zod";
import { askJson, brandIn, route, RULES } from "@/lib/openai";
import { LANGS } from "@/lib/types";
export const maxDuration = 180;

const Out = z.object({
  headline: z.string(), subline: z.string(), cta: z.string(), tag: z.string(),
  primaryText: z.string(), metaHeadline: z.string(), metaDescription: z.string(),
  googleHeadlines: z.array(z.string()), googleDescriptions: z.array(z.string()),
  english: z.string(), claims: z.array(z.string()),
});

export const POST = route(z.object({
  brand: brandIn, lang: z.enum(LANGS),
  concept: z.object({ title: z.string().max(200), angle: z.string().max(1500), hook: z.string().max(1000), audience: z.string().max(800) }),
}), ({ brand, lang, concept }) => askJson(Out, `Write one ad for an Indian brand in ${lang}.
${RULES}
${lang === "Hinglish" ? "Hinglish means Hindi in Latin letters mixed with everyday English, the way people text." : lang === "English" ? "Use Indian English." : `Write natively in ${lang} using its own script, the way people speak, not a translation. Keep the brand name and common English product words as people normally write them.`}
- headline: goes on the picture. At most 7 words and 42 characters. One clear idea.
- subline: at most 12 words. cta: 2 or 3 words.
- tag: at most 3 words, only from the offer in <brand>; empty string when there is no offer.
- primaryText: Meta caption, 2 to 4 short lines, hook first. No hashtags. At most one emoji.
- metaHeadline up to 40 characters, metaDescription up to 30.
- googleHeadlines: 8, each under 30 characters. googleDescriptions: 4, each under 90 characters.
- english: a faithful English translation of headline, subline and primaryText (empty when lang is English).
- claims: health, nutrition, ingredient, process, comparison or popularity claims in your copy that need evidence, in English, a few words each, at most 4. Leave out prices, offers, sizes and flavours. Empty if none.`,
  [{ type: "input_text", text: `<brand>${JSON.stringify(brand)}</brand>\nConcept: ${JSON.stringify(concept)}` }]));
