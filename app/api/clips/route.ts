import { z } from "zod";
import { askJson, brandIn, CLIP_RULES, route, RULES } from "@/lib/openai";
import { CLIP_KINDS, type ClipKind } from "@/lib/templates";
import { LANGS } from "@/lib/types";
export const maxDuration = 180;

const KIND = z.enum(Object.keys(CLIP_KINDS) as [ClipKind, ...ClipKind[]]);
const Out = z.object({ clips: z.array(z.object({ id: z.string(), lines: z.array(z.string()), caption: z.string(), english: z.string() })) });

/** Fills several clip templates for one brand in a single call. */
export const POST = route(z.object({
  brand: brandIn, lang: z.enum(LANGS),
  templates: z.array(z.object({ id: z.string().max(80), name: z.string().max(120), kind: KIND, shape: z.string().max(900), lines: z.array(z.string().max(300)).max(4), setting: z.string().max(120) })).min(1).max(8),
  recent: z.array(z.string().max(200)).max(40),
}), async ({ brand, lang, templates, recent }) => {
  const out = await askJson(Out, `Write short vertical clips for an Indian brand in ${lang}, one per template.
${RULES}
${CLIP_RULES}
${lang === "Hinglish" ? "Hinglish means Hindi in Latin letters mixed with everyday English." : lang === "English" ? "Use Indian English." : `Write natively in ${lang}, in its own script, the way people speak. Not a translation.`}
Follow each template's shape exactly, but write new words for this brand. The example lines belong to a made-up brand: never reuse their jokes, names or prices.
- lines: exactly the number given in "slots". Use \\n to break a line where a person would breathe. Each stays under "max" characters.
- "wall" lines build one after another. "slides" lines are one per slide. "hook" line 1 plays over a person, line 2 as the parcel opens. "post" is one or two flat, dry sentences from the profile in "setting", with no emoji. "versus" line 1 is the refused thing and line 2 the approved one, both very short. In "chat", messages 1, 3 and 4 come from the character in "setting" and only 2 is from you, so the character gets the last word; write them like real texts.
- The line has to fit the person and place in "setting", because that is what people will see.
- Name the brand once in "wall", "slides" and "hook" clips. In "line", "green", "post" and "versus" clips leave it out if it spoils the joke, and name it in the caption.
- caption: the post text, one or two short lines, in ${lang}.
- english: a plain English translation of the lines, or an empty string when lang is English.
Do not repeat anything in <recent>. Return one entry per template with its id.`,
    [{ type: "input_text", text: `<brand>${JSON.stringify(brand)}</brand>\n<templates>${JSON.stringify(templates.map((t) => ({ ...t, slots: CLIP_KINDS[t.kind].slots, max: CLIP_KINDS[t.kind].max })))}</templates>\n<recent>${JSON.stringify(recent)}</recent>` }], "medium");
  const want = new Map(templates.map((t) => [t.id, CLIP_KINDS[t.kind].slots]));
  return { clips: out.clips.filter((c) => { const n = want.get(c.id); want.delete(c.id); return n && c.lines.length >= n; }).map((c) => ({ ...c, lines: c.lines.slice(0, CLIP_KINDS[templates.find((t) => t.id === c.id)!.kind].slots).map((l) => l.replaceAll("\\n", "\n")) })) };
});
