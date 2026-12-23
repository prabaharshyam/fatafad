import { CAST, CLIP_KINDS, type CastId, type ClipKind, type PhotoId, type PlaceId } from "./templates";

/** Everything needed to draw one clip. Photo is the brand's own product picture, shown when the parcel opens. */
export type Drawable = { kind: ClipKind; cast?: CastId; place?: PlaceId; photos?: PhotoId; lines: string[]; photo?: string };
const W = 720, H = 1280;
export const CLIP_W = 1080, CLIP_H = 1920;
export const CAPTION_FONT = `"Hanken Grotesk Variable","Anek Devanagari Variable","Anek Tamil Variable","Anek Bangla Variable","Anek Telugu Variable","Anek Gujarati Variable","Anek Kannada Variable","Anek Malayalam Variable",sans-serif`;

const cache = new Map<string, Promise<HTMLImageElement>>();
const load = (src: string) => {
  let p = cache.get(src);
  if (!p) {
    p = new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { cache.delete(src); no(new Error("A picture for this clip could not be loaded.")); }; i.src = src; });
    cache.set(src, p);
  }
  return p;
};
export type Art = { cast?: HTMLImageElement; place?: HTMLImageElement; photos?: HTMLImageElement; photo?: HTMLImageElement };
export async function loadArt(d: Drawable, small = false): Promise<Art> {
  const at = (id?: string) => (id ? load(`/clips/${small ? "s/" : ""}${id}.webp`) : undefined);
  const [cast, place, photos, photo] = await Promise.all([at(d.cast?.[0] === "u" ? "u1" : d.cast), at(d.place?.slice(0, 2)), at(d.photos), d.photo && d.kind === "hook" ? load(d.photo) : undefined, document.fonts.load(`700 40px ${CAPTION_FONT}`, d.lines.join(" "))]);
  return { cast, place, photos, photo };
}

const SLIDE = 2.4;
export const clipLength = (d: Drawable) => (d.kind === "slides" ? SLIDE * d.lines.length : d.kind === "wall" ? 1.2 + 2.2 * d.lines.length : d.kind === "hook" ? 6 : d.kind === "chat" ? 1.4 + 1.5 * d.lines.length : d.kind === "versus" ? 5.6 : 4.8);

type Ctx = CanvasRenderingContext2D;
/** One cell of a 2 by 2 sheet, filling the frame. */
function cell(c: Ctx, img: HTMLImageElement, i: number, zoom: number, dx = 0, dy = 0) {
  const w = img.width / 2, h = img.height / 2, s = Math.max(W / w, H / h) * zoom;
  const inset = 2;
  c.drawImage(img, (i % 2) * w + inset, Math.floor(i / 2) * h + inset, w - inset * 2, h - inset * 2, W / 2 - (w * s) / 2 + dx, H / 2 - (h * s) / 2 + dy, w * s, h * s);
}
/** Small uneven drift, like a phone held in one hand. */
const sway = (t: number, a: number) => [Math.sin(t * 1.7) * a + Math.sin(t * 4.1 + 1) * a * 0.35, Math.cos(t * 1.3) * a * 0.8 + Math.sin(t * 5.3) * a * 0.3];

const BEAT = [0, 0, 0, 1, 1, 2, 2, 3, 3];
const beat = (t: number, len: number) => BEAT[Math.min(BEAT.length - 1, Math.floor((t / len) * BEAT.length))];

