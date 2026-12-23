import type { Metadata, Viewport } from "next";
import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/anek-devanagari";
import "@fontsource-variable/anek-tamil";
import "@fontsource-variable/anek-bangla";
import "@fontsource-variable/anek-telugu";
import "@fontsource-variable/anek-gujarati";
import "@fontsource-variable/anek-kannada";
import "@fontsource-variable/anek-malayalam";
import "./site.css";
import "./skin.css";
import { Footer, Header } from "@/components/site/bits";
import { Motion, motionScript } from "@/components/site/motion";
import { SITE } from "@/lib/site";

const description = "Learn from the ads your rivals keep running, then make short clips and image ads for your brand in ten languages.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Fatafad: make ads that last", template: "%s | Fatafad" },
  description,
  openGraph: { siteName: "Fatafad", locale: "en_IN", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#e9eaec" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: motionScript }} /></head>
      <body data-site><a className="skip" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /><Motion /></body></html>
  );
}
