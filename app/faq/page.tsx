import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { SplitHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { FaqList } from "@/components/interactive";
import { ArrowButton } from "@/components/ui";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const page = await getPage("faq");
  return (
    <>
      <SplitHero image={page.hero.image} title={page.hero.title} text={page.hero.text} button={page.hero.button} align="end" titleGap={16} textWidth={650} tabletPad={30} />
      <section className="section-x half-pt sec-pb">
        <Reveal delay={0.2} className="container-x flex items-end max-lg:flex-col-reverse max-lg:items-stretch max-lg:gap-[40px] max-md:gap-[32px]">
          <div className="hairline card-shadow flex w-[400px] max-w-full shrink-0 flex-col gap-[50px] rounded-[10px] bg-white p-[30px] max-lg:w-full max-lg:gap-[30px] max-md:gap-[24px] max-md:p-[20px]">
            <div className="flex flex-col gap-[14px]">
              <h5 className="t-h5 text-brand capitalize">{page.box.title}</h5>
              <p className="t-body">{page.box.text}</p>
            </div>
            <div>
              <ArrowButton href={page.box.button.href} label={page.box.button.label} variant="outline" />
            </div>
          </div>
          <div className="flex-1 pl-[100px] max-lg:pl-0">
            <FaqList items={page.items} initial={1} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
