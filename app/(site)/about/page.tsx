import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Head } from "@/components/site/bits";
export const metadata: Metadata = { title: "About", description: "Why Fatafad exists and how we work." };
export default function Page() { return <><Head title="Fatafat, plus ad."><p>Fatafat is what you say across India when you want it done now. We added an ad.</p></Head>
  <section className="band prose"><h2>What we believe</h2><p>A small brand in Madurai or Meerut should have the same evidence as a big one in Mumbai. The ads that work are already on public view. Reading them is slow, and turning them into something new is slower. Software is good at both.</p><p>People are still better at the part that matters most: knowing what’s true about the product, and what would make a neighbour smile. So you decide, and Fatafad does the running around.</p>
  <h2>How we work</h2><ul><li><b>Learn, don’t lift.</b> We study structure. We don’t reuse a rival’s words, characters or pictures.</li><li><b>Say what we know.</b> We show days and copies, because that’s public. We don’t guess a rival’s sales.</li><li><b>Write in the language.</b> Each one gets its own first draft.</li><li><b>Count what stays delivered.</b> An order that comes back isn’t a win.</li><li><b>Prove it or drop it.</b> Every claim is listed for you to check.</li></ul>
  <h2>Where we are</h2><p>We’re at the start, working with our first few brands. If you’d like to be one of them, <Link href="/contact">say hello</Link>.</p></section><Cta /></>; }