function wrap(c: Ctx, text: string, w: number): string[] {
  const rows = text.split("\n").map((r) => r.trim());
  if (rows.every((r) => c.measureText(r).width <= w)) return rows;
  // Too wide for the breaks it came with, so lay it out again with lines of even length.
  const all = rows.join(" "), n = fill(c, all, w).length;
  let lo = w * 0.4, hi = w;
  while (hi - lo > 8) { const mid = (lo + hi) / 2; if (fill(c, all, mid).length > n) lo = mid; else hi = mid; }
  return fill(c, all, hi);
}
function fill(c: Ctx, text: string, w: number) {
  return [text].flatMap((row) => {
    const out: string[] = []; let line = "";
    for (const word of row.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && c.measureText(next).width > w) { out.push(line); line = word; } else line = next;
    }
    return [...out, line];
  });
}
/** Draws a caption centred on y and returns its height. "tag" puts white boxes behind the words, "outline" a dark edge. */
function caption(c: Ctx, text: string, y: number, style: "tag" | "outline" | "plain", size = 41, alpha = 1, from: "middle" | "top" = "middle", room = W - 120) {
  if (!text.trim() || alpha <= 0) return 0;
  let s = size, lines: string[] = [];
  for (; s > 22; s -= 2) { c.font = `${style === "tag" ? 600 : 650} ${s}px ${CAPTION_FONT}`; lines = wrap(c, text, room); if (lines.length <= 7 && lines.every((l) => c.measureText(l).width <= room + 20)) break; }
  const lh = s * 1.3, top = from === "top" ? y : y - (lines.length * lh) / 2;
  c.save(); c.globalAlpha = alpha; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.lineJoin = "round";
  if (style === "tag") {
    c.fillStyle = "#fff";
    for (const [i, l] of lines.entries()) { if (!l) continue; const w = c.measureText(l).width + s * 0.8; c.beginPath(); c.roundRect(W / 2 - w / 2, top + i * lh - s * 0.05, w, lh + s * 0.1, s * 0.28); c.fill(); }
  } else if (style === "outline") { c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = 10; c.strokeStyle = "rgba(0,0,0,.88)"; c.lineWidth = s * 0.17; for (const [i, l] of lines.entries()) c.strokeText(l, W / 2, top + i * lh + lh * 0.72); c.shadowBlur = 0; }
  c.fillStyle = style === "outline" ? "#fff" : "#101214";
  for (const [i, l] of lines.entries()) c.fillText(l, W / 2, top + i * lh + lh * 0.72);
  c.restore();
  return lines.length * lh;
}
const fade = (t: number, at: number) => Math.min(1, Math.max(0, (t - at) / 0.18));

/** A round profile picture from the sheet of made-up characters. */
function face(c: Ctx, img: HTMLImageElement, id: string, x: number, y: number, r: number) {
  const i = Number(id[2]), w = img.width / 2, h = img.height / 2;
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.drawImage(img, (i % 2) * w + w * 0.14, Math.floor(i / 2) * h + h * 0.12, w * 0.72, w * 0.72, x - r, y - r, r * 2, r * 2); c.restore();
}
const nameOf = (d: Drawable) => (d.cast ? CAST[d.cast] : "");
function rows(c: Ctx, text: string, w: number) { return text.split("\n").flatMap((r) => fill(c, r, w)); }

function postCard(c: Ctx, img: HTMLImageElement, d: Drawable, zoom: number) {
  c.save(); c.translate(W / 2, H * 0.71); c.scale(zoom, zoom);
  const w = 620, pad = 44; let s = 50, l: string[] = [];
  for (; s > 30; s -= 2) { c.font = `500 ${s}px ${CAPTION_FONT}`; l = rows(c, d.lines[0], w - pad * 2); if (l.length <= 6) break; }
  const lh = s * 1.32, h = 178 + l.length * lh + pad;
  c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = 50; c.shadowOffsetY = 18; c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 34); c.fill();
  c.shadowColor = "transparent"; face(c, img, d.cast!, -w / 2 + pad + 46, -h / 2 + 92, 46);
  c.textAlign = "left"; c.fillStyle = "#101214"; c.font = `650 33px ${CAPTION_FONT}`; c.fillText(nameOf(d), -w / 2 + pad + 112, -h / 2 + 88);
  c.fillStyle = "#6b727a"; c.font = `400 26px ${CAPTION_FONT}`; c.fillText("made-up profile", -w / 2 + pad + 112, -h / 2 + 124);
  c.fillStyle = "#101214"; c.font = `500 ${s}px ${CAPTION_FONT}`; l.forEach((x, i) => c.fillText(x, -w / 2 + pad, -h / 2 + 168 + (i + 0.78) * lh));
  c.restore();
}
function chat(c: Ctx, img: HTMLImageElement, d: Drawable, t: number) {
  c.fillStyle = "#eef0f2"; c.fillRect(0, 0, W, H);
  c.fillStyle = "#fff"; c.fillRect(0, 0, W, 232); face(c, img, d.cast!, 92, 162, 46);
  c.textAlign = "left"; c.fillStyle = "#101214"; c.font = `600 36px ${CAPTION_FONT}`; c.fillText(nameOf(d), 162, 174);
  let y = 330;
  d.lines.forEach((x, i) => {
    const at = 0.5 + i * 1.5, a = fade(t, at), mine = i === 1;
    c.font = `450 50px ${CAPTION_FONT}`;
    const l = rows(c, x, 470), w = Math.max(...l.map((r) => c.measureText(r).width)) + 68, h = l.length * 64 + 52, left = mine ? W - 40 - w : 40;
    if (!mine && i && t > at - 0.9 && t < at) { c.fillStyle = "#fff"; c.beginPath(); c.roundRect(40, y, 130, 92, 38); c.fill(); for (const k of [0, 1, 2]) { c.fillStyle = `rgba(90,98,106,${0.35 + 0.5 * Math.max(0, Math.sin(t * 9 - k))})`; c.beginPath(); c.arc(77 + k * 28, y + 46, 9, 0, 7); c.fill(); } }
    if (a > 0) { c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 22); c.fillStyle = mine ? "#101214" : "#fff"; c.beginPath(); c.roundRect(left, y, w, h, 34); c.fill(); c.fillStyle = mine ? "#fff" : "#101214"; l.forEach((r, k) => c.fillText(r, left + 34, y + 26 + (k + 0.74) * 64)); c.restore(); }
    y += h + (i === 2 ? 14 : 34);
  });
}

