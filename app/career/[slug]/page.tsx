import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSlugs } from "@/lib/content";
import { Chip, DetailTitle } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { ArrowButton, Square } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("careers")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("careers", (await params).slug);
  return { title: item?.title ?? "Career" };
}

export default async function CareerDetail({ params }: Props) {
  const { slug } = await params;
  const [item, d, page] = await Promise.all([getItem("careers", slug), getCollection("careerDetailDefaults"), getPage("career")]);
  if (!item) notFound();
  const det = page.detail;
  return (
    <>
      <DetailTitle className="max-w-[700px]">
        <h1 className="t-h1 text-brand capitalize">{det.title}</h1>
        <p className="t-body">{det.text}</p>
      </DetailTitle>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <Reveal delay={0.2} className="mx-auto flex w-full max-w-[900px] flex-col gap-[40px]">
          <div className="flex flex-col gap-[20px]">
            <h3 className="t-h2 text-brand capitalize">{item.title}</h3>
            <div className="flex flex-wrap gap-[10px]">
              <Chip>{item.type}</Chip>
              <Chip>{item.experience}</Chip>
              <Chip>{item.salary}</Chip>
            </div>
            <p className="t-body">{item.text}</p>
          </div>
          {d.sections.map((s) => (
            <div key={s.title} className="flex flex-col gap-[20px] border-t border-line pt-[40px]">
              <h4 className="t-h4 text-brand">{s.title}</h4>
              <ul className="flex flex-col gap-[14px]">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-[10px] t-body">
                    <Square />
                    <span className="-mt-[6px]">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col gap-[30px] border-t border-line pt-[40px]">
            <h4 className="t-h4 text-brand">{det.fitTitle}</h4>
            <div className="flex flex-wrap gap-[20px]">
              <ArrowButton href={det.joinButton.href} label={det.joinButton.label} variant="dark" />
              <ArrowButton href={det.moreButton.href} label={det.moreButton.label} />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
