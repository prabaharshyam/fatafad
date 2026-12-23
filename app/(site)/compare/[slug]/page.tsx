import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, Head } from "@/components/site/bits";
import { COMPARES } from "@/lib/pages";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => COMPARES.map(({ slug }) => ({ slug }));
const find = async ({ params }: P) => { const { slug } = await params; return COMPARES.find((t) => t.slug === slug) ?? notFound(); };
export async function generateMetadata(p: P): Promise<Metadata> { const t = await find(p); return { title: t.title, description: t.lead }; }
export default async function Page(p: P) {
  const t = await find(p), list = (l: string[]) => <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>;
  return <><Head title={t.title}><p>{t.lead}</p></Head><section className="band"><div className="duel"><div data-rise><h2>Choose {t.name} if</h2>{list(t.them)}</div><div data-rise><h2>Choose Fatafad if</h2>{list(t.us)}</div></div><h2>Or use both</h2><p className="lead">{t.both}</p>
    <h2>More comparisons</h2><p className="links">{COMPARES.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} href={`/compare/${x.slug}`}>{x.title}</Link>)}</p></section><Cta /></>;
}
