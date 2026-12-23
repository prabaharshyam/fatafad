import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Head } from "@/components/site/bits";
import { Library } from "@/components/site/library";
export const metadata: Metadata = { title: "Ad formats", description: "Thirty-six ad structures for Indian brands, with an example line for each." };
export default function Page() { return <><Head title="Thirty-six ways to say it."><p>Pick a structure, then fill it with your own facts. The lines are examples to start you off.</p></Head><section className="band"><Library /><p className="mid">Want these filled in for your brand? <Link href="/contact">Get 3 free ads</Link>.</p></section><Cta /></>; }
