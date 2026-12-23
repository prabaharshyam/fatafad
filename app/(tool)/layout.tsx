import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/lora";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/anek-devanagari";
import "@fontsource-variable/anek-tamil";
import "@fontsource-variable/anek-bangla";
import "@fontsource-variable/anek-telugu";
import "@fontsource-variable/anek-gujarati";
import "@fontsource-variable/anek-kannada";
import "@fontsource-variable/anek-malayalam";
import "./tool.css";

export const metadata: Metadata = {
  title: "Fatafad app",
  robots: { index: false },
  description: "Learn from ads that last, then make your own in ten Indian languages.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
