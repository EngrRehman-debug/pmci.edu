import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getSlugs } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img, SectionLabel } from "@/components/ui";
import { TeamCard } from "@/components/cards";
import { Breadcrumbs, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta, personJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSlugs("faculty")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = await getItem("faculty", (await params).slug);
  if (!m) return {};
  return meta({ title: `${m.name}, ${m.designation} (${m.dept})`, description: `${m.name} — ${m.designation}, ${m.dept}, Prime Medical & Dental College. ${m.qualification}. ${m.experience}.`, path: `/academics/faculty/${m.slug}`, image: m.image, type: "profile" });
}

export default async function FacultyDetail({ params }: Props) {
  const { slug } = await params;
  const [m, all, departments] = await Promise.all([getItem("faculty", slug), getCollection("faculty"), getCollection("departments")]);
  if (!m) notFound();
  const crumbs = crumbsFor(`academics/faculty/${m.slug}`, m.name);
  const dept = departments.find((d) => d.name.endsWith(m.dept) || d.hod === m.name);
  const peers = all.filter((x) => x.slug !== m.slug && x.category === m.category).slice(0, 3);
  const facts = [
    ["Designation", m.designation],
    ["Department", m.dept],
    ["Qualification", m.qualification],
    ["Experience", m.experience],
    ["Faculty", m.category],
  ];
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), personJsonLd({ name: m.name, jobTitle: m.designation, image: m.image, path: `/academics/faculty/${m.slug}`, knowsAbout: m.dept })]} />
      <section className="section-x hero-pt half-pb">
        <Reveal delay={0.2} className="container-x flex justify-between gap-[50px] max-md:flex-col max-md:gap-[32px]">
          <div className="relative aspect-square w-[450px] shrink-0 overflow-hidden rounded-[18px] max-lg:w-[40%] max-md:w-full">
            <Img src={m.image} alt={m.name} eager sizes="(max-width: 767px) 100vw, 450px" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex w-[760px] max-w-full flex-col gap-[32px] max-md:gap-[24px]">
            <Breadcrumbs items={crumbs} />
            <div className="flex flex-col gap-[14px]">
              <SectionLabel>{m.tag}</SectionLabel>
              <h1 className="t-h1-sm text-brand">{m.name}</h1>
              <p className="text-[18px] leading-[24px] font-medium text-accent uppercase">{m.designation}</p>
            </div>
            <dl className="grid grid-cols-2 gap-[16px] max-md:grid-cols-1">
              {facts.map(([k, v]) => (
                <div key={k} className="hairline flex flex-col gap-[8px] rounded-[18px] bg-white p-[20px]">
                  <dt className="text-[14px] leading-[14px] text-gray uppercase">{k}</dt>
                  <dd className="text-[16px] leading-[22px] font-medium text-brand">{v}</dd>
                </div>
              ))}
            </dl>
            {dept && (
              <div>
                <ArrowButton href={`/academics/departments/${dept.group}/${dept.slug}`} label={dept.name} />
              </div>
            )}
          </div>
        </Reveal>
      </section>
      {peers.length > 0 && (
        <section className="section-x half-pt sec-pb">
          <div className="container-x flex flex-col gap-[40px]">
            <h2 className="t-h3 text-brand">{m.category}</h2>
            <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
              {peers.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.2}>
                  <TeamCard m={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
