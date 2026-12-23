import Link from "next/link";
import { Chat } from "@/components/home/chat";
import { How } from "@/components/home/how";
import { Eras, News, Prices, Receipts } from "@/components/home/more";
import { Ring } from "@/components/home/ring";
import { Orb, Tile, Words } from "@/components/home/ui";
import { ADS } from "@/lib/ads";
import "./home.css";

const TONGUES = ["English", "हिन्दी", "தமிழ்", "తెలుగు", "বাংলা", "मराठी", "ಕನ್ನಡ", "മലയാളം", "ગુજરાતી", "Hinglish"];
const DOTS = [[30, 74], [44, 62], [54, 50], [60, 34], [68, 44], [74, 58], [82, 40], [88, 28]];
const NOTES: [string, string][][] = [
  [["Do you copy my rivals’ ads?", "No. We study how an ad is built, then write a new one from your facts. Shared wording gets flagged before you approve."], ["Who are the people in the clips?", "They’re made with AI, and every clip says so."], ["Do I need a designer?", "Not to get finished ads. If you have one, they can polish your best two."]],
  [["How do you know an ad is winning?", "Nobody outside the brand knows for sure. We go by days live and copies running, because brands rarely keep paying for ads that lose money."], ["Will you post to my Meta account?", "Not yet. You download a named folder and upload it. Direct launch is being built."], ["Which languages?", "Ten: English, Hinglish, Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali and Gujarati."]],
  [["Can I use my own product photo?", "Yes, and you should. The picture gets built around your real product."], ["What if I hate all three?", "Then you’ve spent nothing. Tell us why, so we get better at it."], ["Who owns the ads?", "You do. Check each claim before you run it, because the advertiser is responsible for what it says."]]];

export default function Home() {
  return <>
    <section className="hero" suppressHydrationWarning data-scene><div className="stick"><div className="light" aria-hidden />
      <p className="works"><span aria-hidden><i>अ</i><i>த</i><i>A</i></span>Works in ten Indian languages</p>
      <h1><span className="k1">Better</span> ads, <span className="k2">made</span> <span className="k3">fatafat</span>.</h1>
      <div className="starts"><Tile href="/contact">Get 3 free ads</Tile><Link className="white" href="/templates">See templates</Link></div>
      <div className="three">
        <article className="t1"><h2>Better</h2><h3>Start from the ads your rivals can’t stop running.</h3><p>Brands rarely keep paying for an ad that loses money. So <b>days live is the best clue anyone outside can see</b>, and it’s where every Fatafad ad begins.</p>
          <div className="viz plot" role="img" aria-label="Sketch of a chart: your gap sits where ads last long and few rivals are"><small>Days live</small><i className="gapdot" /><b>Your gap</b>{DOTS.map(([x, y]) => <i key={x} style={{ left: `${x}%`, top: `${y}%` }} />)}<small>Rivals doing it</small></div><p className="most">Most AI tools ask you what to make.</p></article>
        <article className="t2"><h2>Made</h2><h3>Built from your facts, in your customer’s language.</h3><p>Each ad borrows <b>a structure that has already lasted</b>, then fills it with your product, your proof and your price.</p>
          <div className="viz parts"><img src="/ads/uncle.webp" alt="Made-up spice ad with a smiling uncle" width={480} height={600} /><ul><li>Hook</li><li>Person</li><li>Offer</li><li>Button</li></ul></div><p className="most">Most tools translate an English line.</p></article>
        <article className="t3"><h2>Fatafat</h2><h3>One good idea becomes a full set of files.</h3><p>Approve an idea once and take it <b>into every size and language</b>, with captions and headlines in the same folder.</p>
          <div className="viz grow" role="img" aria-label="One idea, four sizes, ten languages, forty files"><small>Files from one idea</small>{[["1", "Idea", 8], ["4", "Sizes", 22], ["10", "Languages", 46], ["40", "Files", 100]].map(([n, l, h]) => <div key={l}><b>{n}</b><i style={{ height: `${h}%` }} /><span>{l}</span></div>)}</div><p className="most">Most tools stop at one picture.</p></article></div>
      <p className="seehow" aria-hidden>See how<svg viewBox="0 0 16 16"><path d="m4 6 4 4 4-4" /></svg></p></div>
    </section>

    <How />
    <section className="marquee" aria-label="Languages"><div>{[0, 1].map((k) => <ul key={k} aria-hidden={k > 0}>{TONGUES.map((t) => <li key={t}>{t}</li>)}</ul>)}</div></section>

    <section className="talk"><p className="pillnote"><i />Every idea points to <b>the ad it came from</b></p><Words text="Ask for ads like you’d ask a friend. Get them like a pro." /><Chat /></section>
    <Ring />
    <Eras />

    <section className="wallphoto" suppressHydrationWarning data-scene="view"><div><p>Your idea<br />deserves<br />this wall</p></div></section>
    <section className="notes"><Orb>Straight answers</Orb><Words text="Ask us the awkward questions first." />
      <div className="cols" suppressHydrationWarning data-scene="view">{NOTES.map((c, i) => <div key={i}>{c.map(([q, a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div>)}</div></section>
    <News /><Prices /><Receipts />

    <section className="promise"><article><Orb>Our promise</Orb><h2>Dear founder,</h2><p>You didn’t start a brand to resize the same picture four times, or to stay up reading a rival’s ads and guessing which one pays.</p><p>So we built something that reads them for you. It finds the ones that lasted, works out why, and helps you answer with ads of your own, in the language your customer speaks at home.</p><p>We’re new, which is why you won’t find a wall of logos here. Send us your brand and judge us on the three ads we send back.</p><Link href="/about">Read more →</Link><p className="hand">See you soon,</p><footer><i aria-hidden>F</i><span className="hand">The Fatafad team</span></footer></article></section>

    <section className="tunnel"><div>{["roof", "floor"].map((k) => <div key={k} className={k} aria-hidden><div>{Array.from({ length: 50 }, (_, i) => <img key={i} src={`/ads/s/${ADS[((i % 25) * 5 + (k === "roof" ? 0 : 11)) % ADS.length][0]}.webp`} alt="" width={320} height={400} loading="lazy" />)}</div></div>)}<h2>Go have <span>the next idea.</span></h2><Tile href="/contact">Get 3 free ads</Tile></div></section>
  </>;
}
