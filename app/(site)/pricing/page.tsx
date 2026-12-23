import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Faq, Head } from "@/components/site/bits";
import { Plans } from "@/components/site/plans";
export const metadata: Metadata = { title: "Pricing", description: "Fatafad plans from ₹4,999 a month." };
export default function Page() { return <><Head title="What Fatafad costs"><p>We make your first three ads free. If you like them, pick a plan.</p></Head><section className="band"><h2 className="sr">Plans</h2><Plans /></section>
  <section className="band wash"><h2>What’s in an ad?</h2><p className="lead">One idea in one language counts as one ad. It comes in four sizes with its caption, headline and description. Changing words or layout doesn’t count again.</p>
  <Faq items={[["Is there a free trial?", "We make three ads for your brand first, free. If you like them, choose a plan."], ["Do you add GST?", "Yes, GST is added to the prices shown."], ["How do I pay?", "We’ll sort out payment with you directly while we bring on our first customers."], ["Can I cancel?", "Yes. Plans run month to month. You keep every ad you’ve downloaded."], ["Does this include my ad spend?", "No. You pay Meta and Google directly, as you do now."]]} /><p className="after"><Link href="/compare/agencies">Compare with an agency</Link></p></section><Cta /></>; }
