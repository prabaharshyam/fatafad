"use client";
import { useEffect, useRef, useState } from "react";
import { clipLength, drawClip, loadArt, type Drawable } from "@/lib/clip";

/** All clips on a page share one timer, and only the ones on screen are drawn. */
const live = new Set<(now: number) => void>();
let timer = 0, last = 0;
const tick = (now: number) => {
  timer = live.size ? requestAnimationFrame(tick) : 0;
  if (now - last < 38) return;
  last = now;
  for (const f of live) f(now);
};
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches || (!!document.querySelector("[data-site]") && !document.documentElement.classList.contains("motion"));

export function ClipView({ d, small, label, offset = 0, still }: { d: Drawable; small?: boolean; label: string; offset?: number; still?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);
  const key = JSON.stringify(d);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const clip = JSON.parse(key) as Drawable, c = el.getContext("2d")!;
    let gone = false, draw: ((now: number) => void) | null = null, seen = false, loading = false;
    const stop = () => { if (draw) live.delete(draw); };
    const start = () => { if (!draw || !seen || gone) return; if (still || calm()) { drawClip(c, clip, art!, Math.min(clipLength(clip) - 0.1, clip.kind === "wall" || clip.kind === "chat" || clip.kind === "versus" ? 99 : clip.kind === "slides" ? 0.5 : 1.4)); return; } live.add(draw); if (!timer) timer = requestAnimationFrame(tick); };
    let art: Awaited<ReturnType<typeof loadArt>> | null = null;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen) return stop();
      if (art) return start();
      if (loading) return;
      loading = true;
      loadArt(clip, small).then((a) => { if (gone) return; art = a; const t0 = performance.now(); draw = (now) => drawClip(c, clip, a, (now - t0) / 1000 + offset); drawClip(c, clip, a, offset); setError(false); start(); }, () => { loading = false; if (!gone) setError(true); });
    }, { rootMargin: "120px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); stop(); };
  }, [key, small, offset, still]);
  return <><canvas ref={ref} className="clip" width={small ? 360 : 720} height={small ? 640 : 1280} role="img" aria-label={label} />{error && <p className="clip-error">This clip didn’t load. Refresh to try again.</p>}</>;
}
