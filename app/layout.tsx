import type { Metadata, Viewport } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getSearchIndex, getSite } from "@/lib/content";
import { SITE_URL, meta, orgJsonLd } from "@/lib/seo";
import { SmoothScroll } from "@/components/motion";
import { HashRedirect } from "@/components/interactive";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    ...meta({ description: site.description, path: "/" }),
    metadataBase: new URL(SITE_URL),
    title: { default: site.title, template: `%s | ${site.shortName} Islamabad` },
    applicationName: site.name,
    keywords: site.keywords,
    authors: [{ name: site.name, url: SITE_URL }],
    icons: { icon: site.logos.favicon, apple: site.logos.favicon },
    formatDetection: { telephone: true, email: true, address: true },
  };
}

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const merriweather = Merriweather({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-merriweather", display: "swap" });

export const viewport: Viewport = { themeColor: "#0c2340" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [site, searchIndex] = await Promise.all([getSite(), getSearchIndex()]);
  return (
    <html lang="en-PK" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="antialiased">
        <JsonLd data={orgJsonLd()} />
        <SmoothScroll />
        <HashRedirect />
        <Header site={site} searchIndex={searchIndex} />
        <main>{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
