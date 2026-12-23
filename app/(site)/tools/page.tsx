import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Head } from "@/components/site/bits";
import { TOOLS } from "@/lib/tools";
export const metadata: Metadata = { title: "Free ad tools", description: "Free tools for Indian advertisers: ROAS after returns, safe zones, claims, ad fatigue and more." };
export default function Page() { return <><Head title="Free tools for people who run ads"><p>You don’t need to sign up, and what you type stays in your browser.</p></Head><section className="band"><ul className="tool-list">{TOOLS.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`}><h2>{t.name}</h2><p>{t.short}</p></Link></li>)}</ul></section><Cta /></>; }
