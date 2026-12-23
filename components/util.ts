export async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try { res = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); }
  catch { throw new Error("Could not reach the server. Check your connection and try again."); }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? `The server had a problem (${res.status}). Try again.`);
  return data as T;
}
export const message = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong. Try again.");

/** Reads a picture and shrinks it so uploads stay small. */
export async function readImage(file: File, max = 1800): Promise<string> {
  const bmp = await createImageBitmap(file).catch(() => { throw new Error(`${file.name} is not a picture we can open. Use PNG, JPG or WebP.`); });
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.9);
}
export const brandFacts = (b: import("@/lib/types").Brand) => ({ name: b.name, product: b.product, audience: b.audience, offer: b.offer, proof: b.proof, tone: b.tone });
