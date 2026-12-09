import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, SectionLabel } from "@/components/ui";
import { TeamDirectory } from "@/components/interactive";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("faculty");
  return meta({ title: `Faculty: ${page.title}`, description: page.text, path: "/academics/faculty", image: page.image.src });
}

export default async function FacultyPage() {
  const [page, faculty] = await Promise.all([getPage("faculty"), getCollection("faculty")]);
  const crumbs = crumbsFor("academics/faculty", "Faculty");
  const c = page.careers;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <PageHero title={page.title} label={page.label} text={page.text} images={[page.image]} crumbs={crumbs} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x flex flex-col gap-[80px] max-md:gap-[50px]">
          <TeamDirectory filters={page.filters} placeholder={page.searchPlaceholder} members={faculty} />
          <Reveal className="flex items-center justify-between gap-[30px] rounded-[10px] bg-cream p-[50px] max-lg:flex-col max-lg:items-start max-md:p-[24px]">
            <div className="flex max-w-[760px] flex-col gap-[14px]">
              <SectionLabel>{c.label}</SectionLabel>
              <h2 className="t-h3 text-brand">{c.title}</h2>
              <p className="t-body">{c.text}</p>
            </div>
            <div className="flex flex-wrap gap-[12px]">
              <ArrowButton href={c.formDoc.url} label={c.formLabel} variant="dark" />
              <ArrowButton href="/careers" label="Careers" variant="outline" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
