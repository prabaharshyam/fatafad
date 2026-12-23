import type { Metadata } from "next";
import { ClipView } from "@/components/clip";
import { byId } from "@/lib/templates";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/site/bits";
import { INDUSTRIES } from "@/lib/pages";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => INDUSTRIES.map(({ slug }) => ({ slug }));
const find = async ({ params }: P) => { const { slug } = await params; return INDUSTRIES.find((t) => t.slug === slug) ?? notFound(); };
export async function generateMetadata(p: P): Promise<Metadata> { const t = await find(p); return { title: `Ads for ${t.name.toLowerCase()} brands`, description: t.pain }; }
export default async function Page(p: P) {
  const t = await find(p);
  return <><section className="photo-head"><div><h1>Ads for {t.name.toLowerCase()} brands</h1><p>{t.pain}</p><Link className="btn" href="/contact">Get 3 free ads</Link></div><div className="phone"><ClipView d={byId(t.img)} label={`Example clip: ${byId(t.img).lines[0]}`} /></div></section>
    <section className="band"><div className="split"><div><h2>What to look for in rival ads</h2><ul>{t.watch.map((w) => <li key={w}>{w}</li>)}</ul></div><div><h2>Before you publish</h2><p>{t.care}</p><h3>Which language first?</h3><p>{t.lang}</p></div></div></section>
    <section className="band mist"><h2>Three formats to try first</h2><div className="ideas">{t.ideas.map(([n, x]) => <article key={n} data-rise><h3>{n}</h3><p>{x}</p></article>)}</div><p className="mid"><Link href="/formats">See all the formats</Link></p>
      <h2>Other categories</h2><p className="links">{INDUSTRIES.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} href={`/for/${x.slug}`}>{x.name}</Link>)}</p></section><Cta /></>;
}
