"use client";
import Link from "next/link";
import { toStep } from "./ui";

const STEPS = [["Read", "Add your rivals. Fatafad reads their ads and tells you what the long-running ones share."], ["Make", "Approve an idea and get finished ads, written from facts you’ve given us."], ["Choose", "Keep what you’d post and skip the rest. Every choice teaches it your taste."], ["Send", "Every size, caption and headline in one named folder. You press publish."]];
const MADE = [["missing", "Missing poster"], ["uncle", "Familiar face"], ["chat", "Family chat"]];
const Pic = ({ f, name = "" }: { f: string; name?: string }) => <img src={`/ads/${f}.webp`} alt={name} width={480} height={600} loading="lazy" />;
const Next = ({ to, children }: { to: number; children: string }) => <button className="next-btn" onClick={(e) => toStep(e.currentTarget, to, 4)}>{children}</button>;

/** The product, one screen at a time. The scroll driver sets data-step; CSS shows the matching screen. */
export function Tour() {
  return (
    <section className="tour" id="how" suppressHydrationWarning data-scene data-steps="4"><div className="stick">
      <h2>From their best ad to your next one.</h2>
      <div className="bench">
        <article className="scr c0"><div className="shelf4">{[["tamil", 118], ["pov", 96], ["jhumka", 64], ["receipt", 21]].map(([f, d]) => <figure key={f}><Pic f={String(f)} /><figcaption><i style={{ width: `${(Number(d) / 118) * 100}%` }} />{d} days</figcaption></figure>)}</div>
          <div className="note"><small>What the long-runners share</small><h3>They show a face, not the product.</h3><p>Ads without a person stopped by day 64. Faces with an opinion ran for 96 days or more.</p><Next to={1}>Use this idea</Next></div></article>
        <article className="scr c1"><div className="prints">{MADE.map(([f, n], i) => <figure key={f} style={{ "--i": i } as React.CSSProperties}><Pic f={f} name={`${n} ad`} /><i /></figure>)}</div>
          <div className="note"><small>Making 3 ads</small><h3>Same idea, three new ways.</h3><p>Each one borrows a structure that lasted. None of them borrows a rival’s words, pictures or look.</p><Next to={2}>Choose</Next></div></article>
        <article className="scr c2"><div className="pickup"><figure className="no"><Pic f="chat" name="Family chat ad" /><b>Skip</b></figure><figure className="yes"><Pic f="uncle" name="Familiar face ad" /><b>Keep</b></figure><figure className="yes third"><Pic f="missing" name="Missing poster ad" /><b>Keep</b></figure></div>
          <div className="note"><small>You’re the editor</small><h3>Two kept, one skipped.</h3><p>Next time you’ll see more people with opinions and fewer chat screens.</p><Next to={3}>Get the files</Next></div></article>
        <article className="scr c3"><div className="sizes4">{[["4:5", 4 / 5], ["1:1", 1], ["9:16", 9 / 16], ["1.91:1", 1.91]].map(([n, r]) => <figure key={n} style={{ aspectRatio: String(r) }}><Pic f="uncle" /><figcaption>{n}</figcaption></figure>)}</div>
          <div className="note"><small>dabba-spring-set-1</small><h3>8 files, named and checked.</h3><p>Two ads in four sizes, with captions and headlines. Both claims match the facts you gave.</p><Link className="next-btn" href="/contact">Try it on your brand</Link></div></article>
      </div>
      <ol className="steps4">{STEPS.map(([t, d], i) => <li key={t} className={`t${i}`}><button onClick={(e) => toStep(e.currentTarget, i, 4)}>{t}</button><p>{d}</p></li>)}<i aria-hidden /></ol>
    </div></section>);
}
