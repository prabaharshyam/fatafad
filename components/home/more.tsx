"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ERAS, PLANS } from "@/lib/site";
import { POSTS } from "@/lib/pages";
import { LeadForm } from "@/components/site/lead";
import { Arrow, Orb, toStep, Words } from "./ui";

export function Eras() {
  return (
    <section className="eras" suppressHydrationWarning data-scene data-steps={ERAS.length}><div className="stick">
      <Orb>Why now</Orb><h2>Anyone can target now. <span>Few can make.</span></h2>
      <div className="ruler">{ERAS.map((e, i) => <button key={e.when} className={`e${i}`} onClick={(x) => toStep(x.currentTarget, i, ERAS.length)}>{e.when}</button>)}<i aria-hidden /></div>
      <div className="erabox">{ERAS.map((e, i) => <article key={e.when} className={`e${i}`}><div><small>0{i + 1} / 0{ERAS.length}</small><strong>{e.when}</strong><h3>{e.title}</h3><p>{e.text}</p><p className="won"><span>What won</span>{e.won}</p></div><img src={`/scene/${e.img}.webp`} alt="" width={2048} height={1152} loading="lazy" /></article>)}</div>
    </div></section>);
}

export function News() {
  const row = useRef<HTMLUListElement>(null);
  const by = (n: number) => row.current?.scrollBy({ left: n * 318, behavior: "smooth" });
  return (
    <section className="news"><Orb>Guides</Orb><Words text="What we’ve learned so far." />
      <ul ref={row}>{POSTS.map((p, i) => <li key={p.slug}><Link href={`/guides/${p.slug}`} className={`n${i}`}><img src={`/ads/${["missing", "receipt", "uncle", "tamil", "jhumka", "rain"][i % 6]}.webp`} alt="" width={480} height={600} loading="lazy" /><span><small>{p.mins} minute read</small><b>{p.title}</b></span></Link></li>)}</ul>
      <div className="arrows"><button aria-label="Earlier guides" onClick={() => by(-1)}><Arrow /></button><button aria-label="More guides" onClick={() => by(1)}><Arrow /></button></div></section>);
}

const NET = [0, 4999, 12499, 39999];
export function Prices() {
  const [gst, setGst] = useState(false);
  const plans = [{ name: "First three", who: "See what we’d make for you.", cta: "Get 3 free ads", list: ["3 finished ads for your brand", "Your rivals’ longest-running ads", "All four sizes, with captions", "No card needed"] }, ...PLANS];
  return (
    <section className="prices" id="pricing"><h2>Pricing</h2>
      <div className="toggle" role="group" aria-label="Show prices"><button aria-pressed={!gst} onClick={() => setGst(false)}>Before GST</button><button aria-pressed={gst} onClick={() => setGst(true)}>With GST <em>18%</em></button></div>
      <div className="pcards">{plans.map((p, i) => <article key={p.name} className={i === 1 ? "hot" : ""}><div className="ptop"><h3>{p.name}{i === 1 && <em>Start here</em>}</h3><p>{p.who}</p><strong>₹{Math.round(NET[i] * (gst ? 1.18 : 1)).toLocaleString("en-IN")}<small>{i ? "per month" : "once"}</small></strong></div>
        <Link href={`/contact?plan=${encodeURIComponent(p.name)}`}>{p.cta}</Link><small>What’s included</small><ul>{p.list.map((l) => <li key={l}>{l}</li>)}</ul></article>)}</div>
      <p className="under-prices"><span>Month to month</span><span>One idea in one language is one ad, in four sizes</span><span>You pay Meta and Google directly</span></p></section>);
}

type Row = [string, string];
const BILLS: { name: string; rows: string[]; total: string; note: string; by: string; mark: string }[] = [
  { name: "AI chatbot", rows: ["Partly", "No", "No", "Drafts", "If asked", "No"], total: "A subscription", note: "+ all of your evenings", by: "You", mark: "" },
  { name: "Design tool", rows: ["No", "You build", "You resize", "No", "No", "No"], total: "A subscription", note: "+ you still write it", by: "You", mark: "" },
  { name: "Marketing agency", rows: ["Often", "Extra", "Yes", "Extra", "Usually", "Yes"], total: "Ask for a quote", note: "every month!!", by: "Account manager", mark: "circled" },
  { name: "Fatafad", rows: ["Yes", "Yes", "Yes", "Yes", "Yes", "Not yet"], total: "From ₹4,999", note: "first three ads free", by: "Fatafad", mark: "circled ours" }];
const ROWS = ["Uses ads that lasted", "Short clips", "Every size", "Ten languages", "Checks claims", "Runs your account"];
export function Receipts() {
  return (
    <section className="receipts" suppressHydrationWarning data-scene><div className="stick"><p className="chip">Comparison</p><Words text="Put the bills side by side." />
      <div className="printer">{BILLS.map((b, i) => <article key={b.name} className={`bill ${b.mark}`} style={{ "--i": i } as React.CSSProperties}><div><h3>{b.name}</h3><small>1 month of ads</small>
        <dl>{ROWS.map((r, k): Row => [r, b.rows[k]]).map(([r, v]) => <div key={r} className={v === "No" ? "no" : v === "Yes" ? "yes" : ""}><dt>{r}</dt><dd>{v}</dd></div>)}</dl>
        <small>Total</small><p className="total">{b.total}{b.mark && <svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden><path d="M150 9C95-3 20 6 8 32c-10 25 60 36 110 31 45-4 78-18 74-36C188 9 130 3 84 8" /></svg>}</p><p className="hand">{b.note}</p><small>Served by: {b.by}</small><i className="bars" aria-hidden /></div></article>)}</div></div></section>);
}

/** Homepage only: past the footer, the enquiry form rises into view. */
export function Opening() {
  const path = usePathname();
  if (path !== "/") return null;
  return <section className="opening" aria-label="Get three free ads" suppressHydrationWarning data-scene><div className="stick"><div className="door"><div className="doorpic" aria-hidden /><div className="doorform"><h2>Get your first three ads</h2><p>Tell us about your brand. We’ll do the rest.</p><LeadForm /></div></div></div></section>;
}
