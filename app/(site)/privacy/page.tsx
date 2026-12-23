import type { Metadata } from "next";
import Link from "next/link";
import { Head } from "@/components/site/bits";
export const metadata: Metadata = { title: "Privacy" };
export default function Page() { return <><Head title="Privacy"><p>Last updated 23 December 2026</p></Head><section className="band prose">
  <h2>On this website</h2><p>We don’t use advertising or tracking cookies. If you turn animation on or off, that choice is saved in your browser.</p>
  <h2>In the free tools</h2><p>Pictures and text you put into the free tools stay in your browser. They aren’t sent to us.</p>
  <h2>When you contact us</h2><p>We receive what you type in the form: your name, brand, contact details and anything else you add. We use it to reply to you and to prepare your free ads. We don’t sell it.</p>
  <h2>In the Fatafad app</h2><p>Your project is saved in your own browser. To read ads, write copy and make pictures, the app sends the text and images you add to our AI provider, OpenAI. If you look up Google ads by brand name, that name goes to a search service, SerpApi. Don’t add personal information about your customers.</p>
  <h2>Your choices</h2><p>You can ask to see, correct or delete what we hold about you, or withdraw your consent, through our <Link href="/contact">contact page</Link>.</p></section></>; }
