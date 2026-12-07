import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSite, getSlugs } from "@/lib/content";
import { Rich } from "@/components/page-parts";
import { AdmissionForm } from "@/components/forms";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img, SectionLabel, Squiggle } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("events")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("events", (await params).slug);
  return { title: item?.title ?? "Event" };
}

/** Rich text as the event CMS renders it: no paragraph spacing, bold labels stay grey. */
const RICH = "!gap-0 [&_strong]:!font-bold [&_strong]:!text-gray [&_img]:!object-fill";

export default async function EventDetail({ params }: Props) {
  const { slug } = await params;
  const [item, d, page, site, home] = await Promise.all([
    getItem("events", slug),
    getCollection("eventDetailDefaults"),
    getPage("event"),
    getSite(),
    getPage("home"),
  ]);
  if (!item) notFound();
  return (
    <>
      <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-lg:pb-[100px] max-md:pt-[130px] max-md:pb-[80px]">
        <div className="container-x flex flex-col gap-[150px] max-lg:gap-[100px] max-md:gap-[60px]">
          <div className="flex flex-col gap-[120px] max-lg:gap-[80px] max-md:gap-[50px]">
            <Reveal delay={0.2} className="mx-auto flex w-[700px] max-w-full flex-col items-center gap-[8px] text-center">
              <h1 className="t-h1-sm text-brand">{item.title}</h1>
              <p className="t-body px-[16px] max-md:px-0">{d.intro}</p>
            </Reveal>
            <Reveal delay={0.4} className="relative h-[801px] overflow-hidden rounded-[10px] max-lg:h-[520px] max-md:h-[300px]">
              <Img src={item.image} alt={item.title} eager className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="flex flex-col gap-[92px] max-md:gap-[50px]">
            <Rich html={d.bodyHtml} className={RICH} />
            <div className="flex flex-col items-start gap-[60px] border-t border-line pt-[60px] max-md:gap-[40px] max-md:pt-[40px]">
              <Rich html={d.contentHtml} className={`w-full ${RICH}`} />
              <ArrowButton href={d.button.href} label={d.button.label} />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="relative overflow-hidden bg-soft section-x py-[120px] max-md:py-[80px]">
        <Squiggle className="top-[216px] left-[-240px] h-[641px] w-[735px] rotate-[35deg] max-lg:hidden" />
        <div className="container-x relative flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="flex flex-col items-start gap-[20px]">
            <SectionLabel>{page.convocation.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{page.convocation.title}</h3>
          </Reveal>
          <div className="flex w-full justify-between max-lg:flex-col max-lg:gap-[40px]">
            <Reveal delay={0.4} className="relative h-[500px] w-[430px] shrink-0 overflow-hidden rounded-[10px] max-lg:w-full max-md:h-[360px]">
              <Img src={page.convocation.admissionImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
            <Reveal delay={0.6} className="w-[850px] max-w-full pl-[50px] max-lg:w-full max-lg:pl-0">
              <AdmissionForm subjects={site.forms.subjects} programs={site.forms.programs} submitLabel={home.admission.submitLabel} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
