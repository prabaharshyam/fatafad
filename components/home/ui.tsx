"use client";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";

export const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>;
/** The black button with the red tile of moving chevrons. */
export const Tile = ({ href, children, big }: { href: string; children: ReactNode; big?: boolean }) => (
  <Link className={big ? "tile big" : "tile"} href={href}><i aria-hidden><svg viewBox="0 0 28 28">{[0, 1, 2].map((k) => <g key={k} style={{ animationDelay: `${k * 0.16}s` }}>{[[0, 0], [2.6, 2.6], [5.2, 5.2], [2.6, 7.8], [0, 10.4]].map(([x, y]) => <circle key={y} cx={6 + k * 5.4 + x} cy={8.8 + y} r="1.05" />)}</g>)}</svg></i><span>{children}</span></Link>);
export const Orb = ({ children }: { children: ReactNode }) => <p className="orb"><i aria-hidden />{children}</p>;

/** Adds "in" once the element scrolls into view, so its CSS entrance can run. */
export function Seen({ as: As = "div", className = "", children, ...rest }: { as?: "div" | "h2" | "section"; className?: string; children: ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <As ref={ref as never} className={`seen ${className}`} {...rest}>{children}</As>;
}
/** A heading whose words come into focus one after another. */
export const Words = ({ text }: { text: string }) => <Seen as="h2" className="words">{text.split(" ").map((w, i) => <span key={i}><span style={{ transitionDelay: `${i * 55}ms` }}>{w}</span>{" "}</span>)}</Seen>;

/** Scrolls a pinned scene to one of its steps. */
export function toStep(el: Element | null, step: number, steps: number) {
  const s = el?.closest<HTMLElement>("[data-scene]"); if (!s) return;
  const top = s.getBoundingClientRect().top + scrollY, still = !document.documentElement.classList.contains("motion");
  if (!still) scrollTo({ top: top + (s.offsetHeight - innerHeight) * (step / (steps - 1)), behavior: "smooth" });
}
