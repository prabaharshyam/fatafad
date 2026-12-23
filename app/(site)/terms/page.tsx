import type { Metadata } from "next";
import { Head } from "@/components/site/bits";
export const metadata: Metadata = { title: "Terms" };
export default function Page() { return <><Head title="Terms"><p>Last updated 23 December 2026</p></Head><section className="band prose">
  <h2>What Fatafad does</h2><p>Fatafad helps you study public ads and make your own. Scores and suggestions are guidance. We don’t promise any level of sales or results.</p>
  <h2>Your part</h2><p>Give us facts that are true and material you have the right to use. Check each ad before you run it, including its claims, its language and how your product looks. You’re responsible for the ads you publish and for following advertising law and platform rules.</p>
  <h2>Other people’s work</h2><p>Use rival ads for research. Don’t use Fatafad to copy another brand’s wording, characters, logos or look, or to mislead people about who you are.</p>
  <h2>Who owns the ads</h2><p>As between you and us, the ads made for your brand are yours. AI can produce similar results for other people, so we can’t promise that every element is unique.</p>
  <h2>AI pictures</h2><p>Some pictures are made with AI. Where the law or a platform asks for a label, you need to add it.</p>
  <h2>Paying and stopping</h2><p>Plans are monthly, plus GST. You can stop before the next month begins and keep everything you’ve downloaded.</p></section></>; }
