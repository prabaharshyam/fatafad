import Image from "next/image";
import Link from "next/link";
import { Better, Parcels, Wheel } from "@/components/site/demos";
import { css, Faq, Poster } from "@/components/site/bits";
import { LeadForm } from "@/components/site/lead";
import { Plans } from "@/components/site/plans";
import { ADS, ERAS, FAQ } from "@/lib/site";

const XRAY = [["Type of ad", "Problem and solution"], ["Hook", "A question about 4 pm hunger"], ["Hook strength", "8 out of 10"], ["Offer", "Trial pack, ₹149"], ["Offer strength", "7 out of 10"], ["What it asks for", "Try a small pack"], ["Claim risk", "Low"], ["Staying power", "118 days, 11 copies"]];
const BUCKETS = [["Offer", 9, "#f23c13"], ["Product news", 5, "#0148bf"], ["Lifestyle", 3, "#058591"], ["Problem and solution", 0, ""]] as const;
const TONGUES = [["English", "Six in the morning. First tumbler."], ["Tamil", "Not a translation. The same idea, said the way Chennai says it."], ["Hindi", "Same coffee, same facts, a new first line."]];
const WAYS = ["AI chatbot", "Design tool", "Agency", "Fatafad"];
const TABLE: [string, ...string[]][] = [["Starts from rival ads that lasted", "If you find them", "No", "Often", "Yes"], ["Finished files in four sizes", "No", "You resize", "Yes", "Yes"], ["Written fresh in ten languages", "Drafts only", "No", "Costs extra", "Yes"], ["Checks claims and copied lines", "If you ask", "No", "Usually", "Every ad"], ["Runs your ad account", "No", "No", "Yes", "Not yet"], ["Big campaign ideas and films", "No", "No", "Yes", "No"]];

