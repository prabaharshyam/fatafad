import { z } from "zod";
import { dataImage, IMAGE_MODEL, openai, route, UserError } from "@/lib/openai";
export const maxDuration = 180;

export const POST = route(z.object({ direction: z.string().min(3).max(2000), product: z.string().max(1500), photo: dataImage.optional() }), async ({ direction, product, photo }) => {
  const prompt = `Advertising photograph for an Indian brand. Scene: ${direction}
Product: ${product}
${photo ? "Show the exact product from the reference photo. Keep its shape, colours and label unchanged." : "Show the product unbranded, with plain packaging if any."}
Real, contemporary Indian setting with believable light and true-to-life skin.
Framing, important: the top 40% of the frame is plain, uncluttered background such as a wall, sky or soft blur. The product and everything that matters sit in the bottom 60%, with the product large and central. If a person appears, their whole face is inside that bottom 60% and close to the product; otherwise show only hands.
No added text, letters, logos, watermarks, borders or graphics. No recognisable public figures or existing characters.`;
  const opts = { model: IMAGE_MODEL, prompt, size: "1024x1536", quality: "medium", output_format: "jpeg" };
  let body;
  if (photo) {
    const [head, b64] = photo.split(",");
    const type = head.slice(5, head.indexOf(";"));
    const form = new FormData();
    for (const [k, v] of Object.entries(opts)) form.set(k, v);
    form.set("image", new Blob([Buffer.from(b64, "base64")], { type }), `product.${type.split("/")[1]}`);
    body = await openai("/images/edits", { form });
  } else body = await openai("/images/generations", { json: opts });
  const b64 = body.data?.[0]?.b64_json;
  if (!b64) throw new UserError("No picture came back. Try again.", 502);
  return { image: `data:image/jpeg;base64,${b64}` };
});
