import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSite, getSlugs } from "@/lib/content";
import { AdmissionBlock, DetailTitle, Rich } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { ArrowButton, Dot, Img } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("events")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("events", (await params).slug);
  return { title: item?.title ?? "Event" };
}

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
      <DetailTitle className="max-w-[700px]">
        <div className="flex items-center gap-[14px] text-[14px] leading-[14px] text-brand uppercase">
          <span>
            {item.day} {item.month}
          </span>
          <Dot />
          <span>{item.location}</span>
          <Dot />
          <span className="opacity-70">{item.category}</span>
        </div>
        <h1 className="t-h1-sm text-brand capitalize">{item.title}</h1>
        <p className="t-body">{d.excerpt}</p>
      </DetailTitle>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x flex flex-col gap-[60px]">
          <Reveal delay={0.2} className="relative h-[801px] overflow-hidden rounded-[10px] max-lg:h-[520px] max-md:h-[300px]">
            <Img src={item.image} alt={item.title} eager className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.2} className="mx-auto flex w-full max-w-[900px] flex-col gap-[40px]">
            <Rich html={d.bodyHtml} />
            <Rich html={d.contentHtml} />
            <div>
              <ArrowButton href={d.button.href} label={d.button.label} variant="dark" />
            </div>
          </Reveal>
        </div>
      </section>
      <AdmissionBlock
        left
        label={page.convocation.label}
        title={home.admission.title}
        image={page.convocation.admissionImage}
        submitLabel={home.admission.submitLabel}
        subjects={site.forms.subjects}
        programs={site.forms.programs}
      />
    </>
  );
}
