import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, Faq, Head } from "@/components/site/bits";
import { Tool } from "@/components/site/tools";
import { TOOLS } from "@/lib/tools";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => TOOLS.map(({ slug }) => ({ slug }));
const find = async ({ params }: P) => { const { slug } = await params; return TOOLS.find((t) => t.slug === slug) ?? notFound(); };
export async function generateMetadata(p: P): Promise<Metadata> { const t = await find(p); return { title: t.name, description: t.short }; }
export default async function Page(p: P) {
  const t = await find(p);
  return <><Head title={t.name}><p>{t.intro}</p></Head><section className="band tight"><Tool slug={t.slug} /></section>
    <section className="band mist"><div className="split"><div><h2>How to use it</h2><ol>{t.how.map((h) => <li key={h}>{h}</li>)}</ol></div><div><h2>Questions</h2><Faq items={t.faq} /></div></div>
      <h2>More free tools</h2><p className="links">{TOOLS.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} href={`/tools/${x.slug}`}>{x.name}</Link>)}</p></section><Cta /></>;
}
