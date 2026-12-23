import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/logo";
import { COMPARES, INDUSTRIES } from "@/lib/pages";
import { NAV, type Demo } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { MotionSwitch } from "./motion";

export const css = (o: Record<string, string | number>) => o as CSSProperties;

export function Poster({ ad, eager }: { ad: Demo; eager?: boolean }) {
  return (
    <figure className="poster" style={css({ "--bg": ad.bg, "--fg": ad.fg })}>
      <Image src={`/p/${ad.img}.webp`} alt="" fill sizes="(max-width: 700px) 60vw, 340px" loading={eager ? "eager" : "lazy"} />
      <figcaption><b>{ad.brand}</b><p lang={ad.code}>{ad.line}</p><span>{ad.cta}</span></figcaption>
    </figure>
  );
}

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
export const Head = ({ title, children, tone }: { title: string; children?: ReactNode; tone?: string }) => <div className={`head ${tone ?? ""}`}><h1>{title}</h1>{children}</div>;
export const Cta = ({ title = "Send us your brand. Get three ads back.", text = "Your five rivals’ longest-running ads, and three we’d make for you. Free." }: { title?: string; text?: string }) => (
  <section className="band fire cta"><h2 data-rise>{title}</h2><p>{text}</p><Link className="btn dark" href="/contact">Get 3 free ads</Link></section>);
