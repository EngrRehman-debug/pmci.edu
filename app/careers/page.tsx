import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton } from "@/components/ui";
import { DocList } from "@/components/interactive";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("careers");
  return meta({ title: `Careers: ${page.title}`, description: page.text, path: "/careers", image: page.images[0].src });
}

/** Vacancies are published as PDF notices on the live site, so each one links to its document. */
export default async function CareersPage() {
  const [page, careers] = await Promise.all([getPage("careers"), getCollection("careers")]);
  const crumbs = crumbsFor("careers", "Careers");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title={page.title} label={page.label} text={page.text} images={page.images} crumbs={crumbs} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x flex flex-col gap-[40px]">
          <DocList docs={[...careers.map((c) => c.doc), page.formDoc]} />
          <Reveal className="flex flex-wrap gap-[12px]">
            <ArrowButton href={page.formDoc.url} label={page.formLabel} variant="dark" />
            <ArrowButton href="/careers/apply" label={page.formDoc.title} variant="outline" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
