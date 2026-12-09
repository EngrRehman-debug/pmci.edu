/**
 * Single content source for the whole site.
 *
 * Every page/component reads data through the functions below — never by importing
 * `content/site.json` directly. The JSON is generated from the pmci.edu.pk scrape by
 * `scripts/build-content.mjs`; to plug in a headless CMS later only this file needs to change.
 */
import data from "@/content/site.json";

export type SiteContent = typeof data;
export type Site = SiteContent["site"];
export type Pages = SiteContent["pages"];
export type Collections = Omit<SiteContent["collections"], "contentPages">;

export type Program = Collections["programs"][number];
export type School = Collections["schools"][number];
export type FacultyMember = Collections["faculty"][number];
export type NewsItem = Collections["news"][number];
export type Career = Collections["careers"][number];
export type Doc = { title: string; category?: string; type?: string; size?: string; note?: string; url?: string; text?: string };
export type Link = { label: string; href: string };
export type Image = { src: string; alt: string };

/* ---------------- Generic content pages ---------------- */
export type Card = {
  title: string;
  // Course map: a year's modules (month 0 = first month of the session) and its other subjects
  modules?: { name: string; from: number; to: number; clinical?: boolean }[];
  other?: string[];
  text?: string;
  tag?: string;
  items?: string[];
  footer?: string;
  href?: string;
  image?: Image;
  logo?: string;
  links?: { label: string; href?: string; meta?: string }[];
};
/** join: carries on the section before it (same band, no gap above) */
type Head = { label?: string; title?: string; text?: string; id?: string; join?: boolean; fold?: boolean };
export type Section = Head &
  (
    | { type: "intro"; text?: string | string[]; image?: Image; images?: Image[]; wide?: boolean; items?: string[]; cards?: Card[]; reverse?: boolean; more?: Link; lead?: boolean }
    | { type: "cards"; cards: Card[]; plain?: boolean; columns?: number; tone?: "cream"; media?: boolean; small?: boolean; more?: Link; note?: string; variant?: "logos" | "text" | "photo" | "facility" | "course" | "aid" | "path" | "map"; character?: string }
    | { type: "steps"; steps: { title: string; text?: string; tag?: string; meta?: string[] }[] }
    | { type: "list"; items: string[]; columns?: number; numbered?: boolean; variant?: "checklist" | "careers"; route?: { title: string; steps: string[] }; image?: Image; sources?: { tag: string; logo?: string; label: string; href: string }[]; groups?: { title: string; items: string[] }[]; files?: { label: string; href: string; size?: string }[] }
    | { type: "accordion"; items: { q: string; a?: string; list?: string[] }[]; groups?: { title: string; items: { q: string; a?: string; list?: string[] }[] }[]; faq?: boolean; boxed?: boolean; help?: { title: string; phones: { label: string; value: string }[]; email?: { label: string; value: string }; apply: Link } }
    | { type: "table"; columns: string[]; rows: string[][]; variant?: "rows"; more?: Link; notes?: { title: string; items: string[] } }
    | { type: "docs"; docs: Doc[]; filters?: string[] }
    | { type: "quote"; quote: string[]; name: string; role: string; meta?: string; image?: Image; variant?: "statement"; reverse?: boolean; pillars?: { title: string; cards: Card[] } }
    | { type: "stats"; items: { value: string; label: string }[] }
    | { type: "gallery"; images: (Image & { category?: string })[]; filters?: string[] }
    | { type: "people"; slugs: string[] }
    | { type: "links"; links: { label: string; href: string; tag?: string; text?: string }[]; more?: Link }
    | { type: "cta"; buttons: Link[] }
    | { type: "banner"; image: Image }
    | {
        type: "program";
        overview: string[];
        highlightsTitle: string;
        highlights: string[];
        careers?: { title: string; items: string[] };
        snapshotTitle: string;
        facts: { label: string; value: string; note?: string }[];
        fee: { label: string; url: string; size?: string };
        apply: Link;
        eligibility?: { title: string; items: string[]; more: Link };
        explore?: { title: string; links: Link[] };
      }
    | { type: "callout"; text: string | string[]; placeholder?: boolean }
    | { type: "fees"; types: { key: string; title: string; text: string; rows: string[][]; note?: string }[]; summary: string[][]; pdf: { label: string; url: string; size?: string }; note: string[] }
    | { type: "entry"; facts: string[][]; notes?: { title: string; items: string[] }; tabs: { label: string; lead?: string; items: string[]; note?: string }[]; foldTitle: string; folds: { id: string; title: string; text?: string; section?: Section; items?: string[] }[] }
    /** First section of a long page: section links shown as a sticky sidebar (laptop+) or a sticky pill bar */
    | { type: "jump"; links: Link[]; apply: Link; contact: Link }
    | { type: "committee"; members: string[]; clauses: string[] }
    | { type: "form"; form: "inquiry" | "contact" | "visit"; program?: string }
    | { type: "merit"; formula?: { q: string; a?: string }; parts?: { label: string; weight: number; total: number }[] }
  );
