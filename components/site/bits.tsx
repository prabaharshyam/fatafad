import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/logo";
import { COMPARES, INDUSTRIES } from "@/lib/pages";
import { NAV } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { MotionSwitch } from "./motion";

export const css = (o: Record<string, string | number>) => o as CSSProperties;

export function Header() {
  return (
    <header className="top">
      <Link href="/" aria-label="Fatafad home"><Logo /></Link>
      <nav aria-label="Main">{NAV.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      <Link className="btn small" href="/contact">Get 3 free ads</Link>
      <details><summary>Menu</summary><nav aria-label="Menu">{NAV.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}<Link href="/guides">Guides</Link><Link href="/about">About</Link><Link href="/app" prefetch={false}>Open the app</Link></nav></details>
    </header>
  );
}

export function Footer() {
  const col = (t: string, l: [string, string][]) => <div key={t}><b>{t}</b>{l.map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</div>;
  return (
    <footer className="foot">
      <div className="foot-cols">
        {col("Fatafad", [...NAV.filter(([h]) => h !== "/tools").map(([h, n]): [string, string] => [h, n]), ["/guides", "Guides"], ["/about", "About"], ["/contact", "Contact"]])}
        {col("Free tools", TOOLS.map((t) => [`/tools/${t.slug}`, t.name]))}
        {col("Made for", INDUSTRIES.map((i) => [`/for/${i.slug}`, i.name]))}
        {col("Compare", COMPARES.map((c) => [`/compare/${c.slug}`, `Fatafad or ${c.name}`]))}
      </div>
      <div className="foot-end"><Logo /><p>Example brands and rival ads on this site are made up.</p><span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/app" prefetch={false}>Open the app</Link><MotionSwitch /></span></div>
    </footer>
  );
}

export const Faq = ({ items }: { items: readonly (readonly [string, string])[] }) => <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
export const Head = ({ title, children }: { title: string; children?: ReactNode }) => <div className="head"><h1>{title}</h1><div>{children}</div></div>;
export const Cta = ({ title = "Send us your brand and we’ll make you three ads", text = "You’ll also see the longest-running ads from your five rivals. It’s free." }: { title?: string; text?: string }) => (
  <section className="cta"><h2>{title}</h2><div><p>{text}</p><Link className="btn" href="/contact">Get 3 free ads</Link></div></section>);

/** Rival ads as strips of film, each as long as the days it stayed live. Scrolling moves the date. */
const RUNS: [string, number, string][] = [["a12", 21, "Momo stall ad"], ["c8", 63, "Full plate ad"], ["c1", 118, "Nani ad"], ["a5", 41, "Kitchen ad"], ["a10", 9, "Cafe ad"]];
export const Strips = () => (
  <figure className="strips" role="img" aria-label="Example: five made-up snack ads by days live. Four were switched off after 9, 21, 41 and 63 days. The nani ad is still running on day 118.">
    {RUNS.map(([c, n, name]) => <div key={c} className={n === 118 ? "run alive" : "run"} style={css({ "--n": n, ...(c[0] === "c" && { "--tall": 2.7, "--top": -0.04 }) })}>
      <i style={{ backgroundImage: `repeating-linear-gradient(90deg, var(--wall) 0 3px, #0000 3px calc(var(--h)*.9)), url(/clips/${c}.webp)` }} />
      <p><b>{name}</b><span className="on" /><span className="ended">Switched off, day {n}</span></p></div>)}
    <figcaption>Five made-up snack ads. A longer strip means more days live. An ad that loses money rarely lasts this long.</figcaption>
  </figure>);
