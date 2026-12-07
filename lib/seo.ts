/**
 * Metadata + JSON-LD helpers. Every page builds its <head> through `meta()` and its
 * structured data through the builders below, so URLs and organisation details stay in one place.
 */
import type { Metadata } from "next";
import data from "@/content/site.json";

const site = data.site;
export const SITE_URL = site.url.replace(/\/$/, "");
export const abs = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);
const OG_IMAGE = "/media/pmci/gallery/pmci-01-campus-academic-blocks.jpeg";

const clip = (s: string, n = 160) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…`);

export function meta({
  title,
  description,
  path,
  image,
  type = "website",
  absoluteTitle,
}: {
  title?: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  absoluteTitle?: boolean;
}): Metadata {
  const url = abs(path);
  const img = abs(image ?? OG_IMAGE);
  const desc = clip(description);
  const fullTitle = title ? (absoluteTitle ? title : `${title} | ${site.shortName} Islamabad`) : site.title;
  return {
    title: title ? (absoluteTitle ? { absolute: title } : title) : { absolute: site.title },
    description: desc,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description: desc, url, siteName: site.name, type, locale: "en_PK", images: [{ url: img }] },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [img] },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

export function orgJsonLd() {
  const c = site.contact;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["CollegeOrUniversity", "EducationalOrganization", "Organization"],
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        alternateName: site.alternateNames,
        url: SITE_URL,
        logo: abs(site.logos.crest),
        image: abs(OG_IMAGE),
        description: site.description,
        email: c.email,
        telephone: c.phoneIntl,
        address: {
          "@type": "PostalAddress",
          streetAddress: c.street,
          addressLocality: c.locality,
          addressRegion: c.region,
          postalCode: c.postalCode,
          addressCountry: c.country,
        },
        hasMap: c.mapUrl,
        parentOrganization: { "@type": "Organization", name: site.parentOrg },
        memberOf: { "@type": "CollegeOrUniversity", name: site.affiliation },
        founder: { "@type": "Person", name: site.founder },
        contactPoint: c.phones.map((p) => ({ "@type": "ContactPoint", contactType: p.label, telephone: `+92-${p.value.replace(/^0/, "")}`, areaServed: "PK" })),
        sameAs: [c.lms],
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: site.name, publisher: { "@id": ORG_ID }, inLanguage: "en" },
    ],
  };
}

export const orgRef = { "@id": ORG_ID };

export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href) })),
  };
}

export function faqJsonLd(items: { q: string; a?: string; list?: string[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: [it.a, ...(it.list ?? [])].filter(Boolean).join(" ") },
    })),
  };
}

export function personJsonLd(p: { name: string; jobTitle: string; image?: string; path: string; description?: string; knowsAbout?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    jobTitle: p.jobTitle,
    url: abs(p.path),
    ...(p.image ? { image: abs(p.image) } : {}),
    ...(p.description ? { description: p.description } : {}),
    ...(p.knowsAbout ? { knowsAbout: p.knowsAbout } : {}),
    worksFor: orgRef,
  };
}

export function hospitalJsonLd(p: { name: string; description: string; path: string; image?: string }) {
  const c = site.contact;
  return {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalOrganization"],
    name: p.name,
    description: p.description,
    url: abs(p.path),
    ...(p.image ? { image: abs(p.image) } : {}),
    telephone: c.phoneIntl,
    address: { "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.locality, addressRegion: c.region, addressCountry: c.country },
    parentOrganization: orgRef,
    isAcceptingNewPatients: true,
  };
}

export function courseJsonLd(p: { name: string; description: string; path: string; duration?: string; credential?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.name,
    description: p.description,
    url: abs(p.path),
    provider: { "@type": "CollegeOrUniversity", name: site.name, sameAs: SITE_URL },
    ...(p.credential ? { educationalCredentialAwarded: p.credential } : {}),
    ...(p.duration ? { timeRequired: p.duration } : {}),
    inLanguage: "en",
  };
}

export function newsJsonLd(p: { headline: string; description: string; path: string; image: string; section?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: p.headline,
    description: p.description,
    url: abs(p.path),
    mainEntityOfPage: abs(p.path),
    image: [abs(p.image)],
    ...(p.section ? { articleSection: p.section } : {}),
    author: orgRef,
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: abs(site.logos.crest) } },
  };
}

/** Renders JSON-LD blocks (server component friendly). */
export function jsonLdHtml(obj: unknown) {
  return { __html: JSON.stringify(obj).replace(/</g, "\\u003c") };
}
