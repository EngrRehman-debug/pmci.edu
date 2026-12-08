import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getItem, getPage, getSlugs } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img } from "@/components/ui";
import { Meta, NewsCard } from "@/components/cards";
import { Breadcrumbs, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta, newsJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSlugs("news")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = await getItem("news", (await params).slug);
  if (!n) return {};
  return meta({ title: n.title, description: n.excerpt, path: `/news/${n.slug}`, image: n.image, type: "article" });
}

/** The live site publishes only a headline, category and summary per bulletin (no full story). */
export default async function NewsDetail({ params }: Props) {
  const { slug } = await params;
  const [n, all, page] = await Promise.all([getItem("news", slug), getCollection("news"), getPage("news")]);
  if (!n) notFound();
  const crumbs = crumbsFor(`news/${n.slug}`, n.title);
  const more = all.filter((x) => x.slug !== n.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), newsJsonLd({ headline: n.title, description: n.excerpt, path: `/news/${n.slug}`, image: n.image, section: n.category })]} />
      <article>
        <div className="hero-band relative overflow-hidden section-x hero-pt pb-[150px] max-lg:pb-[110px] max-md:pb-[80px]">
          <Reveal delay={0.2} className="on-dark relative mx-auto flex w-[900px] max-w-full flex-col items-center gap-[20px] text-center [&_*]:text-slate-200">
            <Breadcrumbs items={crumbs} center light />
            <Meta author={n.label} date={n.category} />
            <h1 className="t-h1-sm !text-white">{n.title}</h1>
            <p className="t-body max-w-[700px] text-[18px] leading-[30px] !text-slate-300">{n.excerpt}</p>
          </Reveal>
        </div>
        <div className="relative z-[1] container-x flex flex-col gap-[48px] section-x mt-[-110px] half-pb max-lg:mt-[-80px] max-md:mt-[-56px] max-md:gap-[28px]">
          <Reveal delay={0.4} className="relative h-[600px] overflow-hidden rounded-[22px] shadow-[0_24px_48px_-20px_rgba(12,35,64,0.45)] max-lg:h-[440px] max-md:h-[260px]">
            <Img src={n.image} alt={n.title} sizes="100vw" eager className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <div className="flex justify-center">
            <ArrowButton href="/news" label={page.title} variant="outline" />
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="section-x half-pt sec-pb">
          <div className="container-x flex flex-col gap-[40px]">
            <h2 className="t-h3 text-brand">{page.label}</h2>
            <div className="grid grid-cols-3 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
              {more.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.2}>
                  <NewsCard p={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
