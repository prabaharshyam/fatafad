import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Opening } from "@/components/home/more";
import { Arrow } from "@/components/home/ui";
import { COMPARES, INDUSTRIES, POSTS } from "@/lib/pages";
import { NAV } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { MotionSwitch, Wordmark } from "./motion";

export const css = (o: Record<string, string | number>) => o as CSSProperties;

const TOP = [["/how-it-works", "How it works"], ["/templates", "Templates"], ["/pricing", "Pricing"], ["/agencies", "Agencies"]];
export function Header() {
  return (
    <header className="top"><div>
      <Link href="/" aria-label="Fatafad home"><Logo /></Link>
      <nav aria-label="Main">{TOP.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      <Link className="start" href="/contact">Start free<i><Arrow /></i></Link>
      <details><summary>Menu</summary><nav aria-label="Menu">{NAV.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}<Link href="/guides">Guides</Link><Link href="/about">About</Link><Link href="/app" prefetch={false}>Open the app</Link></nav></details></div>
    </header>
  );
}

export function Footer() {
  const col = (t: string, l: [string, string][]) => <div key={t}><b>{t}</b>{l.map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</div>;
  return <>
    <footer className="foot">
      <div className="foot-top"><div><Link className="dot" href="/contact">Taking on first brands</Link><div><small>Say hello</small><Link className="hello" href="/contact">Get three free ads</Link></div><p><Logo /><span>Better ads, made fatafat.</span></p></div>
        <div><small>Menu</small><nav aria-label="Footer">{[...NAV.filter(([h]) => h !== "/tools"), ["/guides", "Guides"], ["/about", "About"]].map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</nav><hr /><b>Already have a password?</b><small>Your workspace is one click away.</small><Link className="openapp" href="/app" prefetch={false}>Open the app<i><Arrow /></i></Link><span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><MotionSwitch /></span></div></div>
      <div className="foot-cols">
        {col("Free tools", TOOLS.map((t) => [`/tools/${t.slug}`, t.name]))}
        {col("Made for", INDUSTRIES.map((i) => [`/for/${i.slug}`, i.name]))}
        {col("Compare", COMPARES.map((c) => [`/compare/${c.slug}`, `Fatafad or ${c.name}`]))}
        {col("Guides", POSTS.map((c) => [`/guides/${c.slug}`, c.title]))}
      </div>
      <Wordmark /><p className="madeup">Example brands, people and rival ads on this site are made up.</p>
    </footer><Opening /></>;
}

export const Faq = ({ items }: { items: readonly (readonly [string, string])[] }) => <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
export const Head = ({ title, children }: { title: string; children?: ReactNode }) => <div className="head"><h1>{title}</h1><div>{children}</div></div>;
export const Cta = ({ title = "Send us your brand and we’ll make you three ads", text = "You’ll also see the longest-running ads from your five rivals. It’s free." }: { title?: string; text?: string }) => (
  <section className="cta"><h2>{title}</h2><div><p>{text}</p><Link className="btn" href="/contact">Get 3 free ads</Link></div></section>);
