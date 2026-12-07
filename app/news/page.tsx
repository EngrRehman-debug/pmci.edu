import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { NewsCard } from "@/components/cards";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("news");
  return meta({ title: page.title, description: page.text, path: "/news" });
}

export default async function NewsPage() {
  const [page, news] = await Promise.all([getPage("news"), getCollection("news")]);
  const crumbs = crumbsFor("news", "News");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title={page.title} label={page.label} text={page.text} crumbs={crumbs} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x grid grid-cols-3 gap-x-[20px] gap-y-[50px] max-xl:grid-cols-2 max-md:grid-cols-1">
          {news.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.2}>
              <NewsCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
