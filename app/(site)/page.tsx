import Link from "next/link";
import { Days } from "@/components/home/days";
import { Deck } from "@/components/home/deck";
import { Hero } from "@/components/home/hero";
import { Price, Tongues, Yours } from "@/components/home/more";
import { Prompt } from "@/components/home/prompt";
import { Tour } from "@/components/home/tour";
import { Seen } from "@/components/home/ui";
import { Faq } from "@/components/site/bits";
import { POSTS } from "@/lib/pages";
import "./home.css";

const SAY = "Good ads were never the problem. Finding out which ones are good was. The evidence has been sitting in public ad libraries for years, and almost nobody has time to read it. So we built something that does.";
const COLS = ["Fatafad", "AI chatbot", "Design tool", "Agency"];
const TABLE = [["Starts from ads that lasted", "Yes", "Partly", "No", "Often"], ["Short clips", "Yes", "No", "You build", "Extra"], ["Every size", "Yes", "No", "You resize", "Yes"], ["Ten languages", "Yes", "Drafts", "No", "Extra"], ["Checks your claims", "Yes", "If asked", "No", "Usually"], ["Runs your ad account", "Not yet", "No", "No", "Yes"], ["You pay", "From ₹4,999 a month", "A subscription", "A subscription", "Ask for a quote"]];
const ASKED: [string, string][] = [["Do you copy my rivals’ ads?", "No. We study how an ad is built, then write a new one from your facts. Shared wording gets flagged before you approve."], ["How do you know an ad is winning?", "Nobody outside the brand knows for sure. We go by days live and copies running, because brands rarely keep paying for ads that lose money."], ["Who are the people in the clips?", "They’re made with AI, and every clip says so."], ["Will you post to my Meta account?", "Not yet. You download a named folder and upload it. Direct launch is being built."], ["Can I use my own product photo?", "Yes, and you should. The picture gets built around your real product."], ["What if I hate all three free ads?", "Then you’ve spent nothing. Tell us why, so we get better at it."]];

export default function Home() {
  const words = SAY.split(" ");
  return <>
    <Hero /><Days /><Tour /><Tongues /><Prompt /><Deck />
    <section className="saying" suppressHydrationWarning data-scene><div className="stick"><p>{words.map((w, i) => <span key={i} style={{ "--i": i / words.length } as React.CSSProperties}>{w} </span>)}</p></div></section>
    <section className="versus"><h2>What you’d be choosing between</h2><Seen className="scroller"><table><thead><tr><th><span className="sr">What you get</span></th>{COLS.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{TABLE.map(([r, ...v]) => <tr key={r}><th scope="row">{r}</th>{v.map((x, i) => <td key={i} className={x === "Yes" ? "y" : x === "No" ? "n" : ""}>{x}</td>)}</tr>)}</tbody></table></Seen></section>
    <Price />
    <section className="reads"><h2>Worth four minutes</h2><ul>{POSTS.map((p, i) => <li key={p.slug}><Link href={`/guides/${p.slug}`}><b>{p.title}</b><small>{p.mins} minutes</small><img src={`/ads/s/${["missing", "receipt", "uncle", "tamil", "jhumka", "rain"][i % 6]}.webp`} alt="" width={320} height={400} loading="lazy" /></Link></li>)}</ul></section>
    <section className="asked"><h2>Before you ask</h2><Faq items={ASKED} /></section>
    <Yours />
  </>;
}
