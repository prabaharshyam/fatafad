import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Faq, Head } from "@/components/site/bits";
import { ADS } from "@/lib/site";
import { Poster } from "@/components/site/bits";
export const metadata: Metadata = { title: "For agencies and large teams", description: "Make weekly ads for every client, with the evidence behind each idea." };
export default function Page() { return <><Head title="Every client wants new ads on Monday."><p>Bring the evidence, not only the opinion. Fatafad gives your team rival research, briefs and finished ads for five brands or more.</p><div className="row"><Link className="btn dark" href="/contact?plan=Agency">Talk to us</Link><Link className="btn line" href="/pricing">See pricing</Link></div></Head>
  <section className="band"><div className="shelf">{ADS.slice(1, 6).map((a) => <div key={a.brand} data-rise><Poster ad={a} /></div>)}</div>
  <div className="cols3"><div><h2>Win the pitch</h2><p>Walk in with the client’s five rivals already taken apart, and three ads that answer them.</p></div><div><h2>Keep up the pace</h2><p>300 finished image ads a month across five brands, each in the languages that client sells in.</p></div><div><h2>Defend the idea</h2><p>Every idea shows the ads behind it, so feedback starts from evidence.</p></div></div></section>
  <section className="band mist"><h2>Questions from agencies</h2><Faq items={[["Can clients approve ads in Fatafad?", "Approval links are coming next. Today you share the download folder."], ["Do you have an API or a white-label version?", "Not yet. Tell us what you’d use it for and we’ll plan with you."], ["Will you go to our clients directly?", "We won’t use your client list to sell to them."], ["We need more than 300 ads.", "Tell us the number of brands and languages, and we’ll quote a monthly price."]]} /></section><Cta title="Show us one client. We’ll show you three ads." /></>; }
