import Link from "next/link";
import { PLANS } from "@/lib/site";
export const Plans = () => <><div className="plans">{PLANS.map((p) => <article key={p.name} className={p.hot ? "hot" : ""} data-rise><h3>{p.name}</h3><p>{p.who}</p><strong>{p.price}</strong><small>{p.per}</small><Link className={p.hot ? "btn light" : "btn"} href={`/contact?plan=${encodeURIComponent(p.name)}`}>{p.cta}</Link><ul>{p.list.map((l) => <li key={l}>{l}</li>)}</ul></article>)}</div>
  <p className="mid">Need more than five brands or 300 ads? <Link href="/agencies">Talk to us about a larger plan</Link>.</p></>;
