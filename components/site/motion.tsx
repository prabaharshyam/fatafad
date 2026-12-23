"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

/** Drives every scroll scene from one loop. CSS reads --p (0 to 1 through the scene) and --s (steps that pause on each stop). */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.ready = "1";
    if (!root.classList.contains("motion")) return;
    const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")].map((el) => ({ el, view: el.dataset.scene === "view", steps: Number(el.dataset.steps ?? 0), top: 0, h: 0, p: -1 }));
    let frame = 0;
    const measure = () => { for (const s of scenes) { const r = s.el.getBoundingClientRect(); s.top = r.top + scrollY; s.h = r.height; } kick(); };
    const tick = () => {
      frame = 0;
      let moving = false;
      const vh = innerHeight, y = scrollY;
      for (const s of scenes) {
        const goal = s.view ? clamp((y + vh - s.top) / (s.h + vh)) : clamp((y - s.top) / Math.max(1, s.h - vh));
        const near = y + vh * 1.5 > s.top && y < s.top + s.h + vh * 0.5;
        if (s.p === goal) continue;
        const p = s.p < 0 || !near || Math.abs(goal - s.p) < 0.0005 ? goal : s.p + (goal - s.p) * 0.16;
        s.p = p; if (p !== goal) moving = true;
        s.el.style.setProperty("--p", p.toFixed(4));
        if (s.steps) {
          const x = p * (s.steps - 1), k = Math.floor(x), v = k + ease(clamp((x - k - 0.3) / 0.4));
          s.el.style.setProperty("--s", v.toFixed(4));
          s.el.dataset.step = String(Math.round(v));
        }
      }
      if (moving) kick();
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-rise]").forEach((e) => seen.observe(e));
    const size = new ResizeObserver(measure); size.observe(document.body);
    const tilt = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = (e.target as Element).closest?.<HTMLElement>("[data-tilt]"); if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); t.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    addEventListener("scroll", kick, { passive: true }); addEventListener("resize", measure); addEventListener("pointermove", tilt, { passive: true });
    measure();
    return () => { cancelAnimationFrame(frame); seen.disconnect(); size.disconnect(); removeEventListener("scroll", kick); removeEventListener("resize", measure); removeEventListener("pointermove", tilt); };
  }, [path]);
  return null;
}

/** Runs before first paint. Motion stays off for people who ask for less of it, or if the page's code never arrives. */
export const motionScript = `(function(){var r=document.documentElement,s;try{s=localStorage.getItem("motion")}catch(e){}
if(s==="off"||(s!=="on"&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;r.classList.add("motion");setTimeout(function(){if(!r.dataset.ready)r.classList.remove("motion")},5000)})()`;

export function MotionSwitch() {
  return <button className="plain" onClick={() => {
    const on = document.documentElement.classList.contains("motion");
    try { localStorage.setItem("motion", on ? "off" : "on"); } catch {}
    location.reload();
  }}>Turn animation on or off</button>;
}
