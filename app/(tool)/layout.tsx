import type { Metadata } from "next";
import "@fontsource/hind/400.css";
import "@fontsource/hind/500.css";
import "@fontsource/hind/600.css";
import "@fontsource/baloo-2/600.css";
import "@fontsource/baloo-2/800.css";
import "@fontsource/baloo-thambi-2/600.css";
import "@fontsource/baloo-thambi-2/800.css";
import "@fontsource/baloo-tammudu-2/600.css";
import "@fontsource/baloo-tammudu-2/800.css";
import "@fontsource/baloo-tamma-2/600.css";
import "@fontsource/baloo-tamma-2/800.css";
import "@fontsource/baloo-chettan-2/600.css";
import "@fontsource/baloo-chettan-2/800.css";
import "@fontsource/baloo-da-2/600.css";
import "@fontsource/baloo-da-2/800.css";
import "@fontsource/baloo-bhai-2/600.css";
import "@fontsource/baloo-bhai-2/800.css";
import "./tool.css";

export const metadata: Metadata = {
  title: "Fatafad app",
  robots: { index: false },
  description: "See which rival ads keep running, then make your own in ten Indian languages.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
