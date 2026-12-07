import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton } from "@/components/ui";
import { FaqList } from "@/components/interactive";
import { PageHero, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("faqs");
  return meta({ title: page.title, description: page.items.map((i) => i.q).join(" "), path: "/faqs", image: page.image.src });
}

export default async function FaqsPage() {
  const page = await getPage("faqs");
  const crumbs = crumbsFor("faqs", page.title);
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), faqJsonLd(page.items)]} />
      <PageHero title={page.title} label={page.label} text={page.text} images={[page.image]} crumbs={crumbs} />
      <section className="section-x half-pt sec-pb">
        <div className="container-x flex justify-between gap-[60px] max-xl:flex-col max-xl:gap-[40px]">
          <Reveal delay={0.2} className="flex-1">
            <FaqList items={page.items} />
          </Reveal>
          <Reveal delay={0.4} className="flex w-[400px] max-w-full shrink-0 flex-col gap-[20px] self-start rounded-[10px] bg-brand p-[30px] max-xl:w-full max-md:p-[20px]">
            <h2 className="t-h4 text-white">{page.box.title}</h2>
            <p className="text-[16px] leading-[27.2px] text-white/80">{page.box.text}</p>
            <div>
              <ArrowButton href={page.box.button.href} label={page.box.button.label} variant="light" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
