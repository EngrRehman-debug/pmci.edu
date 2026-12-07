import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSlugs } from "@/lib/content";
import { DetailTitle, Rich } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img, Square } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("classes")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("classes", (await params).slug);
  return { title: item?.title ?? "Class" };
}

function ListCard({ items }: { items: string[] }) {
  const [head, ...rest] = items;
  return (
    <div className="hairline card-shadow flex flex-col gap-[20px] rounded-[10px] bg-white p-[30px]">
      <h5 className="t-h5 text-brand">{head}</h5>
      <ul className="flex flex-col gap-[14px]">
        {rest.map((it) => (
          <li key={it} className="flex items-start gap-[10px] t-body !text-brand">
            <Square />
            <span className="-mt-[6px]">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ClassDetail({ params }: Props) {
  const { slug } = await params;
  const [item, d, page] = await Promise.all([getItem("classes", slug), getCollection("classDetailDefaults"), getPage("class")]);
  if (!item) notFound();
  return (
    <>
      <DetailTitle className="max-w-[600px]">
        <h1 className="t-h1-sm text-brand capitalize">{page.detail.title}</h1>
        <p className="t-body">{page.detail.text}</p>
      </DetailTitle>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x flex flex-col gap-[60px]">
          <Reveal delay={0.2} className="relative h-[700px] overflow-hidden rounded-[10px] max-lg:h-[480px] max-md:h-[300px]">
            <Img src={d.image} alt={item.title} eager className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <div className="flex gap-0 max-lg:flex-col max-lg:gap-[50px]">
            <Reveal delay={0.2} className="flex w-[880px] max-w-full flex-col gap-[30px] pr-[40px] max-lg:pr-0">
              <h2 className="t-h2 text-brand capitalize">{item.title}</h2>
              <p className="t-body">{d.excerpt}</p>
              <Rich html={d.bodyHtml} />
            </Reveal>
            <Reveal delay={0.4} className="flex w-[400px] max-w-full shrink-0 flex-col gap-[20px] max-lg:w-full">
              <ListCard items={d.curriculum} />
              <ListCard items={d.requirements} />
              <ArrowButton href={page.detail.applyButton.href} label={page.detail.applyButton.label} variant="dark" full />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="hairline card-shadow flex flex-col gap-[14px] rounded-[10px] bg-white p-[30px]">
            <h4 className="t-h4 text-brand">{d.advancedTitle}</h4>
            <p className="t-body">{d.advancedText}</p>
          </Reveal>
          <Rich html={`<p>${d.summary}</p>`} />
          <div className="grid grid-cols-2 gap-[20px] max-md:grid-cols-1">
            {d.gallery.slice(0, 2).map((src, i) => (
              <Reveal key={src} delay={0.2 + i * 0.2} className="relative h-[500px] overflow-hidden rounded-[10px] max-md:h-[300px]">
                <Img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
