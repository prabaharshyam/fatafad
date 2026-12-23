import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta, Head } from "@/components/site/bits";
import { ERAS } from "@/lib/site";
export const metadata: Metadata = { title: "About", description: "Why Fatafad exists and how we work." };
export default function Page() { return <><Head title="Fatafat, with an ad in it"><p>Fatafat is what people across India say when they want something done now.</p></Head>
  <section className="band prose"><h2>What we believe</h2><p>A small brand in Madurai or Meerut should have the same evidence as a big one in Mumbai. The ads that work are already on public view. Reading them takes hours, and turning them into something new takes longer. Software can do most of that.</p><p>People are still better at the part that matters most: knowing what’s true about the product, and what would make a neighbour smile. So you decide, and Fatafad does the running around.</p>
  <h2>How we work</h2><ul><li>We study how a rival’s ad is built, and never reuse its words, characters or pictures.</li><li>We show how many days an ad has run and how many copies are live, because that’s public. We don’t guess sales.</li><li>Every language gets its own first draft.</li><li>We count an order once it has stayed delivered.</li><li>We list every claim so you can check it before the ad runs.</li></ul>
  <h2>Where we are</h2><p>We’re at the start, working with our first few brands. If you’d like to be one of them, <Link href="/contact">say hello</Link>.</p></section>
  <section className="band wash"><h2>How ads in India got here</h2><div className="past">{ERAS.map((e) => <article key={e.when}><Image src={`/scene/${e.img}.webp`} alt="" width={1200} height={750} sizes="(max-width: 760px) 92vw, 60vw" /><div><p>{e.when}</p><h3>{e.title}</h3><p>{e.text}</p></div></article>)}</div></section><Cta /></>; }
