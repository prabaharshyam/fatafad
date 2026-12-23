import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, Head } from "@/components/site/bits";
import { POSTS } from "@/lib/pages";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));
const find = async ({ params }: P) => { const { slug } = await params; return POSTS.find((t) => t.slug === slug) ?? notFound(); };
export async function generateMetadata(p: P): Promise<Metadata> { const t = await find(p); return { title: t.title, description: t.about, openGraph: { type: "article" } }; }
export default async function Page(p: P) {
  const t = await find(p);
  return <><Head title={t.title}><p>{t.about}</p></Head><article className="band prose">{t.body.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map((x) => <p key={x}>{x}</p>)}</section>)}</article>
    <section className="band mist"><h2>Read next</h2><p className="links">{POSTS.filter((x) => x.slug !== t.slug).map((x) => <Link key={x.slug} href={`/guides/${x.slug}`}>{x.title}</Link>)}</p></section><Cta /></>;
}
