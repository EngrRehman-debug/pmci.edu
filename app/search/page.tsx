import type { Metadata } from "next";
import { getCollection, getContentPages, getSite } from "@/lib/content";
import { SiteSearch } from "@/components/interactive";
import { PageHero, crumbsFor } from "@/components/sections";
import { meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return { ...meta({ title: "Search", description: `Search ${site.name}: programs, admissions, departments, faculty, hospital and campus pages.`, path: "/search" }), robots: { index: false, follow: true } };
}

export default async function SearchPage() {
  const [pages, faculty, news] = await Promise.all([getContentPages(), getCollection("faculty"), getCollection("news")]);
  const index = [
    ...pages.map((p) => ({ title: p.title, href: `/${p.path}`, text: p.description, tag: p.label })),
    ...faculty.map((m) => ({ title: m.name, href: `/academics/faculty/${m.slug}`, text: `${m.designation}, ${m.dept}. ${m.qualification}`, tag: "Faculty" })),
    ...news.map((n) => ({ title: n.title, href: `/news/${n.slug}`, text: n.excerpt, tag: n.label })),
  ];
  return (
    <>
      <PageHero title="Search PMCI" crumbs={crumbsFor("search", "Search")} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x mx-auto max-w-[900px]">
          <SiteSearch index={index} placeholder="Search programs, departments, faculty…" />
        </div>
      </section>
    </>
  );
}
