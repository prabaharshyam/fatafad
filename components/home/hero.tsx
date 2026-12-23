import Link from "next/link";
import { Go, Lean } from "./ui";

/** Five layers of one ad, and the same five layers rebuilt for another brand. */
const LAYERS = ["Colour", "Face", "First line", "Proof", "Offer"];
const A = [null, <img key="p" src="/hero/dog.webp" alt="" width={719} height={1077} fetchPriority="high" />, <p key="h">He reads<br />the label<br />now.</p>, <ul key="u"><li>Chicken <i>62%</i></li><li>Rice <i>20%</i></li><li>Pumpkin <i>12%</i></li></ul>, <b key="b">Trial bag, ₹199</b>];
const B = [null, <img key="p" src="/hero/nani.webp" alt="" width={720} height={1080} />, <p key="h">She reads<br />the label<br />too.</p>, <ul key="u"><li>Chilli <i>71%</i></li><li>Garlic <i>18%</i></li><li>Salt <i>4%</i></li></ul>, <b key="b">Chilli crisp, ₹249</b>];

export function Hero() {
  return (
    <section className="hero" suppressHydrationWarning data-scene><div className="stick">
      <div className="says">
        <div className="say s1"><h1>Some ads last. Make yours one of them.</h1><p>Fatafad finds the ads your rivals can’t stop running, works out why they last, and makes you new ones.</p><div className="row"><Go href="/contact">Get 3 free ads</Go><Link className="quiet" href="#days">See how it works</Link></div></div>
        <div className="say s2"><h2>Take one apart.</h2><p>An ad that keeps running is doing five small jobs at once. We read each one: the colour, the face, the first line, the proof and the offer.</p></div>
        <div className="say s3"><h2>Rebuild it as yours.</h2><p>We keep how it’s built and leave everything else behind. Your product, your facts, your words. A new ad that nobody could mistake for theirs.</p></div>
      </div>
      <Lean className="object"><div className="ad3" role="img" aria-label="An example dog food ad comes apart into five layers, then comes back together as a chilli crisp ad with the same structure">
        {LAYERS.map((l, k) => <div key={l} className={`lay l${k}`} style={{ "--k": k } as React.CSSProperties}><div className="face a">{A[k]}</div><div className="face b">{B[k]}</div><small>{l}</small></div>)}</div><i className="floor" /></Lean>
      <p className="scrollon" aria-hidden><i />Scroll to take it apart</p>
    </div></section>);
}
