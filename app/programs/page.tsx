import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { ProgramGrid } from "@/components/interactive";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, courseJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("programs");
  return meta({ title: `Academic Programs: ${page.title}`, description: page.text, path: "/programs", image: page.images[0].src });
}

/** All 9 courses across the 6 schools (sitemap v2), filterable by school. */
export default async function ProgramsPage() {
  const [page, programs, schools] = await Promise.all([getPage("programs"), getCollection("programs"), getCollection("schools")]);
  const crumbs = crumbsFor("programs", "Programs");
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: programs.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: courseJsonLd({ name: p.title, description: p.overview, path: p.href, duration: p.duration, credential: p.degree }),
            })),
          },
        ]}
      />
      <PageHero title={page.title} label={page.label} text={page.text} images={page.images} crumbs={crumbs} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x">
          <ProgramGrid courses={programs} schools={schools} linkLabel={page.labels.viewCurriculum.replace("Curriculum", "Program")} />
        </div>
      </section>
    </>
  );
}
