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
      <SplitHero image={page.hero.image} title={page.hero.title} text={page.hero.text} button={page.hero.button} align="end" titleGap={16} textWidth={650} />
      <section className="section-x pt-[60px] pb-[120px] max-md:pt-[40px] max-md:pb-[80px]">
        <Reveal delay={0.2} className="container-x flex items-end max-lg:flex-col-reverse max-lg:items-stretch max-lg:gap-[50px]">
          <div className="flex w-[400px] max-w-full shrink-0 flex-col gap-[30px] rounded-[10px] bg-brand p-[40px] max-lg:w-full max-md:p-[24px]">
            <div className="flex flex-col gap-[14px]">
              <h4 className="t-h4 text-white">{page.box.title}</h4>
              <p className="t-body !text-white opacity-80">{page.box.text}</p>
            </div>
            <div>
              <ArrowButton href={page.box.button.href} label={page.box.button.label} variant="light" />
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
