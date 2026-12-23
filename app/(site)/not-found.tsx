import Link from "next/link";
import { Head } from "@/components/site/bits";
export default function NotFound() { return <Head title="We can’t find that page"><p>The link may be old, or there may be a typo in the address.</p><Link className="btn" href="/">Back to the home page</Link></Head>; }
