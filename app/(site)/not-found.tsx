import Link from "next/link";
import { Head } from "@/components/site/bits";
export default function NotFound() { return <Head title="This parcel went missing."><p>We couldn’t find that page.</p><Link className="btn dark" href="/">Back to the home page</Link></Head>; }
