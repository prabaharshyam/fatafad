import Link from "next/link";
import { ClipKinds, KeepOrSkip, Parcels } from "@/components/site/demos";
import { css, Faq, Strips } from "@/components/site/bits";
import { LeadForm } from "@/components/site/lead";
import { Plans } from "@/components/site/plans";
import { FAQ } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";

const XRAY = [["Kind of ad", "Green-screen reaction"], ["Hook", "Caught by nani"], ["Hook strength", "8 out of 10"], ["Offer", "Trial pack, ₹149"], ["Offer strength", "7 out of 10"], ["What it asks for", "Try a small pack"], ["Claim risk", "Low"], ["Staying power", "118 days, 11 copies"]];
const SHELVES: [string, string[]][] = [["Offers", ["a5", "c8", "a10", "a13", "c4", "a3", "a12", "c2", "a14"]], ["New products", ["c6", "a1", "c7", "a8", "a4"]], ["Daily life", ["a7", "c3", "a6"]], ["A problem, solved", []]];
const TONGUES = [["English", "Six in the morning. First tumbler."], ["Tamil", "Written the way Chennai would say it, not translated word for word."], ["Hindi", "Same coffee and the same price, with a new first line."]];
const FILES = [["nani-knows.mp4", "Reels, Stories and Shorts"], ["nani-knows.gif", "WhatsApp"], ["4pm-hinglish-feed.jpg", "Instagram feed"], ["4pm-hinglish-wide.jpg", "Google and link ads"], ["captions.csv", "Every caption and headline"]];
const WAYS = ["AI chatbot", "Design tool", "Agency", "Fatafad"];
const TABLE: [string, ...string[]][] = [["Starts from rival ads that lasted", "If you find them", "No", "Often", "Yes"], ["Short clips from templates that lasted", "No", "You build them", "Costs extra", "Yes"], ["Finished files in every size", "No", "You resize", "Yes", "Yes"], ["Written fresh in ten languages", "Drafts only", "No", "Costs extra", "Yes"], ["Checks claims and copied lines", "If you ask", "No", "Usually", "Every ad"], ["Runs your ad account", "No", "No", "Yes", "Not yet"], ["Filmed ads with real actors", "No", "No", "Yes", "No"]];

export default function Home() {
  return <>
    <section className="hero" suppressHydrationWarning data-scene><div className="stick">
      <div className="hero-copy"><h1>Make ads like the ones your rivals keep running</h1>
        <div><p>Fatafad finds the rival ads that have run longest, takes them apart, and writes new ones for your brand in ten Indian languages.</p>
          <div className="row"><Link className="btn" href="/contact">Get 3 free ads</Link><Link className="btn line" href="/templates">See the templates</Link></div></div></div>
      <Strips /></div>
    </section>

    <section className="xray" suppressHydrationWarning data-scene data-steps="8"><div className="stick">
      <div className="xray-stage"><div className="layers" role="img" aria-label="A made-up ad pulled apart into its place, person, line, offer and button">
        <div className="l0" /><div className="l1" /><div className="l2"><span>POV: you told nani you bought namkeen from outside</span></div><div className="l3">Trial pack ₹149</div><div className="l4">Try it</div></div></div>
      <div className="xray-copy"><h2>Why has this one lasted 118 days?</h2><p>Add a rival’s ad and Fatafad reads eight things in it, so you can see which part is doing the selling.</p>
        <dl>{XRAY.map(([k, v], i) => <div key={k} style={css({ "--i": i })}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></div>
    </section>

    <section className="band gap"><div className="aside"><h2>What are your rivals not saying?</h2><p>Fatafad sorts their longest-running ads by type. These 17 come from four made-up snack brands. None of them shows the snack solving a problem, so that’s the ad to try first.</p></div>
      <div className="shelves">{SHELVES.map(([n, l]) => <div key={n}><div>{l.map((c) => <i key={c} style={{ backgroundImage: `url(/clips/s/${c}.webp)` }} />)}{!l.length && <em>Your ad goes here</em>}</div><h3>{n}</h3><p>{l.length ? `${l.length} ads` : "No ads yet"}</p></div>)}</div>
    </section>

    <section className="band wash"><div className="aside"><h2>{TEMPLATES.length} templates that look like a friend filmed them</h2><p>A template is only a structure. Fatafad fills it with your product and your facts. When a rival’s ad passes 45 days, its structure joins your library too.</p></div><ClipKinds /></section>

    <section className="band" id="demo"><div className="aside"><h2>Keep the clips you’d post</h2><p>Skip the rest. Your choices decide which templates come up next.</p></div><KeepOrSkip />
      <div className="files"><h3>What you download</h3><ul>{FILES.map(([n, x]) => <li key={n}><b>{n}</b><span>{x}</span></li>)}</ul></div></section>

    <section className="tri" suppressHydrationWarning data-scene data-steps="3"><div className="stick">
      <div className="tri-copy"><h2>The same ad, written again for each language</h2><div className="tongues">{TONGUES.map(([l, t]) => <p key={l}><b>{l}</b>{t}</p>)}</div></div>
      <div className="hoarding"><div className="slats" role="img" aria-label="A turning billboard showing one coffee ad in English, Tamil and Hindi">{Array.from({ length: 14 }, (_, i) => <div key={i} className="slat" style={css({ "--i": i })}>{["en", "ta", "hi"].map((l) => <i key={l} style={{ backgroundImage: `url(/tri/${l}.webp)`, backgroundPosition: `${(i / 13) * 100}% 0` }} />)}</div>)}</div><div className="legs" aria-hidden /></div>
      <p className="langs">English, Hinglish, Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali and Gujarati</p></div>
    </section>

    <section className="band"><div className="aside"><h2>Which of these ads is making money?</h2><p>With cash on delivery, an ad can look good in Ads Manager and still lose money on returns. Drag the sliders to see it happen.</p></div><Parcels /><p className="after"><Link href="/tools/delivered-roas">Try it with your own numbers</Link></p></section>

    <section className="band wash" id="pricing"><h2>What it costs</h2><Plans /></section>

    <section className="band"><div className="aside"><h2>Fatafad next to your other options</h2><p>An agency will do things we don’t. If you need a film crew or someone to run your account, hire one.</p></div>
      <div className="tablewrap"><table className="vs"><thead><tr><th><span className="sr">Feature</span></th>{WAYS.map((w) => <th key={w}>{w}</th>)}</tr></thead><tbody>{TABLE.map(([k, ...v]) => <tr key={k}><th>{k}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody></table></div>
      <p className="after"><Link href="/compare/agencies">Fatafad or an agency?</Link></p></section>

    <section className="band wash letter"><div><h2>Why we’re building this</h2><p>Indian brands pay to learn things their rivals already know. The ads are public, but they sit in libraries almost nobody has time to read.</p><p>So we built something that reads them, and helps you answer with ads of your own in the language your customer speaks at home.</p><p>We’re new, which is why there’s no wall of logos on this page. Send us your brand and judge us on the three ads we send back.</p><p>The Fatafad team</p></div><div><h2>Questions people ask</h2><Faq items={FAQ} /></div></section>

    <section className="band close"><div className="split"><div><h2>Send us your brand and we’ll make you three ads</h2><p>You’ll also see the longest-running ads from your five rivals. It’s free, and the ads are yours to run.</p></div><LeadForm /></div></section>
  </>;
}
