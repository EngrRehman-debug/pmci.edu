import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSlugs } from "@/lib/content";
import { Chip } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { ArrowButton } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("careers")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("careers", (await params).slug);
  return { title: item?.title ?? "Career" };
}

const Line = () => <div className="h-px w-full bg-line" />;

export default async function CareerDetail({ params }: Props) {
  const { slug } = await params;
  const [item, d, page] = await Promise.all([getItem("careers", slug), getCollection("careerDetailDefaults"), getPage("career")]);
  if (!item) notFound();
  const det = page.detail;
  return (
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[80px]">
      <div className="container-x flex flex-col gap-[120px] max-lg:gap-[80px] max-md:gap-[50px]">
        <Reveal delay={0.2} className="flex flex-col items-center gap-[16px] text-center">
          <h1 className="t-h1 text-brand">{det.title}</h1>
          <p className="t-body w-[692px] max-w-full">{det.text}</p>
        </Reveal>

        <Reveal delay={0.2} className="flex flex-col gap-[40px] max-md:gap-[30px]">
          <div className="flex flex-col gap-[16px]">
            <h3 className="t-h2 text-brand">{item.title}</h3>
            <div className="flex flex-wrap gap-[10px]">
              <Chip>{item.type}</Chip>
              <Chip>{item.experience}</Chip>
              <Chip>{item.salary}</Chip>
            </div>
            <p className="t-body">{item.text}</p>
          </div>
          {d.sections.map((s) => (
            <Fragment key={s.title}>
              <Line />
              <div className="flex flex-col">
                <h4 className="t-h4 pb-[38.4px] text-brand capitalize max-md:pb-[24px]">{s.title}</h4>
                <ul className="t-body list-disc pl-[19.6px]">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </Fragment>
          ))}
          <div className="flex flex-col gap-[40px] max-md:gap-[30px]">
            <h4 className="t-h4 text-brand capitalize">{det.fitTitle}</h4>
            <div className="flex flex-wrap gap-[10px]">
              <ArrowButton href={det.joinButton.href} label={det.joinButton.label} variant="dark" />
              <ArrowButton href={det.moreButton.href} label={det.moreButton.label} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
