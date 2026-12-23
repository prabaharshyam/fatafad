import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Faq, Head } from "@/components/site/bits";
import { Better } from "@/components/site/demos";
import Image from "next/image";
export const metadata: Metadata = { title: "How it works", description: "From a rival’s ad to your own finished ads in five steps." };
const STEPS = [
  ["Add your brand", "Tell us what you sell, to whom, your offer and what you can prove. Add a product photo if you have one. This is the only source of facts for your ads, so nothing gets invented.", "saree"],
  ["Collect rival ads", "Open Meta’s Ad Library or Google’s Ads Transparency Center from inside Fatafad and add screenshots. We read the text, the dates and how many copies are live.", "feed"],
  ["X-ray them", "Each ad gets a type, hook, offer, call to action and claim risk, plus a staying-power score from its age and copies. Then you see which types lasted, and which nobody is using.", "makhana"],
  ["Get a brief and ads", "Four ideas, each with its reason and the ads that inspired it. Pick the ones you like and the languages you need. We write and design the ads.", "kaapi"],
  ["Check and deliver", "Edit any word. Every ad is checked for copied lines, rival names and risky claims. Approve, then download four sizes with captions and headlines.", "now"],
];
export default function Page() { return <>
  <Head title="From their ad to yours, in five steps."><p>You stay in charge. Nothing is finished until you approve it.</p></Head>
  <section className="steps">{STEPS.map(([t, x, i], n) => <article key={t} data-scene="view"><div><h2>{t}</h2><p>{x}</p></div><div className="pane"><Image src={`/p/${i}.webp`} alt="" width={720} height={900} priority={!n} sizes="(max-width: 800px) 90vw, 480px" /></div></article>)}</section>
  <section className="band mist"><h2>Try it on a rival’s ad</h2><p className="lead">The brands are made up, but the new ads really came out of the Fatafad app.</p><Better /></section>
  <section className="band"><h2>What works today, and what’s coming</h2><div className="now-next"><div><h3>Works today</h3><ul><li>Reading rival ads from screenshots</li><li>Ad X-ray and staying-power score</li><li>Briefs with evidence</li><li>Image ads in ten languages and four sizes</li><li>Claim and copycat checks</li><li>Download folder with captions</li></ul></div><div><h3>Coming next</h3><ul><li>Launching to Meta after you approve</li><li>Reading your own results and orders</li><li>A weekly note on what your rivals changed</li><li>Client approval links</li><li>Video</li></ul></div></div><p className="mid"><Link href="/pricing">See pricing</Link></p></section>
  <section className="band mist"><h2>Good to know</h2><Faq items={[["How long does one set take?", "In our tests the brief took about 20 seconds and a batch of ads about 30. Choosing and editing takes longer, and it should."], ["Who owns the ads?", "You do, as between you and us. Check any claim before you run it, because the advertiser is responsible for what it says."], ["Can I use my own product photo?", "Yes. Add one and the picture is built around your real product. Always compare the result with the real thing before you approve it."]]} /></section><Cta /></>; }
