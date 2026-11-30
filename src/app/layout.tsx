import type { Metadata, Viewport } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nosheen-fatima.vercel.app"),
  title: {
    default: "Nosheen Fatima | Full-Stack Developer & AI Engineer",
    template: `%s | ${site.name}`,
  },
  description: "Portfolio of Nosheen Fatima, a full-stack developer and AI engineer from Islamabad, Pakistan.",
  keywords: [
    "Full-Stack Developer",
    "AI Engineer",
    "LLM",
    "RAG",
    "Multi-Agent Systems",
    "LangChain",
    "LangGraph",
    "Nosheen Fatima",
    "Machine Learning",
    "Full Stack Developer",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    title: "Nosheen Fatima | Full-Stack Developer & AI Engineer",
    description: "Portfolio of Nosheen Fatima, a full-stack developer and AI engineer from Islamabad, Pakistan.",
    siteName: `${site.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nosheen Fatima | Full-Stack Developer & AI Engineer",
    description: "Portfolio of Nosheen Fatima, a full-stack developer and AI engineer from Islamabad, Pakistan.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070A0F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body>
        {/* Fixed dark ambient backdrop */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-void">
          <div className="absolute right-0 top-0 h-96 w-96 bg-dots [background-size:26px_26px] opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
          <div className="absolute bottom-0 left-0 h-96 w-96 bg-dots [background-size:26px_26px] opacity-20 [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_65%)]" />
        </div>
        <ScrollProgress />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
