import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSlugs } from "@/lib/content";
import { Rich } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs("classes")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem("classes", (await params).slug);
  return { title: item?.title ?? "Class" };
}

/** Rich text as the class CMS renders it: no paragraph spacing, bold labels stay grey. */
const RICH = "!gap-0 [&_strong]:!font-bold [&_strong]:!text-gray";

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="hairline card-shadow flex flex-col gap-[30px] rounded-[10px] bg-white p-[30px]">
      <p className="text-[20px] leading-[20px] font-semibold text-brand">{title}</p>
      <ul className="flex flex-col gap-[10px]">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-[14px]">
            <span className="block h-px w-[14px] shrink-0 bg-gray" />
            <span className="t-body flex-1">{it}</span>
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
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-lg:pb-[100px] max-md:pt-[130px] max-md:pb-[80px]">
      <div className="container-x flex flex-col gap-[120px] max-lg:gap-[80px] max-md:gap-[50px]">
        <Reveal delay={0.2} className="mx-auto flex w-[600px] max-w-full flex-col items-center gap-[8px] text-center">
          <h1 className="t-h1-sm w-full text-brand">{page.detail.title}</h1>
          <p className="t-body max-w-[550px]">{page.detail.text}</p>
        </Reveal>
        <div className="flex flex-col gap-[60px]">
          <div className="flex justify-between max-lg:flex-col max-lg:gap-[50px]">
            <Reveal delay={0.2} className="flex w-[880px] max-w-full flex-col gap-[90px] pr-[40px] max-lg:w-full max-lg:gap-[50px] max-lg:pr-0">
              <div className="flex flex-col gap-[20px]">
                <h2 className="t-h2 text-brand">{item.title}</h2>
                <p className="t-body">{d.excerpt}</p>
              </div>
              <div className="flex flex-col gap-[60px] border-t border-line pt-[60px] max-md:gap-[40px] max-md:pt-[40px]">
                <Rich html={d.bodyHtml} className={RICH} />
                <div className="relative h-[700px] overflow-hidden rounded-[10px] max-lg:h-[480px] max-md:h-[300px]">
                  <Img src={d.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.4} className="flex w-[400px] max-w-full shrink-0 flex-col gap-[50px] self-end max-lg:w-full max-lg:self-stretch max-md:gap-[30px]">
              <ListCard title={d.curriculum[0]} items={d.curriculum} />
              <ListCard title={d.requirementsTitle} items={d.requirements} />
              <ArrowButton href={page.detail.applyButton.href} label={page.detail.applyButton.label} full />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="flex flex-col gap-[60px] max-md:gap-[40px]">
            <div className="flex flex-col">
              <h4 className="t-h4 pb-[38.4px] text-brand capitalize max-md:pb-[24px]">{d.advancedTitle}</h4>
              <div className="hairline card-shadow rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
                <p className="t-body">{d.advancedText}</p>
              </div>
              <Rich html={`<p><br></p><p>${d.summary}</p>`} className={RICH} />
            </div>
            <div className="grid grid-cols-2 gap-[20px] max-md:grid-cols-1">
              {d.gallery.slice(0, 2).map((src) => (
                <div key={src} className="relative h-[500px] overflow-hidden rounded-[10px] max-lg:h-[380px] max-md:h-[300px]">
                  <Img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