export default function Home() {
  return <>
    <section className="hero" data-scene>
      <div className="stick" data-tilt>
        <div className="lane" aria-hidden><div className="street"><div className="road" />
          {[...ADS, ADS[3]].slice(0, 14).map((ad, i) => <div key={i} className={`board ${i % 2 ? "r" : "l"}`} style={css({ "--i": i })}><Poster ad={ad} eager={i < 6} /></div>)}
          <div className="end"><p>Learn from theirs.<br />Make your own.</p></div></div></div>
        <div className="hero-copy"><h1>Your rivals did the testing. You make the better ad.</h1>
          <p>Fatafad finds the ads your rivals keep paying for, works out why they last, and makes new ones for your brand in ten Indian languages.</p>
          <div className="row"><Link className="btn dark" href="/contact">Get 3 free ads</Link><Link className="btn line" href="/how-it-works">See how it works</Link></div></div>
      </div>
    </section>

    <section className="band">
      <h2 data-rise>Stop paying to find out what doesn’t work.</h2>
      <div className="trio">
        <article data-rise style={css({ "--bg": "#0148bf", "--fg": "#fff" })}><h3>Learn</h3><p>Ads that lose money get switched off. The ones still running after months are telling you something.</p>
          <div className="ages" role="img" aria-label="Example: five rival ads that have run 118, 74, 63, 21 and 9 days">{[118, 74, 63, 21, 9].map((n) => <i key={n} style={css({ "--n": n / 118 })}><span>{n} days</span></i>)}</div></article>
        <article data-rise style={css({ "--bg": "#fdd718", "--fg": "#15120f" })}><h3>Make</h3><p>Your product, your facts, your offer. New words and pictures, never a copy of theirs.</p>
          <div className="fan">{["four-hinglish", "protein-hinglish", "mood-hinglish"].map((n, i) => <Image key={n} src={`/ads/${n}.webp`} alt={i ? "" : "Three ads made in Fatafad for a made-up snack brand"} width={360} height={450} />)}</div></article>
        <article data-rise style={css({ "--bg": "#042d15", "--fg": "#fff" })}><h3>Deliver</h3><p>Four sizes, captions and headlines in one folder. Upload it to Meta or Google today.</p>
          <div className="frames" aria-hidden>{["4/5", "9/16", "1/1", "1.91/1"].map((r) => <i key={r} style={{ aspectRatio: r }}><Image src="/p/kaapi.webp" alt="" fill sizes="160px" /></i>)}</div></article>
      </div>
    </section>

    <section className="xray" data-scene data-steps="8">
      <div className="stick">
        <div className="xray-copy"><h2>Take any rival ad apart.</h2><p>The X-ray reads eight things from every ad, so you can see what’s doing the work.</p>
          <dl>{XRAY.map(([k, v], i) => <div key={k} style={css({ "--i": i })}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        <div className="xray-stage"><div className="layers" role="img" aria-label="A made-up rival ad pulled apart into its picture, headline, offer and button">
          <div className="l0" /><div className="l1"><Image src="/p/makhana.webp" alt="" fill sizes="420px" /></div><div className="l2">4 baje ki bhookh? Isko do.</div><div className="l3">₹149<small>trial pack</small></div><div className="l4">Try it</div><div className="l5">118 days</div></div></div>
      </div>
    </section>

    <section className="band" id="demo"><h2 data-rise>Now make a better one.</h2><p className="lead">Pick a rival ad. The brands are made up, but the new ads really came out of the Fatafad app.</p><Better /></section>

    <section className="gap" data-scene>
      <div className="stick"><div className="gap-copy"><h2>Find the thing nobody is saying.</h2><p>We sort your rivals’ long-running ads by type. The empty space is your idea.</p><p className="note">Example: 17 ads from four made-up snack brands.</p></div>
        <div className="gap-stage"><div className="plot">{BUCKETS.map(([n, c, col], i) => <div key={n} className={c ? "bar" : "bar none"} style={css({ "--n": c, "--i": i, "--col": col || "transparent" })}><i /><i /><i /><span>{c ? c : "Your opening"}</span></div>)}</div>
          <ul>{BUCKETS.map(([n, c, col]) => <li key={n}><i style={{ background: col || undefined }} />{n}<b>{c}</b></li>)}</ul></div></div>
    </section>

    <section className="tri" data-scene data-steps="3">
      <div className="stick"><h2>One idea. Ten mother tongues.</h2>
        <div className="hoarding"><div className="slats" role="img" aria-label="A turning billboard showing one coffee ad in English, Tamil and Hindi">{Array.from({ length: 14 }, (_, i) => <div key={i} className="slat" style={css({ "--i": i })}>{["en", "ta", "hi"].map((l) => <i key={l} style={{ backgroundImage: `url(/tri/${l}.webp)`, backgroundPosition: `${(i / 13) * 100}% 0` }} />)}</div>)}</div><div className="legs" aria-hidden /></div>
        <div className="tongues">{TONGUES.map(([l, t]) => <p key={l}><b>{l}</b>{t}</p>)}</div>
        <p className="langs">English, Hinglish, Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati</p></div>
    </section>

    <section className="band clip"><h2 data-rise>Thirty-six ways to say it.</h2><p className="lead">Each format is a structure, not a template. Your brand fills it.</p><Wheel /><p className="mid"><Link href="/formats">See all the formats</Link></p></section>

    <section className="band mist"><h2 data-rise>An order isn’t a sale until it stays delivered.</h2><p className="lead">With cash on delivery, the ad with the best number can be the one losing money. Slide the returns and see.</p><Parcels /><p className="mid"><Link href="/tools/delivered-roas">Try it with your own numbers</Link></p></section>

    <section className="eras" data-scene data-steps="5"><div className="stick"><div className="cube">{ERAS.map((e, i) => (
      <article key={e.when} style={css({ "--i": i })} data-img={e.img}><Image src={`/p/${e.img}.webp`} alt="" fill sizes="100vw" /><div><p>{e.when}</p><h2>{e.title}</h2><p>{e.text}</p><p className="won">What won: <b>{e.won}</b></p></div></article>))}</div></div></section>

    <section className="band" id="pricing"><h2 data-rise>Simple prices, in rupees.</h2><Plans /></section>

    <section className="band ink"><h2 data-rise>Be fair about it.</h2><p className="lead">There are other good ways to get ads made. Here’s where each one fits.</p>
      <div className="tablewrap"><table className="vs"><thead><tr><th><span className="sr">Feature</span></th>{WAYS.map((w) => <th key={w}>{w}</th>)}</tr></thead><tbody>{TABLE.map(([k, ...v]) => <tr key={k}><th>{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody></table></div>
      <p className="mid"><Link href="/compare/agencies">Fatafad or an agency?</Link></p></section>

    <section className="band letter"><div data-rise><h2>Why we’re building this</h2><p>Indian brands spend real money to learn things their rivals already know. The evidence is public. It sits in ad libraries that almost nobody has time to read.</p><p>So we built a tool that reads them, explains them, and turns what it learns into ads that sound like you, in the language your customer uses at home.</p><p>We’re new. We don’t have a wall of logos to show you, and we won’t pretend to. What we can do is look at your rivals this week and send you three ads. Judge us on those.</p><p><b>The Fatafad team</b></p></div></section>

    <section className="band mist"><h2 data-rise>Questions people ask</h2><Faq items={FAQ} /></section>

    <section className="band fire close" data-scene="view"><div className="word" aria-hidden>{Array.from({ length: 9 }, (_, i) => <span key={i} style={css({ "--i": i })}>Fatafad</span>)}</div>
      <div className="split"><div><h2>Send us your brand. Get three ads back.</h2><p>Your five rivals’ longest-running ads, and three we’d make for you. Free, and yours to run.</p></div><LeadForm /></div></section>
  </>;
}
