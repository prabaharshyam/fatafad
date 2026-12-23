import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Head } from "@/components/site/bits";
import { Library } from "@/components/site/library";
export const metadata: Metadata = { title: "Ad formats", description: "Thirty-six ad structures for Indian brands, with an example line for each." };
export default function Page() { return <><Head title="36 ad formats to fill with your own facts"><p>The lines are examples to start you off. Swap in what’s true about your product.</p></Head><section className="band"><Library /><p className="after">Want these filled in for your brand? <Link href="/contact">Get 3 free ads</Link>.</p></section><Cta /></>; }
