import Image from "next/image";
import Link from "next/link";
import { ClipView } from "@/components/clip";
import { KeepOrSkip, Parcels } from "@/components/site/demos";
import { css, Faq } from "@/components/site/bits";
import { LeadForm } from "@/components/site/lead";
import { Plans } from "@/components/site/plans";
import { ERAS, FAQ } from "@/lib/site";
import { byId, TEMPLATES } from "@/lib/templates";

const XRAY = [["Kind of ad", "Green-screen reaction"], ["Hook", "Caught by nani"], ["Hook strength", "8 out of 10"], ["Offer", "Trial pack, ₹149"], ["Offer strength", "7 out of 10"], ["What it asks for", "Try a small pack"], ["Claim risk", "Low"], ["Staying power", "118 days, 11 copies"]];
const BUCKETS = [["Offer", 9, "#101214"], ["Product news", 5, "#5d646d"], ["Lifestyle", 3, "#a3abb4"], ["Problem and solution", 0, ""]] as const;
const ARC = ["tuesday-saree", "last-bite", "chai-laugh", "local-tiffin", "nani-knows", "monsoon-list", "salary-day"].map(byId);
const NOTES = [["One line, already funny", "Nobody has to turn the sound on or wait for the point."], ["A face, not a model", "It looks like something a friend filmed, so the thumb stops."], ["A place they know", "The 9:12 local does half the storytelling."]];
const WALL = [0, 1, 2, 3, 4, 5].map((c) => TEMPLATES.filter((_, i) => i % 6 === c).slice(0, 4));
const RIVALS = [[118, "c1"], [74, "a5"], [63, "a12"], [21, "c8"], [9, "a10"]] as const;
const TONGUES = [["English", "Six in the morning. First tumbler."], ["Tamil", "Not a translation. The same idea, said the way Chennai says it."], ["Hindi", "Same coffee, same facts, a new first line."]];
const WAYS = ["AI chatbot", "Design tool", "Agency", "Fatafad"];
const TABLE: [string, ...string[]][] = [["Starts from rival ads that lasted", "If you find them", "No", "Often", "Yes"], ["Short clips from templates that lasted", "No", "You build them", "Costs extra", "Yes"], ["Finished files in every size", "No", "You resize", "Yes", "Yes"], ["Written fresh in ten languages", "Drafts only", "No", "Costs extra", "Yes"], ["Checks claims and copied lines", "If you ask", "No", "Usually", "Every ad"], ["Runs your ad account", "No", "No", "Yes", "Not yet"], ["Filmed ads with real actors", "No", "No", "Yes", "No"]];

