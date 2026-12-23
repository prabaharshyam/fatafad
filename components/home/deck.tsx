"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ADS } from "@/lib/ads";
import { Go } from "./ui";

const N = 40, COLS = 8, ROWS = 5, W = 278, H = 350;
const clamp = (n: number) => Math.min(1, Math.max(0, n)), mod = (a: number, m: number) => ((a % m) + m) % m, wrap = (a: number, m: number) => mod(a + m / 2, m) - m / 2;

/** A deck of ads that flips past as you scroll, then spreads out on a table you can drag around. */
export function Deck() {
  const sec = useRef<HTMLElement>(null), table = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = sec.current!, tb = table.current!;
    if (!document.documentElement.classList.contains("motion")) return;
    const cards = [...tb.children] as HTMLElement[];
    let f = 0, last = 0, on = false, idle = 0, x = 0, y = 0, vx = 0, vy = 0, moved = 0, held: { x: number; y: number } | null = null;
    const draw = (t: number) => {
      const dt = Math.min(50, t - (last || t)); last = t;
      const b = s.getBoundingClientRect(), p = clamp(-b.top / (b.height - innerHeight)), q = clamp((p - 0.42) / 0.3), small = innerWidth < 760, k = small ? 0.62 : 1;
      idle += dt * 0.0011 * (1 - q);
      const pos = idle + Math.min(p, 0.55) * 46;
      if (!held) { x += vx; y += vy; vx *= 0.94; vy *= 0.94; }
      s.style.setProperty("--q", q.toFixed(3)); s.dataset.open = q > 0.85 ? "1" : "0";
      cards.forEach((c, i) => {
        const u = mod(pos - i, N), flip = u < 1, back = flip ? 0 : N - u;
        const e0 = clamp(q * 1.7 - ((i * 7) % N) / N * 0.7), e = e0 * e0 * (3 - 2 * e0), l = (a: number, z: number) => a + (z - a) * e;
        const gx = wrap(((i % COLS) - COLS / 2 + (Math.floor(i / COLS) % 2) * 0.5) * W * k + x, COLS * W * k), gy = wrap((Math.floor(i / COLS) - 2) * H * k + y, ROWS * H * k);
        const h = 320 * k * 0.5, dx = small ? 0 : Math.min(330, innerWidth * 0.2), dy = small ? 90 : 40;
        c.style.transform = `translate(-50%,-50%) translate3d(${l(dx + back * 5, gx).toFixed(1)}px,${l(dy - back * 15, gy).toFixed(1)}px,${l(-back * 46, 0).toFixed(1)}px) translateY(${h}px) rotateX(${l(flip ? -u * 118 : 0, 0).toFixed(1)}deg) translateY(${-h}px) rotateZ(${l(0, ((i * 53) % 9) - 4).toFixed(1)}deg) scale(${l(small ? 0.92 : 1.28, k).toFixed(3)})`;
        c.style.opacity = String(l(flip ? 1 - clamp((u - 0.55) / 0.4) : clamp((13 - back) / 4), 1));
        c.style.filter = e < 1 && back > 0 ? `brightness(${l(Math.max(0.25, 1 - back * 0.075), 1).toFixed(2)})` : "";
        c.style.zIndex = String(e > 0.98 ? i : flip ? 99 : Math.round(60 - back));
      });
      if (on) f = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([v]) => { on = v.isIntersecting; cancelAnimationFrame(f); last = 0; if (on) f = requestAnimationFrame(draw); }, { rootMargin: "10% 0px" });
    io.observe(s);
    const down = (e: PointerEvent) => { if (s.dataset.open === "1") { held = { x: e.clientX, y: e.clientY }; moved = 0; } };
    const move = (e: PointerEvent) => { if (!held) return; vx = e.clientX - held.x; vy = e.pointerType === "mouse" ? e.clientY - held.y : 0; x += vx; y += vy; moved += Math.abs(vx) + Math.abs(vy); held = { x: e.clientX, y: e.clientY }; };
    const up = () => { held = null; };
    const click = (e: MouseEvent) => { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } };
    tb.addEventListener("pointerdown", down); tb.addEventListener("click", click, true); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    return () => { io.disconnect(); cancelAnimationFrame(f); tb.removeEventListener("pointerdown", down); tb.removeEventListener("click", click, true); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
  }, []);
  return (
    <section className="deck" ref={sec} suppressHydrationWarning><div className="stick">
      <div className="deck-copy"><h2>Never start from a blank page.</h2><p>Flip through 36 ad formats and 38 clip templates. Pick one that fits, and we’ll fill it with your product.</p><Go href="/templates">Browse them all</Go></div>
      <div className="space"><div className="table3" ref={table}>{Array.from({ length: N }, (_, i) => { const [a, n] = ADS[(i * 5 + Math.floor(i / 24)) % ADS.length]; return <Link key={i} href="/formats" tabIndex={-1} aria-hidden draggable={false}><img src={`/ads/${a}.webp`} alt="" width={480} height={600} loading="lazy" draggable={false} /><small>{n}</small></Link>; })}</div></div>
      <p className="hint" aria-hidden>Drag the table</p>
    </div></section>);
}