/** Draws the clip at time t into a canvas of any 9:16 size. */
export function drawClip(c: Ctx, d: Drawable, art: Art, time: number) {
  const len = clipLength(d), t = ((time % len) + len) % len;
  c.save(); c.scale(c.canvas.width / W, c.canvas.height / H);
  c.imageSmoothingQuality = "high"; c.fillStyle = "#16181b"; c.fillRect(0, 0, W, H);
  if (d.kind === "slides" && art.photos) {
    const n = Math.min(d.lines.length - 1, Math.floor(t / SLIDE)), u = t - n * SLIDE;
    // The next photo pushes in from the right, the way a swipe does.
    const push = Math.min(1, Math.max(0, (u - SLIDE + 0.28) / 0.28)), e = push * push * (3 - 2 * push), last = n === d.lines.length - 1;
    const one = (i: number, x: number, z: number) => { c.save(); c.translate(x, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); cell(c, art.photos!, i % 4, 1.02 + z * 0.018); caption(c, d.lines[i], H * (i % 2 ? 0.4 : 0.46), "tag"); c.restore(); };
    one(n, last ? 0 : -W * e, u); if (e > 0 && !last) one(n + 1, W * (1 - e), 0);
    const gap = 22; for (let i = 0; i < d.lines.length; i++) { c.fillStyle = i === n ? "#fff" : "rgba(255,255,255,.45)"; c.beginPath(); c.arc(W / 2 + (i - (d.lines.length - 1) / 2) * gap, H - 150, 5, 0, 7); c.fill(); }
  } else if (d.kind === "green" && art.place && art.cast) {
    cell(c, art.place, Number(d.place?.[2] ?? 0), 1.08 + t * 0.012, Math.sin(t * 0.6) * 8);
    const i = beat(t, len), sinceCut = (t * BEAT.length) / len % 1, pop = 1 + Math.max(0, 0.18 - sinceCut) * 0.16;
    const w = art.cast.width / 2, h = art.cast.height / 2, cw = W * 0.98 * pop, ch = (cw * h) / w, [x, y] = sway(t, 5);
    c.drawImage(art.cast, (i % 2) * w + 3, Math.floor(i / 2) * h + 3, w - 6, h - 6, W / 2 - cw / 2 + x, H - ch + 24 + y, cw, ch);
    caption(c, d.lines[0], 175, "outline", 42, 1, "top");
  } else if (d.kind === "post" && art.cast) {
    // The face fills the frame and only creeps closer. Nothing else moves.
    cell(c, art.cast, Number(d.cast?.[2] ?? 0), 1.02 + t * 0.02, 0, -H * 0.03);
    postCard(c, art.cast, d, 1 + fade(t, 0) * 0.02 - 0.02 + t * 0.004);
  } else if (d.kind === "versus" && art.cast) {
    const half = H / 2, late = fade(t, 1.5);
    for (const k of [0, 1]) {
      c.save(); c.beginPath(); c.rect(0, k * half, W, half); c.clip(); c.fillStyle = "#fff"; c.fillRect(0, k * half, W, half);
      const w = art.cast.width / 2, h = art.cast.height / 2, i = k * 2 + (Math.floor(t / 0.75) % 2), pw = W * 0.56, sh = (w * half) / pw, [x, y] = sway(t + k, 3);
      c.globalAlpha = k ? late : 1;
      c.drawImage(art.cast, (i % 2) * w + 3, Math.floor(i / 2) * h + 3 + Math.min(h - sh - 6, h * 0.1), w - 6, sh, x - 4, k * half + y - 4, pw + 8, half + 8);
      c.translate(W * 0.28, 0); caption(c, d.lines[k], (k + 0.5) * half, "plain", 50, k ? late : 1, "middle", W * 0.38); c.restore();
    }
    c.fillStyle = "#fff"; c.fillRect(0, half - 4, W, 8);
  } else if (d.kind === "chat" && art.cast) {
    chat(c, art.cast, d, t);
  } else if (art.cast) {
    const split = 2.3, second = d.kind === "hook" && t >= split;
    if (second && art.photos) {
      const u = t - split, i = Math.min(3, Math.floor(u / 0.62)), [x, y] = sway(t, 4);
      if (art.photo && i === 3) { const s = Math.max(W / art.photo.width, H / art.photo.height) * (1.02 + (u - 1.8) * 0.02); c.drawImage(art.photo, W / 2 - (art.photo.width * s) / 2, H / 2 - (art.photo.height * s) / 2, art.photo.width * s, art.photo.height * s); }
      else cell(c, art.photos, i, 1.06 + (u % 0.62) * 0.03, x, y);
      caption(c, d.lines[1] ?? "", H * 0.3, "tag", 44, fade(u, 0.9));
    } else {
      const [x, y] = sway(t, d.kind === "hook" ? 7 : 5);
      cell(c, art.cast, beat(t, d.kind === "hook" ? split : len), 1.07 + t * 0.008, x, y);
      if (d.kind === "wall") {
        c.font = `650 38px ${CAPTION_FONT}`;
        const hs = d.lines.map((l) => (l ? wrap(c, l, W - 120).length : 0) * 38 * 1.3 + 34);
        // Sits under the face, and above the strip Instagram covers.
        let yy = Math.max(H * 0.46, Math.min(H * 0.57, H * 0.86 - hs.reduce((a, b) => a + b, 0)));
        for (const [i, l] of d.lines.entries()) { caption(c, l, yy, "outline", 38, fade(t, 0.15 + i * 2.1), "top"); yy += hs[i]; }
      } else caption(c, d.lines[0], d.kind === "hook" ? H * 0.68 : 170, d.kind === "hook" ? "tag" : "outline", 43, 1, d.kind === "hook" ? "middle" : "top");
    }
  }
  // Ads with synthetic people need a visible label, so it is part of the picture.
  c.font = `600 19px ${CAPTION_FONT}`; c.textAlign = "left"; c.textBaseline = "alphabetic"; if (d.kind === "chat") c.fillStyle = "#5d646d"; else { c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 6; c.fillStyle = "rgba(255,255,255,.92)"; } c.fillText("Made with AI", 34, 62);
  c.restore();
}