export default function Home() {
  return <>
    <section className="hero" suppressHydrationWarning data-scene>
      <div className="stick" data-tilt>
        <div className="hero-copy"><h1>Ads that look like India, not like ads.</h1>
          <p>Fatafad learns from the ads your rivals keep running, then makes short clips and image ads for your brand in ten Indian languages.</p>
          <div className="row"><Link className="btn" href="/contact">Get 3 free ads</Link><Link className="btn line" href="/templates">Browse templates</Link></div></div>
        <div className="arc">{ARC.map((t, i) => <div key={t.id} className={i === 3 ? "phone mid-phone" : "phone"} style={css({ "--i": i - 3 })}><ClipView d={t} small={i !== 3} offset={i * 0.7} label={`Example clip: ${t.lines[0]}`} /></div>)}</div>
        <div className="notes">{NOTES.map(([b, x], i) => <div key={b} style={css({ "--i": i })}><b>{b}</b><p>{x}</p></div>)}</div>
      </div>
    </section>

    <section className="band center">
      <h2 data-rise>Your rivals already paid to find out what works.</h2>
      <div className="trio">
        <article data-rise><h3>Learn</h3><p>Ads that lose money get switched off. The ones still running after months are telling you something.</p>
          <div className="ages" role="img" aria-label="Example: five rival ads that have run 118, 74, 63, 21 and 9 days">{RIVALS.map(([n, c]) => <i key={n} style={css({ "--n": n / 118 })}><u style={{ backgroundImage: `url(/clips/s/${c}.webp)`, backgroundColor: "#dfe3e6" }} /><s /><span>{n} days</span></i>)}</div></article>
        <article data-rise><h3>Make</h3><p>Your product, your facts, your offer. New words and pictures, never a copy of theirs.</p>
          <div className="fan">{["street-answer", "auto-thoughts", "how-made"].map(byId).map((t, i) => <div key={t.id} className="phone"><ClipView d={t} small offset={i} label={`Example clip: ${t.lines[0]}`} /></div>)}</div></article>
        <article data-rise><h3>Deliver</h3><p>Videos, GIFs, images and captions, named and ready to upload to Instagram, Meta or Google.</p>
          <div className="files" aria-hidden>{[["nani-knows.mp4", "9:16"], ["nani-knows.gif", "WhatsApp"], ["4pm-hinglish-feed.jpg", "4:5"], ["4pm-hinglish-wide.jpg", "1.91:1"], ["captions.csv", "10 languages"]].map(([n, x]) => <p key={n}><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v4h4" /></svg>{n}<small>{x}</small></p>)}</div></article>
      </div>
    </section>

    <section className="xray" suppressHydrationWarning data-scene data-steps="8">
      <div className="stick">
        <div className="xray-copy"><h2>Take any rival ad apart.</h2><p>The X-ray reads eight things from every ad, so you can see what’s doing the work.</p>
          <dl>{XRAY.map(([k, v], i) => <div key={k} style={css({ "--i": i })}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        <div className="xray-stage"><div className="layers" role="img" aria-label="A made-up ad pulled apart into its place, person, line, offer and button">
          <div className="l0" /><div className="l1" /><div className="l2"><span>POV: you told nani you bought namkeen from outside</span></div><div className="l3">Trial pack ₹149</div><div className="l4">Try it</div></div></div>
      </div>
    </section>

    <section className="wall" suppressHydrationWarning data-scene><div className="stick">
      <div className="wall-plane">{WALL.map((col, c) => <div key={c} style={css({ "--d": c % 2 ? -1 : 1 })}>{col.map((t, i) => <div key={t.id} className="phone"><ClipView d={t} small offset={c + i} label={`Template: ${t.name}`} /></div>)}</div>)}</div>
      <div className="wall-copy"><h2>Templates that keep learning.</h2><p>{TEMPLATES.length} to start with, made for Indian phones. Show Fatafad an ad that lasted and it adds the structure to your library.</p><Link className="btn" href="/templates">See every template</Link></div></div>
    </section>

    <section className="band center clip-band" id="demo"><h2 data-rise>Keep it or skip it.</h2><p className="lead">You judge each clip in a second. Fatafad brings you more of what you keep.</p><KeepOrSkip /></section>

    <section className="gap" suppressHydrationWarning data-scene>
      <div className="stick"><div className="gap-copy"><h2>Find the thing nobody is saying.</h2><p>We sort your rivals’ long-running ads by type. The empty space is your idea.</p><p className="note">Example: 17 ads from four made-up snack brands.</p></div>
        <div className="gap-stage"><div className="plot">{BUCKETS.map(([n, c, col], i) => <div key={n} className={c ? "bar" : "bar none"} style={css({ "--n": c, "--i": i, "--col": col || "transparent" })}><i /><i /><i /><span>{c ? c : "Your opening"}</span></div>)}</div>
          <ul>{BUCKETS.map(([n, c, col]) => <li key={n}><i style={{ background: col || undefined }} />{n}<b>{c}</b></li>)}</ul></div></div>
    </section>

    <section className="tri" suppressHydrationWarning data-scene data-steps="3">
      <div className="stick"><h2>One idea. Ten mother tongues.</h2>
        <div className="hoarding"><div className="slats" role="img" aria-label="A turning billboard showing one coffee ad in English, Tamil and Hindi">{Array.from({ length: 14 }, (_, i) => <div key={i} className="slat" style={css({ "--i": i })}>{["en", "ta", "hi"].map((l) => <i key={l} style={{ backgroundImage: `url(/tri/${l}.webp)`, backgroundPosition: `${(i / 13) * 100}% 0` }} />)}</div>)}</div><div className="legs" aria-hidden /></div>
        <div className="tongues">{TONGUES.map(([l, t]) => <p key={l}><b>{l}</b>{t}</p>)}</div>
        <p className="langs">English, Hinglish, Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati</p></div>
    </section>

    <section className="band mist center"><h2 data-rise>An order isn’t a sale until it stays delivered.</h2><p className="lead">With cash on delivery, the ad with the best number can be the one losing money. Slide the returns and see.</p><Parcels /><p className="mid"><Link href="/tools/delivered-roas">Try it with your own numbers</Link></p></section>

    <section className="eras" suppressHydrationWarning data-scene data-steps="5"><div className="stick"><div className="cube">{ERAS.map((e, i) => (
      <article key={e.when} style={css({ "--i": i })}><Image src={`/scene/${e.img}.webp`} alt="" fill sizes="100vw" /><div><p>{e.when}</p><h2>{e.title}</h2><p>{e.text}</p><p className="won">What won: <b>{e.won}</b></p></div></article>))}</div></div></section>

    <section className="band center" id="pricing"><h2 data-rise>Simple prices, in rupees.</h2><Plans /></section>

    <section className="band center"><h2 data-rise>Be fair about it.</h2><p className="lead">There are other good ways to get ads made. Here’s where each one fits.</p>
      <div className="tablewrap"><table className="vs"><thead><tr><th><span className="sr">Feature</span></th>{WAYS.map((w) => <th key={w}>{w}</th>)}</tr></thead><tbody>{TABLE.map(([k, ...v]) => <tr key={k}><th>{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody></table></div>
      <p className="mid"><Link href="/compare/agencies">Fatafad or an agency?</Link></p></section>

    <section className="band letter"><div data-rise><h2>Why we’re building this</h2><p>Indian brands spend real money to learn things their rivals already know. The evidence is public. It sits in ad libraries that almost nobody has time to read.</p><p>So we built a tool that reads them, explains them, and turns what it learns into ads that sound like you, in the language your customer uses at home.</p><p>We’re new. We don’t have a wall of logos to show you, and we won’t pretend to. What we can do is look at your rivals this week and send you three ads. Judge us on those.</p><p><b>The Fatafad team</b></p></div></section>

    <section className="band"><h2 data-rise>Questions people ask</h2><Faq items={FAQ} /></section>

    <section className="band close" suppressHydrationWarning data-scene="view"><div className="word" aria-hidden>{Array.from({ length: 9 }, (_, i) => <span key={i} style={css({ "--i": i })}>Fatafad</span>)}</div>
      <div className="split"><div><h2>Send us your brand. Get three ads back.</h2><p>Your five rivals’ longest-running ads, and three we’d make for you. Free, and yours to run.</p></div><LeadForm /></div></section>
  </>;
}
