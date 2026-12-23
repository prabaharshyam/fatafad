import type { Metadata } from "next";
import Link from "next/link";
import { Head } from "@/components/site/bits";
import Layout from "./(site)/layout";
export const metadata: Metadata = { title: "Page not found | Fatafad", robots: { index: false } };
export default function NotFound() { return <Layout><Head title="This parcel went missing."><p>We couldn’t find that page.</p><Link className="btn dark" href="/">Back to the home page</Link></Head></Layout>; }