export const slotsFor = (k: ClipKind) => CLIP_KINDS[k].slots;

/** MP4 where the browser can make one, WebM otherwise. No sound. */
export async function exportVideo(d: Drawable, onStep: (n: number) => void): Promise<{ blob: Blob; ext: "mp4" | "webm" }> {
  const { BufferTarget, CanvasSource, Mp4OutputFormat, Output, QUALITY_HIGH, WebMOutputFormat, canEncodeVideo } = await import("mediabunny");
  if (typeof VideoEncoder === "undefined") throw new Error("This browser can’t make video files. Try the latest Chrome, Edge or Safari.");
  const mp4 = await canEncodeVideo("avc", { width: CLIP_W, height: CLIP_H });
  const canvas = document.createElement("canvas"); canvas.width = CLIP_W; canvas.height = CLIP_H;
  const c = canvas.getContext("2d")!, art = await loadArt(d), fps = 30, total = Math.round(clipLength(d) * fps);
  const target = new BufferTarget(), out = new Output({ format: mp4 ? new Mp4OutputFormat({ fastStart: "in-memory" }) : new WebMOutputFormat(), target });
  const src = new CanvasSource(canvas, { codec: mp4 ? "avc" : "vp9", bitrate: QUALITY_HIGH });
  out.addVideoTrack(src, { frameRate: fps });
  await out.start();
  for (let i = 0; i < total; i++) { drawClip(c, d, art, i / fps); await src.add(i / fps, 1 / fps); if (i % 10 === 0) onStep(i / total); }
  await out.finalize();
  return { blob: new Blob([target.buffer!], { type: mp4 ? "video/mp4" : "video/webm" }), ext: mp4 ? "mp4" : "webm" };
}

export async function exportGif(d: Drawable, onStep: (n: number) => void): Promise<Blob> {
  const { GIFEncoder, applyPalette, quantize } = await import("gifenc");
  const w = 360, h = 640, fps = 10, canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
  const c = canvas.getContext("2d", { willReadFrequently: true })!, art = await loadArt(d), total = Math.round(clipLength(d) * fps), gif = GIFEncoder();
  for (let i = 0; i < total; i++) {
    drawClip(c, d, art, i / fps);
    const { data } = c.getImageData(0, 0, w, h), palette = quantize(data, 200);
    gif.writeFrame(applyPalette(data, palette), w, h, { palette, delay: 1000 / fps });
    if (i % 4 === 0) { onStep(i / total); await new Promise((r) => setTimeout(r)); }
  }
  gif.finish();
  return new Blob([gif.bytes() as Uint8Array<ArrayBuffer>], { type: "image/gif" });
}
