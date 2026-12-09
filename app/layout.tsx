import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getCollection, getSearchIndex, getSite } from "@/lib/content";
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
    icons: { icon: site.logos.favicon, apple: site.logos.appleIcon },
    formatDetection: { telephone: true, email: true, address: true },
  };
}

export const viewport: Viewport = { themeColor: "#0b4a7d" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [site, searchIndex, programs] = await Promise.all([getSite(), getSearchIndex(), getCollection("programs")]);
  // Only what the Study panel shows, so the client bundle stays small
  const studyPrograms = programs.map((p) => ({ slug: p.slug, shortTitle: p.shortTitle, discipline: p.discipline, duration: p.duration, seats: p.seats, image: p.image, href: p.href }));
  return (
    <html lang="en-PK">
      <body className="antialiased">
        <JsonLd data={orgJsonLd()} />
        <SmoothScroll />
        <HashRedirect />
        <Header site={site} searchIndex={searchIndex} programs={studyPrograms} />
        <main>{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
