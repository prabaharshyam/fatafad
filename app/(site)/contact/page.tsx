import type { Metadata } from "next";
import { LeadForm } from "@/components/site/lead";
export const metadata: Metadata = { title: "Get three free ads", description: "Tell us your brand and we’ll send back three ads." };
const mail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export default function Page() { return <section className="band contact"><div className="split"><div><h1>Get three ads made for your brand, free</h1><p>Tell us who you are and who you’re up against. We’ll look at your rivals’ longest-running ads and send you three we’d make for you.</p><ol><li>We read your rivals’ ads.</li><li>We may ask you a question or two about your product.</li><li>You get three finished ads to use however you like.</li></ol>{mail && <p>Or write to <a href={`mailto:${mail}`}>{mail}</a>.</p>}</div><LeadForm /></div></section>; }
