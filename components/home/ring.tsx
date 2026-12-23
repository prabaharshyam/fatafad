"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ADS } from "@/lib/ads";
import { Orb, Tile } from "./ui";

const RING = 48, COLS = 9, ROWS = 5, W = 262, H = 372;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const Card = ({ i }: { i: number }) => { const [f, n] = ADS[i % ADS.length]; return <><small>{n}</small><img src={`/ads/s/${f}.webp`} alt="" width={320} height={400} loading="lazy" draggable={false} /></>; };

/** A turning ring of ads that opens, as you scroll, into a curved wall you can drag. */
export function Ring() {
  const sec = useRef<HTMLElement>(null), ring = useRef<HTMLDivElement>(null), wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = sec.current!, r = ring.current!, w = wall.current!;
    if (!document.documentElement.classList.contains("motion")) return;
    const cards = [...r.children] as HTMLElement[], tiles = [...w.children] as HTMLElement[];
    let frame = 0, on = false, spin = 0, x = 0, y = 0, vx = 0, vy = 0, last = 0, held: { x: number; y: number } | null = null, moved = 0;
    const draw = (t: number) => {
      const dt = Math.min(50, t - (last || t)); last = t;
      const b = s.getBoundingClientRect(), p = clamp(-b.top / (b.height - innerHeight)), rise = clamp((innerHeight - b.top) / innerHeight);
      const open = clamp((p - 0.36) / 0.26), e = open * open * (3 - 2 * open), small = innerWidth < 760;
      spin += dt * 0.0045; const turn = spin + p * 150;
      const R = (small ? 300 : Math.min(560, innerWidth * 0.36));
      r.style.transform = `translateY(${(1 - rise) * 120 - 20}px) translateZ(${e * 900}px) rotateX(${-34 + e * 26}deg) rotateY(${turn}deg)`;
      r.style.opacity = String(1 - clamp((e - 0.35) / 0.4)); r.style.visibility = e > 0.98 ? "hidden" : "visible";
      cards.forEach((c, i) => { const a = (i / RING) * 360; c.style.transform = `translate(-50%,-50%) rotateY(${a}deg) translateX(${R}px)${Math.cos(((a + turn) * Math.PI) / 180) < 0 ? " rotateY(180deg)" : ""}`; });
      s.style.setProperty("--open", e.toFixed(3)); s.style.setProperty("--ink", clamp((p - 0.02) / 0.2).toFixed(3)); s.dataset.open = e > 0.7 ? "1" : "0";
      if (e > 0.05) {
        if (!held) { x += vx; y += vy; vx *= 0.94; vy *= 0.94; x -= dt * 0.012; }
        const k = small ? 0.72 : 1, cw = W * k, ch = H * k, tw = COLS * cw, th = ROWS * ch, wrap = (n: number, m: number) => ((((n + m / 2) % m) + m) % m) - m / 2;
        w.style.opacity = String(clamp((e - 0.3) / 0.5));
        tiles.forEach((c, i) => {
          const px = wrap((i % COLS) * cw + x + (Math.floor(i / COLS) % 2) * cw * 0.5, tw), py = wrap(Math.floor(i / COLS) * ch + y, th), nx = px / 640, ny = py / 460;
          c.style.transform = `translate(-50%,-50%) translate3d(${px * (1.35 - 0.35 * e)}px,${py * (1.35 - 0.35 * e)}px,${(nx * nx + ny * ny) * 105 - (1 - e) * 420}px) rotateY(${-nx * 17}deg) rotateX(${ny * 13}deg) scale(${k})`;
          c.style.filter = Math.abs(px) > innerWidth * 0.43 ? "blur(3px)" : "";
        });
      }
      if (on) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([v]) => { on = v.isIntersecting; cancelAnimationFrame(frame); last = 0; if (on) frame = requestAnimationFrame(draw); }, { rootMargin: "20% 0px" });
    io.observe(s);
    const down = (ev: PointerEvent) => { if (s.dataset.open !== "1") return; held = { x: ev.clientX, y: ev.clientY }; moved = 0; };
    const move = (ev: PointerEvent) => { if (!held) return; vx = ev.clientX - held.x; vy = ev.pointerType === "mouse" ? ev.clientY - held.y : 0; x += vx; y += vy; moved += Math.abs(vx) + Math.abs(vy); held = { x: ev.clientX, y: ev.clientY }; };
    const up = () => { held = null; };
    const click = (ev: MouseEvent) => { if (moved > 8) { ev.preventDefault(); ev.stopPropagation(); } };
    w.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); w.addEventListener("click", click, true);
    return () => { io.disconnect(); cancelAnimationFrame(frame); w.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); w.removeEventListener("click", click, true); };
  }, []);
  return (
    <section className="ringsec" ref={sec} suppressHydrationWarning><div className="stick">
      <div className="space" aria-hidden><div className="ring" ref={ring}>{Array.from({ length: RING }, (_, i) => <div key={i} className="rcard"><Card i={i} /></div>)}</div></div>
      <div className="space wallspace"><div className="wall3" ref={wall}>{Array.from({ length: COLS * ROWS }, (_, i) => <Link key={i} className="rcard" href="/formats" tabIndex={-1} aria-hidden draggable={false}><Card i={i * 5 + Math.floor(i / COLS)} /><b><i />Make this for my brand</b></Link>)}</div></div>
      <div className="ringcopy"><Orb>36 formats, 38 clip templates</Orb><h2>You know your product. We know what lasts.</h2><Tile href="/contact" big>Make one for my product</Tile></div>
      <p className="draghint" aria-hidden>Drag to look around</p></div>
    </section>);
}
