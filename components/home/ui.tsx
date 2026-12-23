"use client";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";

export const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>;
export const Go = ({ href, children }: { href: string; children: ReactNode }) => <Link className="go" href={href}>{children}<Arrow /></Link>;

/** Scrolls a pinned scene to one of its steps. */
export function toStep(el: Element | null, step: number, steps: number) {
  const s = el?.closest<HTMLElement>("[data-scene]");
  if (!s || !document.documentElement.classList.contains("motion")) return;
  scrollTo({ top: s.getBoundingClientRect().top + scrollY + (s.offsetHeight - innerHeight) * (step / (steps - 1)), behavior: "smooth" });
}

/** Adds "in" once, when the element comes into view. */
export function Seen({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`seen ${className}`}>{children}</div>;
}

/** Leans its contents towards the pointer by setting --tx and --ty (-1 to 1). */
export function Lean({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!; if (!document.documentElement.classList.contains("motion") || !matchMedia("(hover:hover)").matches) return;
    let x = 0, y = 0, gx = 0, gy = 0, f = 0;
    const step = () => { x += (gx - x) * 0.09; y += (gy - y) * 0.09; el.style.setProperty("--tx", x.toFixed(3)); el.style.setProperty("--ty", y.toFixed(3)); f = Math.abs(gx - x) + Math.abs(gy - y) > 0.004 ? requestAnimationFrame(step) : 0; };
    const move = (e: PointerEvent) => { gx = (e.clientX / innerWidth) * 2 - 1; gy = (e.clientY / innerHeight) * 2 - 1; if (!f) f = requestAnimationFrame(step); };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(f); };
  }, []);
  return <div ref={ref} className={className} suppressHydrationWarning>{children}</div>;
}
