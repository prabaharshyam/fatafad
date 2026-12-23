"use client";
import Link from "next/link";
import { Arrow, toStep } from "./ui";

const SOURCES = [["Rival ads", "17 ads, 4 brands"], ["Days live", "Longest is 118"], ["Your brand", "Facts, photos"], ["Your customer", "Hinglish, 4 pm"], ["The calendar", "Onam, 6 weeks"]];
const STEPS = [["Learn", "See which rival ads lasted.", "Fatafad reads the ads you collect and works out what the long-running ones share."], ["Make", "Approve the idea, get the ads.", "Three new takes, written from your facts in your customer’s language."], ["Deliver", "Files ready to upload.", "Every size, caption and headline, named and checked. You press publish."]];
const MADE = [["missing", "Missing poster", "4:5"], ["uncle", "Uncle approves", "4:5"], ["chat", "Family chat", "4:5"]];
const Bar = ({ n, w, v, hot, img }: { n: string; w: number; v: string; hot?: boolean; img?: string }) => <div className={hot ? "bar hot" : "bar"}><span>{img && <img src={`/ads/s/${img}.webp`} alt="" width={320} height={400} loading="lazy" />}{n}</span><i><u style={{ width: `${w}%` }} /></i><b>{v}</b></div>;
const Go = ({ to, children, tip }: { to: number; children: string; tip?: boolean }) => <button className="pink" onClick={(e) => toStep(e.currentTarget, to, 5)}>{children}<i><Arrow /></i>{tip && <em aria-hidden>Click me</em>}</button>;
const Shot = ({ img, name, brand = "Dabba Bajra" }: { img: string; name: string; brand?: string }) => <figure className="shot"><figcaption><i>{brand[0]}</i><span><b>{brand}</b><small>Example brand</small></span></figcaption><img src={`/ads/${img}.webp`} alt="" width={480} height={600} loading="lazy" /><p>{name}</p></figure>;

/** The pinned product tour. The scroll driver sets data-step on the section; CSS shows the matching screen. */
export function How() {
  return (
    <section className="how" id="how" suppressHydrationWarning data-scene data-steps="5"><div className="stick">
      <div className="how-copy"><small>How it works</small><h2>Fatafad turns ads that lasted into ads of your own.</h2>
        <ol>{STEPS.map(([t, a, b], i) => <li key={t} className={`st${i}`}><button onClick={(e) => toStep(e.currentTarget, i, 5)}><i>{i + 1}</i>{t}{i === 0 && <em>Round 2</em>}</button><div><p><b>{a}</b></p><p>{b}</p></div></li>)}</ol>
        <p className="again">Round 2 starts from the templates you kept</p>
        <Link className="pink" href="/contact">Try it on your brand</Link></div>
      <div className="frame">
        <ul className="sources">{SOURCES.map(([a, b]) => <li key={a}><small>{a}</small><b>{b}</b></li>)}<li className="new"><small>Round 1</small><b>You kept 2 of 3</b></li></ul>
        <div className="wire" aria-hidden><i /></div>
        <div className="win"><div className="winbar"><i /><i /><i /><span>Fatafad / Dabba Bajra / <b className="w0">Learn</b><b className="w1">Make</b><b className="w2">Deliver</b><b className="w3">Learn</b></span><small>Example</small></div>
          <div className="screens">
            <div className="scr s0"><div className="sheet"><div><p className="tag"><b>Insight</b>From 17 rival ads, collected this week</p><h3>The ad that lasted longest never mentions taste.</h3><Bar n="Paatti said so" w={100} v="118 days" hot /><Bar n="Product shots" w={18} v="21 days" /><p className="fine">Based on dates and copies in public ad libraries.</p>
              <div className="next"><small>Make next</small><p>Three takes on being caught snacking: a missing poster, an uncle’s verdict and a family chat.</p></div></div>
              <Shot img="tamil" brand="Murukku Mane" name="Running for 118 days" /><div className="acts"><button className="quiet" onClick={(e) => toStep(e.currentTarget, 0, 5)}>Not now</button><Go to={1} tip>Approve</Go></div></div></div>
            <div className="scr s1"><p className="tag"><b>Insight</b>Being caught snacking is what lasts</p><p className="fine">Keeps the idea that lasted. Tries it three new ways.</p>
              <div className="making">{MADE.map(([f, n, r], i) => <figure key={f} className={`mk${i}`}><div><img src={`/ads/${f}.webp`} alt="" width={480} height={600} loading="lazy" /><i /></div><figcaption><b>{n}</b><small>{r}</small></figcaption></figure>)}</div>
              <div className="acts"><p className="fine">3 ads ready</p><Go to={2}>Approve</Go></div></div>
            <div className="scr s2"><div className="fan">{MADE.map(([f]) => <img key={f} src={`/ads/${f}.webp`} alt="" width={480} height={600} loading="lazy" />)}<small>3 ads approved</small></div>
              <div className="ticket"><h3>New download</h3><dl>{[["Brand", "Dabba Bajra"], ["Languages", "Hinglish, Tamil, Hindi"], ["Sizes", "4:5, 1:1, 9:16, 1.91:1"], ["Folder", "dabba-bajra-onam-set-1"], ["Claims", "2 checked, 0 to fix"]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><Go to={3} tip>Download the set</Go></div></div>
            <div className="scr s3 back"><i><Arrow /></i><small>Round 1 is done</small><h3>What you kept goes back into Learn.</h3><div>{MADE.map(([f, n], i) => <figure key={f} className={i < 2 ? "kept" : ""}><img src={`/ads/${f}.webp`} alt="" width={480} height={600} loading="lazy" /><figcaption>{i < 2 ? "Kept" : "Skipped"}<span className="sr">: {n}</span></figcaption></figure>)}</div></div>
            <div className="scr s4"><div className="sheet"><div><p className="tag"><b>Insight</b><strong>Round 2</strong>From the clips you kept</p><h3>You kept the poster and the uncle. People who judge you are funny.</h3><Bar n="Missing poster" img="missing" w={100} v="Kept" hot /><Bar n="Uncle approves" img="uncle" w={100} v="Kept" hot /><Bar n="Family chat" img="chat" w={34} v="Skipped" /><p className="fine">Your choices decide which templates come up next.</p>
              <div className="next"><small>Make next</small><p>Three more people with opinions: a security guard, a neighbour and a street interviewer.</p></div></div>
              <Shot img="missing" name="Kept in round 1" /><div className="acts"><Link className="pink" href="/contact">Try it on your brand<i><Arrow /></i></Link></div></div></div>
          </div></div></div>
    </div></section>);
}
