import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { Img } from "@/components/ui";
import { TextLink } from "@/components/interactive";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, courseJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("programs");
  return meta({ title: `Academic Programs: ${page.title}`, description: page.text, path: "/programs", image: page.images[0].src });
}

export default async function ProgramsPage() {
  const [page, programs] = await Promise.all([getPage("programs"), getCollection("programs")]);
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
              item: courseJsonLd({ name: p.title, description: p.overview, path: `/programs/${p.slug}`, duration: p.duration, credential: p.degree }),
            })),
          },
        ]}
      />
      <PageHero title={page.title} label={page.label} text={page.text} images={page.images} crumbs={crumbs} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x grid grid-cols-2 gap-[20px] max-md:grid-cols-1">
          {programs.map((p, i) => (
            <Reveal key={p.slug} delay={0.1 * (i % 2)} className="hairline card-shadow flex flex-col gap-[40px] rounded-[10px] bg-white p-[30px] max-lg:gap-[28px] max-lg:p-[20px]">
              <div className="flex items-start justify-between gap-[20px]">
                <div className="flex flex-col gap-[12px] pt-[8px] max-lg:pt-0">
                  <div className="flex flex-wrap items-center gap-[10px] text-[14px] leading-[14px] capitalize">
                    <span className="text-accent">{p.discipline.toLowerCase()}</span>
                    <span className="block size-[6px] rounded-full bg-brand/10" />
                    <span className="text-gray">{p.duration}</span>
                  </div>
                  <h2 className="t-h4 text-brand">{p.title}</h2>
                </div>
                <div className="relative size-[96px] shrink-0 overflow-hidden rounded-[10px] max-lg:size-[64px]">
                  <Img src={p.image} alt="" sizes="96px" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </div>
              <p className="t-body">{p.overview}</p>
              <div className="flex flex-col gap-[30px] max-lg:gap-[24px]">
                <ul className="flex flex-col gap-[14px]">
                  {p.homeHighlights.map((it) => (
                    <li key={it} className="flex gap-[10px] text-[16px] leading-[22px] font-medium text-brand">
                      <span className="mt-[6px] block size-[10px] shrink-0 bg-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
                <TextLink href={`/programs/${p.slug}`} label={page.labels.viewCurriculum} dim />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
