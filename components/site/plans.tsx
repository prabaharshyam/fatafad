import Link from "next/link";
import { PLANS } from "@/lib/site";
export const Plans = () => <><div className="plans">{PLANS.map((p) => <article key={p.name}><div><h3>{p.name}</h3><p>{p.who}</p></div><ul>{p.list.map((l) => <li key={l}>{l}</li>)}</ul><div className="price"><strong>{p.price}</strong><small>{p.per}</small><Link className="btn" href={`/contact?plan=${encodeURIComponent(p.name)}`}>{p.cta}</Link></div></article>)}</div>
  <p className="after">Need more than five brands or 300 ads? <Link href="/agencies">Talk to us about a larger plan</Link>.</p></>;
