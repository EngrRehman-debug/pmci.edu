import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSlugs } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img, SectionLabel, Square } from "@/components/ui";
import { FaqList } from "@/components/interactive";
import { Breadcrumbs, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd, meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSlugs("programs")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getItem("programs", (await params).slug);
  if (!p) return {};
  return meta({ title: p.title, description: `${p.overview} ${p.duration}. ${p.recognizedBy}.`, path: `/programs/${p.slug}`, image: p.image });
}

/** Question/answer pairs whose answers are the program's own scraped fields (AEO block). */
function programQa(p: { title: string; shortTitle: string; duration: string; degree: string; recognizedBy: string; eligibility: string; seats: string }) {
  return [
    { q: `How long is the ${p.shortTitle} program at PMCI?`, a: p.duration },
    { q: `What is the eligibility for ${p.shortTitle} admission at PMCI?`, a: p.eligibility },
    { q: `How many ${p.shortTitle} seats does PMCI offer?`, a: p.seats },
    { q: `Which degree is awarded after ${p.shortTitle}?`, a: p.degree },
    { q: `Who recognizes the ${p.shortTitle} program?`, a: p.recognizedBy },
  ];
}

export default async function ProgramDetail({ params }: Props) {
  const { slug } = await params;
  const [p, page, programs] = await Promise.all([getItem("programs", slug), getPage("programs"), getCollection("programs")]);
  if (!p) notFound();
  const l = page.labels;
  const crumbs = crumbsFor(`programs/${p.slug}`, p.shortTitle);
  const qa = programQa(p);
  const needsMdcat = p.slug === "mbbs" || p.slug === "bds";
  const snapshot = [
    [l.duration, p.duration],
    [l.degree, p.degree],
    [l.seats, p.seats],
    [l.recognition, p.recognizedBy],
  ];
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), courseJsonLd({ name: p.title, description: p.overview, path: `/programs/${p.slug}`, duration: p.duration, credential: p.degree }), faqJsonLd(qa)]} />
      <section className="section-x hero-pt sec-pb">
        <div className="container-x flex flex-col gap-[80px] max-lg:gap-[60px] max-md:gap-[40px]">
          <Reveal delay={0.2} className="mx-auto flex w-[860px] max-w-full flex-col items-center gap-[16px] text-center">
            <Breadcrumbs items={crumbs} center />
            <SectionLabel>{p.discipline}</SectionLabel>
            <h1 className="t-h1-sm w-full text-brand">{p.title}</h1>
            <p className="t-body max-w-[640px]">{p.overview}</p>
          </Reveal>
          <div className="flex justify-between gap-[40px] max-lg:flex-col max-lg:gap-[50px]">
            <Reveal delay={0.2} className="flex w-[880px] max-w-full flex-col gap-[60px] max-lg:w-full max-md:gap-[40px]">
              <div className="relative h-[520px] overflow-hidden rounded-[10px] max-lg:h-[420px] max-md:h-[280px]">
                <Img src={p.image} alt={p.title} eager className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="flex flex-col gap-[20px] border-t border-line pt-[50px] max-md:pt-[32px]">
                <h2 className="t-h3 text-brand">{l.overview}</h2>
                <p className="t-body">{p.overview}</p>
              </div>
              <div className="flex flex-col gap-[24px]">
                <h2 className="t-h3 text-brand">{l.highlights}</h2>
                <ul className="flex flex-col gap-[14px]">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-[12px]">
                      <Square />
                      <span className="t-body flex-1">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-[20px]">
                <h2 className="t-h3 text-brand">{l.eligibility}</h2>
                <div className="hairline card-shadow flex flex-col gap-[12px] rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
                  <p className="t-body">{p.eligibility}</p>
                  {needsMdcat && <p className="text-[14px] leading-[20px] font-medium text-accent">{l.mdcatNote}</p>}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.4} className="flex w-[400px] max-w-full shrink-0 flex-col gap-[30px] self-start max-lg:w-full lg:sticky lg:top-[120px]">
              <div className="hairline card-shadow flex flex-col gap-[24px] rounded-[10px] bg-white p-[30px]">
                <h2 className="text-[20px] leading-[20px] font-semibold text-brand">{l.snapshot}</h2>
                <dl className="flex flex-col gap-[18px]">
                  {snapshot.map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-[6px] border-b border-line pb-[14px] last:border-0 last:pb-0">
                      <dt className="text-[14px] leading-[14px] text-gray uppercase">{k}</dt>
                      <dd className="text-[16px] leading-[22px] font-medium text-brand">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <ArrowButton href="/admissions/merit-calculator" label={l.calculate} full />
              <ArrowButton href="/admissions/inquiry" label="Register Admission Inquiry" variant="dark" full />
            </Reveal>
          </div>
          <Reveal className="flex flex-col gap-[20px]">
            <h2 className="t-h3 text-brand">{p.shortTitle} — Q&amp;A</h2>
            <FaqList items={qa} size="sm" initial={null} />
          </Reveal>
          <nav aria-label="Other programs" className="flex flex-wrap gap-[10px]">
            {programs
              .filter((o) => o.slug !== p.slug)
              .map((o) => (
                <a key={o.slug} href={`/programs/${o.slug}`} className="hairline t-spring6 rounded-[6px] bg-white px-[16px] py-[12px] text-[14px] leading-[14px] font-medium text-brand uppercase transition-colors hover:bg-cream">
                  {o.shortTitle}
                </a>
              ))}
          </nav>
        </div>
      </section>
    </>
  );
}