export type ContentPage = {
  path: string;
  title: string;
  label?: string;
  text?: string;
  description: string;
  images?: Image[];
  buttons?: Link[];
  schema?: "Hospital";
  course?: { name: string; description: string; duration: string; credential: string };
  person?: { name: string; jobTitle: string; image: string };
  sections: Section[];
};

const contentPages = data.collections.contentPages as unknown as ContentPage[];

export async function getSite(): Promise<Site> {
  return data.site;
}

export async function getPage<K extends keyof Pages>(key: K): Promise<Pages[K]> {
  return data.pages[key];
}

export async function getCollection<K extends keyof Collections>(key: K): Promise<Collections[K]> {
  return data.collections[key];
}

type Sluggable = { slug: string };

export async function getItem<K extends keyof Collections>(
  key: K,
  slug: string,
): Promise<(Collections[K] extends Array<infer T> ? T : never) | undefined> {
  const list = data.collections[key] as unknown as Sluggable[];
  return list.find((i) => i.slug === slug) as never;
}

export async function getSlugs<K extends keyof Collections>(key: K): Promise<string[]> {
  return (data.collections[key] as unknown as Sluggable[]).map((i) => i.slug);
}

export async function getContentPage(path: string): Promise<ContentPage | undefined> {
  return contentPages.find((p) => p.path === path);
}

export async function getContentPages(): Promise<ContentPage[]> {
  return contentPages;
}

/** Title of the page at `path` (generic or bespoke), used for breadcrumbs. */
export function pageTitle(path: string): string | undefined {
  return contentPages.find((p) => p.path === path)?.title;
}


export type SearchEntry = { title: string; href: string; text: string; tag: string };

/** Everything the site search covers (header suggestions and /search): pages, programs, faculty, news. */
export async function getSearchIndex(): Promise<SearchEntry[]> {
  const { programs, faculty, news } = data.collections;
  const sections = data.site.nav.links.map((l) => ({ label: l.label, hrefs: [l.href, ...(("children" in l && l.children) || []).map((c: { href: string }) => c.href)] }));
  const tagFor = (href: string) =>
    sections.find((s) => s.hrefs.some((h) => h !== "/" && (href === h || href.startsWith(h + "/"))))?.label ?? "Page";
  const clip = (s = "") => (s.length > 160 ? s.slice(0, 157).trimEnd() + "…" : s);
  const all: SearchEntry[] = [
    ...programs.map((p) => ({ title: p.title, href: p.href, text: clip(`${p.degree}, ${p.duration}. ${p.schoolTitle}.`), tag: "Program" })),
    ...contentPages.map((p) => ({ title: p.title, href: `/${p.path}`, text: clip(p.description), tag: tagFor(`/${p.path}`) })),
    ...faculty.map((m) => ({ title: m.name, href: `/academics/faculty/${m.slug}`, text: clip(`${m.designation}, ${m.dept}. ${m.qualification}`), tag: "Faculty" })),
    ...news.map((n) => ({ title: n.title, href: `/news/${n.slug}`, text: clip(n.excerpt), tag: "News" })),
  ];
  const seen = new Set<string>();
  return all.filter((e) => !seen.has(e.href) && seen.add(e.href));
}
