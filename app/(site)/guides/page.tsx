import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta, Head } from "@/components/site/bits";
import { POSTS } from "@/lib/pages";
export const metadata: Metadata = { title: "Guides", description: "Short, practical guides to better ads in India." };
export default function Page() { return <><Head title="Short guides to better ads."><p>Four minutes each, at most.</p></Head><section className="band"><ul className="posts">{POSTS.map((p) => <li key={p.slug} data-rise><Link href={`/guides/${p.slug}`}><Image src={`/${p.img[0] === "e" ? "scene" : "p"}/${p.img}.webp`} alt="" width={720} height={900} sizes="(max-width: 700px) 90vw, 380px" /><h2>{p.title}</h2><p>{p.about}</p><small>{p.mins} minute read</small></Link></li>)}</ul></section><Cta /></>; }
