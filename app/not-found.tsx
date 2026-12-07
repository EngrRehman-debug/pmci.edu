import { getPage, getSite } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img } from "@/components/ui";

export default async function NotFound() {
  const [page, site] = await Promise.all([getPage("notFound"), getSite()]);
  return (
    <section className="section-x py-[250px] max-lg:pt-[150px] max-lg:pb-[80px] max-md:pt-[125px] max-md:pb-[60px]">
      <Reveal delay={0.2} className="mx-auto flex w-[570px] max-w-full flex-col items-center gap-[50px] text-center max-lg:gap-[40px] max-md:gap-[32px]">
        <div className="flex flex-col items-center gap-[16px]">
          <Img src={site.logos.crest} alt={site.logos.alt} sizes="160px" eager className="size-[160px] object-contain" />
          <h1 className="text-[160px] leading-[160px] font-semibold tracking-[-4px] text-brand max-md:text-[100px] max-md:leading-[100px]">404</h1>
          <p className="t-body">{page.text}</p>
        </div>
        <ArrowButton href={page.button.href} label={page.button.label} variant="outline" />
      </Reveal>
    </section>
  );
}
