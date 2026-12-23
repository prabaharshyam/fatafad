import type { Metadata } from "next";
import Link from "next/link";
import { Head } from "@/components/site/bits";
import Layout from "./(site)/layout";
export const metadata: Metadata = { title: "Page not found | Fatafad", robots: { index: false } };
export default function NotFound() { return <Layout><Head title="We can’t find that page"><p>The link may be old, or there may be a typo in the address.</p><Link className="btn" href="/">Back to the home page</Link></Head></Layout>; }
